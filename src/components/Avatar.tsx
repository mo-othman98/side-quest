import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, borderRadius, typography } from '../theme';

interface AvatarProps {
  username: string;
  size?: number;
}

export function Avatar({ username, size = 40 }: AvatarProps) {
  const initial = username.charAt(0).toUpperCase();
  const hue = username.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360;

  return (
    <View
      style={[
        styles.avatar,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `hsl(${hue}, 60%, 35%)`,
        },
      ]}
    >
      <Text style={[styles.initial, { fontSize: size * 0.4 }]}>{initial}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  initial: {
    color: colors.text,
    fontWeight: '700',
  },
});
