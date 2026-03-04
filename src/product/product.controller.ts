import { Types } from 'mongoose';

import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
} from '@nestjs/common';

import {
    ApiOperation,
    ApiTags,
    ApiParam,
    ApiResponse
} from '@nestjs/swagger';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { ProductService } from './product.service';
import { ProductFacadeService } from './use-cases/product.facade.service';

import { CreateProductDto } from './dtos/create-product.dto';

@Controller('product')
@ApiTags('Product')
export class ProductController {
    constructor(
        private readonly productService: ProductService,
        private readonly productFacade: ProductFacadeService,
    ) { }

    @Post()
    @ApiOperation({ summary: 'Create a new product' })
    @ApiResponse({ status: 201, description: 'Product created successfully' })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async createProduct(
        @Body() body: CreateProductDto,
    ) {
        return await this.productFacade.createProduct(body);
    }

    @Get(':host')
    @ApiOperation({ summary: 'Get a product by host', description: 'Get a product by host' })
    @ApiResponse({ status: 404, description: 'Product not found' })
    @ApiParam({ name: 'host', description: 'The host of the product' })
    @ApiResponse({ status: 200, description: 'Product found successfully' })
    async getProductByHost(
        @Param('host') host: string
    ) {
        return await this.productService.findByHost(host);
    }

    @Delete(":productId")
    @ApiOperation({ summary: 'Delete a product by product id' })
    @ApiResponse({ status: 200, description: 'Product deleted successfully' })
    @ApiResponse({ status: 404, description: 'Product not found' })
    async deleteProduct(
        @Param('productId', ParseObjectIdPipe) productId: Types.ObjectId
    ) {
        return await this.productFacade.deleteProduct(productId);
    }
}