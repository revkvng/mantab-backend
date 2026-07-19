import { IsIn } from 'class-validator';
import { QUOTE_STATUSES } from '../quote-pricing';
import type { QuoteStatus } from '../quote-pricing';

export class UpdateQuoteStatusDto {
  @IsIn(QUOTE_STATUSES)
  status!: QuoteStatus;
}
