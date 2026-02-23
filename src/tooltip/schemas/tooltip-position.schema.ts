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
    type ImagePositionType
} from '../constants/tooltip.constant';

@Schema({ _id: false })
export class TooltipPosition {
    @Prop({ type: String, enum: IMAGE_POSITION_VALUES, required: false })
    image?: ImagePositionType;
}

export type TooltipPositionDocument = HydratedDocument<TooltipPosition>;
export const TooltipPositionSchema = SchemaFactory.createForClass(TooltipPosition);