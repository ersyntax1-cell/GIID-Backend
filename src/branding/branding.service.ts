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
        productId: string,
        data: BrandingDto
    ) {
        const branding = await this.brandingModel.findOne({ productId });
        if (!branding) {
            throw new NotFoundException('Branding not found');
        }
        const updatedBranding = await this.brandingModel.findByIdAndUpdate(
            branding._id,
            { ...data, productId },
            { new: true }
        );
        if (!updatedBranding) {
            throw new NotFoundException('Branding not found');
        }
        return updatedBranding;
    }

    async delete(brandingId: string) {
        const branding = await this.brandingModel.findByIdAndDelete(brandingId);
        if (!branding) {
            throw new NotFoundException('Branding not found');
        }
        return branding;
    }

    async deleteIfExists(brandingId: Types.ObjectId | string) {
        if (!Types.ObjectId.isValid(brandingId)) {
            return null;
        }
        return await this.brandingModel.findByIdAndDelete(brandingId);
    }
}
