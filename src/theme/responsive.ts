import { useWindowDimensions } from 'react-native';

export const MAX_CONTENT_WIDTH = 1080;

export const useResponsive = () => {
  const { width, height } = useWindowDimensions();
  const isCompact = width < 360;
  const isSmall = width < 390;
  const isTablet = width >= 700;
  const isWide = width >= 960;
  const gutter = isTablet ? 32 : isCompact ? 16 : 20;
  const contentWidth = Math.min(width, MAX_CONTENT_WIDTH) - gutter * 2;

  return {
    width,
    height,
    isCompact,
    isSmall,
    isTablet,
    isWide,
    gutter,
    contentWidth,
  };
};

export const clamp = (value: number, minimum: number, maximum: number) =>
  Math.min(Math.max(value, minimum), maximum);
