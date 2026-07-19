import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { TrackingService } from './tracking.service';
import { TrackingGateway } from './tracking.gateway';
import { CreateTrackingDto } from './dto/create-tracking.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tracking')
export class TrackingController {
  constructor(
    private readonly trackingService: TrackingService,
    private readonly trackingGateway: TrackingGateway,
  ) {}

  @Get(':trackingNumber')
  findByTrackingNumber(@Param('trackingNumber') trackingNumber: string) {
    return this.trackingService.findByTrackingNumber(trackingNumber);
  }

  @Post(':trackingNumber/events')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'Operations', 'SuperAdmin')
  async addEvent(
    @Param('trackingNumber') trackingNumber: string,
    @Body() dto: CreateTrackingDto,
  ) {
    const update = await this.trackingService.addEvent(trackingNumber, dto);
    this.trackingGateway.broadcastShipmentUpdate(trackingNumber, update);
    return update;
  }
}
