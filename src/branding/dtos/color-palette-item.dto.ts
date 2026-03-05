import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsHexColor, IsOptional, IsString } from 'class-validator';

export class ColorPaletteItemDto {
    @ApiProperty({ description: 'Hex color', example: '#495560' })
    @IsString()
    @IsHexColor()
    color: string;

    @ApiPropertyOptional({ description: 'Hover state hex color', example: '#363636' })
    @IsOptional()
    @IsString()
    @IsHexColor()
    hover?: string;
}