import {
    BadRequestException,
    Injectable,
    NotFoundException
} from '@nestjs/common';

import { Model, Types } from 'mongoose';

import {
    Branding,
    BrandingDocument
} from './schemas/branding.schema';

import { InjectModel } from '@nestjs/mongoose';
import { CreateBrandingDto } from './dtos/create-branding.dto';
import { BrandingDto } from './dtos/branding.dto';

@Injectable()
export class BrandingService {
    constructor(
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>,
    ) { }

    async create(data: CreateBrandingDto) {
        try {
            const branding = new this.brandingModel(data);
            await branding.save();
            return branding;
        } catch (err: any) {
            if (err?.code === 11000) {
                throw new BadRequestException('Branding already exists for this product');
            }
            throw err;
        }
    }

    async edit(
        productId: Types.ObjectId,
        data: BrandingDto
    ) {
        const branding = await this.brandingModel.findOne({ productId });
        if (!branding) {
            return null;
        }

        const updatedBranding = await this.brandingModel.findByIdAndUpdate(
            branding._id,
            data,
            { new: true }
        );

        return updatedBranding;
    }

    async delete(productId: Types.ObjectId) {
        const branding = await this.brandingModel.findOneAndDelete({ productId });
        if (!branding) {
            return null;
        }
        return {
            message: 'Branding deleted successfully',
        };
    }

    async deleteIfExists(brandingId: Types.ObjectId) {
        return await this.brandingModel.findByIdAndDelete(brandingId);
    }
}
