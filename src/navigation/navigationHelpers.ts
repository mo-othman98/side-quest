import { CommonActions, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';

export function resetToMain(navigation: NavigationProp<RootStackParamList>) {
  navigation.dispatch(
    CommonActions.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    })
  );
}
