import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { SchedulesService } from './schedules.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { FindSchedulesDto } from './dto/find-schedules.dto';

@Controller('schedules')
export class SchedulesController {
  constructor(private readonly schedulesService: SchedulesService) {}

  @Get('admin/all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'Operations', 'SuperAdmin')
  findAllAdmin() {
    return this.schedulesService.findAll();
  }

  @Get()
  findAllPublic(@Query() query: FindSchedulesDto) {
    // Public endpoint for the frontend schedule search.
    return this.schedulesService.findUpcoming(query);
  }
}
