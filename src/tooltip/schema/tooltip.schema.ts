import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type TooltipDocument = Tooltip & Document;

@Schema({ timestamps: true })
export class Tooltip {
    @Prop({ required: true })
    selector: string;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    image: string;
}

export const TooltipSchema = SchemaFactory.createForClass(Tooltip);
