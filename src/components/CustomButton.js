import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, BORDERS } from '../constants/theme';

export default function CustomButton({ title, onPress, style, textStyle, disabled, loading, variant = 'primary' }) {
  const getBackgroundColor = () => {
    if (disabled) return COLORS.surfaceContainer;
    return variant === 'primary' ? COLORS.primaryContainer : COLORS.surfaceContainerLowest;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        style
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={COLORS.onBackground} />
      ) : (
        <Text style={[styles.text, textStyle, disabled && { color: COLORS.onSurfaceVariant }]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 50,
    borderWidth: BORDERS.width,
    borderColor: BORDERS.color,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  text: {
    fontFamily: 'Montserrat-Bold',
    fontSize: 18,
    color: COLORS.onBackground,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
