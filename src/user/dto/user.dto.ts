import {
    IsString,
    MinLength,
    IsOptional
} from 'class-validator';

export class UserDto {
    @IsOptional()
    @IsString()
    name: string;

    @IsString()
    @MinLength(6)
    password: string;
}
