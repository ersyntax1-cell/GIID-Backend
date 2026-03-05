import {
  Body,
  Controller,
  Param,
  Put,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Types } from 'mongoose';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { BrandingDto } from './dtos/branding.dto';
import { BrandingMessageResponseDto } from './dtos/branding-response.dto';
import { BrandingFacadeService } from './use-cases/branding.facade.service';

@ApiTags('Branding')
@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingFacade: BrandingFacadeService) { }

  @Put(':productId')
  @ApiOperation({ summary: 'Update branding for a product' })
  @ApiParam({
    name: 'productId',
    description: 'MongoDB ObjectId of the product',
    schema: { type: 'string', example: '507f1f77bcf86cd799439011' },
  })
  @ApiBody({ type: BrandingDto })
  @ApiResponse({ status: 200, description: 'Branding updated successfully', type: BrandingMessageResponseDto })
  @ApiResponse({ status: 404, description: 'Branding not found for this product' })
  async editBranding(
    @Param('productId', ParseObjectIdPipe) productId: Types.ObjectId,
    @Body() data: BrandingDto
  ) {
    return this.brandingFacade.editBranding(productId, data);
  }
}
