import { BadRequestException, Injectable } from '@nestjs/common';
import { Types } from 'mongoose';

import { TooltipService } from './tooltip.service';
import { TooltipDto } from './dto/tooltip.dto';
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

  async removeTooltip(id: string) {
    if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid tooltipId');
    }

    const deleted = await this.tooltipService.remove(id);
    await this.productService.removeTooltip(deleted.productId, deleted._id);

    return {
      message: 'Tooltip successfully removed.',
    };
  }

  async editTooltip(id: string, data: TooltipDto) {
    return this.tooltipService.edit(id, data);
  }

  async getTooltips(productId: string) {
    return this.tooltipService.get(productId);
  }
}

