import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AuroraTheme } from '../theme/auroraTheme';
import { LIVE_FEED, OrderItem, WEEKLY_REVENUE } from '../data/mockSalesData';
import { GlassCard } from '../components/GlassCard';
import { GoalRing } from '../components/GoalRing';

interface HomeScreenProps {
  theme: AuroraTheme;
  orders: OrderItem[];
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ theme, orders }) => {
  const totalRevenue = 18450 + orders.slice(5).reduce((sum, o) => sum + o.amount, 0);
  const target = 22500;
  const percentage = Math.min(100, Math.round((totalRevenue / target) * 100));

  const newCount = orders.filter((o) => o.status === 'Pending').length;
  const shippingCount = orders.filter((o) => o.status === 'Shipping').length;
  const doneCount = orders.filter((o) => o.status === 'Paid').length;

  const maxWeekly = Math.max(...WEEKLY_REVENUE.map((w) => w.value));

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Monthly Target Hero Glass Card */}
      <GlassCard theme={theme} style={styles.heroCard}>
        <View style={styles.heroLeft}>
          <Text style={[styles.mutedLabel, { color: theme.textMuted }]}>Monthly Target</Text>
          <Text style={[styles.heroAmount, { color: theme.textPrimary }]}>
            ${totalRevenue.toLocaleString()}
          </Text>
          <Text style={styles.goalSubtext}>
            {percentage}% of ${target.toLocaleString()} goal
          </Text>
        </View>
        <GoalRing percentage={percentage} theme={theme} />
      </GlassCard>

      {/* 3 Vibrant Status Pills */}
      <View style={styles.pillRow}>
        <GlassCard theme={theme} style={styles.statusPill}>
          <View style={[styles.pillBadge, { backgroundColor: '#0EA5E9' }]}>
            <Text style={styles.pillBadgeText}>{newCount}</Text>
          </View>
          <Text style={[styles.pillTitle, { color: theme.textSecondary }]}>Pending</Text>
        </GlassCard>

        <GlassCard theme={theme} style={styles.statusPill}>
          <View style={[styles.pillBadge, { backgroundColor: '#EC4899' }]}>
            <Text style={styles.pillBadgeText}>{shippingCount}</Text>
          </View>
          <Text style={[styles.pillTitle, { color: theme.textSecondary }]}>Shipping</Text>
        </GlassCard>

        <GlassCard theme={theme} style={styles.statusPill}>
          <View style={[styles.pillBadge, { backgroundColor: '#10B981' }]}>
            <Text style={styles.pillBadgeText}>{doneCount}</Text>
          </View>
          <Text style={[styles.pillTitle, { color: theme.textSecondary }]}>Paid</Text>
        </GlassCard>
      </View>

      {/* Gradient Top Product Highlight Card */}
      <LinearGradient
        colors={theme.primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientHighlight}
      >
        <View style={styles.highlightHeader}>
          <Text style={styles.highlightTag}>TOP PRODUCT</Text>
          <View style={styles.growthChip}>
            <Text style={styles.growthChipText}>+32% MoM</Text>
          </View>
        </View>
        <Text style={styles.highlightTitle}>SmartPOS Terminal Kit</Text>
        <Text style={styles.highlightSub}>24 units sold · $6,200 revenue</Text>
      </LinearGradient>

      {/* Weekly Pulse Chart */}
      <GlassCard theme={theme}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>Weekly Pulse</Text>
          <Text style={[styles.sectionMeta, { color: theme.badgeText }]}>Dec 1 – 7</Text>
        </View>
        <View style={styles.chartRow}>
          {WEEKLY_REVENUE.map((item) => {
            const barHeight = Math.max(18, Math.round((item.value / maxWeekly) * 76));
            return (
              <View key={item.day} style={styles.barColumn}>
                <View style={[styles.bar, { height: barHeight, backgroundColor: item.color }]} />
                <Text style={[styles.barLabel, { color: theme.textMuted }]}>{item.day}</Text>
              </View>
            );
          })}
        </View>
      </GlassCard>

      {/* Live Feed */}
      <GlassCard theme={theme}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary, marginBottom: 10 }]}>
          Live Feed
        </Text>
        <View style={styles.feedList}>
          {LIVE_FEED.map((item) => (
            <View key={item.id} style={styles.feedRow}>
              <View style={styles.feedLeft}>
                <View style={[styles.feedDot, { backgroundColor: item.accentColor }]} />
                <Text style={[styles.feedMsg, { color: theme.textSecondary }]} numberOfLines={1}>
                  {item.message}
                </Text>
              </View>
              <Text style={[styles.feedAmount, { color: item.accentColor }]}>
                {item.amountLabel}
              </Text>
            </View>
          ))}
        </View>
      </GlassCard>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 104,
    gap: 14,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroLeft: {
    flex: 1,
    paddingRight: 12,
  },
  mutedLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  heroAmount: {
    fontSize: 28,
    fontWeight: '900',
    marginTop: 2,
  },
  goalSubtext: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
    marginTop: 4,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statusPill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 20,
  },
  pillBadge: {
    width: 30,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  pillBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  pillTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
  gradientHighlight: {
    borderRadius: 24,
    padding: 18,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 5,
  },
  highlightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  highlightTag: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  growthChip: {
    backgroundColor: 'rgba(255,255,255,0.24)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  growthChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  highlightTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    marginTop: 6,
  },
  highlightSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  sectionMeta: {
    fontSize: 12,
    fontWeight: '700',
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 98,
    paddingTop: 6,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  bar: {
    width: 22,
    borderRadius: 10,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  feedList: {
    gap: 10,
  },
  feedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  feedLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  feedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  feedMsg: {
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  feedAmount: {
    fontSize: 13,
    fontWeight: '800',
  },
});
