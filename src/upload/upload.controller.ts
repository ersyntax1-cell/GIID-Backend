import {
    Controller,
    Post,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UploadService } from './upload.service';
import { randomUUID } from 'crypto';

@Controller('upload')
export class UploadController {
    constructor(
        private readonly uploadService: UploadService
    ) { }

    @Post('image')
    @UseInterceptors(FileInterceptor('file', {
        storage: diskStorage({
            destination: './uploads',
            filename: (req, file, cb) => {
                const uniqueSuffix = randomUUID();
                const ext = extname(file.originalname).toLowerCase();
                cb(null, `${uniqueSuffix}${ext}`);
            },
        }),
        limits: { fileSize: 5 * 1024 * 1024 },
        fileFilter: (req, file, cb) => {
            const allowedExtensions = ['.png', '.jpg', '.jpeg', '.gif'];
            const ext = extname(file.originalname).toLowerCase();
            if (!allowedExtensions.includes(ext)) {
                return cb(new Error('Unsupported file format'), false);
            }
            cb(null, true);
        }
    }))
    async uploadImage(@UploadedFile() file: Express.Multer.File) {
        return this.uploadService.saveFile(file);
    }
}
