import {
    Controller,
    Param,
    Post,
    UseGuards
} from '@nestjs/common';
import { ProductService } from './product.service';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('product')
@UseGuards(JwtAuthGuard)
export class ProductController {
    constructor(
        private readonly productService: ProductService
    ) {
        
    }

    @Post()
    async createProduct (
        @Param('domain') domain: string
    ) {
        return await this.productService.createProduct(domain);
    }
}
