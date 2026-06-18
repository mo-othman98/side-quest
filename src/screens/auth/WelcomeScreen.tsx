import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types';
import { Button } from '../../components';
import { useAuth } from '../../context/AuthContext';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const { width } = Dimensions.get('window');

export function WelcomeScreen({ navigation }: Props) {
  const { continueAsGuest } = useAuth();
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1A0A2E', colors.background, colors.background]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.glowOrb} />

      <SafeAreaView style={styles.content}>
        <View style={styles.heroSection}>
          <View style={styles.logoContainer}>
            <LinearGradient
              colors={[colors.primaryLight, colors.primary]}
              style={styles.logoGradient}
            >
              <Text style={styles.logoIcon}>⚔</Text>
            </LinearGradient>
          </View>

          <Text style={styles.title}>Side Quest</Text>
          <Text style={styles.tagline}>
            Discover adventures across Rabat. Complete quests, earn XP, level up.
          </Text>
        </View>

        <View style={styles.buttonSection}>
          <Button
            title="Create Account"
            onPress={() => navigation.navigate('SignUp')}
            size="lg"
          />
          <Button
            title="Log In"
            onPress={() => navigation.navigate('Login')}
            variant="outline"
            size="lg"
          />
          <Button
            title="Continue as Guest"
            onPress={continueAsGuest}
            variant="ghost"
            size="md"
          />
        </View>

        <Text style={styles.footer}>
          Explore Rabat • Share completions • Climb the ranks
        </Text>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  glowOrb: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: colors.primary,
    opacity: 0.08,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  heroSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  logoContainer: {
    marginBottom: spacing.md,
  },
  logoGradient: {
    width: 88,
    height: 88,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  logoIcon: {
    fontSize: 40,
  },
  title: {
    ...typography.hero,
    color: colors.text,
    textAlign: 'center',
  },
  tagline: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: spacing.lg,
  },
  buttonSection: {
    gap: spacing.sm,
  },
  footer: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
});
