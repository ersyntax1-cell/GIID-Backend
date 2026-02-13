import {
    IsHexColor,
    IsIn,
    IsOptional,
    IsString,
    ValidateNested
} from 'class-validator';
import { Type } from 'class-transformer';

export const FONT_SIZE_VALUES = ['small', 'medium', 'large'] as const;
export type FontSize = typeof FONT_SIZE_VALUES[number];

export const FONT_ALIGNMENT_VALUES = ['left', 'center', 'right'] as const;
export type FontAlignment = typeof FONT_ALIGNMENT_VALUES[number];

class ColorPaletteItemDto {
    @IsString()
    @IsHexColor()
    color: string;

    @IsOptional()
    @IsString()
    @IsHexColor()
    hover?: string;
}

class TypographyItemDto {
    @IsIn(FONT_SIZE_VALUES)
    size: FontSize;

    @IsIn(FONT_ALIGNMENT_VALUES)
    alignment: FontAlignment;
}

export class BrandingDto {
    @ValidateNested()
    @Type(() => TypographyItemDto)
    title: TypographyItemDto;

    @ValidateNested()
    @Type(() => TypographyItemDto)
    description: TypographyItemDto;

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

    @IsString()
    productId: string;
}