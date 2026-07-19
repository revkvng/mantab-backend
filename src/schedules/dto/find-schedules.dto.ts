import { Type } from 'class-transformer';
import { IsDate, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class FindSchedulesDto {
  @IsOptional()
  @IsString()
  @MaxLength(120)
  origin?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  destination?: string;

  /** Earliest departure to return. Defaults to now, so past voyages are hidden. */
  @IsOptional()
  @Type(() => Date)
  @IsDate()
  departureAfter?: Date;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  limit?: number;
}
