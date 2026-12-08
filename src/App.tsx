import { MotionConfig } from 'framer-motion';
import { useEffect } from 'react';
import { AppRouter } from './app/router/AppRouter';

export function App() {
  useEffect(() => {
    const handleVisibility = () => {
      document.documentElement.setAttribute(
        'data-page-hidden',
        document.hidden ? 'true' : 'false'
      );
    };
    handleVisibility();
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AppRouter />
    </MotionConfig>
  );
}

export default App;
