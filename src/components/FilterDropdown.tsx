import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography, borderRadius } from '../theme';

export interface DropdownOption<T> {
  value: T;
  label: string;
  subtitle?: string;
  icon?: React.ReactNode;
  count?: number;
}

interface FilterDropdownProps<T> {
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onSelect: (value: T) => void;
  flex?: number;
}

export function FilterDropdown<T extends string | null>({
  label,
  value,
  options,
  onSelect,
  flex = 1,
}: FilterDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const selected = options.find((o) => o.value === value) ?? options[0];

  const handleSelect = (option: DropdownOption<T>) => {
    onSelect(option.value);
    setOpen(false);
  };

  return (
    <>
      <TouchableOpacity
        style={[styles.trigger, { flex }]}
        onPress={() => setOpen(true)}
        activeOpacity={0.8}
      >
        <Text style={styles.triggerLabel}>{label}</Text>
        <View style={styles.triggerRow}>
          {selected.icon}
          <Text style={styles.triggerValue} numberOfLines={1}>{selected.label}</Text>
          <Ionicons name="chevron-down" size={14} color={colors.textSecondary} />
        </View>
      </TouchableOpacity>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable style={styles.menu} onPress={(e) => e.stopPropagation()}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuTitle}>{label}</Text>
              <TouchableOpacity onPress={() => setOpen(false)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Ionicons name="close" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <FlatList
              data={options}
              keyExtractor={(item) => String(item.value ?? 'all')}
              renderItem={({ item }) => {
                const active = item.value === value;
                return (
                  <TouchableOpacity
                    style={[styles.option, active && styles.optionActive]}
                    onPress={() => handleSelect(item)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.optionLeft}>
                      {item.icon}
                      <View style={styles.optionText}>
                        <Text style={[styles.optionLabel, active && styles.optionLabelActive]}>
                          {item.label}
                        </Text>
                        {item.subtitle && (
                          <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
                        )}
                      </View>
                    </View>
                    <View style={styles.optionRight}>
                      {item.count !== undefined && (
                        <Text style={[styles.optionCount, active && styles.optionCountActive]}>
                          {item.count}
                        </Text>
                      )}
                      {active && <Ionicons name="checkmark" size={18} color={colors.primaryLight} />}
                    </View>
                  </TouchableOpacity>
                );
              }}
              showsVerticalScrollIndicator={false}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  trigger: {
    backgroundColor: colors.cardElevated,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
  },
  triggerLabel: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  triggerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  triggerValue: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  menu: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    maxHeight: '70%',
    overflow: 'hidden',
  },
  menuHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuTitle: {
    ...typography.subtitle,
    color: colors.text,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  optionActive: {
    backgroundColor: `${colors.primary}15`,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  optionText: {
    flex: 1,
  },
  optionLabel: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
  },
  optionLabelActive: {
    color: colors.primaryLight,
  },
  optionSubtitle: {
    ...typography.small,
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 1,
  },
  optionRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  optionCount: {
    ...typography.small,
    color: colors.textMuted,
    fontWeight: '700',
  },
  optionCountActive: {
    color: colors.primaryLight,
  },
});
