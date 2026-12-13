import { useEffect, useId, useRef, useState } from 'react';
import { header } from '../../data/content';
import { useTheme } from '../../hooks/useTheme';
import { LightEmblem } from '../brand/LightEmblem';
import { TorchWordmark } from '../brand/TorchWordmark';
import { ButtonLink } from '../ui/Button';
import { InstallButton } from '../ui/InstallButton';
import { MenuIcon, MoonIcon, SunIcon } from '../ui/icons';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-header backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          aria-label={header.homeLabel}
          className="flex items-center gap-2.5 rounded-lg"
        >
          <LightEmblem className="h-10 w-11 shrink-0" />
          <TorchWordmark />
        </a>

        <nav aria-label={header.mainNavLabel} className="max-lg:hidden">
          <ul className="flex items-center gap-6 font-heading text-sm font-semibold text-muted">
            {header.desktopNav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <InstallButton variant="header" />
          <button
            type="button"
            aria-label={header.themeToggleLabel}
            aria-pressed={isDark}
            onClick={toggleTheme}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-chip-fg"
          >
            {isDark ? <SunIcon className="size-4" /> : <MoonIcon className="size-4" />}
          </button>
          <ButtonLink href={header.cta.href} className="max-sm:hidden">
            {header.cta.label}
          </ButtonLink>
          <button
            ref={menuButtonRef}
            type="button"
            aria-label={header.menuButtonLabel}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-xl border border-line text-ink lg:hidden"
          >
            <MenuIcon className="size-5" />
          </button>
        </div>
      </div>

      <MobileMenu id={menuId} open={menuOpen} onNavigate={() => setMenuOpen(false)} />
    </header>
  );
}
