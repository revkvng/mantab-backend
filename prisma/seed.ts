import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'Admin' },
    update: {},
    create: { name: 'Admin' },
  });

  const opsRole = await prisma.role.upsert({
    where: { name: 'Operations' },
    update: {},
    create: { name: 'Operations' },
  });

  const customerRole = await prisma.role.upsert({
    where: { name: 'Customer' },
    update: {},
    create: { name: 'Customer' },
  });

  // Create Admin
  const admin = await prisma.user.upsert({
    where: { email: 'admin@mantab.com' },
    update: { role_id: adminRole.id },
    create: {
      email: 'admin@mantab.com',
      password_hash: hashedPassword,
      first_name: 'System',
      last_name: 'Admin',
      role_id: adminRole.id,
    },
  });

  // Create Operations
  const ops = await prisma.user.upsert({
    where: { email: 'ops@mantab.com' },
    update: { role_id: opsRole.id },
    create: {
      email: 'ops@mantab.com',
      password_hash: hashedPassword,
      first_name: 'Operations',
      last_name: 'Manager',
      role_id: opsRole.id,
    },
  });

  // Create Customer
  const customer = await prisma.user.upsert({
    where: { email: 'customer@mantab.com' },
    update: { role_id: customerRole.id },
    create: {
      email: 'customer@mantab.com',
      password_hash: hashedPassword,
      first_name: 'Test',
      last_name: 'Customer',
      role_id: customerRole.id,
    },
  });

  // Create a Vessel
  let vessel = await prisma.vessel.findFirst({ where: { imo_number: 'IMO9245678' } });
  if (!vessel) {
    vessel = await prisma.vessel.create({
      data: { vessel_name: 'MV Pacific Horizon', imo_number: 'IMO9245678', capacity: 8500 },
    });
  }

  // Create a trackable shipment. SHP123 is the number the tracking page suggests.
  const shipment = await prisma.shipment.upsert({
    where: { shipment_number: 'SHP123' },
    update: {},
    create: {
      shipment_number: 'SHP123',
      customer_id: customer.id,
      origin_port: 'Oakland, CA',
      destination_port: 'Honolulu, HI',
      vessel_id: vessel.id,
      status: 'In Transit',
      etd: new Date('2026-07-02T08:00:00Z'),
      eta: new Date('2026-07-14T16:00:00Z'),
    },
  });

  const existingEvents = await prisma.shipmentEvent.count({
    where: { shipment_id: shipment.id },
  });

  if (existingEvents === 0) {
    await prisma.shipmentEvent.createMany({
      data: [
        { shipment_id: shipment.id, event_type: 'Booking Confirmed', location: 'Oakland, CA', timestamp: new Date('2026-06-28T10:15:00Z') },
        { shipment_id: shipment.id, event_type: 'Gate In', location: 'Oakland, CA', timestamp: new Date('2026-07-01T14:40:00Z') },
        { shipment_id: shipment.id, event_type: 'Loaded on Vessel', location: 'Oakland, CA', timestamp: new Date('2026-07-02T06:20:00Z') },
        { shipment_id: shipment.id, event_type: 'Vessel Departed', location: 'Oakland, CA', timestamp: new Date('2026-07-02T08:00:00Z') },
      ],
    });
  }

  // Sailing schedules. Dates are relative to seed time so the public page
  // (which lists upcoming departures only) always has something to show. The
  // first voyage is deliberately in the past to exercise that filter.
  const DAY = 24 * 60 * 60 * 1000;
  const now = Date.now();
  const voyages = [
    { origin_port: 'Oakland, CA', destination_port: 'Honolulu, HI', depart: -10, arrive: -3 },
    { origin_port: 'Oakland, CA', destination_port: 'Honolulu, HI', depart: 5, arrive: 12 },
    { origin_port: 'Long Beach, CA', destination_port: 'Yokohama, JP', depart: 12, arrive: 26 },
    { origin_port: 'Seattle, WA', destination_port: 'Busan, KR', depart: 20, arrive: 35 },
    { origin_port: 'Oakland, CA', destination_port: 'Shanghai, CN', depart: 33, arrive: 50 },
  ];

  // Schedule has no natural unique key, so re-seed only when this vessel has none.
  const existingSchedules = await prisma.schedule.count({ where: { vessel_id: vessel.id } });
  if (existingSchedules === 0) {
    await prisma.schedule.createMany({
      data: voyages.map((voyage) => ({
        vessel_id: vessel.id,
        origin_port: voyage.origin_port,
        destination_port: voyage.destination_port,
        departure_date: new Date(now + voyage.depart * DAY),
        arrival_date: new Date(now + voyage.arrive * DAY),
      })),
    });
  }

  const scheduleCount = await prisma.schedule.count();
  console.log({ admin, ops, customer, vessel, shipment, scheduleCount });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
