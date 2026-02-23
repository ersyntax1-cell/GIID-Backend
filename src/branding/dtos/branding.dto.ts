import {
    IsIn,
    ValidateNested
} from "class-validator";
import { Type } from "class-transformer";

import {
    GRABBER_ANIMATIONS,
    type GrabberAnimation,
} from "../constants/branding.constants";

import { ButtonDto } from "./button.dto";
import { ColorPaletteItemDto } from "./color-palette-item.dto";
import { TypographyItemDto } from "./typography-item.dto";

export class BrandingDto {
    @ValidateNested()
    @Type(() => TypographyItemDto)
    title: TypographyItemDto;

    @ValidateNested()
    @Type(() => TypographyItemDto)
    description: TypographyItemDto;

    @ValidateNested()
    @Type(() => ButtonDto)
    button: ButtonDto;

    @IsIn(GRABBER_ANIMATIONS)
    grabberType: GrabberAnimation;

    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    text: ColorPaletteItemDto;

    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    background: ColorPaletteItemDto;

    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    primaryButton: ColorPaletteItemDto;

    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    secondaryButton: ColorPaletteItemDto;
}