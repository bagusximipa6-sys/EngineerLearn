import { useState } from 'react';
import { ArrowRight, Database, Terminal } from 'lucide-react';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="ringkasan" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-sky-700">
                Jalur Data Engineer · 3 Jam per Hari · Nol hingga Profesional
              </p>

              <h1
                className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Kurikulum Lengkap Python, R, Hadoop &amp; Ekosistem Big Data
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                Panduan terstruktur 12 bulan untuk membangun keahlian rekayasa data dari dasar pemrograman hingga arsitektur klaster terdistribusi, lengkap dengan panduan instalasi Windows 11, latihan harian, dan 12 proyek nyata siap portofolio.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span>Python 3.12</span>
                <span aria-hidden="true">·</span>
                <span>R &amp; data.table</span>
                <span aria-hidden="true">·</span>
                <span>Hadoop &amp; Hive</span>
                <span aria-hidden="true">·</span>
                <span>PySpark</span>
                <span aria-hidden="true">·</span>
                <span>Kafka &amp; Airflow</span>
                <span aria-hidden="true">·</span>
                <span>Lakehouse</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Mulai Roadmap Fase I</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#windows-11"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                <Terminal className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Panduan Instalasi Windows 11</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_data_pipeline_1797212638180.jpg"
                  alt="Ilustrasi arsitektur pipeline data modern dari ingestion hingga data warehouse terstruktur"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-sky-50 to-slate-200 p-8 text-center">
                  <Database className="h-10 w-10 text-sky-600" aria-hidden="true" />
                  <p className="mt-3 font-display text-sm font-semibold text-slate-800">
                    Arsitektur Pipeline Data End-to-End
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Ingestion · Pemrosesan Terdistribusi · Gudang Data Analitik
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 lg:grid-cols-4 lg:gap-8">
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">12 Bulan</p>
            <p className="mt-1 text-sm text-slate-600">5 Fase progresif dari nol ke profesional</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">3 Jam / Hari</p>
            <p className="mt-1 text-sm text-slate-600">Teori 60m · Coding 75m · Evaluasi 45m</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">1.080+ Jam</p>
            <p className="mt-1 text-sm text-slate-600">Kurikulum terpandu siap kerja</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">12 Proyek</p>
            <p className="mt-1 text-sm text-slate-600">Mini project bulanan &amp; Capstone akhir</p>
          </div>
        </div>
      </div>
    </section>
  );
}
