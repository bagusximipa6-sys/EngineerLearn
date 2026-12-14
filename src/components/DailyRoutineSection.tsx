import { useEffect, useState } from 'react';
import { Check, Copy, Pause, Play, RotateCcw } from 'lucide-react';
import {
  DAILY_EVALUATION_QUESTIONS,
  DAILY_STUDY_SESSIONS,
  GIT_COMMIT_TEMPLATE,
} from '../data/dailyRoutine';

interface DailyRoutineSectionProps {
  completedSessions: Record<string, boolean>;
  onToggleSession: (sessionId: string) => void;
}

export function DailyRoutineSection({
  completedSessions,
  onToggleSession,
}: DailyRoutineSectionProps) {
  const [activeSessionIdx, setActiveSessionIdx] = useState(0);
  const activeSession = DAILY_STUDY_SESSIONS[activeSessionIdx];

  const [secondsLeft, setSecondsLeft] = useState(activeSession.durationMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [copiedGit, setCopiedGit] = useState(false);

  useEffect(() => {
    setIsRunning(false);
    setSecondsLeft(DAILY_STUDY_SESSIONS[activeSessionIdx].durationMinutes * 60);
  }, [activeSessionIdx]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const formatClock = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const totalDurationSec = activeSession.durationMinutes * 60;
  const elapsedPct = Math.round(((totalDurationSec - secondsLeft) / totalDurationSec) * 100);

  const handleCopyGit = async () => {
    try {
      await navigator.clipboard.writeText(GIT_COMMIT_TEMPLATE);
      setCopiedGit(true);
      window.setTimeout(() => setCopiedGit(false), 1800);
    } catch {
      setCopiedGit(false);
    }
  };

  return (
    <section id="rutinitas" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">Daily Study Routine · 180 Menit/Hari</p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Struktur Belajar Harian 3 Jam
            </h2>
          </div>
          <p className="max-w-xl text-sm text-slate-600">
            Konsistensi mengalahkan intensitas sesaat. Bagi waktu 3 jam Anda ke dalam tiga blok terfokus setiap hari agar teori langsung teruji dalam kode dan tercatat di Git.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {DAILY_STUDY_SESSIONS.map((session, idx) => {
              const isSelected = idx === activeSessionIdx;
              const isDone = Boolean(completedSessions[session.id]);

              return (
                <div
                  key={session.id}
                  className={`rounded-xl border bg-white p-6 transition-colors ${
                    isSelected ? 'border-sky-600 ring-1 ring-sky-600/20' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveSessionIdx(idx)}
                      className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-sky-600"
                    >
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className="font-semibold text-sky-700">{session.order}</span>
                        <span aria-hidden="true">·</span>
                        <span>{session.durationMinutes} menit</span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-semibold text-slate-900">
                        {session.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-700">{session.subtitle}</p>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onToggleSession(session.id)}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isDone
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isDone ? 'Selesai Hari Ini' : 'Tandai Selesai'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{session.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {session.activities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span>
                      Output wajib: <strong className="font-medium text-slate-800">{session.deliverable}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSessionIdx(idx)}
                      className="font-semibold text-sky-700 hover:text-sky-800 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {isSelected ? 'Sedang dipilih di timer' : 'Pilih sesi di timer'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-500">
                  Timer Fokus · {activeSession.order}
                </p>
                <span className="text-xs font-medium text-sky-700 tabular-nums">
                  {activeSession.durationMinutes} menit target
                </span>
              </div>

              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900">
                {activeSession.title}
              </h3>

              <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
                <div className="font-mono text-5xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {formatClock(secondsLeft)}
                </div>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-sky-600 transition-all duration-300"
                    style={{ width: `${elapsedPct}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500 tabular-nums">
                  Progres sesi: {elapsedPct}% · {secondsLeft === 0 ? 'Waktu selesai' : 'Berjalan lokal di browser'}
                </p>

                <div className="mt-5 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsRunning((r) => !r)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Jeda Timer</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mulai {activeSession.order}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setSecondsLeft(activeSession.durationMinutes * 60);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-600">
                Tip Sesi: {activeSession.tips}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  Templat Commit &amp; Evaluasi Sesi 3
                </h3>
                <button
                  type="button"
                  onClick={handleCopyGit}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedGit ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin Git</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                <code>{GIT_COMMIT_TEMPLATE}</code>
              </pre>

              <h4 className="mt-5 text-xs font-semibold text-slate-700">
                Pertanyaan Evaluasi Harian (5 Menit Terakhir)
              </h4>
              <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600">
                {DAILY_EVALUATION_QUESTIONS.map((q, idx) => (
                  <li key={q} className="flex items-start gap-2">
                    <span className="font-mono font-semibold text-slate-500 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{q}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
