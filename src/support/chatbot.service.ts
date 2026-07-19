import { Injectable } from '@nestjs/common';

@Injectable()
export class ChatbotService {
  /**
   * Simulates an AI chatbot response based on user input.
   * In the future, this can be swapped with OpenAI API.
   */
  async generateResponse(message: string): Promise<string> {
    const msg = message.toLowerCase();

    // Simulated parsing logic
    if (msg.includes('track') || msg.includes('status')) {
      return "I can help you track your shipment! Please provide your tracking number (e.g., SHP123).";
    }

    if (msg.includes('quote') || msg.includes('price') || msg.includes('cost')) {
      return "You can get an instant estimate using our Quote Wizard on the homepage, or you can provide me with the origin, destination, and weight here.";
    }

    if (msg.includes('book') || msg.includes('schedule')) {
      return "To book a shipment, please navigate to your Approved Quotes and click 'Convert to Booking', or let me know if you need help with a new quote.";
    }

    if (msg.includes('human') || msg.includes('agent') || msg.includes('operator')) {
      return "I've alerted our Operations team. A human representative will join this chat shortly to assist you further.";
    }

    // Default fallback
    return "Thank you for reaching out to Maritime Logistics Support. I am an AI assistant. How can I help you today? (Try asking about tracking, quotes, or bookings!)";
  }
}
