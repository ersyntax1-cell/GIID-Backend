import {
  Body,
  Controller,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { BrandingFacadeService } from './branding.facade.service';
import { CreateBrandingDto } from './dtos/create-branding.dto';
import { UpdateBrandingDto } from './dtos/update-branding.dto';

@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingFacade: BrandingFacadeService) { }

  @Post()
  async createBranding(@Body() data: CreateBrandingDto) {
    return this.brandingFacade.createBranding(data);
  }

  @Put(':productId')
  async editBranding(
    @Param('productId') productId: string,
    @Body() data: UpdateBrandingDto
  ) {
    return this.brandingFacade.editBranding(productId, data);
  }
}
