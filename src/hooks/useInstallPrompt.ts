import { useSyncExternalStore } from 'react';
import { useMediaQuery } from './useMediaQuery';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: readonly string[];
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

declare global {
  interface WindowEventMap {
    beforeinstallprompt: BeforeInstallPromptEvent;
  }
}

// `beforeinstallprompt` can fire before React mounts, so capture it at module load.
let deferredPrompt: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();

const notify = () => {
  listeners.forEach((listener) => {
    listener();
  });
};

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  notify();
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  notify();
});

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => deferredPrompt !== null;

async function promptInstall(): Promise<void> {
  const event = deferredPrompt;
  if (!event) return;
  // A prompt event can only be used once.
  deferredPrompt = null;
  notify();
  await event.prompt();
  await event.userChoice;
}

export function useInstallPrompt() {
  const hasPrompt = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const isStandalone = useMediaQuery('(display-mode: standalone)');

  return { canInstall: hasPrompt && !isStandalone, promptInstall };
}
