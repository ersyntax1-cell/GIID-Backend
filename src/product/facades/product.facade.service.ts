import { Injectable } from '@nestjs/common';
import { Types } from 'mongoose';

import { TooltipService } from 'src/tooltip/tooltip.service';
import { BrandingService } from 'src/branding/branding.service';
import { DEFAULT_BRANING } from 'src/utils/branding.util';

import { ProductService } from '../product.service';
import { CreateProductDto } from '../dtos/create-product.dto';


@Injectable()
export class ProductFacadeService {
  constructor(
    private readonly productService: ProductService,
    private readonly tooltipService: TooltipService,
    private readonly brandingService: BrandingService,
  ) {}

  async createProduct(data: CreateProductDto) {
    const product = await this.productService.create(data);
    
    const branding = await this.brandingService.create({
      ...DEFAULT_BRANING,
      productId: product.productId,
    });

    await this.productService.setBranding(product.productId, branding._id);
    
    return {
      message: 'Product created successfully',
      productId: product.productId,
    }
  }
  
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

