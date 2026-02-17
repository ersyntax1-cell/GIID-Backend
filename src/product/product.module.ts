import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Product, ProductSchema } from './schemas/product.schema';
import { Tooltip, TooltipSchema } from 'src/tooltip/schemas/tooltip.schema';
import { Branding, BrandingSchema } from 'src/branding/schemas/branding.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Product.name,
      schema: ProductSchema
    }, {
      name: Tooltip.name,
      schema: TooltipSchema
    }, {
      name: Branding.name,
      schema: BrandingSchema
    }])
  ],
  providers: [ProductService],
  controllers: [ProductController],
  exports: [ProductService]
})
export class ProductModule {}
