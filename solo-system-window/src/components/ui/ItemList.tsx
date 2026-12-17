import type { ReactNode } from 'react';
import styles from './ItemList.module.css';

interface ItemListProps {
  label: string;
  className?: string;
  children: ReactNode;
}

/** Shared vertical list container for panel rows (skills, quest objectives). */
export function ItemList({ label, className, children }: ItemListProps) {
  return (
    <ul className={[styles.list, className].filter(Boolean).join(' ')} aria-label={label}>
      {children}
    </ul>
  );
}

interface ItemRowProps {
  className?: string;
  children: ReactNode;
}

/** Shared list-row wrapper; the panel CSS module owns the row's visual layout. */
export function ItemRow({ className, children }: ItemRowProps) {
  return <li className={className}>{children}</li>;
}
