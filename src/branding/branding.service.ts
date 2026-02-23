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
import { ProductService } from 'src/product/product.service';
import { CreateBrandingDto } from './dtos/create-branding.dto';
import { BrandingDto } from './dtos/branding.dto';
import {
    Product,
    ProductDocument
} from 'src/product/schemas/product.schema';

@Injectable()
export class BrandingService {
    constructor(
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>,
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
        private readonly productService: ProductService,
    ) { }

    async create(data: CreateBrandingDto) {
        await this.productService.findById(data.productId);

        try {
            const branding = new this.brandingModel(data);
            await branding.save();

            await this.productService.setBranding(data.productId, branding._id);

            return {
                message: 'Branding created successfully',
                brandingId: branding._id,
            };
        } catch (err: any) {
            throw new BadRequestException(err.message);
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

        await this.productService.setBranding(productId, updatedBranding._id);

        return {
            message: 'Branding updated successfully',
            brandingId: updatedBranding._id,
        };
    }

    async delete(brandingId: string) {
        try {
            const branding = await this.brandingModel.findByIdAndDelete(brandingId);
            if (!branding) {
                throw new NotFoundException('Branding not found');
            }
            await this.productService.setBranding(branding.productId, null);
            return {
                message: 'Branding deleted successfully',
            };
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }
}
