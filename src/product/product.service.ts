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

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    ) { }

    async create(data: CreateProductDto) {
        const exists = await this.productModel.findOne({ host: data.host });
        if (exists) {
            throw new BadRequestException('Already exists');
        }

        const product = new this.productModel(data);
        await product.save();

        return {
            productId: product._id as Types.ObjectId,
        };
    }

    async findByHost(host: string) {
        const product = await this.productModel.findOne({ host }).populate('branding');
        if (!product) throw new NotFoundException('Product not found.');
        return {
            message: 'Product retrieved successfully',
            productId: product._id,
            branding: product.branding,
        };
    }

    async findById(
        productId: Types.ObjectId
    ) {
        const product = await this.productModel.findById(productId);
        if (!product) throw new NotFoundException('Product not found.');
        return product;
    }

    async delete (
        productId: Types.ObjectId
    ) {
        const product = await this.productModel.findByIdAndDelete(productId);
        if (!product) throw new NotFoundException('Product not found.');

        return {
            message: 'Product deleted successfully',
        };
    }

    async setBranding(
        productId: Types.ObjectId,
        brandingId: Types.ObjectId | null,
    ) {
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
        await this.productModel.updateOne(
            { _id: productId },
            { $pull: { tooltips: tooltipId } }
        )
    }
}