import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { QuoteStatus, calculateQuoteAmount } from './quote-pricing';

@Injectable()
export class QuotesService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: string) {
    return this.prisma.quote.findMany({
      where: { customer_id: userId },
      orderBy: { created_at: 'desc' },
    });
  }

  findAll() {
    return this.prisma.quote.findMany({
      orderBy: { created_at: 'desc' },
    });
  }

  create(createQuoteDto: CreateQuoteDto, userId: string) {
    return this.prisma.quote.create({
      data: {
        customer_id: userId,
        status: 'Pending',
        // Never trust a client-supplied price.
        amount: calculateQuoteAmount(createQuoteDto),
        currency: 'USD',
        origin: createQuoteDto.origin,
        destination: createQuoteDto.destination,
        weight_kg: createQuoteDto.weight,
        dimensions: createQuoteDto.dimensions,
        container_type: createQuoteDto.containerType,
        insurance: createQuoteDto.insurance,
        customs_clearance: createQuoteDto.customsClearance,
        door_to_door: createQuoteDto.doorToDoor,
      },
    });
  }

  async updateStatus(id: string, status: QuoteStatus) {
    const quote = await this.prisma.quote.findUnique({ where: { id } });
    if (!quote) throw new NotFoundException('Quote not found');

    return this.prisma.quote.update({
      where: { id },
      data: { status },
    });
  }
}
