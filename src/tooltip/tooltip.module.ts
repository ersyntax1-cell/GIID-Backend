import { Module } from '@nestjs/common';
import { TooltipService } from './tooltip.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Tooltip, TooltipSchema } from './schemas/tooltip.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{
      name: Tooltip.name,
      schema: TooltipSchema
    }]),
  ],
  providers: [TooltipService],
  exports: [TooltipService]
})
export class TooltipModule {}
