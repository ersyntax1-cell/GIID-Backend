import {
    Controller,
    Get,
    Param,
    Post,
    UseGuards
} from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
// @UseGuards(JwtAuthGuard)
export class ProductController {
    constructor(
        private readonly productService: ProductService
    ) {}

    @Post(':domain')
    async createProduct (
        @Param('domain') domain: string
    ) {
        return await this.productService.createProduct(domain);
    }

    @Get(':domain')
    async getProduct (
        @Param('domain') domain: string
    ) {
        return await this.productService.findByDomain(domain);
    }
}
