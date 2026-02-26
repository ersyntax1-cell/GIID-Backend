import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Types } from 'mongoose';

import { TooltipService } from '../tooltip.service';
import { TooltipDto } from '../dtos/tooltip.dto';
import { ProductService } from 'src/product/product.service';

@Injectable()
export class TooltipFacadeService {
  constructor(
    private readonly tooltipService: TooltipService,
    private readonly productService: ProductService,
  ) {}

  async createTooltip(data: TooltipDto) {
    await this.productService.findById(data.productId);

    const tooltip = await this.tooltipService.create(data);
    await this.productService.setTooltip(tooltip._id, tooltip.productId);

    return {
      message: 'Tooltip created successfully',
      tooltipId: tooltip._id,
    };
  }

  async removeTooltip(id: Types.ObjectId) {
    const deleted = await this.tooltipService.remove(id);
    if (!deleted) {
      throw new NotFoundException('Tooltip not found');
    }
    await this.productService.removeTooltip(deleted.productId, deleted._id);
    return {
      message: 'Tooltip deleted successfully',
    };
  }

  async editTooltip(id: Types.ObjectId, data: TooltipDto) {
    return this.tooltipService.edit(id, data);
  }

  async getTooltips(productId: Types.ObjectId) {
    return this.tooltipService.get(productId);
  }
}

