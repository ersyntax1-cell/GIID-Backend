import {
    IsString,
    ValidateNested
} from 'class-validator';
import {
    Type
} from 'class-transformer';

import {
    ColorPaletteItemDto,
    TypographyItemDto
} from './branding-items.dto';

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