import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTrackingDto } from './dto/create-tracking.dto';

@Injectable()
export class TrackingService {
  constructor(private prisma: PrismaService) {}

  async findByTrackingNumber(trackingNumber: string) {
    // This endpoint is public: anyone holding a tracking number can call it.
    // Select explicitly so internal columns (customer_id, vessel_id) never ship.
    const shipment = await this.prisma.shipment.findUnique({
      where: { shipment_number: trackingNumber },
      select: {
        shipment_number: true,
        origin_port: true,
        destination_port: true,
        status: true,
        eta: true,
        etd: true,
        events: {
          // Newest first, matching the order the client keeps live socket updates in.
          orderBy: { timestamp: 'desc' },
          select: {
            id: true,
            event_type: true,
            location: true,
            timestamp: true,
          },
        },
      },
    });

    if (!shipment) {
      throw new NotFoundException(`Shipment with tracking number ${trackingNumber} not found`);
    }

    return shipment;
  }

  async addEvent(trackingNumber: string, dto: CreateTrackingDto) {
    const shipment = await this.prisma.shipment.findUnique({
      where: { shipment_number: trackingNumber },
      select: { id: true, status: true },
    });

    if (!shipment) {
      throw new NotFoundException(`Shipment with tracking number ${trackingNumber} not found`);
    }

    // The event and the status it implies must land together, or a reader can
    // observe a "Delivered" event on a shipment still marked "In Transit".
    const [event, updated] = await this.prisma.$transaction([
      this.prisma.shipmentEvent.create({
        data: {
          shipment_id: shipment.id,
          event_type: dto.event_type,
          location: dto.location,
        },
        select: { id: true, event_type: true, location: true, timestamp: true },
      }),
      this.prisma.shipment.update({
        where: { id: shipment.id },
        data: { status: dto.status ?? shipment.status },
        select: { status: true },
      }),
    ]);

    return { event, status: updated.status };
  }
}
