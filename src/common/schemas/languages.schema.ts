import { Document } from "mongoose";

import {
    Prop,
    Schema,
    SchemaFactory
} from "@nestjs/mongoose";

export type LanguagesDocument = Languages & Document;

@Schema({ _id: false })
export class Languages {
  @Prop() en?: string;
  @Prop() ru?: string;
  @Prop() de?: string;
}
export const LanguagesSchema = SchemaFactory.createForClass(Languages);