import {
    Controller,
    Get,
    Param,
    Post,
    UseGuards
} from '@nestjs/common';
import { ProductService } from './product.service';
// import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('product')
// @UseGuards(JwtAuthGuard)
export class ProductController {
    constructor(
        private readonly productService: ProductService
    ) {}

    @Post(':name')
    async createProduct (
        @Param('name') name: string
    ) {
        return await this.productService.createProduct(name);
    }

    @Get(':name')
    async getProduct (
        @Param('name') name: string
    ) {
        return await this.productService.findByName(name);
    }
}
