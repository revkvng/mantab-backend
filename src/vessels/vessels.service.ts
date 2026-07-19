import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VesselsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.vessel.findMany({
      orderBy: { vessel_name: 'asc' },
    });
  }
}
