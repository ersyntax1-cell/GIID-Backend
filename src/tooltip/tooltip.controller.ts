import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TooltipDTO } from './dto/tooltip.dto';
import { TooltipService } from './tooltip.service';

@Controller('tooltip')
export class TooltipController {

    constructor(
        private tooltipService: TooltipService
    ){}

    @Post()
    async createTooltip (
        @Body() data: TooltipDTO,
    ) {
        return await this.tooltipService.create(data)
    }

    @Get(':productId')
    async getTooltips (
        @Param('productId') id: string
    ) {
        return this.tooltipService.get(id);
    }
}
