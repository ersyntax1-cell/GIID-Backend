import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import {
    HydratedDocument,
    Types
} from 'mongoose';

export const FONT_SIZE_VALUES = ['small', 'medium', 'large'] as const;
export type FontSize = typeof FONT_SIZE_VALUES[number];

export const FONT_ALIGNMENT_VALUES = ['left', 'center', 'right'] as const;
export type FontAlignment = typeof FONT_ALIGNMENT_VALUES[number];

@Schema({ _id: false })
export class ColorPaletteItem {
    @Prop({ type: String, required: true, trim: true })
    color: string;

    @Prop({ type: String, required: false, trim: true })
    hover?: string;
}

export const ColorPaletteItemSchema = SchemaFactory.createForClass(ColorPaletteItem);

@Schema({ _id: false })
export class TypographyItem {
    @Prop({ type: String, enum: FONT_SIZE_VALUES, required: true })
    size: FontSize;

    @Prop({ type: String, enum: FONT_ALIGNMENT_VALUES, required: true })
    alignment: FontAlignment;
}

export const TypographyItemSchema = SchemaFactory.createForClass(TypographyItem);

export type BrandingDocument = HydratedDocument<Branding>;

@Schema({ timestamps: true })
export class Branding {
    @Prop({ type: TypographyItemSchema, required: true })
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