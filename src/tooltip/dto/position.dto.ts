import {
    IsEnum,
    IsOptional
} from "class-validator";

import {
    TEXT_POSITION_VALUES,
    type TextPositionType
} from "src/shared/enums/tooltip.enum";

export class PositionDto {
    @IsEnum(TEXT_POSITION_VALUES)
    @IsOptional()
    image?: TextPositionType
}
