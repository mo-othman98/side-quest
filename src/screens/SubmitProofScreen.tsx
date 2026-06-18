import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { RootStackParamList } from '../types';
import { useQuests } from '../context/QuestContext';
import { Button, CategoryBadge, XPBadge, Card } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';
import { isAiModerationEnabled } from '../services/moderationService';
import { resetToMain } from '../navigation/navigationHelpers';

type Props = NativeStackScreenProps<RootStackParamList, 'SubmitProof'>;

export function SubmitProofScreen({ route, navigation }: Props) {
  const { questId } = route.params;
  const { getQuestById, submitQuestProof, activeQuestId, isQuestCompleted } = useQuests();
  const quest = getQuestById(questId);

  const [mediaUri, setMediaUri] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'photo' | 'video'>('photo');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [moderationStep, setModerationStep] = useState<string | null>(null);
  const [justCompleted, setJustCompleted] = useState(false);

  const completed = isQuestCompleted(questId);

  useFocusEffect(
    useCallback(() => {
      if (completed && !isSubmitting) {
        resetToMain(navigation);
      }
    }, [completed, isSubmitting, navigation])
  );

  useEffect(() => {
    if (justCompleted) {
      resetToMain(navigation);
    }
  }, [justCompleted, navigation]);

  if (!quest) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Quest not found</Text>
      </SafeAreaView>
    );
  }

  const isActive = activeQuestId === quest.id;
  const aiEnabled = isAiModerationEnabled();

  const captureWithCamera = async (type: 'photo' | 'video') => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Camera required', 'Side Quest requires camera access to capture live quest proof.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: type === 'video' ? ['videos'] : ['images'],
      allowsEditing: true,
      quality: 0.85,
      videoMaxDuration: 30,
    });

    if (!result.canceled && result.assets[0]) {
      setMediaUri(result.assets[0].uri);
      setMediaType(type);
    }
  };

  const handleSubmit = async () => {
    if (!mediaUri) {
      Alert.alert('Capture proof', 'Use your camera to take live proof before submitting.');
      return;
    }

    if (!isActive) {
      Alert.alert('Quest not active', 'Activate this quest first, then submit your proof.');
      return;
    }

    setIsSubmitting(true);
    setModerationStep('Uploading proof...');

    try {
      setModerationStep(aiEnabled ? 'AI reviewing your submission...' : 'Running safety check...');

      const result = await submitQuestProof(questId, mediaUri, mediaType);

      setIsSubmitting(false);
      setModerationStep(null);
      setJustCompleted(true);

      Alert.alert(
        'Quest Complete! 🎉',
        `+${result.xpEarned} XP earned!\nYour proof is now live on the feed.`
      );
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      Alert.alert('Submission Blocked', message);
      setIsSubmitting(false);
      setModerationStep(null);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.questHeader}>
          <Text style={styles.questTitle}>{quest.title}</Text>
          <View style={styles.badges}>
            <CategoryBadge category={quest.category} size="sm" />
            <XPBadge xp={quest.xpReward} size="sm" />
          </View>
        </View>

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="camera" size={20} color={colors.primaryLight} />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>Live Camera Proof</Text>
              <Text style={styles.infoBody}>
                Proof must be captured in the moment — no gallery uploads. Take a fresh photo or video of your quest.
              </Text>
            </View>
          </View>
        </Card>

        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="shield-checkmark" size={20} color={colors.primaryLight} />
            <View style={styles.infoText}>
              <Text style={styles.infoTitle}>AI Safety Review</Text>
              <Text style={styles.infoBody}>
                {aiEnabled
                  ? 'Your proof is scanned by AI before appearing on the public feed.'
                  : 'Demo mode: all submissions pass. Add EXPO_PUBLIC_OPENAI_API_KEY for real AI moderation.'}
              </Text>
            </View>
          </View>
        </Card>

        <Text style={styles.sectionTitle}>Your Proof</Text>

        {mediaUri ? (
          <View style={styles.previewContainer}>
            {mediaType === 'photo' ? (
              <Image source={{ uri: mediaUri }} style={styles.preview} />
            ) : (
              <View style={styles.videoPreview}>
                <Ionicons name="videocam" size={48} color={colors.primaryLight} />
                <Text style={styles.videoLabel}>Video selected</Text>
              </View>
            )}
            <Button
              title="Retake"
              onPress={() => setMediaUri(null)}
              variant="ghost"
              size="sm"
              style={styles.changeBtn}
            />
          </View>
        ) : (
          <View style={styles.emptyPreview}>
            <Ionicons name="camera-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>Open your camera to capture proof</Text>
          </View>
        )}

        <View style={styles.pickSection}>
          <Button
            title="Take Photo"
            onPress={() => captureWithCamera('photo')}
            variant="primary"
            size="lg"
            icon={<Ionicons name="camera" size={20} color={colors.text} />}
          />

          {(quest.category === 'sports' || quest.category === 'social') && (
            <Button
              title="Record Video"
              onPress={() => captureWithCamera('video')}
              variant="outline"
              size="lg"
              icon={<Ionicons name="videocam" size={20} color={colors.primaryLight} />}
            />
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={isSubmitting ? 'Reviewing...' : 'Submit Proof'}
          onPress={handleSubmit}
          size="lg"
          loading={isSubmitting}
          disabled={!mediaUri || !isActive || isSubmitting}
          icon={<Ionicons name="cloud-upload" size={20} color={colors.text} />}
        />
        {!isActive && (
          <Text style={styles.warning}>Activate this quest before submitting proof.</Text>
        )}
      </View>

      {isSubmitting && (
        <View style={styles.moderationOverlay}>
          <View style={styles.moderationCard}>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text style={styles.moderationTitle}>Reviewing submission</Text>
            <Text style={styles.moderationStep}>{moderationStep}</Text>
            <View style={styles.moderationSteps}>
              <ModerationStep label="Scanning content" done={moderationStep !== 'Uploading proof...'} />
              <ModerationStep label="Checking safety" done={moderationStep?.includes('reviewing') || moderationStep?.includes('safety')} active={moderationStep?.includes('reviewing') || moderationStep?.includes('safety')} />
              <ModerationStep label="Publishing to feed" done={false} />
            </View>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

function ModerationStep({ label, done, active }: { label: string; done?: boolean; active?: boolean }) {
  return (
    <View style={styles.stepRow}>
      <Ionicons
        name={done ? 'checkmark-circle' : active ? 'ellipse' : 'ellipse-outline'}
        size={16}
        color={done ? colors.success : active ? colors.primary : colors.textMuted}
      />
      <Text style={[styles.stepLabel, active && styles.stepLabelActive]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: 120,
  },
  questHeader: {
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  questTitle: {
    ...typography.title,
    color: colors.text,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  infoCard: {
    marginBottom: spacing.lg,
  },
  infoRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
    marginBottom: 4,
  },
  infoBody: {
    ...typography.small,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  previewContainer: {
    marginBottom: spacing.lg,
  },
  preview: {
    width: '100%',
    height: 280,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.cardElevated,
  },
  videoPreview: {
    width: '100%',
    height: 200,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  videoLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  changeBtn: {
    alignSelf: 'center',
    marginTop: spacing.sm,
  },
  emptyPreview: {
    height: 200,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  pickSection: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.xs,
  },
  warning: {
    ...typography.small,
    color: colors.warning,
    textAlign: 'center',
  },
  moderationOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.overlay,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  moderationCard: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    width: '100%',
    maxWidth: 320,
    gap: spacing.sm,
  },
  moderationTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginTop: spacing.sm,
  },
  moderationStep: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  moderationSteps: {
    alignSelf: 'stretch',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  stepLabel: {
    ...typography.small,
    color: colors.textMuted,
  },
  stepLabelActive: {
    color: colors.primaryLight,
    fontWeight: '600',
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
