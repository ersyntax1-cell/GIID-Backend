import {
    IsIn,
} from "class-validator";
import {
    GRABBER_ANIMATIONS,
    type GrabberAnimation,
} from "../constants/branding.constants";


export class GrabberDto {
    @IsIn(GRABBER_ANIMATIONS)
    animation: GrabberAnimation;
}