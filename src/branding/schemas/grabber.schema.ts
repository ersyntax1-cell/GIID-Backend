import {
    Prop,
    Schema,
    SchemaFactory
} from '@nestjs/mongoose';
import {
    type GrabberAnimation,
    GRABBER_ANIMATIONS,
} from '../constants/branding.constants';

@Schema({ _id: false })
export class Grabber {
    @Prop({ type: String, enum: GRABBER_ANIMATIONS, required: true })
    animation: GrabberAnimation;
}

export const GrabberSchema = SchemaFactory.createForClass(Grabber);
