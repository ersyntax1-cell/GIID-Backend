export const FONT_SIZE_VALUES = ['small', 'medium', 'large'] as const;
export type FontSize = typeof FONT_SIZE_VALUES[number];

export const FONT_ALIGNMENT_VALUES = ['left', 'center', 'right'] as const;
export type FontAlignment = typeof FONT_ALIGNMENT_VALUES[number];

