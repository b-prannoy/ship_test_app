// Global test setup for backend

// We mock the kafka instance so unit tests do not actually connect to broker
jest.mock('../src/config/kafka', () => {
  return {
    kafka: {},
    producer: {
      connect: jest.fn(),
      disconnect: jest.fn(),
      send: jest.fn(),
    },
    consumer: {
      connect: jest.fn(),
      disconnect: jest.fn(),
      subscribe: jest.fn(),
      run: jest.fn(),
    },
    connectKafka: jest.fn(),
    disconnectKafka: jest.fn(),
  };
});

jest.mock('uuid', () => ({
  v4: jest.fn(() => 'test-uuid-1234')
}));
