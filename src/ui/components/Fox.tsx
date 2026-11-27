import { useStore } from '../store';

/** Kleines, eigenes Fuchs-Maskottchen (abschaltbar in den Einstellungen). */
export function FoxIcon({ size = 64 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <path d="M10 8 L24 22 L12 30 Z" fill="#e07b2a" />
      <path d="M54 8 L40 22 L52 30 Z" fill="#e07b2a" />
      <path d="M14 12 L21 21 L15 26 Z" fill="#3b2412" />
      <path d="M50 12 L43 21 L49 26 Z" fill="#3b2412" />
      <path d="M8 28 Q32 6 56 28 L46 48 Q32 60 18 48 Z" fill="#f5a04a" />
      <path d="M18 40 Q32 34 46 40 L42 50 Q32 58 22 50 Z" fill="#fff4e6" />
      <circle cx="24" cy="34" r="3.2" fill="#1a1206" />
      <circle cx="40" cy="34" r="3.2" fill="#1a1206" />
      <circle cx="25" cy="33" r="1" fill="#fff" />
      <circle cx="41" cy="33" r="1" fill="#fff" />
      <path d="M29 44 Q32 47 35 44 Q32 41 29 44 Z" fill="#1a1206" />
      <path d="M44 8 a4 4 0 1 0 0.1 0" fill="#ffd166" opacity=".9" />
    </svg>
  );
}

export function Fox({ text }: { text: string }) {
  const { settings } = useStore();
  if (!settings.mascot) return null;
  return (
    <div class="fox card tight" role="note">
      <FoxIcon />
      <div class="bubble">{text}</div>
    </div>
  );
}
