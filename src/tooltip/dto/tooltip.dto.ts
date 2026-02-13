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
    SIZE_VALUES,
    TEXT_POSITION_VALUES,
    type TextPositionType,
    type SizeType,
    type ImagePositionType,
} from "src/shared/enums/tooltip.enums";

class SizeDTO {
    @IsEnum(SIZE_VALUES)
    title: SizeType;

    @IsEnum(SIZE_VALUES)
    description: SizeType;
}

class PositionDTO {
    @IsEnum(TEXT_POSITION_VALUES)
    @IsOptional()
    image?: TextPositionType

    @IsEnum(TEXT_POSITION_VALUES)
    title: ImagePositionType;

    @IsEnum(TEXT_POSITION_VALUES)
    description: TextPositionType;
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
    @Type(() => SizeDTO)
    size: SizeDTO;

    @ValidateNested()
    @Type(() => PositionDTO)
    position: PositionDTO;

    @IsString()
    productId: string;
}
