import { Check, RotateCcw, X } from 'lucide-react';
import { MONTHS_CURRICULUM } from '../data/curriculum';
import { DAILY_STUDY_SESSIONS } from '../data/dailyRoutine';
import { WINDOWS_11_SETUP_MODULES } from '../data/windowsSetup';

import { COMPETENCY_STANDARDS, PORTFOLIO_CRITERIA } from '../data/standardsAndDocs';

interface ProgressDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  completedSetup: Record<string, boolean>;
  completedSessions: Record<string, boolean>;
  completedExercises: Record<string, boolean>;
  completedProjects: Record<number, boolean>;
  completedCompetencies: Record<string, boolean>;
  completedPortfolio: Record<string, boolean>;
  onResetAll: () => void;
}

export function ProgressDrawer({
  isOpen,
  onClose,
  completedSetup,
  completedSessions,
  completedExercises,
  completedProjects,
  completedCompetencies,
  completedPortfolio,
  onResetAll,
}: ProgressDrawerProps) {
  if (!isOpen) return null;

  const setupDone = WINDOWS_11_SETUP_MODULES.filter((m) => completedSetup[m.id]).length;
  const sessionDone = DAILY_STUDY_SESSIONS.filter((s) => completedSessions[s.id]).length;
  const allExercises = MONTHS_CURRICULUM.flatMap((m) => m.exercises);
  const exerciseDone = allExercises.filter((ex) => completedExercises[ex.id]).length;
  const projectDone = MONTHS_CURRICULUM.filter((m) => completedProjects[m.month]).length;
  const competencyDone = COMPETENCY_STANDARDS.filter((c) => completedCompetencies[c.id]).length;
  const portfolioDone = PORTFOLIO_CRITERIA.filter((p) => completedPortfolio[p.id]).length;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Ringkasan progres belajar"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Pelacak Progres Belajar
            </h2>
            <p className="text-xs text-slate-500">Tersimpan otomatis di browser lokal</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel progres"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Setup Windows 11</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {setupDone}/{WINDOWS_11_SETUP_MODULES.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Rutinitas Hari Ini</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {sessionDone}/{DAILY_STUDY_SESSIONS.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Latihan Terpandu</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {exerciseDone}/{allExercises.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Proyek Bulanan</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {projectDone}/{MONTHS_CURRICULUM.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Standar Kompetensi</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {competencyDone}/{COMPETENCY_STANDARDS.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">Syarat Portofolio</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                {portfolioDone}/{PORTFOLIO_CRITERIA.length}
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Status 12 Proyek Bulanan
            </h3>
            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {MONTHS_CURRICULUM.map((m) => {
                const done = Boolean(completedProjects[m.month]);
                return (
                  <li key={m.month} className="flex items-center justify-between gap-3 px-4 py-3 text-xs">
                    <div className="min-w-0">
                      <span className="font-mono font-semibold text-sky-700 tabular-nums">
                        Bulan {String(m.month).padStart(2, '0')}
                      </span>
                      <p className="truncate font-medium text-slate-800">{m.miniProject.title}</p>
                    </div>
                    {done ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 shrink-0">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        Selesai
                      </span>
                    ) : (
                      <span className="text-slate-400 shrink-0">Belum</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={onResetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-rose-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Progres</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
