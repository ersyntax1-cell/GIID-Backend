import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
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
                message: "A product with this domain is already exists."
            }
        }

        const newProduct = new this.productModel({ domain });
        newProduct.save();
        return {
            message: "The domain has been saved"
        }
    }

    async findByDomain(
        domain: string
    ) {
        return await this.productModel.findOne({ domain });
    }
}
