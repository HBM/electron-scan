import { vi } from 'vitest'

// Mocked dgram module
vi.mock('dgram', () => {
  // Mock sockets
  const mockSockets: Record<string, any> = {}

  const mockedDgram = {
    createSocket: vi.fn().mockImplementation(({ type }) => {
      // New mock socket
      const socket = {
        bind: vi.fn((port, address, callback) => {
          if (callback) callback()
          return socket
        }),
        addMembership: vi.fn(),
        on: vi.fn((event, handler) => {
          socket.handlers = socket.handlers || {}
          socket.handlers[event] = handler
          return socket
        }),
        emit: vi.fn((event, ...args) => {
          if (socket.handlers && socket.handlers[event]) {
            socket.handlers[event](...args)
          }
          return true
        }),
        send: vi.fn((data, port, address) => {}),
        close: vi.fn()
      }

      // Sockets stored
      const id = `${type}-${Date.now()}-${Math.random()}`
      mockSockets[id] = socket

      return socket
    }),

    __getMockSockets: () => mockSockets
  }

  return { ...mockedDgram, default: mockedDgram }
})
