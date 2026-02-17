import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Tooltip } from 'src/tooltip/schemas/tooltip.schema';
import { Branding } from 'src/branding/schemas/branding.schema';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true, unique: true })
    host: string;

    @Prop({
        required: true,
        type: [{
            type: Types.ObjectId,
            ref: Tooltip.name,
        }]
    })
    tooltips: Types.ObjectId[];

    @Prop({
        type: Types.ObjectId,
        ref: Branding.name,
        required: false,
        default: null,
    })
    branding: Types.ObjectId | null;
}

export const ProductSchema = SchemaFactory.createForClass(Product);