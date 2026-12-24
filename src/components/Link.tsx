import styles from './Link.module.css';

interface LinkProps {
  href: string;
  label: string;
  /** Read aloud after the label, for links that look identical, like "See the code". */
  context?: string;
  variant?: 'button' | 'text';
}

export function Link({ href, label, context, variant = 'text' }: LinkProps) {
  const isExternal = /^https?:/.test(href);

  return (
    <a
      className={styles[variant]}
      href={href}
      {...(isExternal && { target: '_blank', rel: 'noopener' })}
    >
      {label}
      {context && <span className="visually-hidden">: {context}</span>}
    </a>
  );
}
