import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { AuroraTheme } from '../theme/auroraTheme';
import { AI_PROMPTS } from '../data/mockSalesData';
import { GlassCard } from '../components/GlassCard';

interface AIAssistantScreenProps {
  theme: AuroraTheme;
}

export const AIAssistantScreen: React.FC<AIAssistantScreenProps> = ({ theme }) => {
  const [selectedPromptId, setSelectedPromptId] = useState(AI_PROMPTS[0].id);
  const activePrompt = AI_PROMPTS.find((p) => p.id === selectedPromptId) || AI_PROMPTS[0];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      <LinearGradient
        colors={theme.primaryGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.bannerCard}
      >
        <View style={styles.bannerTitleRow}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
          <Text style={styles.bannerTitle}>SaleManager AI Copilot</Text>
        </View>
        <Text style={styles.bannerSub}>
          Tap a quick action below to generate forecasts, client messages, or product insights.
        </Text>
      </LinearGradient>

      {/* Quick Prompt Chips */}
      <View style={styles.chipWrap}>
        {AI_PROMPTS.map((prompt) => {
          const isSelected = prompt.id === selectedPromptId;
          return (
            <TouchableOpacity
              key={prompt.id}
              activeOpacity={0.85}
              onPress={() => setSelectedPromptId(prompt.id)}
              style={[
                styles.promptChip,
                {
                  backgroundColor: isSelected ? prompt.color : theme.chipInactiveBg,
                  borderColor: theme.glassBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.promptChipText,
                  { color: isSelected ? '#FFFFFF' : theme.textSecondary },
                ]}
              >
                {prompt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* AI Response Glass Card */}
      <GlassCard theme={theme} style={styles.responseCard}>
        <View style={styles.responseHeader}>
          <View style={[styles.dot, { backgroundColor: activePrompt.color }]} />
          <Text style={[styles.responseLabel, { color: activePrompt.color }]}>
            {activePrompt.label}
          </Text>
        </View>
        <Text style={[styles.responseText, { color: theme.textPrimary }]}>
          {activePrompt.response}
        </Text>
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
  bannerCard: {
    borderRadius: 24,
    padding: 18,
  },
  bannerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '900',
  },
  bannerSub: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
    lineHeight: 18,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  promptChip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 1,
  },
  promptChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  responseCard: {
    gap: 10,
  },
  responseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  responseLabel: {
    fontSize: 13,
    fontWeight: '800',
  },
  responseText: {
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
});
