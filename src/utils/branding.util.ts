import { BrandingModel } from "src/common/models/branding.model";

export const DEFAULT_BRANING: BrandingModel = {
    title: {
        size: "small",
        alignment: "left",
    },
    description: {
        size: "small",
        alignment: "left",
    },
    text: {
        color: "#495560",
    },
    background: {
        color: "#F5F5F5",
    },
    primaryButton: {
        color: "#EB306E",
        hover: "#CF275F",
    },
    secondaryButton: {
        color: "#000000",
        hover: "#363636",
    },
    button: {
        alignment: "left",
        radius: 4,
    },
    grabberType: "pulse-rounded",
}