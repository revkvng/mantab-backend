import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { FindSchedulesDto } from './dto/find-schedules.dto';

const DEFAULT_LIMIT = 50;

@Injectable()
export class SchedulesService {
  constructor(private prisma: PrismaService) {}

  /** Public sailing schedule: upcoming departures only, optionally filtered by route. */
  findUpcoming(query: FindSchedulesDto) {
    const where: Prisma.ScheduleWhereInput = {
      departure_date: { gte: query.departureAfter ?? new Date() },
    };

    if (query.origin) {
      where.origin_port = { contains: query.origin, mode: 'insensitive' };
    }
    if (query.destination) {
      where.destination_port = { contains: query.destination, mode: 'insensitive' };
    }

    return this.prisma.schedule.findMany({
      where,
      orderBy: { departure_date: 'asc' },
      take: query.limit ?? DEFAULT_LIMIT,
      include: { vessel: true },
    });
  }

  /** Admin view: every voyage, including ones that have already sailed. */
  findAll() {
    return this.prisma.schedule.findMany({
      orderBy: { departure_date: 'asc' },
      include: { vessel: true },
    });
  }
}
