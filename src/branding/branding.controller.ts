import {
  Body,
  Controller,
  Param,
  Put,
} from '@nestjs/common';
import { BrandingFacadeService } from './facades/branding.facade.service';
import { BrandingDto } from './dtos/branding.dto';

@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingFacade: BrandingFacadeService) { }

  @Put(':productId')
  async editBranding(
    @Param('productId') productId: string,
    @Body() data: BrandingDto
  ) {
    return this.brandingFacade.editBranding(productId, data);
  }
}
