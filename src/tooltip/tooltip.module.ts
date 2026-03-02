import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import {
  Tooltip,
  TooltipSchema
} from './schemas/tooltip.schema';

import { TooltipService } from './tooltip.service';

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
export class TooltipModule { }
