import {
    IsHexColor,
    IsOptional,
    IsString
} from 'class-validator';

export class ColorPaletteItemDto {
    @IsString()
    @IsHexColor()
    color: string;

    @IsOptional()
    @IsString()
    @IsHexColor()
    hover?: string;
}