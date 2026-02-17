import {
  Body,
  Controller,
  Param,
  Post,
  Put,
  Get,
  Delete
} from '@nestjs/common';
import { BrandingService } from './branding.service';
import { BrandingDto } from './dtos/branding.dto';

@Controller('branding')
export class BrandingController {
  constructor(private readonly brandingService: BrandingService) { }

  @Post()
  async createBranding(@Body() data: BrandingDto) {
    return this.brandingService.create(data);
  }

  @Put(':productId')
  async editBranding(
    @Param('productId') productId: string,
    @Body() data: BrandingDto
  ) {
    return this.brandingService.edit(productId, data);
  }

  @Get(':productId')
  async getBrandingByProductId(@Param('productId') productId: string) {
    return this.brandingService.getByProductId(productId);
  }

  @Delete(':productId')
  async removeBranding(@Param('productId') productId: string) {
    return this.brandingService.remove(productId);
  }
}
