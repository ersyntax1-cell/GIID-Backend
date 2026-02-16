import {
    IsIn,
    IsNumber
} from "class-validator";
import {
    type FontAlignment,
    FONT_ALIGNMENT_VALUES,
} from "../constants/branding.constants";


export class ButtonDto {
    @IsNumber()
    radius: number;

    @IsIn(FONT_ALIGNMENT_VALUES)
    alignment: FontAlignment;
}