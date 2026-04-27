import { Redirect } from 'expo-router';
import { useApp } from '../context/AppContext';

export default function Index() {
  const { onboarded } = useApp();
  // Send new users to onboarding; returning users go directly to the home tab
  return <Redirect href={onboarded ? '/(tabs)/' : '/onboarding'} />;
}
