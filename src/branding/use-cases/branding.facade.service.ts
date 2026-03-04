import { Types } from 'mongoose';

import {
  Injectable,
  NotFoundException
} from '@nestjs/common';

import { ProductService } from 'src/product/product.service';

import { BrandingService } from '../branding.service';
import { BrandingDto } from '../dtos/branding.dto';

@Injectable()
export class BrandingFacadeService {
  constructor(
    private readonly brandingService: BrandingService,
    private readonly productService: ProductService,
  ) { }
  async editBranding(
    productId: Types.ObjectId,
    data: BrandingDto
  ) {
    const branding = await this.brandingService.edit(productId, data);
    if (!branding) {
      throw new NotFoundException('Branding not found for this product');
    }
    await this.productService.setBranding(productId, branding._id);

    return {
      message: 'Branding updated successfully',
      brandingId: branding._id,
    };
  }

  async deleteBranding(productId: Types.ObjectId) {
    const branding = await this.brandingService.delete(productId);
    if (!branding) {
      throw new NotFoundException('Branding not found for this product');
    }
    await this.productService.setBranding(productId, null);
    return {
      message: 'Branding deleted successfully',
    };
  }
}

