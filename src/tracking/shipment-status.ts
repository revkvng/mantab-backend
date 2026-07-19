export const SHIPMENT_STATUSES = [
  'Booked',
  'In Transit',
  'Arrived',
  'Delayed',
  'Delivered',
] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUSES)[number];
