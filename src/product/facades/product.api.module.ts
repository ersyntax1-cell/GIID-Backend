import { Module } from '@nestjs/common';

import { ProductController } from '../product.controller';
import { ProductModule } from '../product.module';
import { ProductFacadeService } from './product.facade.service';
import { TooltipModule } from 'src/tooltip/tooltip.module';
import { BrandingModule } from 'src/branding/branding.module';

@Module({
  imports: [ProductModule, TooltipModule, BrandingModule],
  controllers: [ProductController],
  providers: [ProductFacadeService],
})
export class ProductApiModule {}

