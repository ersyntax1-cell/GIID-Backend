import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';

@Schema({ _id: false })
export class ColorPaletteItem {
    @Prop({ type: String, required: true, trim: true })
    color: string;

    @Prop({ type: String, required: false, trim: true })
    hover?: string;
}

export const ColorPaletteItemSchema = SchemaFactory.createForClass(ColorPaletteItem);