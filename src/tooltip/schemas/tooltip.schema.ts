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
    TooltipPosition,
    TooltipPositionSchema
} from './tooltip-position.schema';

import {
    type Languages,
    LanguagesSchema
} from 'src/common/schemas/languages.schema';

export type TooltipDocument = HydratedDocument<Tooltip>;

@Schema({ timestamps: true })
export class Tooltip {
    @Prop({ required: true, trim: true, minlength: 1 })
    selector: string;

    @Prop({ required: true, trim: true, minlength: 1 })
    pathname: string;

    @Prop({ type: LanguagesSchema, required: false, trim: true })
    title: Languages;

    @Prop({ type: LanguagesSchema, required: false, trim: true })
    description?: Languages;

    @Prop({ required: false, trim: true })
    image?: string;

    @Prop({
        type: TooltipPositionSchema,
        required: true
    })
    position: TooltipPosition;

    @Prop({ type: Types.ObjectId, ref: 'Product', required: true, index: true })
    productId: Types.ObjectId;
}

export const TooltipSchema = SchemaFactory.createForClass(Tooltip);

TooltipSchema.index(
    { productId: 1, pathname: 1, selector: 1 },
    {
        unique: true,
        partialFilterExpression: {
            productId: { $type: 'objectId' },
            pathname: { $type: 'string' },
            selector: { $type: 'string' }
        }
    }
);
