import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Tooltip } from 'src/tooltip/schema/tooltip.schema';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
    @Prop({ required: true, unique: true, index: true })
    name: string;

    @Prop({
        required: true,
        type: [{
            type: Types.ObjectId,
            ref: Tooltip.name,
        }]
    })
    tooltips: Types.ObjectId[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);