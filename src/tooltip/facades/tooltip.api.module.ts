import { Module } from '@nestjs/common';
import { ProductModule } from 'src/product/product.module';
import { TooltipModule } from '../tooltip.module';
import { TooltipFacadeService } from './tooltip.facade.service';
import { TooltipController } from '../tooltip.controller';

@Module({
  imports: [
    ProductModule,
    TooltipModule
  ],
  controllers: [TooltipController],
  providers: [TooltipFacadeService],
})
export class TooltipApiModule {}
