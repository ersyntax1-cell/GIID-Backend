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
} from './schema/product.schema';

@Injectable()
export class ProductService {
    constructor(
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    ) { }

    async createProduct(name: string) {
        const exists = await this.productModel.findOne({ name });
        if (exists) {
          throw new BadRequestException('Already exists');
        }
      
        const product = await this.productModel.create({
          name,
          tooltips: [],
        });
      
        return {
            message: "Product created successfully",
            productId: product._id,
        };
      }
      

    async findByName(
        name: string
    ) {
        return await this.productModel.findOne({ name }).populate('tooltips');
    }

    async findById(
        productId: string
    ) {
        const product = await this.productModel.findById(productId);
        if (!product) throw new NotFoundException('Product not found.');
        return {
            productId: product._id,
        };
    } 1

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