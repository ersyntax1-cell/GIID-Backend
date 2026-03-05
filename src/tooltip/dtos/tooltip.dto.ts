import {
    IsString,
    ValidateNested,
    IsOptional
} from "class-validator";
import {
    Type
} from "class-transformer";
import { Types } from "mongoose";
import {
    PositionDto
} from "./position.dto";

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class TooltipDto {
    @ApiProperty({ description: 'CSS selector of the target HTML element', example: '.btn-primary' })
    @IsString()
    selector: string;

    @ApiProperty({ description: 'Page pathname', example: '/pricing' })
    @IsString()
    pathname: string;

    @ApiPropertyOptional({ description: 'Optional image URL for the tooltip' })
    @IsString()
    @IsOptional()
    image?: string;

    @ApiPropertyOptional({ description: 'Optional tooltip title' })
    @IsString()
    @IsOptional()
    title?: string;

    @ApiProperty({ description: 'Tooltip body text', example: 'Click to proceed' })
    @IsString()
    description: string;

    @ApiProperty({ description: 'Tooltip position options', type: PositionDto })
    @ValidateNested()
    @Type(() => PositionDto)
    position: PositionDto;

    @ApiProperty({ description: 'MongoDB ObjectId of the product', example: '507f1f77bcf86cd799439011' })
    @IsString()
    productId: Types.ObjectId;
}
