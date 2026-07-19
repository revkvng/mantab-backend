import { Controller, Get, Post, Param, UseGuards, Request } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  findAllForUser(@Request() req: any) {
    return this.bookingsService.findAllForUser(req.user.userId);
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'Operations', 'SuperAdmin')
  findAll() {
    return this.bookingsService.findAll();
  }

  @Post(':quoteId/convert')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'Operations', 'SuperAdmin')
  convertQuoteToBooking(@Param('quoteId') quoteId: string) {
    return this.bookingsService.convertQuoteToBooking(quoteId);
  }
}
