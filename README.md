# HBK Device Discovery

## Overview

HBK Device Discovery is a desktop application that allows users to scan, discover, and configure HBK devices across their local network. Built with Electron, this application provides a native desktop experience while maintaining the reliability and features of the original internal web service.

## Installation

1. Go to [Releases](https://github.com/HBM/electron-scan/releases) on GitHub
2. Download the installer for your platform:
   - Windows: `HBK-Device-Discovery-Setup-[version].exe`
   - macOS: `HBK-Device-Discovery-[version]-mac-[arch].zip`
   - Linux: `HBK-Device-Discovery-[version]-linux-[arch].deb`
3. Run the installer. On Windows a setup wizard lets you choose the installation folder; the app installs per user by default and does not need administrator rights.

### Upgrading from an earlier version

Earlier Windows releases used a different installer, which installed the app for all users. Uninstall the old version via **Settings > Apps** before installing the new one, otherwise both stay installed side by side.

## Basic Usage

1. Launch the application from your desktop. The scanning will start automatically.
2. You can: Use the filters, select any device to view its details, configure devices and pin favourite devices.

## Troubleshoot

 If the application has been installed in Windows and no devices are shown in the app, make sure the HBK Device Discovery app is not being blocked by the Windows Firewall.
1. <img width="587" height="29" alt="image" src="https://github.com/user-attachments/assets/621253f5-8445-48ff-b431-30c01a6cdbca" />


2. <img width="561" height="41" alt="image" src="https://github.com/user-attachments/assets/6614fefe-5948-4690-9c98-6f25dd25df8e" />

## Future Development

DCP scanning might be integrated into the app in the future.

## Development

```bash
npm install
npm run dev        # watch build + Electron
npm test           # unit tests
npm run ci         # eslint, prettier, stylelint, type-check
```

## Building installers

Installers are built with [electron-builder](https://www.electron.build/) (configuration in the `build` section of `package.json`). Output goes to `out/make`.

| Command | Result |
| --- | --- |
| `npm run make:win` | Windows NSIS installer (`.exe`) |
| `npm run make:linux` | Linux `.deb` |
| `npm run make:mac` | macOS `.zip` |
| `npm run publish` | Build and upload to a GitHub prerelease (needs `GH_TOKEN`) |

Releases are created by the **Release app** GitHub Actions workflow (runs when a release is published; the version comes from the release tag), which builds on Windows, macOS and Linux runners.

The workflow signs the Windows build with a certificate held in Azure Key Vault, using the repository secrets `AZURE_KEY_VAULT_URL`, `AZURE_TENANT_ID`, `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET` and `AZURE_LEGAL_ENTITY`. Local builds without these variables are left unsigned. The macOS and Linux builds are not signed.

---

© 2025 Hottinger Brüel & Kjær GmbH. All rights reserved.
