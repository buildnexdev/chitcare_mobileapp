import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { Splash } from '../src/Splash';
import { useAuth } from '../src/auth/AuthContext';

const SPLASH_MS = 2200;

export default function Index() {
  const { session, ready } = useAuth();
  const [minTimeDone, setMinTimeDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeDone(true), SPLASH_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!ready || !minTimeDone) {
    return <Splash />;
  }

  return <Redirect href={session ? '/groups' : '/login'} />;
}
