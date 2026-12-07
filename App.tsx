import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { darkAuroraTheme, lightAuroraTheme, ThemeMode } from './src/theme/auroraTheme';
import { INITIAL_ORDERS, OrderItem } from './src/data/mockSalesData';
import { AuroraBackground } from './src/components/AuroraBackground';
import { FloatingNavBar, TabKey } from './src/components/FloatingNavBar';
import { HomeScreen } from './src/screens/HomeScreen';
import { OrdersScreen } from './src/screens/OrdersScreen';
import { AIAssistantScreen } from './src/screens/AIAssistantScreen';

export default function App() {
  const systemScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    systemScheme === 'dark' ? 'dark' : 'light'
  );
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);

  const theme = themeMode === 'dark' ? darkAuroraTheme : lightAuroraTheme;

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddOrder = (newOrder: OrderItem) => {
    setOrders((prev) => [newOrder, ...prev]);
  };

  return (
    <SafeAreaProvider>
      <AuroraBackground theme={theme}>
        <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />
        <SafeAreaView style={styles.safeArea} edges={['top']}>
          {/* App Header with Light / Dark Toggle */}
          <View style={styles.header}>
            <View>
              <View style={[styles.badge, { backgroundColor: theme.badgeBg }]}>
                <Text style={[styles.badgeText, { color: theme.badgeText }]}>
                  AURORA GLASS · PRO
                </Text>
              </View>
              <Text style={[styles.title, { color: theme.textPrimary }]}>SaleManager</Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={toggleTheme}
              accessibilityLabel="Toggle light and dark mode"
              style={[
                styles.themeToggleBtn,
                {
                  backgroundColor: theme.glassSurface,
                  borderColor: theme.glassBorder,
                },
              ]}
            >
              <Ionicons
                name={theme.mode === 'dark' ? 'sunny' : 'moon'}
                size={18}
                color={theme.mode === 'dark' ? '#FACC15' : '#0284C7'}
              />
              <Text style={[styles.themeToggleText, { color: theme.textPrimary }]}>
                {theme.mode === 'dark' ? 'Day' : 'Night'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Active Screen */}
          <View style={styles.screenContainer}>
            {activeTab === 'home' && <HomeScreen theme={theme} orders={orders} />}
            {activeTab === 'orders' && (
              <OrdersScreen theme={theme} orders={orders} onAddOrder={handleAddOrder} />
            )}
            {activeTab === 'ai' && <AIAssistantScreen theme={theme} />}
          </View>

          {/* Floating Bottom Navigation */}
          <FloatingNavBar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            theme={theme}
          />
        </SafeAreaView>
      </AuroraBackground>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    marginTop: 4,
    letterSpacing: -0.4,
  },
  themeToggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  themeToggleText: {
    fontSize: 12,
    fontWeight: '700',
  },
  screenContainer: {
    flex: 1,
  },
});
