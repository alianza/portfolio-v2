import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

declare global {
  interface Window {
    netlifyIdentity?: {
      on(event: 'init', callback: (user: unknown | null) => void): void;
      on(event: 'login', callback: () => void): void;
    };
  }
}

export function useNetlifyIdentityRedirect() {
  const router = useRouter();

  useEffect(() => {
    if (window.netlifyIdentity) {
      window.netlifyIdentity.on('init', (user) => {
        if (!user) {
          window.netlifyIdentity.on('login', () => {
            router.push('/admin/');
          });
        }
      });
    }
  }, [router]);
}

export function useDarkMode(options = { initialMode: null }) {
  const [darkMode, setDarkMode] = useState<boolean | null>(() =>
    typeof window === 'undefined' ? options.initialMode : window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  useEffect(() => {
    const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const darkModeListener = (e) => setDarkMode(e.matches);
    darkModeMediaQuery.addEventListener('change', darkModeListener);

    return () => {
      darkModeMediaQuery.removeEventListener('change', darkModeListener);
    };
  }, []);

  return darkMode;
}

/**
 * A wrapper for useEffect that allows for async functions
 * @param asyncEffect {function}
 * @param dependencies {any[]}
 */
export function useAsyncEffect(asyncEffect, dependencies = undefined) {
  useEffect(() => {
    asyncEffect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
