export const IMAGE_POSITION_VALUES = ["top", "left", "right"] as const;
export type ImagePositionType = typeof IMAGE_POSITION_VALUES[number];