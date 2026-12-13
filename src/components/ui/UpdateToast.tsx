import { useRegisterSW } from 'virtual:pwa-register/react';
import { updateToast } from '../../data/content';
import { Button } from './Button';
import { CloseIcon } from './icons';

/** Registers the service worker and offers a refresh when a new version is waiting. */
export function UpdateToast() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW();

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center sm:inset-x-auto sm:right-6 sm:bottom-6"
    >
      {needRefresh && (
        <div className="pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl border border-line bg-surface py-2 pr-2 pl-4 text-fg shadow-lift">
          <p className="flex-1 font-heading text-sm font-bold">{updateToast.message}</p>
          <Button
            onClick={() => {
              void updateServiceWorker();
            }}
          >
            {updateToast.action}
          </Button>
          <button
            type="button"
            aria-label={updateToast.dismissLabel}
            onClick={() => setNeedRefresh(false)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:text-ink"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
