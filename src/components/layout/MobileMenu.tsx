import { header } from '../../data/content';
import { ButtonLink } from '../ui/Button';
import { InstallButton } from '../ui/InstallButton';

interface MobileMenuProps {
  id: string;
  open: boolean;
  /** Called when a link is chosen, so the menu can close. */
  onNavigate: () => void;
}

export function MobileMenu({ id, open, onNavigate }: MobileMenuProps) {
  return (
    <div id={id} hidden={!open} className="border-t border-line bg-surface px-6 py-4 lg:hidden">
      <nav aria-label={header.mobileNavLabel}>
        <ul className="flex flex-col gap-1 font-heading text-sm font-semibold">
          {header.mobileNav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onNavigate}
                className="flex min-h-11 items-center transition-colors hover:text-brand-green"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <InstallButton variant="menu" />
        <ButtonLink
          href={header.cta.href}
          onClick={onNavigate}
          effect="fade"
          fullWidth
          className="mt-2"
        >
          {header.cta.label}
        </ButtonLink>
      </nav>
    </div>
  );
}
