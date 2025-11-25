import {
    IsString
} from "class-validator";

export class TooltipDTO {
    @IsString()
    selector: string;

    @IsString()
    image: string;

    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsString()
    productId: string;
}