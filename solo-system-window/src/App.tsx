import { useState } from 'react';
import { EMPTY_QUEST_PROGRESS, QUESTS, type QuestId, type QuestProgress } from './data/quests';
import { SystemStage } from './components/SystemStage';
import { SystemWindow } from './components/SystemWindow';
import { ResetIcon, SealCheckIcon, SparkIcon } from './components/ui/Icons';
import styles from './App.module.css';

const ALL_DONE: QuestProgress = {
  pushups: true,
  situps: true,
  squats: true,
  running: true,
};

export default function App() {
  const [progress, setProgress] = useState<QuestProgress>({ ...EMPTY_QUEST_PROGRESS });
  const [claimed, setClaimed] = useState(false);
  const [summonKey, setSummonKey] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const doneCount = QUESTS.reduce((count, quest) => count + (progress[quest.id] ? 1 : 0), 0);
  const allDone = doneCount === QUESTS.length;
  const pristine = doneCount === 0 && !claimed;

  const handleToggle = (id: QuestId) => {
    if (claimed) return;

    const next: QuestProgress = { ...progress, [id]: !progress[id] };
    const nextDone = QUESTS.reduce((count, quest) => count + (next[quest.id] ? 1 : 0), 0);
    const remaining = QUESTS.length - nextDone;
    const remainingLabel = `${remaining} ${remaining === 1 ? 'objective' : 'objectives'} remaining`;
    const quest = QUESTS.find((entry) => entry.id === id);

    setProgress(next);

    if (quest) {
      setAnnouncement(
        next[id]
          ? nextDone === QUESTS.length
            ? 'All objectives cleared. Confirm to claim your reward.'
            : `${quest.label} complete. ${remainingLabel}.`
          : `${quest.label} reopened. ${remainingLabel}.`,
      );
    }
  };

  const handleConfirm = () => {
    if (claimed) return;
    if (!allDone) {
      setAnnouncement('Quest not ready. Complete all four objectives first.');
      return;
    }
    setClaimed(true);
    setPulseKey((key) => key + 1);
    setAnnouncement('Daily quest complete. Reward claimed.');
  };

  const handleSummon = () => {
    setSummonKey((key) => key + 1);
    setAnnouncement('System window summoned.');
  };

  const handleCompleteDemo = () => {
    const wasClaimed = claimed;
    if (!allDone) setProgress({ ...ALL_DONE });
    if (!claimed) setClaimed(true);
    setPulseKey((key) => key + 1);
    setAnnouncement(
      wasClaimed
        ? 'Completion pulse replayed.'
        : 'Daily quest completed. Completion pulse triggered.',
    );
  };

  const handleReset = () => {
    setProgress({ ...EMPTY_QUEST_PROGRESS });
    setClaimed(false);
    setAnnouncement('Daily quest reset. All objectives reopened.');
  };

  return (
    <div className={styles.appShell}>
      <header className={styles.masthead}>
        <div className={styles.brand}>
          <span className={styles.sigil} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" focusable="false">
              <path d="M12 1.8 21 7.2v9.6L12 22.2 3 16.8V7.2Z" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M12 6 16.6 9v6L12 18l-4.6-3V9Z"
                fill="rgba(51, 200, 255, 0.2)"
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
              progress={progress}
              claimed={claimed}
              summonKey={summonKey}
              pulseKey={pulseKey}
              onToggle={handleToggle}
              onConfirm={handleConfirm}
              sx={sx}
              sy={sy}
            />
          )}
        </SystemStage>
      </main>

      <footer className={styles.dockWrap}>
        <div className={styles.dockFrame}>
          <div className={styles.dock} role="group" aria-label="System demo controls">
            <span className={styles.dockLabel} aria-hidden="true">
              DEMO
            </span>
            <button
              type="button"
              className={styles.control}
              onClick={handleSummon}
              title="Replay the system summon entrance"
            >
              <SparkIcon aria-hidden="true" />
              Summon
            </button>
            <button
              type="button"
              className={`${styles.control} ${styles.primary}`}
              onClick={handleCompleteDemo}
              title="Complete every objective and fire the completion pulse"
            >
              <SealCheckIcon aria-hidden="true" />
              Complete Quest
            </button>
            <button
              type="button"
              className={styles.control}
              onClick={handleReset}
              disabled={pristine}
              title="Reset quest progress and claimed state"
            >
              <ResetIcon aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>
      </footer>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
    </div>
  );
}
