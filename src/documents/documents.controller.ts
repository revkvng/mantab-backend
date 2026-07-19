import { Controller, Post, Get, UseInterceptors, UploadedFile, UseGuards, Request, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { diskStorage } from 'multer';
import { extname } from 'path';
import * as fs from 'fs';

// Ensure uploads directory exists
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

@Controller('documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, file.fieldname + '-' + uniqueSuffix + extname(file.originalname));
      }
    })
  }))
  async uploadFile(
    @UploadedFile() file: Express.Multer.File, 
    @Request() req: any, 
    @Body('shipmentId') shipmentId: string
  ) {
    if (!file) {
      throw new Error('No file uploaded');
    }

    // In a real app, you would serve these via a static route or S3.
    // Here we'll just store the local path or a fake URL.
    const fileUrl = `/uploads/${file.filename}`;
    
    // Default shipmentId if none provided for scaffolding purposes
    const targetShipmentId = shipmentId || '00000000-0000-0000-0000-000000000000';

    const document = await this.documentsService.saveDocumentMetadata(
      targetShipmentId,
      req.user.userId,
      file.originalname,
      fileUrl
    );

    return {
      message: 'File uploaded successfully',
      fileUrl,
      document
    };
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAllForUser(@Request() req: any) {
    return this.documentsService.findAllForUser(req.user.userId);
  }
}
