import React, { type ComponentProps } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors, radii } from '../theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type ButtonVariant = 'primary' | 'secondary' | 'light' | 'soft';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  icon?: IconName;
  trailingIcon?: IconName;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

const variantStyles: Record<
  ButtonVariant,
  { backgroundColor: string; borderColor: string; color: string }
> = {
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    color: colors.white,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    color: colors.ink,
  },
  light: {
    backgroundColor: colors.lime,
    borderColor: colors.lime,
    color: colors.primaryDark,
  },
  soft: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primarySoft,
    color: colors.primary,
  },
};

export const AppButton = ({
  label,
  onPress,
  icon,
  trailingIcon,
  variant = 'primary',
  disabled = false,
  loading = false,
  style,
}: AppButtonProps) => {
  const palette = variantStyles[variant];
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
          opacity: inactive ? 0.58 : pressed ? 0.86 : 1,
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={palette.color} />
      ) : icon ? (
        <Ionicons name={icon} size={19} color={palette.color} />
      ) : null}
      <Text style={[styles.label, { color: palette.color }]} numberOfLines={1}>
        {label}
      </Text>
      {trailingIcon && !loading ? (
        <Ionicons name={trailingIcon} size={19} color={palette.color} />
      ) : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    paddingHorizontal: 19,
    borderRadius: radii.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  label: {
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.1,
  },
});
