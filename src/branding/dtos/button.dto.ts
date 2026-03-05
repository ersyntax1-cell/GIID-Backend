import { IsIn, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { type FontAlignment, FONT_ALIGNMENT_VALUES } from '../constants/branding.constants';

export class ButtonDto {
    @ApiProperty({ description: 'Button border radius in pixels', example: 4 })
    @IsNumber()
    radius: number;

    @ApiProperty({ description: 'Button alignment', enum: FONT_ALIGNMENT_VALUES })
    @IsIn(FONT_ALIGNMENT_VALUES)
    alignment: FontAlignment;
}