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

export class TooltipDto {
    @IsString()
    selector: string;

    @IsString()
    pathname: string;

    @IsString()
    @IsOptional()
    image?: string;

    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    description: string;

    @ValidateNested()
    @Type(() => PositionDto)
    position: PositionDto;

    @IsString()
    productId: Types.ObjectId;
}
