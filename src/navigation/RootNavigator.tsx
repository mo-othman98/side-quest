import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { MainTabNavigator } from './MainTabNavigator';
import { QuestDetailsScreen } from '../screens/QuestDetailsScreen';
import { SubmitProofScreen } from '../screens/SubmitProofScreen';
import { MyCompletionsScreen } from '../screens/MyCompletionsScreen';
import { CompletionDetailScreen } from '../screens/CompletionDetailScreen';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="QuestDetails"
        component={QuestDetailsScreen}
        options={{
          title: 'Quest Details',
          headerBackTitle: 'Map',
          presentation: 'card',
        }}
      />
      <Stack.Screen
        name="SubmitProof"
        component={SubmitProofScreen}
        options={{
          title: 'Submit Proof',
          headerBackTitle: 'Back',
          presentation: 'card',
        }}
      />
      <Stack.Screen
        name="MyCompletions"
        component={MyCompletionsScreen}
        options={{
          title: 'My Completions',
          headerBackTitle: 'Profile',
        }}
      />
      <Stack.Screen
        name="CompletionDetail"
        component={CompletionDetailScreen}
        options={{
          title: 'Completion',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
}
