const { execFileSync } = require('child_process')

const TIMESTAMP_URL = 'http://timestamp.digicert.com'

async function getAzureBearerToken(tenantId, clientId, clientSecret) {
  const body = new URLSearchParams({
    grant_type: 'client_credentials',
    client_id: clientId,
    client_secret: clientSecret,
    scope: 'https://vault.azure.net/.default'
  })

  const response = await fetch(
    `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString()
    }
  )

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(
      `Azure AD token request failed (HTTP ${response.status}): ${errorText}`
    )
  }

  const data = await response.json()
  if (!data.access_token) {
    throw new Error(
      `Azure AD response missing access_token: ${JSON.stringify(data)}`
    )
  }

  return data.access_token
}

exports.default = async function sign(configuration) {
  const url = process.env.AZURE_KEY_VAULT_URL
  const tenantId = process.env.AZURE_TENANT_ID
  const clientId = process.env.AZURE_CLIENT_ID
  const clientSecret = process.env.AZURE_CLIENT_SECRET
  const legalEntity = process.env.AZURE_LEGAL_ENTITY

  const missing = [
    ['AZURE_KEY_VAULT_URL', url],
    ['AZURE_TENANT_ID', tenantId],
    ['AZURE_CLIENT_ID', clientId],
    ['AZURE_CLIENT_SECRET', clientSecret],
    ['AZURE_LEGAL_ENTITY', legalEntity]
  ]
    .filter(([, v]) => !v)
    .map(([k]) => k)

  if (missing.length > 0) {
    if (process.env.CI) {
      throw new Error(`jsign: missing required env vars: ${missing.join(', ')}`)
    }
    console.warn(
      `Skipping signing for ${configuration.path} — missing env vars: ${missing.join(', ')}`
    )
    return
  }

  // jsign's --keystore for AZUREKEYVAULT wants just the vault name; it appends
  // ".vault.azure.net" itself. So https://hbk-foo.vault.azure.net/ -> hbk-foo
  const vaultName = new URL(url).hostname.split('.')[0]

  const token = await getAzureBearerToken(tenantId, clientId, clientSecret)

  // CI sets JSIGN_JAR; elsewhere a `jsign` command on the PATH is used.
  const jar = process.env.JSIGN_JAR
  execFileSync(
    jar ? 'java' : 'jsign',
    [
      ...(jar ? ['-jar', jar] : []),
      '--storetype',
      'AZUREKEYVAULT',
      '--keystore',
      vaultName,
      '--storepass',
      token,
      '--alias',
      legalEntity,
      '--tsaurl',
      TIMESTAMP_URL,
      '--tsmode',
      'RFC3161',
      configuration.path
    ],
    { stdio: 'inherit' }
  )
}
