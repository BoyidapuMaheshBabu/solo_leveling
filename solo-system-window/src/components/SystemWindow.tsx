import { useId } from 'react';
import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';
import type { QuestId, QuestMeta, QuestObjective } from '../data/quests';
import type { SkillEntry } from '../data/skills';
import type { StatusStats } from '../data/status';
import { TopEmitterRail } from './chassis/TopEmitterRail';
import { SideBracketRails } from './chassis/SideBracketRails';
import { BottomAnchorBezel } from './chassis/BottomAnchorBezel';
import { StatusPanel } from './panels/StatusPanel';
import { QuestInfoPanel } from './panels/QuestInfoPanel';
import { SkillsPanel } from './panels/SkillsPanel';
import styles from './SystemWindow.module.css';

/**
 * Typed data + interaction contract for the window. All copy, stats and
 * objective state flow in from App/useQuestState; the rig owns only
 * presentation, entrance replay and completion FX.
 */
export interface SystemWindowProps {
  level: number;
  job: string;
  title: string;
  stats: StatusStats;
  quest: QuestMeta;
  objectives: readonly QuestObjective[];
  skills: readonly SkillEntry[];
  /** Derived once by useQuestState. */
  remaining: number;
  allDone: boolean;
  claimed: boolean;
  /** Increment to replay the entire chassis entrance. */
  summonKey: number;
  /** Increment to fire the completion shockwave + rail flare. */
  pulseKey: number;
  onToggleObjective: (id: QuestId) => void;
  onConfirmQuest: () => void;
  /** Normalized pointer coordinates (-1..1) supplied by SystemStage. */
  sx: MotionValue<number>;
  sy: MotionValue<number>;
}

/**
 * The layered hologram rig:
 *   Layer 0  void / particles (behind, in SystemStage)
 *   Layer 1  outer chassis — emitter rail, anchor bezel, side bracket rails
 *   Layer 2  perspective rig + glass slab
 *   Layer 3  STATUS core slab (z 30)
 *   Layer 4  SKILLS (z 46) & QUEST INFO (z 58) floating windows
 *   Layer 5  single scanline overlay (z 76) + completion FX (z 86)
 *
 * Every panel sits in its own preserve-3d layer so depth is real CSS 3D;
 * pointer motion only nudges x/y and the rig's tilt, all Framer springs.
 */
