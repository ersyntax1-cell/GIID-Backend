import {
  Body,
  Controller,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { BrandingService } from './branding.service';
import { CreateBrandingDto } from './dtos/create-branding.dto';
import { UpdateBrandingDto } from './dtos/update-branding.dto';

@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingService: BrandingService) { }

  @Post()
  async createBranding(@Body() data: CreateBrandingDto) {
    return this.brandingService.create(data);
  }

  @Put(':productId')
  async editBranding(
    @Param('productId') productId: string,
    @Body() data: UpdateBrandingDto
  ) {
    return this.brandingService.edit(productId, data);
  }
}
