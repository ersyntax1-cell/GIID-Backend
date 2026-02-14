import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    // UseGuards
} from '@nestjs/common';
import { TooltipDto } from './dto/tooltip.dto';
import { TooltipService } from './tooltip.service';
// import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('tooltip')
// @UseGuards(JwtAuthGuard)
export class TooltipController {

    constructor(
        private tooltipService: TooltipService
    ) { }

    @Post()
    async createTooltip(
        @Body() data: TooltipDto,
    ) {
        return await this.tooltipService.create(data)
    }

    @Get(':productId')
    async getTooltips(
        @Param('productId') id: string
    ) {
        return this.tooltipService.get(id);
    }

    @Delete(":id")
    async removeTooltip (
        @Param("id") id: string
    ) {
        return this.tooltipService.remove(id)
    }

    @Put(":id")
    async editTooltip (
        @Param("id") id: string,
        @Body() body: TooltipDto
    ) {
        return this.tooltipService.edit(id, body);
    }
}
