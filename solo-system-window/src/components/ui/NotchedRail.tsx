import { RailSegment } from './RailSegment';
import styles from './NotchedRail.module.css';

export type NotchedRailSide = 'left' | 'right';
export type NotchedRailVariant = 'slim' | 'standard' | 'heavy';

interface NotchedRailProps {
  side: NotchedRailSide;
  variant?: NotchedRailVariant;
  className?: string;
}

/**
 * A stepped, notched bracket column. The right-facing geometry is mirrored for
 * the left side; non-scaling strokes keep 1px spines crisp at any height.
 */
export function NotchedRail({ side, variant = 'standard', className }: NotchedRailProps) {
  const isHeavy = variant === 'heavy';

  return (
    <div
      className={[styles.rail, styles[side], styles[variant], className].filter(Boolean).join(' ')}
      aria-hidden="true"
    >
      {isHeavy ? <HeavyRailSvg side={side} /> : <StandardRailSvg side={side} />}
    </div>
  );
}

function StandardRailSvg({ side }: { side: NotchedRailSide }) {
  return (
    <RailSegment side={side} viewBox="0 0 28 640" className={styles.svg}>
      <path
        className={styles.shell}
        d="M16 0H23V38L19 42V96L23 100V136L18 141V250L22 254V298L16 304L22 310V390L18 394V474L23 479V528L18 533V602L23 607V640H14V614L9 609V542L12 538V530L8 526V478L12 474V394L8 390V310L14 304L8 298V254L12 250V141L8 136V100L12 96V42L8 38V28L12 24V14Z"
      />
      <path className={styles.clamp} d="M18 102 23 106V130L18 135 13 130V108Z" />
      <path className={styles.clamp} d="M18 481 23 485V524L18 529 13 524V490Z" />
      <path
        className={styles.trace}
        d="M15 16V44L11 48V92M11 106V132L14 137V246L16 250M19 318V386L15 390V470L20 475V524L15 529V598L19 604V628"
      />
      <path
        className={styles.spine}
        d="M23 2V38L19 42V96L23 100V136L18 141V250L22 254V298L16 304"
      />
      <path
        className={styles.spine}
        d="M22 312V390L18 394V474L23 479V528L18 533V602L23 607V638"
      />
      <path
        className={styles.teeth}
        d="M9 48h6M9 54h4M9 138h6M9 144h4M9 609h6M9 617h4"
      />
      <g className={styles.nodes}>
        <circle cx="21" cy="141" r="1.5" />
        <circle cx="18" cy="394" r="1.45" />
        <circle cx="21" cy="607" r="1.5" />
        <circle cx="11" cy="48" r="1.15" />
        <circle cx="12" cy="530" r="1.15" />
      </g>
    </RailSegment>
  );
}

function HeavyRailSvg({ side }: { side: NotchedRailSide }) {
  return (
    <RailSegment side={side} viewBox="0 0 38 640" className={styles.svg}>
      <path
        className={styles.shell}
        d="M23 0H34V34L28 40V98L34 104V146L26 154V244L34 252V306L24 314L32 322V400L26 406V476L34 484V534L26 542V596L34 604V640H20V616L13 609V600L18 593V544L11 537V486L17 479V406L10 400V316L19 306L11 298V252L17 244V156L10 148V104L16 98V42L10 34V24L16 18V14Z"
      />
      <path className={styles.clamp} d="M27 108H34V142L26 150 19 143V112Z" />
      <path className={styles.clamp} d="M26 486H34V530L26 538 18 530V492Z" />
      <path
        className={styles.heavyInner}
        d="M27 18H31V32L25 38V96L31 102V144L23 152V242L31 250V302L23 312V316L29 324V398L23 404V474L31 482V532L23 540V594L31 602V636H25V614L18 607V600L23 593V546L17 539V488L23 481V406L17 400V318L24 308L17 300V254L23 246V158L17 150V104L23 98V42L17 34V22Z"
      />
      <path
        className={styles.trace}
        d="M21 16V36L15 42V94M13 110V146L17 152V242L19 248M25 326V396L19 402V472L21 478M17 542V592L23 598V628"
      />
      <path
        className={styles.spine}
        d="M34 2V34L28 40V98L34 104V146L26 154V244L34 252V306L24 314"
      />
      <path
        className={styles.spine}
        d="M32 324V400L26 406V476L34 484V534L26 542V596L34 604V638"
      />
      <path
        className={styles.teeth}
        d="M10 46h7M10 53h5M10 608h7M10 616h5M19 109h7M19 115h4M18 488h7M18 494h4"
      />
      <g className={styles.nodes}>
        <circle cx="30" cy="154" r="1.8" />
        <circle cx="25" cy="314" r="1.7" />
        <circle cx="26" cy="406" r="1.8" />
        <circle cx="30" cy="542" r="1.8" />
        <circle cx="18" cy="40" r="1.4" />
        <circle cx="17" cy="606" r="1.4" />
      </g>
    </RailSegment>
  );
}
