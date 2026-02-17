import {
    IsMongoId,
    IsNotEmpty,
    IsString,
    ValidateNested
} from 'class-validator';
import {
    Type
} from 'class-transformer';

import { TypographyItemDto } from './typography-item.dto';
import { ColorPaletteItemDto } from './color-palette-item.dto';
import { ButtonDto } from './button.dto';
import { GrabberDto } from './grabber.dto';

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

    @ValidateNested()
    @Type(() => GrabberDto)
    grabber: GrabberDto;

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
    @IsNotEmpty()
    @IsMongoId()
    productId: string;
}