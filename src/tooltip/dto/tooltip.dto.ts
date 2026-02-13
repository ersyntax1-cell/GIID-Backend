import {
    IsString,
    IsEnum,
    ValidateNested,
    IsOptional
} from "class-validator";
import {
    Type
} from "class-transformer";
import {
    TEXT_POSITION_VALUES,
    type TextPositionType,
} from "src/shared/enums/tooltip.enum";

class PositionDTO {
    @IsEnum(TEXT_POSITION_VALUES)
    @IsOptional()
    image?: TextPositionType
}

export class TooltipDTO {
    @IsString()
    selector: string;

    @IsString()
    pathname: string;

    @IsString()
    @IsOptional()
    image?: string;

    @IsString()
    title: string;

    @IsString()
    @IsOptional()
    description?: string;

    @ValidateNested()
    @Type(() => PositionDTO)
    position: PositionDTO;

    @IsString()
    productId: string;
}
