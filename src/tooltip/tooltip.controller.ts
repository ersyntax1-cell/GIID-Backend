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
import { TooltipDto } from './dtos/tooltip.dto';
import { TooltipFacadeService } from './facades/tooltip.facade.service';
// import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('tooltip')
// @UseGuards(JwtAuthGuard)
export class TooltipController {

    constructor(
        private tooltipFacade: TooltipFacadeService
    ) { }

    @Post()
    async createTooltip(
        @Body() data: TooltipDto,
    ) {
        return await this.tooltipFacade.createTooltip(data);
    }

    @Get(':productId')
    async getTooltips(
        @Param('productId') id: string
    ) {
        return this.tooltipFacade.getTooltips(id);
    }

    @Delete(":id")
    async removeTooltip (
        @Param("id") id: string
    ) {
        return this.tooltipFacade.removeTooltip(id);
    }

    @Put(":id")
    async editTooltip (
        @Param("id") id: string,
        @Body() body: TooltipDto
    ) {
        return this.tooltipFacade.editTooltip(id, body);
    }
}
