import { Module } from '@nestjs/common';
import { BrandingFacadeService } from './branding.facade.service';
import { BrandingController } from '../branding.controller';
import { ProductModule } from 'src/product/product.module';
import { BrandingModule } from '../branding.module';

@Module({
  imports: [BrandingModule, ProductModule],
  controllers: [BrandingController],
  providers: [BrandingFacadeService],
})
export class BrandingApiModule {}

