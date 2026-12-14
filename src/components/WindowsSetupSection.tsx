import { useState } from 'react';
import { AlertTriangle, Check, Copy, Monitor, Terminal } from 'lucide-react';
import { WINDOWS_11_SETUP_MODULES } from '../data/windowsSetup';

interface WindowsSetupSectionProps {
  completedSetup: Record<string, boolean>;
  onToggleSetup: (moduleId: string) => void;
}

export function WindowsSetupSection({
  completedSetup,
  onToggleSetup,
}: WindowsSetupSectionProps) {
  const [selectedId, setSelectedId] = useState(WINDOWS_11_SETUP_MODULES[0].id);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  const activeModule =
    WINDOWS_11_SETUP_MODULES.find((m) => m.id === selectedId) ?? WINDOWS_11_SETUP_MODULES[0];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      setCopiedKey(null);
    }
  };

  const completedTotal = WINDOWS_11_SETUP_MODULES.filter((m) => completedSetup[m.id]).length;

  return (
    <section id="windows-11" className="border-b border-slate-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-sky-700">
              Lingkungan Pengembangan Lokal · {completedTotal}/{WINDOWS_11_SETUP_MODULES.length} Modul Terpasang
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Panduan Instalasi Lengkap di Windows 11
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
              Data Engineer di Windows 11 memadukan PowerShell untuk Python &amp; RStudio bersama WSL2 (Ubuntu Linux) untuk menjalankan Hadoop, Spark, Kafka, dan Airflow tanpa konflik path Windows. Ikuti lima langkah berurutan di bawah ini.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/windows_wsl_setup_1797212638443.jpg"
                  alt="Meja kerja pengembangan Windows 11 dengan terminal dan editor kode Python"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] flex-col items-center justify-center bg-slate-100 p-6 text-center">
                  <Monitor className="h-8 w-8 text-sky-600" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-slate-700">
                    Workstation Windows 11 + WSL2 Ubuntu
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-100 p-1.5">
          {WINDOWS_11_SETUP_MODULES.map((mod) => {
            const active = mod.id === activeModule.id;
            const done = Boolean(completedSetup[mod.id]);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="font-mono text-slate-400 tabular-nums">{mod.stepNumber}</span>
                <span>{mod.title.split(' & ')[0]}</span>
                {done && <Check className="h-3.5 w-3.5 text-emerald-600" aria-label="Terpasang" />}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-mono font-semibold text-sky-700">
                  Langkah {activeModule.stepNumber}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeModule.target}</span>
                <span aria-hidden="true">·</span>
                <span>Estimasi {activeModule.estimatedTime}</span>
              </div>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900">
                {activeModule.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                {activeModule.overview}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleSetup(activeModule.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                completedSetup[activeModule.id]
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>
                {completedSetup[activeModule.id]
                  ? 'Sudah Terpasang & Terverifikasi'
                  : 'Tandai Modul Terpasang'}
              </span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              {activeModule.commands.map((cmd, index) => {
                const copyId = `${activeModule.id}-${index}`;
                return (
                  <div key={cmd.label} className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <Terminal className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        <span className="font-semibold text-slate-800">{cmd.label}</span>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <span className="font-mono text-slate-500">{cmd.shell}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(copyId, cmd.code)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedKey === copyId ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            <span className="text-emerald-700">Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin Perintah</span>
                          </>
                        )}
                      </button>
                    </div>

                    <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-slate-100">
                      <code>{cmd.code}</code>
                    </pre>

                    {cmd.note && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{cmd.note}</p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-5 lg:col-span-4">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <h4 className="font-display text-sm font-semibold text-slate-900">
                  Prasyarat Sistem
                </h4>
                <ul className="mt-3 space-y-2 text-xs text-slate-600">
                  {activeModule.prerequisites.map((req) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-600 shrink-0" aria-hidden="true" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-semibold text-slate-900">
                    Perintah Verifikasi
                  </h4>
                  <button
                    type="button"
                    onClick={() => handleCopy(`${activeModule.id}-verify`, activeModule.verificationCommand)}
                    className="text-xs font-medium text-sky-700 hover:text-sky-800 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedKey === `${activeModule.id}-verify` ? 'Tersalin' : 'Salin'}
                  </button>
                </div>
                <pre className="mt-2.5 overflow-x-auto rounded-md bg-slate-900 p-3 font-mono text-xs text-emerald-300">
                  <code>{activeModule.verificationCommand}</code>
                </pre>
                <p className="mt-2.5 text-xs text-slate-600">
                  Output diharapkan:{' '}
                  <span className="font-mono text-slate-800">{activeModule.expectedOutput}</span>
                </p>
              </div>

              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-5">
                <div className="flex items-center gap-2 text-amber-900">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h4 className="font-display text-sm font-semibold">
                    Masalah Umum di Windows 11
                  </h4>
                </div>
                <div className="mt-3 space-y-3">
                  {activeModule.windowsPitfalls.map((pit) => (
                    <div key={pit.issue} className="text-xs leading-relaxed">
                      <p className="font-semibold text-slate-900">{pit.issue}</p>
                      <p className="mt-0.5 text-slate-700">{pit.fix}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
