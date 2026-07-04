import { createServer } from 'http';
import { Server } from 'socket.io';
import Client, { Socket as ClientSocket } from 'socket.io-client';
import { initializeSocket, getIO } from '../../src/socket';

describe('Socket.IO Integration Tests', () => {
  let io: Server, clientSocket: ClientSocket;
  let httpServer: ReturnType<typeof createServer>;

  beforeAll((done) => {
    httpServer = createServer();
    io = initializeSocket(httpServer);
    
    httpServer.listen(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const port = (httpServer.address() as any).port;
      clientSocket = Client(`http://localhost:${port}`);
      
      io.on('connection', () => {});
      
      clientSocket.on('connect', done);
    });
  });

  afterAll(() => {
    io.close();
    clientSocket.disconnect();
    httpServer.close();
  });

  it('should successfully connect the client', () => {
    expect(clientSocket.connected).toBe(true);
  });

  it('should broadcast kafka-event to connected clients', (done) => {
    const mockEvent = { eventType: 'ContainerSelected', payload: { containerId: 'C123' } };
    
    clientSocket.on('kafka-event', (event) => {
      expect(event).toEqual(mockEvent);
      done();
    });

    // Simulate backend consumer receiving a message and broadcasting
    getIO().emit('kafka-event', mockEvent);
  });
});
