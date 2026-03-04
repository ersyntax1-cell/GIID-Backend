import { Types } from 'mongoose';

import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
} from '@nestjs/common';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { ProductService } from './product.service';
import { ProductFacadeService } from './use-cases/product.facade.service';
import { CreateProductDto } from './dtos/create-product.dto';

@Controller('product')
export class ProductController {
    constructor(
        private readonly productService: ProductService,
        private readonly productFacade: ProductFacadeService,
    ) {}

    @Post()
    async createProduct (
        @Body() body: CreateProductDto,
    ) {
        return await this.productFacade.createProduct(body);
    }

    @Get(':host')
    async getProductByHost (
        @Param('host') host: string
    ) {
        return await this.productService.findByHost(host);
    }

    @Delete(":productId")
    async deleteProduct (
        @Param('productId', ParseObjectIdPipe) productId: Types.ObjectId
    ) {
        return await this.productFacade.deleteProduct(productId);
    }
}