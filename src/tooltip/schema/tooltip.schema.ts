import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Product } from 'src/product/schema/product.schema';

export type TooltipDocument = Tooltip & Document;

@Schema({ timestamps: true })
export class Tooltip {
    _id:Types.ObjectId

    @Prop({ required: true })
    selector: string;

    @Prop({ required: true })
    title: string;

    @Prop({ required: true })
    description: string;

    @Prop({ required: true })
    image: string;

    @Prop({
        type: Types.ObjectId,
        ref: 'Product'
    })
    productId: Types.ObjectId
}

export const TooltipSchema = SchemaFactory.createForClass(Tooltip);
