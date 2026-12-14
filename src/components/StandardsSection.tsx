import { useState } from 'react';
import { Award, BookMarked, Check, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  COMPETENCY_STANDARDS,
  OFFICIAL_DOC_RESOURCES,
  PHASE_GATES,
  PORTFOLIO_CRITERIA,
} from '../data/standardsAndDocs';

interface StandardsSectionProps {
  completedCompetencies: Record<string, boolean>;
  completedPortfolio: Record<string, boolean>;
  completedProjects: Record<number, boolean>;
  onToggleCompetency: (competencyId: string) => void;
  onTogglePortfolio: (criterionId: string) => void;
}

export function StandardsSection({
  completedCompetencies,
  completedPortfolio,
  completedProjects,
  onToggleCompetency,
  onTogglePortfolio,
}: StandardsSectionProps) {
  const [selectedGatePhase, setSelectedGatePhase] = useState<
    'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5'
  >('fase-1');
  const [docFilter, setDocFilter] = useState<string>('Semua');

  const activeGate = PHASE_GATES.find((g) => g.phaseId === selectedGatePhase) ?? PHASE_GATES[0];
  const gateProjectsDone = activeGate.requiredMonths.filter((m) => completedProjects[m]).length;
  const totalProjectsDone = Object.values(completedProjects).filter(Boolean).length;

  const compDoneCount = COMPETENCY_STANDARDS.filter((c) => completedCompetencies[c.id]).length;
  const portfolioDoneCount = PORTFOLIO_CRITERIA.filter((p) => completedPortfolio[p.id]).length;

  const docCategories = [
    'Semua',
    'Bahasa & Analisis',
    'Database & Modeling',
    'Big Data & Streaming',
    'Infrastruktur & Cloud',
  ];

  const filteredDocs =
    docFilter === 'Semua'
      ? OFFICIAL_DOC_RESOURCES
      : OFFICIAL_DOC_RESOURCES.filter((d) => d.category === docFilter);

  return (
    <section id="standar-kompetensi" className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">
              Tolok Ukur Profesional · Gerbang Kelulusan &amp; Referensi Primer
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Standar Kemampuan Profesional &amp; Kriteria Portofolio
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Setiap fase memiliki kriteria kelulusan yang tegas. Jangan melanjutkan ke fase berikutnya hanya karena sudah menyelesaikan tutorial—pastikan standar teknis di bawah ini benar-benar tercapai.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              Kompetensi: {compDoneCount}/{COMPETENCY_STANDARDS.length}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              Portofolio: {portfolioDoneCount}/{PORTFOLIO_CRITERIA.length}
            </span>
          </div>
        </div>

        {/* Part 1: Kriteria Kelulusan per Fase + Matriks 12 Kompetensi */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Phase Graduation Gates */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-slate-900">
                <ShieldCheck className="h-5 w-5 text-sky-600" aria-hidden="true" />
                <h3 className="font-display text-base font-bold">
                  Kriteria Kelulusan Setiap Fase
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Pilih fase untuk memeriksa syarat wajib sebelum naik tingkat.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1">
                {PHASE_GATES.map((gate) => {
                  const active = gate.phaseId === selectedGatePhase;
                  return (
                    <button
                      key={gate.phaseId}
                      type="button"
                      onClick={() => setSelectedGatePhase(gate.phaseId)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {gate.phaseCode}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-sky-700">
                    {activeGate.phaseCode} · {activeGate.monthsRange}
                  </span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    Proyek Fase: {gateProjectsDone}/{activeGate.requiredMonths.length}
                  </span>
                </div>
                <h4 className="mt-1 font-display text-sm font-bold text-slate-900">
                  {activeGate.phaseTitle}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">
                  {activeGate.gateRule}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-3">
                  {activeGate.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                      <Check className="mt-0.5 h-3.5 w-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 12 Competency Standards Matrix */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="border-b border-slate-200 px-6 py-4">
                <h3 className="font-display text-base font-bold text-slate-900">
                  Matriks Standar Kompetensi Teknis (12 Bidang)
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Tandai kompetensi jika Anda sudah mampu membangun bukti praktiknya secara mandiri tanpa menyalin tutorial.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Kompetensi</th>
                      <th className="px-4 py-3 font-semibold">Standar yang Harus Dicapai</th>
                      <th className="hidden px-4 py-3 font-semibold sm:table-cell">Bukti Praktik</th>
                      <th className="px-4 py-3 text-right font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {COMPETENCY_STANDARDS.map((item) => {
                      const done = Boolean(completedCompetencies[item.id]);
                      return (
                        <tr key={item.id} className="hover:bg-slate-50/70">
                          <td className="px-4 py-3 align-top">
                            <p className="font-display font-semibold text-slate-900 whitespace-nowrap">
                              {item.competency}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-500 whitespace-nowrap">
                              {item.phaseLabel}
                            </p>
                          </td>
                          <td className="px-4 py-3 align-top font-medium text-slate-800">
                            {item.targetStandard}
                          </td>
                          <td className="hidden px-4 py-3 align-top text-slate-600 sm:table-cell">
                            {item.verificationProof}
                          </td>
                          <td className="px-4 py-3 align-top text-right">
                            <button
                              type="button"
                              onClick={() => onToggleCompetency(item.id)}
                              className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                                done
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>{done ? 'Tercapai' : 'Tandai'}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Kriteria Portofolio Akhir */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex items-center gap-2 text-slate-900">
                <Award className="h-5 w-5 text-sky-600" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  Kriteria Portofolio Akhir Siap Kerja
                </h3>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                Gunakan 8 syarat berikut sebagai audit final sebelum melamar posisi Data Engineer profesional.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-right">
              <p className="text-[11px] text-slate-500">Proyek Bulanan Tercatat</p>
              <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                {totalProjectsDone}/12 Proyek{' '}
                <span className={totalProjectsDone >= 4 ? 'text-emerald-700' : 'text-amber-700'}>
                  ({totalProjectsDone >= 4 ? 'Memenuhi min. 4' : 'Target min. 4'})
                </span>
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {PORTFOLIO_CRITERIA.map((crit, index) => {
              const checked = Boolean(completedPortfolio[crit.id]);
              return (
                <button
                  key={crit.id}
                  type="button"
                  onClick={() => onTogglePortfolio(crit.id)}
                  className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors cursor-pointer ${
                    checked
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded border shrink-0 ${
                      checked
                        ? 'border-emerald-600 bg-emerald-600 text-white'
                        : 'border-slate-300 bg-white text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-slate-900">
                      <span className="font-mono text-xs text-sky-700 mr-1.5 tabular-nums">
                        0{index + 1}.
                      </span>
                      {crit.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{crit.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Part 3: Sumber Belajar Resmi */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-900">
                <BookMarked className="h-5 w-5 text-sky-600" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  Sumber Belajar Resmi (Dokumentasi Primer)
                </h3>
              </div>
              <p className="mt-1 max-w-2xl text-sm text-slate-600">
                Utamakan membaca dokumentasi resmi sebagai referensi utama pada Sesi 1 setiap hari, bukan bergantung pada tutorial pihak ketiga yang cepat kedaluwarsa.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
              {docCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setDocFilter(cat)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    docFilter === cat
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDocs.map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-4 hover:border-sky-300 hover:bg-white transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-sky-700">{doc.category}</span>
                    <ExternalLink
                      className="h-3.5 w-3.5 text-slate-400 group-hover:text-sky-600 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-1 font-display text-sm font-bold text-slate-900 group-hover:text-sky-700">
                    {doc.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{doc.focusNote}</p>
                </div>
                <p className="mt-3 truncate font-mono text-[11px] text-slate-500">{doc.url}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
