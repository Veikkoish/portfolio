export const colors = {
  bgDark: '#161514',
  hardware: '#1582e2',    // vivid blue
  software: '#9b65e2',    // lavender violet
  mechanical: '#da7400',  // punchy orange
  pcbs: '#2ecc71',        // board green
  text: '#f5f5f5',
  textSecondary: '#a0a0a0',
  cardBg: '#1a1a1a',
};
//#0c0804
//#05040c
export type Category = 'hardware' | 'software' | 'mechanical' | 'pcbs' | 'all';

export const categoryColors: Record<Exclude<Category, 'all'>, string> = {
  hardware: colors.hardware,
  software: colors.software,
  mechanical: colors.mechanical,
  pcbs: colors.pcbs,
};

