import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

import { BrandingService } from './branding.service';

import { BrandingController } from './branding.controller';

import {
  Branding,
  BrandingSchema
} from './schemas/branding.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Branding.name, schema: BrandingSchema }]),
  ],
  controllers: [BrandingController],
  providers: [BrandingService],
  exports: [BrandingService],
})
export class BrandingModule { }
