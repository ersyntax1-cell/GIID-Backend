import {
    BadRequestException,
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
import { ProductService } from 'src/product/product.service';
import { Types } from 'mongoose';

@Injectable()
export class BrandingService {
    constructor(
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>,
        private readonly productService: ProductService,
    ) { }

    async create(data: BrandingDto) {
        try {
            await this.productService.findById(data.productId);
            const branding = await this.brandingModel.create(data);
            try {
                await this.productService.setBranding(data.productId, new Types.ObjectId(branding._id));
            } catch (e) {
                await this.brandingModel.deleteOne({ _id: branding._id });
                throw e;
            }

            return {
                message: 'Branding created successfully',
                branding,
            };
        } catch (e: any) {
            if (e?.code === 11000) {
                throw new BadRequestException('Branding already exists for this product');
            }
            throw e;
        }
    }

    async edit(
        productId: string,
        data: BrandingDto
    ) {
        const existingBranding = await this.brandingModel.findOne({ productId });
        if (!existingBranding) {
            throw new NotFoundException('Branding not found');
        }
        const branding = await this.brandingModel.findByIdAndUpdate(
            existingBranding._id,
            { ...data, productId },
            { new: true }
        );
        if (!branding) {
            throw new NotFoundException('Branding not found');
        }
        await this.productService.setBranding(productId, new Types.ObjectId(branding._id));
        return {
            message: 'Branding updated successfully',
            brandingId: branding._id,
        };
    }

    async getByProductId(productId: string) {
        const branding = await this.brandingModel.findOne({ productId });
        return {
            message: 'Branding retrieved successfully',
            branding
        };
    }

    async remove(productId: string) {
        const branding = await this.brandingModel.findOneAndDelete({ productId });
        if (!branding) {
            throw new NotFoundException('Branding not found');
        }
        await this.productService.setBranding(productId, null);
        return {
            message: 'Branding successfully removed.',
        };
    }
}
