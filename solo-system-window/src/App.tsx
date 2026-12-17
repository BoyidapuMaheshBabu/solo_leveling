import { ControlBar } from './components/ControlBar';
import { SystemStage } from './components/SystemStage';
import { SystemWindow } from './components/SystemWindow';
import { DAILY_QUEST } from './data/quests';
import { PASSIVE_SKILLS } from './data/skills';
import { DEFAULT_CHARACTER } from './data/status';
import { useQuestState } from './hooks/useQuestState';
import styles from './App.module.css';

export default function App() {
  const quest = useQuestState();
  const { level, job, title, stats } = DEFAULT_CHARACTER;

  return (
    <div className={styles.appShell}>
      <header className={styles.masthead}>
        <div className={styles.brand}>
          <span className={styles.sigil} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" focusable="false">
              <path d="M12 1.8 21 7.2v9.6L12 22.2 3 16.8V7.2Z" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M12 6 16.6 9v6L12 18l-4.6-3V9Z"
                fill="rgba(var(--rgb-cyan), 0.2)"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path d="m12 9.2 1.8 2.8-1.8 2.8-1.8-2.8Z" fill="currentColor" />
            </svg>
          </span>
          <h1 className={styles.brandName}>THE SYSTEM</h1>
          <span className={styles.brandTag}>STATUS WINDOW</span>
        </div>

        <div className={styles.meta} aria-hidden="true">
          <span className={styles.metaItem}>
            <i className={styles.metaDot} />
            HOLO-LINK
          </span>
          <span className={styles.metaDivider} />
          <span className={styles.metaItem}>DEPTH 2.5D</span>
          <span className={styles.metaDivider} />
          <span className={styles.metaItem}>LV.02</span>
        </div>
      </header>

      <main className={styles.mainScroll} aria-label="Solo Leveling system window">
        <SystemStage>
          {({ sx, sy }) => (
            <SystemWindow
              level={level}
              job={job}
              title={title}
              stats={stats}
              quest={DAILY_QUEST}
              objectives={quest.objectives}
              skills={PASSIVE_SKILLS}
              remaining={quest.remaining}
              allDone={quest.allDone}
              claimed={quest.claimed}
              summonKey={quest.summonKey}
              pulseKey={quest.pulseKey}
              onToggleObjective={quest.toggleObjective}
              onConfirmQuest={quest.confirmQuest}
              sx={sx}
              sy={sy}
            />
          )}
        </SystemStage>
      </main>

      <ControlBar
        pristine={quest.pristine}
        onSummon={quest.summon}
        onCompleteQuest={quest.completeQuest}
        onReset={quest.resetQuest}
      />

      <p className="sr-only" role="status" aria-live="polite">
        {quest.announcement}
      </p>
    </div>
  );
}
