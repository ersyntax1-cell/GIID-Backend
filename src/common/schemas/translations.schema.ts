import { Document } from "mongoose";

import {
    Prop,
    Schema,
    SchemaFactory
} from "@nestjs/mongoose";

export type TranslationsDocument = Translations & Document;

@Schema({ timestamps: true })
export class Translations {
    @Prop()
    en: Record<string, string>;

    @Prop()
    ru: Record<string, string>;

    @Prop()
    de: Record<string, string>;
}

export const TranslationsSchema = SchemaFactory.createForClass(Translations);