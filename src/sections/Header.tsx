import { CalmModeToggle } from '@/features/calm-mode/CalmModeToggle';
import styles from './Header.module.css';

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.name} href="#top">
        Matt Scott
      </a>
      <nav className={styles.nav} aria-label="Main">
        {navItems.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <CalmModeToggle />
    </header>
  );
}
