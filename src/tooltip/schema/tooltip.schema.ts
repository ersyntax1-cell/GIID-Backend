import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import {
    Document,
    Types
} from 'mongoose';
import {
    IMAGE_POSITION_VALUES,
    ImagePositionType,
    SIZE_VALUES,
    SizeType,
    TEXT_POSITION_VALUES,
    TextPositionType
} from 'src/shared/enums/tooltip.enums';

export type TooltipDocument = Tooltip & Document;

@Schema({ timestamps: true })
export class Tooltip {
    _id: Types.ObjectId

    @Prop({ required: true })
    selector: string;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: false })
    image?: string;

    @Prop({
        type: {
            title: { type: String, enum: SIZE_VALUES, required: true },
            description: { type: String, enum: SIZE_VALUES, required: true }
        },
        required: true
    })
    size: {
        title: SizeType;
        description: SizeType;
    };

    @Prop({
        type: {
            title: { type: String, enum: TEXT_POSITION_VALUES, required: true },
            description: { type: String, enum: TEXT_POSITION_VALUES, required: true },
            image: { type: String, enum: IMAGE_POSITION_VALUES, required: false },
        },
        required: true
    })
    position: {
        title: TextPositionType;
        description: TextPositionType;
        image?: ImagePositionType;
    };

    @Prop({ type: Types.ObjectId, ref: 'Product' })
    productId: Types.ObjectId
}

export const TooltipSchema = SchemaFactory.createForClass(Tooltip);
