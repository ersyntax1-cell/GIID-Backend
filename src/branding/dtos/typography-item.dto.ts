import { IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

import type { FontAlignment, FontSize } from '../constants/branding.constants';
import { FONT_ALIGNMENT_VALUES, FONT_SIZE_VALUES } from '../constants/branding.constants';

export class TypographyItemDto {
    @ApiProperty({ description: 'Font size', enum: FONT_SIZE_VALUES })
    @IsIn(FONT_SIZE_VALUES)
    size: FontSize;

    @ApiProperty({ description: 'Text alignment', enum: FONT_ALIGNMENT_VALUES })
    @IsIn(FONT_ALIGNMENT_VALUES)
    alignment: FontAlignment;
}