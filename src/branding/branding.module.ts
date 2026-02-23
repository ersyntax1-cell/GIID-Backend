import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

import { BrandingService } from './branding.service';
import { BrandingFacadeService } from './branding.facade.service';

import { BrandingController } from './branding.controller';

import {
  Branding,
  BrandingSchema
} from './schemas/branding.schema';

import { ProductModule } from 'src/product/product.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Branding.name, schema: BrandingSchema }]),
    ProductModule,
  ],
  controllers: [BrandingController],
  providers: [BrandingService, BrandingFacadeService],
  exports: [BrandingService],
})
export class BrandingModule { }
