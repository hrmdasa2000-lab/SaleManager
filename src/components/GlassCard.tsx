import React from 'react';
import { Platform, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { AuroraTheme } from '../theme/auroraTheme';

interface GlassCardProps {
  theme: AuroraTheme;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  theme,
  children,
  style,
  intensity = 45,
}) => {
  const containerStyle: StyleProp<ViewStyle> = [
    styles.card,
    {
      backgroundColor: theme.glassSurface,
      borderColor: theme.glassBorder,
    },
    style,
  ];

  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          containerStyle,
          // @ts-ignore web backdropFilter support
          { backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' },
        ]}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView
      intensity={intensity}
      tint={theme.mode === 'dark' ? 'dark' : 'light'}
      style={containerStyle}
    >
      {children}
    </BlurView>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 16,
    overflow: 'hidden',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
  },
});
