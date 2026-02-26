import {
  Body,
  Controller,
  Param,
  Put,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { BrandingFacadeService } from './facades/branding.facade.service';
import { BrandingDto } from './dtos/branding.dto';
import { ParseObjectIdPipe } from 'src/common/pipes/parse-objectid.pipe';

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
