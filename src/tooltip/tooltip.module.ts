import { Module } from '@nestjs/common';
import { TooltipController } from './tooltip.controller';
import { TooltipService } from './tooltip.service';
import { TooltipFacadeService } from './tooltip.facade.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Tooltip, TooltipSchema } from './schemas/tooltip.schema';
import { ProductModule } from 'src/product/product.module';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Tooltip.name,
      schema: TooltipSchema
    }]),
    ProductModule
  ],
  controllers: [TooltipController],
  providers: [TooltipService, TooltipFacadeService],
  exports: [TooltipService]
})
export class TooltipModule {}
