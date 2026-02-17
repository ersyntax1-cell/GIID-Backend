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
import { Tooltip, TooltipDocument } from 'src/tooltip/schemas/tooltip.schema';
import { Branding, BrandingDocument } from 'src/branding/schemas/branding.schema';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
        @InjectModel(Tooltip.name) private tooltipModel: Model<TooltipDocument>,
        @InjectModel(Branding.name) private brandingModel: Model<BrandingDocument>,
    ) { }

    async setBranding(
        productId: string,
        brandingId: Types.ObjectId | null,
    ) {
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }
        const res = await this.productModel.updateOne(
            { _id: new Types.ObjectId(productId) },
            { $set: { branding: brandingId } },
        );

        if (res.matchedCount === 0) {
            throw new NotFoundException(`Product not found: ${productId}`);
        }
    }

    async createProduct(
        name: string,
        host: string
    ) {
        const exists = await this.productModel.findOne({ host });
        if (exists) {
            throw new BadRequestException('Already exists');
        }

        const product = await this.productModel.create({
            name,
            host,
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
        const product = await this.productModel.findOne({ host }).populate('branding');
        if (!product) throw new NotFoundException();
        return {
            message: 'Product retrieved successfully',
            productId: product._id,
            branding: product.branding,
        };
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

    async updateProduct(
        tooltipId: Types.ObjectId,
        productId: Types.ObjectId
    ) {
        await this.productModel.updateOne(
            { _id: productId },
            {
                $addToSet: {
                    tooltips: new Types.ObjectId(tooltipId)
                }
            }
        )
    }
    async deleteTooltip(
        productId: Types.ObjectId,
        tooltipId: Types.ObjectId
    ) {
        await this.productModel.updateMany(
            { _id: productId },
            { $pull: { tooltips: tooltipId } }
        )
    }
}