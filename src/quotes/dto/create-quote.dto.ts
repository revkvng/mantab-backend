import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CONTAINER_TYPES } from '../quote-pricing';
import type { ContainerType } from '../quote-pricing';

// `amount`, `currency` and `customer_id` are deliberately absent. The price is
// derived server-side (see quote-pricing.ts) and the customer is taken from the
// JWT, so neither can be set by the caller.
export class CreateQuoteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  origin!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  destination!: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(1_000_000)
  weight!: number;

  @IsString()
  @MaxLength(100)
  dimensions!: string;

  @IsIn(CONTAINER_TYPES)
  containerType!: ContainerType;

  @IsBoolean()
  insurance!: boolean;

  @IsBoolean()
  customsClearance!: boolean;

  @IsBoolean()
  doorToDoor!: boolean;
}
