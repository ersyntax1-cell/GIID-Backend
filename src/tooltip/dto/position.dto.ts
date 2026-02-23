import {
    IsEnum,
    IsOptional
} from "class-validator";

import {
    TEXT_POSITION_VALUES,
    type TextPositionType
} from "src/shared/constants/tooltip.constant";

export class PositionDto {
    @IsEnum(TEXT_POSITION_VALUES)
    @IsOptional()
    image?: TextPositionType
}
