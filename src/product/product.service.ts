import { Injectable } from '@nestjs/common';
import { Model, Types } from 'mongoose';
import { Product, ProductDocument } from './schema/product.schema';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    ) { }

    async createProduct(
        domain: string
    ) {
        const product = await this.findByDomain(domain);
        if (product) {
            return {
                message: "A product with this domain is already exists.",
                productId: product._id,
            }
        }

        const newProduct = new this.productModel({ domain });
        await newProduct.save();
        const productId = newProduct._id
        return {
            message: "The domain has been saved",
            productId
        }
    }

    async findByDomain(
        domain: string
    ) {
        return await this.productModel.findOne({ domain }).populate('tooltips');
    }

    async updateProduct(toolTipId: Types.ObjectId, productId: Types.ObjectId) {
        await this.productModel.updateOne({ _id: productId }, {
            $addToSet: {
                tooltips: new Types.ObjectId(toolTipId)
            }
        })
    }
}

// /file/script.js