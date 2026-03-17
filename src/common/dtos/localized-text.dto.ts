import { IsString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class LocalizedTextDto {
    @ApiPropertyOptional({ description: 'English', example: 'Click to proceed' })
    @IsString()
    @IsOptional()
    en?: string;

    @ApiPropertyOptional({ description: 'Russian' })
    @IsString()
    @IsOptional()
    ru?: string;

    @ApiPropertyOptional({ description: 'German' })
    @IsString()
    @IsOptional()
    de?: string;
}
