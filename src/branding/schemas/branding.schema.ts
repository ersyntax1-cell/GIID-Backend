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
    ColorPaletteItem,
    ColorPaletteItemSchema,
    TypographyItem,
    TypographyItemSchema
} from './branding-items.schema';

export type BrandingDocument = HydratedDocument<Branding>;

@Schema({ timestamps: true })
export class Branding {
    @Prop({
        type: TypographyItemSchema,
        required: true
    })
    title: TypographyItem;

    @Prop({
        type: TypographyItemSchema,
        required: true
    })
    description: TypographyItem;

    @Prop({
        type: ColorPaletteItemSchema,
        required: true
    })
    text: ColorPaletteItem;

    @Prop({
        type: ColorPaletteItemSchema,
        required: true
    })
    background: ColorPaletteItem;

    @Prop({
        type: ColorPaletteItemSchema,
        required: true
    })
    primaryButton: ColorPaletteItem;

    @Prop({
        type: ColorPaletteItemSchema,
        required: true
    })
    secondaryButton: ColorPaletteItem;

    @Prop({
        type: Types.ObjectId,
        ref: 'Product',
        required: true,
        unique: true,
        index: true
    })
    productId: Types.ObjectId;
}

export const BrandingSchema = SchemaFactory.createForClass(Branding);