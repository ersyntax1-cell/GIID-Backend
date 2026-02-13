import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import {
    HydratedDocument,
    Types
} from 'mongoose';
import {
    IMAGE_POSITION_VALUES,
    SIZE_VALUES,
    TEXT_POSITION_VALUES,
} from 'src/shared/enums/tooltip.enums';
import type {
    ImagePositionType,
    SizeType,
    TextPositionType
} from 'src/shared/enums/tooltip.enums';

export type TooltipDocument = HydratedDocument<Tooltip>;

@Schema({ _id: false })
export class TooltipSize {
    @Prop({ type: String, enum: SIZE_VALUES, required: true })
    title: SizeType;

    @Prop({ type: String, enum: SIZE_VALUES, required: true })
    description: SizeType;
}

export const TooltipSizeSchema = SchemaFactory.createForClass(TooltipSize);

@Schema({ _id: false })
export class TooltipPosition {
    @Prop({ type: String, enum: TEXT_POSITION_VALUES, required: true })
    title: TextPositionType;

    @Prop({ type: String, enum: TEXT_POSITION_VALUES, required: true })
    description: TextPositionType;

    @Prop({ type: String, enum: IMAGE_POSITION_VALUES, required: false })
    image?: ImagePositionType;
}

export const TooltipPositionSchema = SchemaFactory.createForClass(TooltipPosition);

@Schema({ timestamps: true })
export class Tooltip {

    @Prop({ required: true, trim: true, minlength: 1 })
    selector: string;

    @Prop({ required: true, trim: true, minlength: 1 })
    pathname: string;

    @Prop({ required: true, trim: true, minlength: 1 })
    title: string;

    @Prop({ required: false, trim: true })
    description?: string;

    @Prop({ required: false, trim: true })
    image?: string;

    @Prop({
        type: TooltipSizeSchema,
        required: true
    })
    size: TooltipSize;

    @Prop({
        type: TooltipPositionSchema,
        required: true
    })
    position: TooltipPosition;

    @Prop({ type: Types.ObjectId, ref: 'Product', required: true, index: true })
    productId: Types.ObjectId;
}

export const TooltipSchema = SchemaFactory.createForClass(Tooltip);

TooltipSchema.index(
    { productId: 1, pathname: 1, selector: 1 },
    {
        unique: true,
        partialFilterExpression: {
            productId: { $type: 'objectId' },
            pathname: { $type: 'string' },
            selector: { $type: 'string' }
        }
    }
);
