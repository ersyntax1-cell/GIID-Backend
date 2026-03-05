import {
    Controller,
    Post,
    UploadedFile,
    UseInterceptors
} from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { UploadService } from './upload.service';
import { randomUUID } from 'crypto';

@ApiTags('Upload')
@Controller('upload')
export class UploadController {
    constructor(
        private readonly uploadService: UploadService
    ) { }

    @Post('image')
    @ApiOperation({ summary: 'Upload an image file' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary', description: 'Image file (PNG, JPG, JPEG, GIF, max 5MB)' },
            },
        },
    })
    @ApiResponse({ status: 201, description: 'File uploaded successfully; returns file path/URL' })
    @ApiResponse({ status: 400, description: 'Unsupported file format or validation error' })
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
