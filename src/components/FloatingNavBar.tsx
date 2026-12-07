import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuroraTheme } from '../theme/auroraTheme';

export type TabKey = 'home' | 'orders' | 'ai';

interface FloatingNavBarProps {
  activeTab: TabKey;
  onSelectTab: (tab: TabKey) => void;
  theme: AuroraTheme;
}

const TABS: { key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'home', label: 'Home', icon: 'sparkles-outline' },
  { key: 'orders', label: 'Orders', icon: 'receipt-outline' },
  { key: 'ai', label: 'AI', icon: 'planet-outline' },
];

export const FloatingNavBar: React.FC<FloatingNavBarProps> = ({
  activeTab,
  onSelectTab,
  theme,
}) => {
  return (
    <View
      style={[
        styles.navWrapper,
        {
          backgroundColor: theme.glassNavSurface,
          borderColor: theme.glassBorder,
        },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        if (isActive) {
          return (
            <TouchableOpacity
              key={tab.key}
              activeOpacity={0.85}
              onPress={() => onSelectTab(tab.key)}
              style={styles.tabButton}
            >
              <LinearGradient
                colors={[theme.primaryGradient[0], theme.primaryGradient[1]]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.activePill}
              >
                <Ionicons name={tab.icon} size={16} color="#FFFFFF" />
                <Text style={styles.activeLabel}>{tab.label}</Text>
              </LinearGradient>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={tab.key}
            activeOpacity={0.75}
            onPress={() => onSelectTab(tab.key)}
            style={styles.inactivePill}
          >
            <Ionicons name={tab.icon} size={16} color={theme.textMuted} />
            <Text style={[styles.inactiveLabel, { color: theme.textMuted }]}>{tab.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  navWrapper: {
    position: 'absolute',
    bottom: 18,
    left: 20,
    right: 20,
    borderRadius: 999,
    borderWidth: 1,
    padding: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  tabButton: {
    flex: 1,
  },
  activePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 999,
  },
  activeLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  inactivePill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  inactiveLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
});
