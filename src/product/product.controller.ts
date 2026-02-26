import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    UseGuards
} from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductFacadeService } from './facades/product.facade.service';
import { CreateProductDto } from './dtos/create-product.dto';
import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';
import { Types } from 'mongoose';
// import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('product')
// @UseGuards(JwtAuthGuard)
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