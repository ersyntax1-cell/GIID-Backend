import { Module } from '@nestjs/common';

import { TooltipModule } from 'src/tooltip/tooltip.module';
import { BrandingModule } from 'src/branding/branding.module';

import { ProductController } from '../product.controller';
import { ProductModule } from '../product.module';
import { ProductFacadeService } from './product.facade.service';

@Module({
  imports: [ProductModule, TooltipModule, BrandingModule],
  controllers: [ProductController],
  providers: [ProductFacadeService],
})
export class ProductApiModule {}

