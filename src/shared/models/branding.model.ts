import { TextOptions } from "./text-options.model";
import { ColorPaletteItem } from "./color-palette.model";
import { GrabberAnimation } from "./grabber.model";
import { ButtonOptions } from "./button.model";

export interface BrandingModel {
    title: TextOptions;
    description: TextOptions;

    text: ColorPaletteItem;
    background: ColorPaletteItem;

    primaryButton: ColorPaletteItem;
    secondaryButton: ColorPaletteItem;

    button: ButtonOptions;
    
    grabberType: GrabberAnimation;
}