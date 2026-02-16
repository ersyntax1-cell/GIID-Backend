import {
    BadRequestException,
    Injectable,
    NotFoundException
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
    Tooltip,
    TooltipDocument
} from './schemas/tooltip.schema';
import {
    Model,
    Types
} from 'mongoose';
import { TooltipDto } from './dto/tooltip.dto';
import { ProductService } from 'src/product/product.service';

@Injectable()
export class TooltipService {
    constructor(
        @InjectModel(Tooltip.name) private tooltipModel: Model<TooltipDocument>,
        private productService: ProductService
    ) { }

    async create(
        data: TooltipDto,
    ) {
        const tooltip = await this.tooltipModel.create(data);
        await tooltip.save();

        await this.productService.updateProduct(
            tooltip._id,
            new Types.ObjectId(data.productId)
        );

        return {
            message: "A tooltip already saved."
        }
    }

    async getById(
        id: string
    ) {
        const tooltip = await this.tooltipModel.findById(id);
        return {
            message: `Tooltip successfully received with this ID ${id}`,
            data: tooltip
        }
    }

    async remove(
        id: string
    ) {
        const deletedTooltip = await this.tooltipModel.findByIdAndDelete(id);
        if (!deletedTooltip) {
            throw new NotFoundException('Tooltip not found.');
        }
        await this.productService.deleteTooltip(
            deletedTooltip.productId,
            new Types.ObjectId(id)
        );
        return {
            message: 'Tooltip successfully removed.'
        }
    }

    async edit(
        id: string,
        data: TooltipDto
    ) {
        await this.tooltipModel.findByIdAndUpdate(id, data);
        return {
            message: 'Tooltip successfully updated.'
        }
    }

    async get(
        productId: string
    ) {
        return await this.tooltipModel.find({ productId }).populate('productId')
    }

    async findBySelector(
        selector: string
    ) {
        const tooltip = await this.tooltipModel.findOne({ selector });
        if (tooltip) {
            throw new BadRequestException('Tooltip already exists.');
        }
        return tooltip;
    }
}
