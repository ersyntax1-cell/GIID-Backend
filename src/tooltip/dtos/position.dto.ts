import {
    IsIn,
    IsOptional
} from "class-validator";

import {
    IMAGE_POSITION_VALUES,
    type ImagePositionType
} from "../constants/tooltip.constant";

export class PositionDto {
    @IsIn(IMAGE_POSITION_VALUES)
    @IsOptional()
    image?: ImagePositionType
}
