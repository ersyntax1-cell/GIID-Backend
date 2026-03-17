import { Types } from 'mongoose';

import {
    IsString,
    ValidateNested,
    IsOptional,
    IsMongoId
} from 'class-validator';
import { Type } from 'class-transformer';

import {
    ApiProperty,
    ApiPropertyOptional
} from '@nestjs/swagger';

import { LocalizedTextDto } from 'src/common/dtos/localized-text.dto';
import { PositionDto } from './position.dto';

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

    @ApiPropertyOptional({
        description: 'Tooltip title by language (en, ru, de)',
        type: LocalizedTextDto,
        example: { en: 'Click to proceed', ru: 'Нажмите для продолжения', de: 'Klicken Sie, um fortzufahren' }
    })
    @ValidateNested()
    @Type(() => LocalizedTextDto)
    @IsOptional()
    title?: LocalizedTextDto;

    @ApiPropertyOptional({
        description: 'Tooltip description by language (en, ru, de)',
        type: LocalizedTextDto,
        example: { en: 'Click to proceed', ru: 'Нажмите для продолжения', de: 'Klicken Sie, um fortzufahren' }
    })
    @ValidateNested()
    @Type(() => LocalizedTextDto)
    @IsOptional()
    description?: LocalizedTextDto;

    @ApiProperty({ description: 'Tooltip position options', type: PositionDto })
    @ValidateNested()
    @Type(() => PositionDto)
    position: PositionDto;

    @ApiProperty({ description: 'MongoDB ObjectId of the product', example: '507f1f77bcf86cd799439011' })
    @IsMongoId()
    productId: Types.ObjectId;
}
