import {
    IsHexColor,
    IsIn,
    IsOptional,
    IsString
} from 'class-validator';
import type {
    FontAlignment,
    FontSize
} from '../constants/branding.constants';
import {
    FONT_ALIGNMENT_VALUES,
    FONT_SIZE_VALUES
} from '../constants/branding.constants';

export class ColorPaletteItemDto {
    @IsString()
    @IsHexColor()
    color: string;

    @IsOptional()
    @IsString()
    @IsHexColor()
    hover?: string;
}

export class TypographyItemDto {
    @IsIn(FONT_SIZE_VALUES)
    size: FontSize;

    @IsIn(FONT_ALIGNMENT_VALUES)
    alignment: FontAlignment;
}

