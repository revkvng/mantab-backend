import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatbotService } from './chatbot.service';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/support'
})
export class SupportGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  constructor(private readonly chatbotService: ChatbotService) {}

  handleConnection(client: Socket) {
    console.log(`Support client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Support client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_room')
  handleJoinRoom(@MessageBody() roomId: string, @ConnectedSocket() client: Socket) {
    client.join(roomId);
    console.log(`Client ${client.id} joined support room: ${roomId}`);
    return { event: 'joined', data: roomId };
  }

  @SubscribeMessage('send_message')
  async handleMessage(@MessageBody() payload: { roomId: string, message: string, sender: string, role: string }, @ConnectedSocket() client: Socket) {
    const messagePayload = {
      id: Date.now().toString(),
      text: payload.message,
      sender: payload.sender,
      role: payload.role,
      timestamp: new Date().toISOString()
    };
    
    this.server.to(payload.roomId).emit('receive_message', messagePayload);

    // If a Customer sends a message, have the AI bot respond automatically
    // In a real app, you might check if an Admin is in the room first before auto-responding.
    if (payload.role === 'Customer') {
      setTimeout(async () => {
        const aiResponseText = await this.chatbotService.generateResponse(payload.message);
        const aiPayload = {
          id: (Date.now() + 1).toString(),
          text: aiResponseText,
          sender: 'Customer Support',
          role: 'Bot',
          timestamp: new Date().toISOString()
        };
        this.server.to(payload.roomId).emit('receive_message', aiPayload);
      }, 1000); // 1-second delay for realism
    }
  }
}
