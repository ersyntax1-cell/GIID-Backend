import {
    IsIn,
    IsOptional
} from "class-validator";

import {
    IMAGE_POSITION_VALUES,
    type ImagePositionType
} from "../constants/tooltip.constant";

import { ApiPropertyOptional } from '@nestjs/swagger';

export class PositionDto {
    @ApiPropertyOptional({ description: 'Image position relative to content', enum: IMAGE_POSITION_VALUES })
    @IsIn(IMAGE_POSITION_VALUES)
    @IsOptional()
    image?: ImagePositionType;
}
