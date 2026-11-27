import { useEffect, useState } from 'preact/hooks';

export function currentRoute(): string {
  const h = location.hash.replace(/^#/, '');
  return h === '' ? '/' : h;
}

export function useRoute(): string {
  const [r, setR] = useState(currentRoute());
  useEffect(() => {
    const on = () => {
      setR(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return r;
}

export function navigate(path: string) {
  if (currentRoute() === path) return;
  location.hash = path;
}
