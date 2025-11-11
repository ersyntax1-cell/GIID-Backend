import { Module } from '@nestjs/common';
import { TooltipController } from './tooltip.controller';
import { TooltipService } from './tooltip.service';

@Module({
  controllers: [TooltipController],
  providers: [TooltipService]
})
export class TooltipModule {}
