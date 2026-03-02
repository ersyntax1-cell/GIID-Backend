import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { BrandingService } from './branding.service';

import {
  Branding,
  BrandingSchema
} from './schemas/branding.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Branding.name, schema: BrandingSchema }]),
  ],
  providers: [BrandingService],
  exports: [BrandingService],
})
export class BrandingModule { }
