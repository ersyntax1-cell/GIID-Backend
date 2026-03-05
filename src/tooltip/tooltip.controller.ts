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

import {
    ApiOperation,
    ApiParam,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { TooltipDto } from './dtos/tooltip.dto';
import { TooltipMessageResponseDto } from './dtos/tooltip-response.dto';
import { TooltipFacadeService } from './use-cases/tooltip.facade.service';

@Controller('tooltip')
@ApiTags('Tooltip')
export class TooltipController {

    constructor(
        private tooltipFacade: TooltipFacadeService
    ) { }
    
    @Post()
    @ApiOperation({ summary: 'Create a new tooltip' })
    @ApiResponse({ status: 201, description: 'Tooltip created successfully', type: TooltipMessageResponseDto })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async createTooltip(
        @Body() data: TooltipDto,
    ) {
        return await this.tooltipFacade.createTooltip(data);
    }

    @Get(':productId')
    @ApiOperation({ summary: 'Get tooltips by product id' })
    @ApiParam({
        name: 'productId',
        description: 'MongoDB ObjectId of the product',
        schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
    })
    @ApiResponse({ status: 200, description: 'Tooltips found successfully', type: TooltipDto })
    @ApiResponse({ status: 404, description: 'Tooltips not found' })
    async getTooltips(
        @Param('productId', ParseObjectIdPipe) id: Types.ObjectId
    ) {
        return this.tooltipFacade.getTooltips(id);
    }

    @Delete(":id")
    @ApiOperation({ summary: 'Delete a tooltip by tooltip id' })
    @ApiParam({
        name: 'id',
        description: 'MongoDB ObjectId of the tooltip',
        schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
    })
    @ApiResponse({ status: 200, description: 'Tooltip deleted successfully', type: TooltipMessageResponseDto })
    @ApiResponse({ status: 404, description: 'Tooltip not found' })
    async removeTooltip (
        @Param("id", ParseObjectIdPipe) id: Types.ObjectId
    ) {
        return this.tooltipFacade.removeTooltip(id);
    }

    @Put(":id")
    @ApiOperation({ summary: 'Edit a tooltip by tooltip id' })
    @ApiParam({
        name: 'id',
        description: 'MongoDB ObjectId of the tooltip',
        schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
    })
    @ApiResponse({ status: 200, description: 'Tooltip edited successfully', type: TooltipMessageResponseDto })
    @ApiResponse({ status: 400, description: 'Bad request' })
    async editTooltip (
        @Param("id", ParseObjectIdPipe) id: Types.ObjectId,
        @Body() body: TooltipDto
    ) {
        return this.tooltipFacade.editTooltip(id, body);
    }
}
