import {
    Body,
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

    @Post()
    async createProduct (
        @Body() body: { name: string, host: string },
    ) {
        return await this.productService.createProduct(body.name, body.host);
    }

    @Get(':host')
    async getProductByHost (
        @Param('host') host: string
    ) {
        return await this.productService.findByHost(host);
    }
}