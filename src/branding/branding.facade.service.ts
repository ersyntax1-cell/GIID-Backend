import { Injectable } from '@nestjs/common';

import { CreateBrandingDto } from './dtos/create-branding.dto';
import { UpdateBrandingDto } from './dtos/update-branding.dto';
import { BrandingService } from './branding.service';
import { ProductService } from 'src/product/product.service';

@Injectable()
export class BrandingFacadeService {
  constructor(
    private readonly brandingService: BrandingService,
    private readonly productService: ProductService,
  ) {}

  async createBranding(data: CreateBrandingDto) {
    await this.productService.findById(data.productId);

    const branding = await this.brandingService.create(data);
    await this.productService.setBranding(data.productId, branding._id);

    return {
      message: 'Branding created successfully',
      brandingId: branding._id,
    };
  }

  async editBranding(productId: string, data: UpdateBrandingDto) {
    await this.productService.findById(productId);

    const branding = await this.brandingService.edit(productId, data);
    await this.productService.setBranding(productId, branding._id);

    return {
      message: 'Branding updated successfully',
      brandingId: branding._id,
    };
  }
}

