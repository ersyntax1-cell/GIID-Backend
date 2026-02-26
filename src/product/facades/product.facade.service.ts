import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';

import { ProductService } from '../product.service';
import { TooltipService } from 'src/tooltip/tooltip.service';
import { BrandingService } from 'src/branding/branding.service';

@Injectable()
export class ProductFacadeService {
  constructor(
    private readonly productService: ProductService,
    private readonly tooltipService: TooltipService,
    private readonly brandingService: BrandingService,
  ) {}

  async deleteProduct(productId: string) {
    const product = await this.productService.findById(productId);

    await this.tooltipService.deleteByProductId(product._id as Types.ObjectId);

    if (product.branding) {
      await this.brandingService.deleteIfExists(product.branding);
    }

    await this.productService.delete(productId);

    return {
      message: 'Product deleted successfully',
    };
  }
}

