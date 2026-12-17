import { RailSegment, type RailSide } from '../ui/RailSegment';
import styles from './SideBracketRails.module.css';

/**
 * Layer 1 — tall stepped outer bracket columns hugging the deck edges.
 * Each rail is an inline SVG chassis with a filled stepped shell, bright
 * outer spine, inner trace, three lit clamps and tick teeth. Energy wisps are
 * two small CSS-blurred gradient blobs per side.
 */
export function SideBracketRails() {
  return (
    <div className={styles.rails} aria-hidden="true">
      <div className={`${styles.rail} ${styles.railLeft}`}>
        <span className={`${styles.wisp} ${styles.wispTop}`} />
        <OuterRailSvg side="left" />
        <span className={`${styles.wisp} ${styles.wispBottom}`} />
      </div>
      <div className={`${styles.rail} ${styles.railRight}`}>
        <span className={`${styles.wisp} ${styles.wispTop}`} />
        <OuterRailSvg side="right" />
        <span className={`${styles.wisp} ${styles.wispBottom}`} />
      </div>
    </div>
  );
}

function OuterRailSvg({ side }: { side: RailSide }) {
  return (
    <RailSegment side={side} viewBox="0 0 44 760" className={styles.art}>
      <path
        className={styles.shell}
        d="M36 0H44V56L39 63V116L44 123V170L37 178V272L44 280V342L36 350L44 358V454L38 462V556L44 564V642L37 650V708L42 715V760H31V716L24 708V654L31 646V566L23 558V464L30 456V360L22 350L30 342V282L22 274V180L29 172V126L22 119V66L30 58V28L34 24V14Z"
      />
      <path
        className={styles.clamp}
        d="M30 28H40L44 34V58L38 64H30Z"
      />
      <path
        className={styles.clamp}
        d="M30 276H41L44 281V334L36 344H27L23 338V288L27 282Z"
      />
      <path
        className={styles.clamp}
        d="M30 462H42L44 468V550L38 558H29L24 552V470L26 466Z"
      />
      <path
        className={styles.clamp}
        d="M30 650H41L43 656V704L37 712H29L25 706V658L27 654Z"
      />
      <path
        className={styles.guide}
        d="M40 196V258M40 366V442M40 580V634M28 74V108M30 378V448M32 594V636"
      />
      <path
        className={styles.trace}
        d="M34 18V40L28 46V60L34 66V114L28 121V168L34 176V268L36 276V284L30 292V338L34 346V356L36 362V448L32 456V554L36 562V638L30 646V702L34 710V742"
      />
      <path
        className={styles.spine}
        d="M44 4V56L39 63V116L44 123V170L37 178V272L44 280V342L36 350"
      />
      <path
        className={styles.spine}
        d="M44 358V454L38 462V556L44 564V642L37 650V708L42 715V756"
      />
      <path
        className={styles.teeth}
        d="M22 178h10M22 186h7M22 280h14M22 288h9M22 558h14M22 566h9M22 708h12M22 716h8M36 146h5M36 494h5M36 672h5"
      />
      <g className={styles.nodes}>
        <circle cx="38" cy="64" r="2" />
        <circle cx="38" cy="178" r="2.2" />
        <circle cx="36" cy="350" r="2.2" />
        <circle cx="38" cy="462" r="2.2" />
        <circle cx="37" cy="650" r="2.2" />
        <circle cx="42" cy="715" r="1.8" />
      </g>
    </RailSegment>
  );
}
