import { header } from '../../data/content';
import { useInstallPrompt } from '../../hooks/useInstallPrompt';
import { DownloadIcon } from './icons';

interface InstallButtonProps {
  /** header: small pill shown on desktop only; menu: full-width row in the mobile menu. */
  variant: 'header' | 'menu';
}

/** Shows an "Install app" action only when the browser offers an install prompt. */
export function InstallButton({ variant }: InstallButtonProps) {
  const { canInstall, promptInstall } = useInstallPrompt();
  if (!canInstall) return null;

  const className =
    variant === 'header'
      ? 'inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-line px-4 font-heading text-sm font-semibold text-muted transition-colors hover:text-ink max-lg:hidden'
      : 'flex min-h-11 w-full cursor-pointer items-center gap-2 font-heading text-sm font-semibold transition-colors hover:text-brand-green';

  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        void promptInstall();
      }}
    >
      <DownloadIcon className="size-4" />
      {header.installLabel}
    </button>
  );
}