export function SystemWindow({
  level,
  job,
  title,
  stats,
  quest,
  objectives,
  skills,
  remaining,
  allDone,
  claimed,
  summonKey,
  pulseKey,
  onToggleObjective,
  onConfirmQuest,
  sx,
  sy,
}: SystemWindowProps) {
  const reduceMotion = useReducedMotion();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const slabEdge = `slab-edge-${uid}`;
  const slabCore = `slab-core-${uid}`;

  /* Pointer parallax: higher layers travel further opposite the cursor. */
  const rigRotY = useTransform(sx, [-1, 1], reduceMotion ? [0, 0] : [-4, 4]);
  const rigRotX = useTransform(sy, [-1, 1], reduceMotion ? [0, 0] : [1.8, -1.8]);

  const slabX = useTransform(sx, [-1, 1], [4, -4]);
  const slabY = useTransform(sy, [-1, 1], [3, -3]);
  const statusX = useTransform(sx, [-1, 1], [6.5, -6.5]);
  const statusY = useTransform(sy, [-1, 1], [4.5, -4.5]);
  const skillsX = useTransform(sx, [-1, 1], [8.5, -8.5]);
  const skillsY = useTransform(sy, [-1, 1], [6, -6]);
  const questX = useTransform(sx, [-1, 1], [10.5, -10.5]);
  const questY = useTransform(sy, [-1, 1], [7, -7]);
  const fxX = useTransform(sx, [-1, 1], [14, -14]);
  const fxY = useTransform(sy, [-1, 1], [10, -10]);

  return (
    <div className={styles.rig}>
      <motion.div
        key={summonKey}
        className={styles.rigEnter}
        initial={reduceMotion ? false : { opacity: 0, y: 44, scale: 0.93 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 1.05, ease: [0.16, 1, 0.3, 1] }
        }
      >
        <div className={styles.rigTiltBase}>
          <motion.div
            className={styles.rigTilt}
            style={{ rotateY: rigRotY, rotateX: rigRotX }}
          >
            <TopEmitterRail pulseKey={pulseKey} />
            <SideBracketRails />

            <div className={styles.stageWrap}>
              {/* Layer 2 — shared chassis backing slab ------------------- */}
              <div className={styles.slabLayer} aria-hidden="true">
                <motion.div className={styles.slab} style={{ x: slabX, y: slabY }}>
                  <span className={styles.slabGlow} />
                  <svg
                    className={styles.slabFrame}
                    viewBox="0 0 1400 620"
                    preserveAspectRatio="none"
                    focusable="false"
                  >
                    <defs>
                      <linearGradient id={slabEdge} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="var(--color-cyan)" stopOpacity="0.2" />
                        <stop offset="0.14" stopColor="var(--color-cyan-core)" stopOpacity="0.72" />
                        <stop offset="0.5" stopColor="var(--color-cyan-bright)" stopOpacity="0.42" />
                        <stop offset="0.86" stopColor="var(--color-cyan-core)" stopOpacity="0.72" />
                        <stop offset="1" stopColor="var(--color-cyan)" stopOpacity="0.2" />
                      </linearGradient>
                      <radialGradient id={slabCore} cx="50%" cy="48%" r="52%">
                        <stop offset="0" stopColor="var(--color-blue-deep)" stopOpacity="0.2" />
                        <stop offset="0.58" stopColor="var(--color-blue-abyss)" stopOpacity="0.08" />
                        <stop offset="1" stopColor="var(--color-void)" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <rect x="0" y="0" width="1400" height="620" fill={`url(#${slabCore})`} />

                    <path
                      d="M38 1.5H1362L1398.5 38V552L1362 618H38L1.5 552V38Z"
                      fill="none"
                      stroke={`url(#${slabEdge})`}
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M56 19H1344L1379 54V548L1352 597H48L21 548V54Z"
                      fill="none"
                      stroke="rgba(var(--rgb-cyan-bright), 0.2)"
                      strokeWidth="1"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M38 1.5H104M1296 1.5H1362L1398.5 38V92M1398.5 528V552L1362 618H1296M104 618H38L1.5 552V528M1.5 92V38L38 1.5"
                      fill="none"
                      stroke="var(--color-cyan-core)"
                      strokeWidth="2.4"
                      opacity="0.82"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M52 44H70M1330 44H1348M52 576H70M1330 576H1348"
                      fill="none"
                      stroke="var(--color-cyan-bright)"
                      strokeWidth="1.6"
                      opacity="0.6"
                      vectorEffect="non-scaling-stroke"
                    />
                    <path
                      d="M664 1.5H736M440 618.5H960"
                      fill="none"
                      stroke="var(--color-cyan-bright)"
                      strokeWidth="2"
                      opacity="0.5"
                      vectorEffect="non-scaling-stroke"
                    />
                    <g fill="rgba(var(--rgb-cyan-core), 0.7)">
                      <rect x="688" y="0" width="24" height="3" />
                      <rect x="688" y="617" width="24" height="3" />
                      <rect x="0" y="308" width="3" height="22" />
                      <rect x="1397" y="292" width="3" height="22" />
                    </g>
                  </svg>
                </motion.div>
              </div>

              {/* Layer 4 + 3 — floating panels --------------------------- */}
              <div className={styles.deck}>
                <div className={`${styles.slot} ${styles.slotSkills}`}>
                  <div className={`${styles.layer} ${styles.layerSkills}`}>
                    <motion.div
                      className={styles.parallax}
                      style={{ x: skillsX, y: skillsY }}
                    >
                      <SkillsPanel skills={skills} />
                    </motion.div>
                  </div>
                </div>

                <div className={`${styles.slot} ${styles.slotQuest}`}>
                  <div className={`${styles.layer} ${styles.layerQuest}`}>
                    <motion.div
                      className={styles.parallax}
                      style={{ x: questX, y: questY }}
                    >
                      <QuestInfoPanel
                        quest={quest}
                        objectives={objectives}
                        remaining={remaining}
                        allDone={allDone}
                        claimed={claimed}
                        onToggleObjective={onToggleObjective}
                        onConfirm={onConfirmQuest}
                      />
                    </motion.div>
                  </div>
                </div>

                <div className={`${styles.slot} ${styles.slotStatus}`}>
                  <div className={`${styles.layer} ${styles.layerStatus}`}>
                    <motion.div
                      className={styles.parallax}
                      style={{ x: statusX, y: statusY }}
                    >
                      <StatusPanel level={level} job={job} title={title} stats={stats} />
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Layer 5 — one scanline sheet across the whole hologram --- */}
              <div className={`${styles.scanLayer} scanlines`} aria-hidden="true" />

              {/* Layer 6 — bloom spill + completion shockwave ------------ */}
              <div className={styles.fxLayer} aria-hidden="true">
                <motion.div className={styles.fxShift} style={{ x: fxX, y: fxY }}>
                  <div className={styles.topSpill} />

                  {pulseKey > 0 && !reduceMotion && (
                    <div key={pulseKey} className={styles.pulse}>
                      <motion.span
                        className={styles.pulseFlash}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.92, 0] }}
                        transition={{ duration: 0.85, times: [0, 0.16, 1], ease: 'easeOut' }}
                      />
                      <motion.span
                        className={styles.pulseRing}
                        initial={{ scale: 0.34, opacity: 0 }}
                        animate={{ scale: [0.34, 1.02, 1.6], opacity: [0.15, 0.95, 0] }}
                        transition={{
                          duration: 1.2,
                          times: [0, 0.26, 1],
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                      <motion.span
                        className={`${styles.pulseRing} ${styles.pulseRingLate}`}
                        initial={{ scale: 0.46, opacity: 0 }}
                        animate={{ scale: [0.46, 1.08, 1.82], opacity: [0, 0.72, 0] }}
                        transition={{
                          duration: 1.36,
                          delay: 0.1,
                          times: [0, 0.24, 1],
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      />
                      <motion.span
                        className={styles.pulseCore}
                        initial={{ scale: 0.3, opacity: 0 }}
                        animate={{ scale: [0.3, 1.25, 1.9], opacity: [0, 0.95, 0] }}
                        transition={{ duration: 0.95, times: [0, 0.2, 1], ease: 'easeOut' }}
                      />
                      <motion.span
                        className={styles.pulseSweep}
                        initial={{ y: '-130%', opacity: 0 }}
                        animate={{ y: '750%', opacity: [0, 0.95, 0] }}
                        transition={{
                          duration: 1.05,
                          times: [0, 0.28, 1],
                          ease: [0.35, 0, 0.2, 1],
                        }}
                      />
                    </div>
                  )}
                </motion.div>
              </div>
            </div>

            <BottomAnchorBezel />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
