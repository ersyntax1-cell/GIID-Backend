import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import type {
    FontAlignment,
    FontSize
} from '../constants/branding.constants';
import {
    FONT_ALIGNMENT_VALUES,
    FONT_SIZE_VALUES
} from '../constants/branding.constants';

@Schema({ _id: false })
export class TypographyItem {
    @Prop({ type: String, enum: FONT_SIZE_VALUES, required: true })
    size: FontSize;

    @Prop({ type: String, enum: FONT_ALIGNMENT_VALUES, required: true })
    alignment: FontAlignment;
}

export const TypographyItemSchema = SchemaFactory.createForClass(TypographyItem);