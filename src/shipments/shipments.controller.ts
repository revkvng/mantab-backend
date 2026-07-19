import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { ShipmentsService } from './shipments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('shipments')
@UseGuards(JwtAuthGuard)
export class ShipmentsController {
  constructor(private readonly shipmentsService: ShipmentsService) {}

  @Get()
  findAllForUser(@Request() req: any) {
    return this.shipmentsService.findAllForUser(req.user.userId);
  }
}
