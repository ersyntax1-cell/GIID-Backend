import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

import { BrandingService } from './branding.service';

import { BrandingController } from './branding.controller';

import {
  Branding,
  BrandingSchema
} from './schemas/branding.schema';
import {
  Product,
  ProductSchema
} from 'src/product/schemas/product.schema';

import { ProductModule } from 'src/product/product.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Branding.name, schema: BrandingSchema }]),
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
    ProductModule,
  ],
  controllers: [BrandingController],
  providers: [BrandingService],
})
export class BrandingModule { }
