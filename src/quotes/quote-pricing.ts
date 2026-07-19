export const CONTAINER_TYPES = [
  'Standard 20ft',
  'Standard 40ft',
  'Refrigerated 40ft',
] as const;

export type ContainerType = (typeof CONTAINER_TYPES)[number];

export const QUOTE_STATUSES = ['Pending', 'Approved', 'Rejected'] as const;
export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

const CONTAINER_BASE_RATE: Record<ContainerType, number> = {
  'Standard 20ft': 500,
  'Standard 40ft': 1000,
  'Refrigerated 40ft': 1000,
};

const INSURANCE_FEE = 100;
const CUSTOMS_CLEARANCE_FEE = 200;
const DOOR_TO_DOOR_FEE = 300;
const RATE_PER_KG = 0.1;

export interface QuotePricingInput {
  containerType: ContainerType;
  weight: number;
  insurance: boolean;
  customsClearance: boolean;
  doorToDoor: boolean;
}

/**
 * The single source of truth for quote pricing. The browser may show an
 * estimate, but only the amount computed here is ever persisted or billed.
 */
export function calculateQuoteAmount(input: QuotePricingInput): number {
  const total =
    CONTAINER_BASE_RATE[input.containerType] +
    (input.insurance ? INSURANCE_FEE : 0) +
    (input.customsClearance ? CUSTOMS_CLEARANCE_FEE : 0) +
    (input.doorToDoor ? DOOR_TO_DOOR_FEE : 0) +
    input.weight * RATE_PER_KG;

  // Currency amounts are stored to the cent; float math leaves dust otherwise.
  return Math.round(total * 100) / 100;
}
