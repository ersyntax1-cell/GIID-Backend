import {
    ApiProperty,
    ApiPropertyOptional
} from '@nestjs/swagger';
import {
    IsString,
    MinLength,
} from 'class-validator';

export class UserDto {
    @ApiPropertyOptional({ description: 'User display name', example: 'john' })
    @IsString()
    name: string;

    @ApiProperty({ description: 'Password (min 6 characters)', example: 'secret123', minLength: 6 })
    @IsString()
    @MinLength(6)
    password: string;
}
