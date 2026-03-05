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
import { ProductMessageResponseDto } from './dtos/product-message-response.dto';
import { ProductByHostResponseDto } from './dtos/product-by-host-response.dto';

@Controller('product')
@ApiTags('Product')
export class ProductController {
    constructor(
        private readonly productService: ProductService,
        private readonly productFacade: ProductFacadeService,
    ) { }

    @Post()
    @ApiOperation({ summary: 'Create a new product' })
    @ApiResponse({ status: 201, description: 'Product created successfully', type: ProductMessageResponseDto })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async createProduct(
        @Body() body: CreateProductDto,
    ) {
        return await this.productFacade.createProduct(body);
    }

    @Get(':host')
    @ApiOperation({ summary: 'Get a product by host', description: 'Get a product by host' })
    @ApiParam({
        name: 'host',
        description: 'Product host (domain or URL)',
        schema: { type: 'string', example: 'https://example.com' },
    })
    @ApiResponse({ status: 200, description: 'Product found successfully', type: ProductByHostResponseDto })
    @ApiResponse({ status: 404, description: 'Product not found' })
    async getProductByHost(
        @Param('host') host: string
    ) {
        return await this.productService.findByHost(host);
    }

    @Delete(":productId")
    @ApiOperation({ summary: 'Delete a product by product id' })
    @ApiParam({
        name: 'productId',
        description: 'MongoDB ObjectId of the product',
        schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
    })
    @ApiResponse({ status: 200, description: 'Product deleted successfully', type: ProductMessageResponseDto })
    @ApiResponse({ status: 404, description: 'Product not found' })
    async deleteProduct(
        @Param('productId', ParseObjectIdPipe) productId: Types.ObjectId
    ) {
        return await this.productFacade.deleteProduct(productId);
    }
}