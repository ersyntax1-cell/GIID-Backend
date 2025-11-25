import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadService {

    async saveFile (
        file: Express.Multer.File
    ) {
        return {
            url: `/uploads/${file.filename}`
        };
    }
}
