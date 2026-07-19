import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private prisma: PrismaService) {}

  async saveDocumentMetadata(shipmentId: string, uploaderId: string, fileName: string, fileUrl: string) {
    return this.prisma.document.create({
      data: {
        shipment_id: shipmentId,
        type: 'Other',
        file_url: fileUrl,
      },
    });
  }

  findAllForUser(userId: string) {
    return this.prisma.document.findMany({
      where: {
        shipment: {
          customer_id: userId
        }
      },
      include: {
        shipment: true
      },
      orderBy: { id: 'desc' }
    });
  }
}
