export const SIZE_VALUES = ["small", "medium", "large"] as const;
export type SizeType = typeof SIZE_VALUES[number];

export const TEXT_POSITION_VALUES = ["left", "center", "right"] as const;
export type TextPositionType = typeof TEXT_POSITION_VALUES[number];

export const IMAGE_POSITION_VALUES = ["top", "left", "right"] as const;
export type ImagePositionType = typeof IMAGE_POSITION_VALUES[number];