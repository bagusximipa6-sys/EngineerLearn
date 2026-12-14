import { useEffect, useState } from 'react';
import { DailyRoutineSection } from './components/DailyRoutineSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgressDrawer } from './components/ProgressDrawer';
import { PythonLabSection } from './components/PythonLabSection';
import { RoadmapSection } from './components/RoadmapSection';
import { StandardsSection } from './components/StandardsSection';
import { WindowsSetupSection } from './components/WindowsSetupSection';
import { MONTHS_CURRICULUM } from './data/curriculum';
import { DAILY_STUDY_SESSIONS } from './data/dailyRoutine';
import { COMPETENCY_STANDARDS, PORTFOLIO_CRITERIA } from './data/standardsAndDocs';
import { WINDOWS_11_SETUP_MODULES } from './data/windowsSetup';

interface ProgressState {
  setup: Record<string, boolean>;
  sessions: Record<string, boolean>;
  exercises: Record<string, boolean>;
  projects: Record<number, boolean>;
  competencies: Record<string, boolean>;
  portfolio: Record<string, boolean>;
}

const STORAGE_KEY = 'karierdata_progress_v1';

const DEFAULT_PROGRESS: ProgressState = {
  setup: {},
  sessions: {},
  exercises: {},
  projects: {},
  competencies: {},
  portfolio: {},
};

function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      setup: parsed.setup ?? {},
      sessions: parsed.sessions ?? {},
      exercises: parsed.exercises ?? {},
      projects: parsed.projects ?? {},
      competencies: parsed.competencies ?? {},
      portfolio: parsed.portfolio ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [progress, setProgress] = useState<ProgressState>(loadProgress);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors in restricted browsing contexts
    }
  }, [progress]);

  const toggleSetup = (moduleId: string) => {
    setProgress((prev) => ({
      ...prev,
      setup: { ...prev.setup, [moduleId]: !prev.setup[moduleId] },
    }));
  };

  const toggleSession = (sessionId: string) => {
    setProgress((prev) => ({
      ...prev,
      sessions: { ...prev.sessions, [sessionId]: !prev.sessions[sessionId] },
    }));
  };

  const toggleExercise = (exerciseId: string) => {
    setProgress((prev) => ({
      ...prev,
      exercises: { ...prev.exercises, [exerciseId]: !prev.exercises[exerciseId] },
    }));
  };

  const toggleProject = (monthNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      projects: { ...prev.projects, [monthNumber]: !prev.projects[monthNumber] },
    }));
  };

  const toggleCompetency = (competencyId: string) => {
    setProgress((prev) => ({
      ...prev,
      competencies: { ...prev.competencies, [competencyId]: !prev.competencies[competencyId] },
    }));
  };

  const togglePortfolio = (criterionId: string) => {
    setProgress((prev) => ({
      ...prev,
      portfolio: { ...prev.portfolio, [criterionId]: !prev.portfolio[criterionId] },
    }));
  };

  const resetAllProgress = () => {
    setProgress(DEFAULT_PROGRESS);
  };

  const allExercises = MONTHS_CURRICULUM.flatMap((m) => m.exercises);
  const totalMilestones =
    WINDOWS_11_SETUP_MODULES.length +
    DAILY_STUDY_SESSIONS.length +
    allExercises.length +
    MONTHS_CURRICULUM.length +
    COMPETENCY_STANDARDS.length +
    PORTFOLIO_CRITERIA.length;

  const completedCount =
    WINDOWS_11_SETUP_MODULES.filter((m) => progress.setup[m.id]).length +
    DAILY_STUDY_SESSIONS.filter((s) => progress.sessions[s.id]).length +
    allExercises.filter((ex) => progress.exercises[ex.id]).length +
    MONTHS_CURRICULUM.filter((m) => progress.projects[m.month]).length +
    COMPETENCY_STANDARDS.filter((c) => progress.competencies[c.id]).length +
    PORTFOLIO_CRITERIA.filter((p) => progress.portfolio[p.id]).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        completedCount={completedCount}
        totalMilestones={totalMilestones}
        onOpenProgress={() => setDrawerOpen(true)}
      />

      <main>
        <HeroSection />
        <DailyRoutineSection
          completedSessions={progress.sessions}
          onToggleSession={toggleSession}
        />
        <WindowsSetupSection
          completedSetup={progress.setup}
          onToggleSetup={toggleSetup}
        />
        <RoadmapSection
          completedExercises={progress.exercises}
          completedProjects={progress.projects}
          onToggleExercise={toggleExercise}
          onToggleProject={toggleProject}
        />
        <PythonLabSection />
        <StandardsSection
          completedCompetencies={progress.competencies}
          completedPortfolio={progress.portfolio}
          completedProjects={progress.projects}
          onToggleCompetency={toggleCompetency}
          onTogglePortfolio={togglePortfolio}
        />
      </main>

      <footer className="bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            KarierData · Kurikulum Data Engineer 12 Bulan (Python, R, Hadoop &amp; Big Data)
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#rutinitas" className="hover:text-slate-900 transition-colors">
              Rutinitas 3 Jam
            </a>
            <a href="#windows-11" className="hover:text-slate-900 transition-colors">
              Instalasi Windows 11
            </a>
            <a href="#roadmap" className="hover:text-slate-900 transition-colors">
              Roadmap 12 Bulan
            </a>
            <a href="#lab-python" className="hover:text-slate-900 transition-colors">
              Lab Python
            </a>
            <a href="#standar-kompetensi" className="hover:text-slate-900 transition-colors">
              Standar &amp; Docs
            </a>
          </div>
        </div>
      </footer>

      <ProgressDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        completedSetup={progress.setup}
        completedSessions={progress.sessions}
        completedExercises={progress.exercises}
        completedProjects={progress.projects}
        completedCompetencies={progress.competencies}
        completedPortfolio={progress.portfolio}
        onResetAll={resetAllProgress}
      />
    </div>
  );
}
