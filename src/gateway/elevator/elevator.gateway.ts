import { WebSocketGateway, WebSocketServer, OnGatewayInit } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ElevatorGateway implements OnGatewayInit {
  @WebSocketServer()
  server: Server;

  afterInit(server: any) {
    console.log('WebSocket Gateway initialized.');
  }

  // Ahora envía un array con el estado de todos los ascensores
  sendElevatorsStatus(statuses: any[]) {
    if (this.server) {
      this.server.emit('elevatorsStatus', statuses);
    }
  }

  // Helper para actualizar el estado de un solo ascensor
  sendElevatorStatusUpdate(status: any) {
    if (this.server) {
      this.server.emit('elevatorStatusUpdate', status);
    }
  }
}
