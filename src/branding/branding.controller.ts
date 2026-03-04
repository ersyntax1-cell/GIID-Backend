import {
  Body,
  Controller,
  Param,
  Put,
} from '@nestjs/common';

import { Types } from 'mongoose';

import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

import { BrandingDto } from './dtos/branding.dto';
import { BrandingFacadeService } from './use-cases/branding.facade.service';

@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingFacade: BrandingFacadeService) { }

  @Put(':productId')
  async editBranding(
    @Param('productId', ParseObjectIdPipe) productId: Types.ObjectId,
    @Body() data: BrandingDto
  ) {
    return this.brandingFacade.editBranding(productId, data);
  }
}
