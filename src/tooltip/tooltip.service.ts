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
import { TooltipDto } from './dtos/tooltip.dto';

@Injectable()
export class TooltipService {
    constructor(
        @InjectModel(Tooltip.name) private tooltipModel: Model<TooltipDocument>,
    ) { }

    async create(
        data: TooltipDto,
    ) {
        if (!Types.ObjectId.isValid(data.productId)) {
            throw new BadRequestException('Invalid productId');
        }

        try {
            return await this.tooltipModel.create({
                ...data,
                productId: new Types.ObjectId(data.productId),
            });
        } catch (e: any) {
            if (e?.code === 11000) {
                throw new BadRequestException('Tooltip already exists.');
            }
            throw e;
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
        return deletedTooltip;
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
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }
        return await this.tooltipModel
            .find({ productId: new Types.ObjectId(productId) })
            .populate('productId');
    }

    async deleteByProductId(productId: Types.ObjectId | string) {
        if (!Types.ObjectId.isValid(productId)) {
            throw new BadRequestException('Invalid productId');
        }
        return await this.tooltipModel.deleteMany({ productId: new Types.ObjectId(productId) });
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
