import {
    Injectable,
    NotFoundException
} from '@nestjs/common';
import { Model } from 'mongoose';
import {
    Branding,
    BrandingDocument
} from './schemas/branding.schema';
import { InjectModel } from '@nestjs/mongoose';
import { BrandingDto } from './dtos/branding.dto';

@Injectable()
export class BrandingService {
    constructor(
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>
    ) { }

    async create(data: BrandingDto) {
        const branding = await this.brandingModel.create(data);
        return {
            message: 'Branding created successfully',
            brandingId: branding._id
        };
    }

    async edit(
        productId: string,
        data: BrandingDto
    ) {
        const existingBranding = await this.brandingModel.findOne({ productId });
        if (!existingBranding) {
            throw new NotFoundException('Branding not found');
        }
        const branding = await this.brandingModel.findByIdAndUpdate(existingBranding._id, data);
        if (!branding) {
            throw new NotFoundException('Branding not found');
        }
        return {
            message: 'Branding updated successfully',
            brandingId: branding._id
        };
    }

    async getByProductId(productId: string) {
        const branding = await this.brandingModel.findOne({ productId });
        return {
            message: 'Branding retrieved successfully',
            branding
        };
    }
}
