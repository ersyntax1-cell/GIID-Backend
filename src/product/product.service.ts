import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

import {
    Model,
    Types
} from 'mongoose';

import {
    Product,
    ProductDocument
} from './schema/product.schema';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    ) { }

    async createProduct(
        name: string
    ) {
        const product = await this.findByName(name);
        if (product) {
            return {
                message: "A product with this name is already exists.",
                productId: product._id,
            }
        }

        const newProduct = new this.productModel({ name });
        await newProduct.save();
        const productId = newProduct._id
        return {
            message: "The name has been saved",
            productId
        }
    }

    async findByName(
        name: string
    ) {
        return await this.productModel.findOne({ name }).populate('tooltips');
    }

    async updateProduct(
        toolTipId: Types.ObjectId,
        productId: Types.ObjectId
    ) {
        await this.productModel.updateOne(
            { _id: productId },
            {
                $addToSet: {
                    tooltips: new Types.ObjectId(toolTipId)
                }
            }
        )
    }
    async deleteTooltip(
        productId: Types.ObjectId,
        toolTipId: Types.ObjectId
    ) {
        await this.productModel.updateMany(
            { _id: productId },
            { $pull: { tooltips: toolTipId } }
        )
    }
}