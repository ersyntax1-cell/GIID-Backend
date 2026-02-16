import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import {
    type FontAlignment,
    FONT_ALIGNMENT_VALUES,
} from '../constants/branding.constants';

@Schema({ _id: false })
export class Button {
    @Prop({ type: Number, required: true })
    radius: number;

    @Prop({ type: String, enum: FONT_ALIGNMENT_VALUES, required: true })
    alignment: FontAlignment;
}

export const ButtonSchema = SchemaFactory.createForClass(Button);