import {
    IsIn,
    ValidateNested
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

import {
    GRABBER_ANIMATIONS,
    type GrabberAnimation,
} from '../constants/branding.constants';

import { ButtonDto } from './button.dto';
import { ColorPaletteItemDto } from './color-palette-item.dto';
import { TypographyItemDto } from './typography-item.dto';

export class BrandingDto {
    @ApiProperty({ description: 'Title typography settings', type: TypographyItemDto })
    @ValidateNested()
    @Type(() => TypographyItemDto)
    title: TypographyItemDto;

    @ApiProperty({ description: 'Description typography settings', type: TypographyItemDto })
    @ValidateNested()
    @Type(() => TypographyItemDto)
    description: TypographyItemDto;

    @ApiProperty({ description: 'Button style settings', type: ButtonDto })
    @ValidateNested()
    @Type(() => ButtonDto)
    button: ButtonDto;

    @ApiProperty({ description: 'Grabber animation type', enum: GRABBER_ANIMATIONS })
    @IsIn(GRABBER_ANIMATIONS)
    grabberType: GrabberAnimation;

    @ApiProperty({ description: 'Text color palette', type: ColorPaletteItemDto })
    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    text: ColorPaletteItemDto;

    @ApiProperty({ description: 'Background color palette', type: ColorPaletteItemDto })
    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    background: ColorPaletteItemDto;

    @ApiProperty({ description: 'Primary button color palette', type: ColorPaletteItemDto })
    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    primaryButton: ColorPaletteItemDto;

    @ApiProperty({ description: 'Secondary button color palette', type: ColorPaletteItemDto })
    @ValidateNested()
    @Type(() => ColorPaletteItemDto)
    secondaryButton: ColorPaletteItemDto;
}