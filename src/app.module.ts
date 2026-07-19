import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ShipmentsModule } from './shipments/shipments.module';
import { TrackingModule } from './tracking/tracking.module';
import { SchedulesModule } from './schedules/schedules.module';
import { QuotesModule } from './quotes/quotes.module';
import { BookingsModule } from './bookings/bookings.module';
import { InvoicesModule } from './invoices/invoices.module';
import { NotificationsModule } from './notifications/notifications.module';
import { PrismaModule } from './prisma/prisma.module';
import { SupportModule } from './support/support.module';
import { DocumentsModule } from './documents/documents.module';
import { VesselsModule } from './vessels/vessels.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads/',
    }),
    AuthModule, 
    ShipmentsModule, 
    TrackingModule, 
    SchedulesModule, 
    QuotesModule, 
    BookingsModule, 
    InvoicesModule, 
    NotificationsModule, 
    PrismaModule, 
    SupportModule,
    DocumentsModule,
    VesselsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
