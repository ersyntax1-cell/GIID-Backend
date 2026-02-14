interface ColorPaletteItem {
    color: string;
    hover?: string;
}

type FontSize = "small" | "medium" | "large";
type FontAlignment = "left" | "center" | "right";

interface TypographyItem {
    size: FontSize;
    alignment: FontAlignment;
}

export interface BrandingModel {
    title: TypographyItem;
    description: TypographyItem;

    text: ColorPaletteItem;
    background: ColorPaletteItem;
    primaryButton: ColorPaletteItem;
    secondaryButton: ColorPaletteItem;
}