import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { SHIPMENT_STATUSES } from '../shipment-status';
import type { ShipmentStatus } from '../shipment-status';

export class CreateTrackingDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  event_type!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  location!: string;

  /**
   * Optionally advance the shipment's overall status alongside the event.
   * Omit to leave the current status untouched.
   */
  @IsOptional()
  @IsIn(SHIPMENT_STATUSES)
  status?: ShipmentStatus;
}
