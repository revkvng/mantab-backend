import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ShipmentsService {
  constructor(private prisma: PrismaService) {}

  findAllForUser(userId: string) {
    return this.prisma.shipment.findMany({
      where: { customer_id: userId },
      orderBy: { id: 'desc' },
    });
  }
}
