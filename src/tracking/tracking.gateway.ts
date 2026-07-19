import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { TrackingService } from './tracking.service';

export interface ShipmentUpdate {
  event: { id: string; event_type: string; location: string; timestamp: Date };
  status: string;
}

@WebSocketGateway({
  cors: {
    origin: '*', // For dev. Should be restricted in prod.
  },
})
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly trackingService: TrackingService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_tracking_room')
  handleJoinRoom(@MessageBody() trackingNumber: string, @ConnectedSocket() client: Socket) {
    client.join(trackingNumber);
    console.log(`Client ${client.id} joined room: ${trackingNumber}`);
    return { event: 'joined', data: trackingNumber };
  }

  @SubscribeMessage('leave_tracking_room')
  handleLeaveRoom(@MessageBody() trackingNumber: string, @ConnectedSocket() client: Socket) {
    client.leave(trackingNumber);
    console.log(`Client ${client.id} left room: ${trackingNumber}`);
    return { event: 'left', data: trackingNumber };
  }

  // Called when an Ops user records a new tracking event.
  broadcastShipmentUpdate(trackingNumber: string, update: ShipmentUpdate) {
    this.server.to(trackingNumber).emit('shipment_updated', update);
  }
}
