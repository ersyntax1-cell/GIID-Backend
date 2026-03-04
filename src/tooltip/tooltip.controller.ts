import { Types } from 'mongoose';

import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
} from '@nestjs/common';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { TooltipDto } from './dtos/tooltip.dto';
import { TooltipFacadeService } from './use-cases/tooltip.facade.service';

@Controller('tooltip')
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
        @Param('productId', ParseObjectIdPipe) id: Types.ObjectId
    ) {
        return this.tooltipFacade.getTooltips(id);
    }

    @Delete(":id")
    async removeTooltip (
        @Param("id", ParseObjectIdPipe) id: Types.ObjectId
    ) {
        return this.tooltipFacade.removeTooltip(id);
    }

    @Put(":id")
    async editTooltip (
        @Param("id", ParseObjectIdPipe) id: Types.ObjectId,
        @Body() body: TooltipDto
    ) {
        return this.tooltipFacade.editTooltip(id, body);
    }
}
