import { useState } from 'react';
import { BookOpen, Check, ChevronDown, ChevronUp, Code2, Copy, FolderTree, Layers, ShieldCheck } from 'lucide-react';
import { MONTHS_CURRICULUM, PHASES, type ExerciseItem } from '../data/curriculum';
import { PHASE_GATES } from '../data/standardsAndDocs';

interface RoadmapSectionProps {
  completedExercises: Record<string, boolean>;
  completedProjects: Record<number, boolean>;
  onToggleExercise: (exerciseId: string) => void;
  onToggleProject: (monthNumber: number) => void;
}

export function RoadmapSection({
  completedExercises,
  completedProjects,
  onToggleExercise,
  onToggleProject,
}: RoadmapSectionProps) {
  const [selectedPhaseId, setSelectedPhaseId] = useState<'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5'>('fase-1');
  const [selectedMonth, setSelectedMonth] = useState<number>(1);
  const [expandedExerciseId, setExpandedExerciseId] = useState<string | null>('m1-ex1');
  const [solutionVisible, setSolutionVisible] = useState<Record<string, boolean>>({});
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showProjectCode, setShowProjectCode] = useState<boolean>(false);
  const [clusterImgError, setClusterImgError] = useState<boolean>(false);

  const activePhase = PHASES.find((p) => p.id === selectedPhaseId) ?? PHASES[0];
  const activeGate = PHASE_GATES.find((g) => g.phaseId === selectedPhaseId);
  const phaseMonths = MONTHS_CURRICULUM.filter((m) => m.phaseId === selectedPhaseId);
  const activeMonth =
    MONTHS_CURRICULUM.find((m) => m.month === selectedMonth) ?? phaseMonths[0];

  const handleSelectPhase = (phaseId: 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5') => {
    setSelectedPhaseId(phaseId);
    const firstMonth = MONTHS_CURRICULUM.find((m) => m.phaseId === phaseId);
    if (firstMonth) {
      setSelectedMonth(firstMonth.month);
      setExpandedExerciseId(firstMonth.exercises[0]?.id ?? null);
      setShowProjectCode(false);
    }
  };

  const handleSelectMonth = (monthNum: number) => {
    const found = MONTHS_CURRICULUM.find((m) => m.month === monthNum);
    if (found) {
      setSelectedPhaseId(found.phaseId);
      setSelectedMonth(found.month);
      setExpandedExerciseId(found.exercises[0]?.id ?? null);
      setShowProjectCode(false);
    }
  };

  const handleCopy = async (key: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const toggleSolution = (exId: string) => {
    setSolutionVisible((prev) => ({ ...prev, [exId]: !prev[exId] }));
  };

  const renderExerciseCard = (ex: ExerciseItem) => {
    const isExpanded = expandedExerciseId === ex.id;
    const isDone = Boolean(completedExercises[ex.id]);
    const showSol = Boolean(solutionVisible[ex.id]);
    const codeToShow = showSol ? ex.solutionCode : ex.starterCode;

    return (
      <div key={ex.id} className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5">
          <button
            type="button"
            onClick={() => setExpandedExerciseId(isExpanded ? null : ex.id)}
            className="flex flex-1 items-start justify-between gap-4 text-left cursor-pointer"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-sky-700">{ex.number}</span>
                <span aria-hidden="true">·</span>
                <span>{ex.difficulty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{ex.estimatedHours}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{ex.language}</span>
              </div>
              <h4 className="mt-1 font-display text-base font-semibold text-slate-900">
                {ex.title}
              </h4>
              <p className="mt-1 text-sm text-slate-600">{ex.objective}</p>
            </div>
            <span className="mt-1 text-slate-400 shrink-0">
              {isExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleExercise(ex.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isDone
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{isDone ? 'Selesai' : 'Tandai'}</span>
          </button>
        </div>

        {isExpanded && (
          <div className="border-t border-slate-200 bg-slate-50/70 p-5">
            <h5 className="text-xs font-semibold text-slate-700">Langkah Pengerjaan</h5>
            <ol className="mt-2 space-y-1.5 text-sm text-slate-700">
              {ex.instructions.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1">
                <button
                  type="button"
                  onClick={() => showSol && toggleSolution(ex.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    !showSol ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Kerangka Awal (Starter)
                </button>
                <button
                  type="button"
                  onClick={() => !showSol && toggleSolution(ex.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    showSol ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Referensi Solusi Lengkap
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(`${ex.id}-code`, codeToShow)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === `${ex.id}-code` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">Kode Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Salin Kode</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
              <code>{codeToShow}</code>
            </pre>

            <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5">
              <p className="text-xs font-semibold text-slate-700">Output Terminal yang Diharapkan</p>
              <pre className="mt-1.5 overflow-x-auto font-mono text-xs text-slate-700">
                <code>{ex.expectedOutput}</code>
              </pre>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="roadmap" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">
              Kurikulum 12 Bulan · 5 Fase Terstruktur
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Roadmap Lengkap Data Engineer
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Setiap bulan dirancang untuk 90 jam belajar (3 jam/hari × 30 hari), menghasilkan latihan kode nyata dan satu proyek portofolio di akhir bulan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-200/70 p-1">
            {PHASES.map((phase) => {
              const isSelected = phase.id === selectedPhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => handleSelectPhase(phase.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {phase.code} · {phase.monthsLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium text-sky-700">
                {activePhase.code} · {activePhase.monthsLabel}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                {activePhase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{activePhase.goal}</p>

              {activeGate && (
                <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-sky-200/80 bg-sky-50/60 px-3.5 py-2.5 text-xs text-slate-700">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-sky-700 shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-slate-900">
                      Kriteria Kelulusan {activeGate.phaseCode}:{' '}
                    </span>
                    <span>{activeGate.gateRule}</span>{' '}
                    <a
                      href="#standar-kompetensi"
                      className="font-semibold text-sky-700 hover:underline whitespace-nowrap"
                    >
                      Lihat rincian standar
                    </a>
                  </div>
                </div>
              )}

              <div
                className={`mt-5 grid grid-cols-1 gap-3 ${
                  phaseMonths.length === 2
                    ? 'sm:grid-cols-2'
                    : phaseMonths.length === 4
                      ? 'sm:grid-cols-2 xl:grid-cols-4'
                      : 'sm:grid-cols-3'
                }`}
              >
                {phaseMonths.map((m) => {
                  const active = m.month === activeMonth.month;
                  const projDone = Boolean(completedProjects[m.month]);
                  return (
                    <button
                      key={m.month}
                      type="button"
                      onClick={() => handleSelectMonth(m.month)}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-sky-600 bg-sky-50/50'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-semibold text-sky-700 tabular-nums">
                          Bulan {String(m.month).padStart(2, '0')}
                        </span>
                        {projDone && (
                          <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Proyek Selesai
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-display text-sm font-semibold text-slate-900 line-clamp-2">
                        {m.title}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                {!clusterImgError ? (
                  <img
                    src="/src/assets/images/hadoop_spark_cluster_1797212637966.jpg"
                    alt="Ilustrasi klaster penyimpanan terdistribusi dan pemrosesan paralel Big Data"
                    referrerPolicy="no-referrer"
                    onError={() => setClusterImgError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center p-4 text-center">
                    <Layers className="h-8 w-8 text-sky-600" aria-hidden="true" />
                    <p className="mt-2 text-xs font-medium text-slate-700">
                      {activePhase.code} — {activePhase.title}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-mono font-semibold text-sky-700 tabular-nums">
                    Bulan {String(activeMonth.month).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeMonth.hoursTotal} jam belajar</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMonth.focusStack.join(' · ')}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                  {activeMonth.title}
                </h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                  {activeMonth.summary}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-2 text-slate-900">
                <BookOpen className="h-4 w-4 text-sky-600" aria-hidden="true" />
                <h4 className="font-display text-base font-semibold">
                  Silabus Mingguan (Sesi 1 &amp; Sesi 2)
                </h4>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {activeMonth.topics.map((topic) => (
                  <div key={topic.week} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="font-mono text-xs font-semibold text-sky-700">{topic.week}</p>
                    <h5 className="mt-1 font-display text-sm font-semibold text-slate-900">
                      {topic.title}
                    </h5>
                    <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-600">
                      {topic.details.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <h4 className="font-display text-base font-semibold text-slate-900">
                    Latihan Praktik Terpandu ({activeMonth.exercises.length} Latihan)
                  </h4>
                </div>
                <span className="text-xs text-slate-500">
                  Klik latihan untuk melihat langkah, kode awal, dan solusi referensi
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {activeMonth.exercises.map((ex) => renderExerciseCard(ex))}
              </div>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-8">
              <div className="rounded-xl border border-slate-300 bg-slate-900 p-6 text-slate-100 lg:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-sky-300">
                      Output Bulan {activeMonth.month} · Proyek Nyata Portofolio
                    </p>
                    <h4 className="mt-1 font-display text-xl font-bold text-white">
                      Mini Project: {activeMonth.miniProject.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-300">
                      {activeMonth.miniProject.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleProject(activeMonth.month)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      completedProjects[activeMonth.month]
                        ? 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200'
                        : 'border-slate-600 bg-slate-800 text-white hover:bg-slate-700'
                    }`}
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {completedProjects[activeMonth.month]
                        ? 'Proyek Bulan Ini Selesai'
                        : 'Tandai Proyek Selesai'}
                    </span>
                  </button>
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                  {activeMonth.miniProject.description}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div>
                      <h5 className="text-xs font-semibold text-slate-200">
                        Alur Arsitektur Program
                      </h5>
                      <ul className="mt-2 space-y-2 text-xs leading-relaxed text-slate-300">
                        {activeMonth.miniProject.architectureSteps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h5 className="text-xs font-semibold text-slate-200">
                        Kriteria Lulus Mandiri
                      </h5>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
                        {activeMonth.miniProject.acceptanceCriteria.map((crit) => (
                          <li key={crit} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 text-sky-400 shrink-0" aria-hidden="true" />
                            <span>{crit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-lg border border-slate-700 bg-slate-950/70 p-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                        <FolderTree className="h-4 w-4 text-sky-400" aria-hidden="true" />
                        <span>Struktur Repositori Git</span>
                      </div>
                      <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-slate-300">
                        <code>{activeMonth.miniProject.folderStructure}</code>
                      </pre>
                    </div>
                  </div>
                </div>

                {activeMonth.miniProject.referenceCode && (
                  <div className="mt-6 border-t border-slate-700/80 pt-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setShowProjectCode((v) => !v)}
                          className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {showProjectCode
                            ? `Tutup Kode ${activeMonth.miniProject.referenceFilename}`
                            : `Lihat Implementasi ${activeMonth.miniProject.referenceFilename}`}
                        </button>
                        {activeMonth.month === 1 && (
                          <a
                            href="#lab-python"
                            className="rounded-lg border border-slate-600 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
                          >
                            Uji Langsung di Lab Interaktif
                          </a>
                        )}
                      </div>

                      {showProjectCode && (
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('proj-ref', activeMonth.miniProject.referenceCode || '')
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {copiedKey === 'proj-ref' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Salin {activeMonth.miniProject.referenceFilename}</span>
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {showProjectCode && (
                      <pre className="mt-4 max-h-[420px] overflow-auto rounded-lg border border-slate-700 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-slate-100">
                        <code>{activeMonth.miniProject.referenceCode}</code>
                      </pre>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
