import { Module } from '@nestjs/common';
import { SupportGateway } from './support.gateway';
import { ChatbotService } from './chatbot.service';

@Module({
  providers: [SupportGateway, ChatbotService],
})
export class SupportModule {}
