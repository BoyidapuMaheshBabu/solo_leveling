import { NotchedRail, type NotchedRailVariant } from './NotchedRail';

export interface PanelRailSlot {
  variant: NotchedRailVariant;
  className?: string;
}

interface PanelRailPairProps {
  left: PanelRailSlot;
  right: PanelRailSlot;
}

/**
 * Panel-local notched bracket pair. The rails stay direct children of the
 * panel shell so the panel's own CSS module controls their offsets; the outer
 * chassis rails use `RailSegment` directly instead of this local pair.
 */
export function PanelRailPair({ left, right }: PanelRailPairProps) {
  return (
    <>
      <NotchedRail side="left" variant={left.variant} className={left.className} />
      <NotchedRail side="right" variant={right.variant} className={right.className} />
    </>
  );
}
