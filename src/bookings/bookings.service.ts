import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: string) {
    // In a real app with proper relations, we'd filter by user.
    // Right now, Quote is not related to Booking in schema.
    return this.prisma.booking.findMany({
      orderBy: { id: 'desc' },
    });
  }

  findAll() {
    return this.prisma.booking.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async convertQuoteToBooking(quoteId: string) {
    const quote = await this.prisma.quote.findUnique({ where: { id: quoteId } });
    if (!quote) throw new NotFoundException('Quote not found');
    if (quote.status !== 'Approved') throw new Error('Quote must be Approved to convert to booking');

    const booking = await this.prisma.booking.create({
      data: {
        quote_id: quote.id,
        status: 'Confirmed',
      },
    });

    // Update quote status
    await this.prisma.quote.update({
      where: { id: quote.id },
      data: { status: 'Converted' },
    });

    return booking;
  }
}
