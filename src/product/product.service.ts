import {
    BadRequestException,
    Injectable,
    NotFoundException
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';

import {
    Model,
    Types
} from 'mongoose';

import {
    Product,
    ProductDocument
} from './schemas/product.schema';

import { CreateProductDto } from './dtos/create-product.dto';
import { Branding } from 'src/branding/schemas/branding.schema';
import { BrandingDocument } from 'src/branding/schemas/branding.schema';
import { Tooltip } from 'src/tooltip/schemas/tooltip.schema';
import { TooltipDocument } from 'src/tooltip/schemas/tooltip.schema';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>,
        @InjectModel(Tooltip.name) private tooltipModel: Model<TooltipDocument>,
    ) { }

    async create(data: CreateProductDto) {
        const exists = await this.productModel.findOne({ host: data.host });
        if (exists) {
            throw new BadRequestException('Already exists');
        }

        const product = new this.productModel({
            name: data.name,
            host: data.host,
            tooltips: [],
            branding: null,
        });
        await product.save();

        return {
            message: "Product created successfully",
            productId: product._id,
        };
    }

    async findByHost(host: string) {
        try {
            const product = await this.productModel.findOne({ host }).populate('branding');
            if (!product) throw new NotFoundException('Product not found.');
            return {
                message: 'Product retrieved successfully',
                productId: product._id,
                branding: product.branding,
            };
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    async findById(
        productId: string
    ) {
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }
        const product = await this.productModel.findById(productId);
        if (!product) throw new NotFoundException('Product not found.');
        return product;
    }

    async delete (
        productId: string
    ) {
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }
        const product = await this.productModel.findByIdAndDelete(productId);
        if (!product) throw new NotFoundException('Product not found.');

        const brandingId = product.branding;
        await this.brandingModel.findByIdAndDelete(brandingId);
        await this.tooltipModel.deleteMany({ productId });

        return {
            message: 'Product deleted successfully',
        };
    }

    async setBranding(
        productId: Types.ObjectId | string,
        brandingId: Types.ObjectId | null,
    ) {
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }

        try {
            const res = await this.productModel.updateOne(
                { _id: productId },
                { $set: { branding: brandingId } },
            );
            if (!res.matchedCount) {
                throw new NotFoundException('Product not found.');
            }
        } catch (error: any) {
            throw new BadRequestException(error.message);
        }
    }

    async setTooltip(
        tooltipId: Types.ObjectId,
        productId: Types.ObjectId
    ) {
        if (
            !Types.ObjectId.isValid(productId) ||
            !Types.ObjectId.isValid(tooltipId)
        ) {
            throw new BadRequestException('Invalid productId or tooltipId');
        }

        await this.productModel.updateOne(
            { _id: productId },
            {
                $addToSet: {
                    tooltips: tooltipId
                }
            }
        )
    }

    async removeTooltip(
        productId: Types.ObjectId,
        tooltipId: Types.ObjectId
    ) {
        if (
            !Types.ObjectId.isValid(productId) ||
            !Types.ObjectId.isValid(tooltipId)
        ) {
            throw new BadRequestException('Invalid productId or tooltipId');
        }

        await this.productModel.updateOne(
            { _id: productId },
            { $pull: { tooltips: tooltipId } }
        )
    }
}