import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InvoicesService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: string) {
    // In a real app with proper relations, we'd filter by user via shipment.
    // Right now, Shipment is not related to Invoice in schema.
    return this.prisma.invoice.findMany({
      orderBy: { due_date: 'asc' },
    });
  }
}
