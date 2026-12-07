import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import { AuroraTheme } from '../theme/auroraTheme';

interface GoalRingProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  theme: AuroraTheme;
}

export const GoalRing: React.FC<GoalRingProps> = ({
  percentage,
  size = 82,
  strokeWidth = 9,
  theme,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percentage));
  const strokeDashoffset = circumference - (circumference * clamped) / 100;

  return (
    <View style={[styles.wrapper, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Defs>
          <LinearGradient id="auroraRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.primaryGradient[0]} />
            <Stop offset="50%" stopColor={theme.primaryGradient[1]} />
            <Stop offset="100%" stopColor={theme.primaryGradient[2]} />
          </LinearGradient>
        </Defs>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={theme.ringTrack}
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#auroraRing)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
          fill="transparent"
        />
      </Svg>
      <View style={styles.labelContainer}>
        <Text style={[styles.percentText, { color: theme.textPrimary }]}>{clamped}%</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  labelContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  percentText: {
    fontSize: 15,
    fontWeight: '800',
  },
});
