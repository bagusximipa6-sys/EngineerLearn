import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Download, Play, RotateCcw } from 'lucide-react';

interface CleanRow {
  transaction_id: string;
  customer: string;
  category: string;
  amount: number;
  date: string;
}

interface RejectedRow {
  rowNumber: number;
  rawLine: string;
  reasons: string[];
}

const PRESET_DATASETS: Record<string, { label: string; csv: string }> = {
  ritel: {
    label: 'Transaksi Ritel Kotor',
    csv: `transaction_id,customer,category,amount,date
TRX-001,  andi   pratama ,Elektronik,1500000,2026-11-01
TRX-002,Siti Aminah,  ,450000,02/11/2026
TRX-002,Siti Duplikat,Ritel,450000,2026-11-02
,Budi Santoso,Logistik,320000,2026-11-03
TRX-004,Rina Kusuma,Kuliner,-75000,2026-11-04
TRX-005,N/A,Elektronik,900000,2026-11-05
TRX-006,Dewi Lestari,kesehatan,825000,06-11-2026
TRX-007,Hendra Wijaya,Ritel,bukan_angka,2026-11-07
TRX-008,  fajar   nugroho,Logistik,1250000,31/02/2026
TRX-009,Maya Putri,Kuliner,210000,2026-11-09`,
  },
  logistik: {
    label: 'Pengiriman Logistik Campuran',
    csv: `transaction_id,customer,category,amount,date
LOG-101,PT Sinar Jaya,Kargo Darat,4200000,10/11/2026
LOG-102,CV Maju Terus,NULL,1850000,2026-11-11
LOG-103,Toko Berkah,Kargo Laut,0,2026-11-12
LOG-101,PT Sinar Jaya Duplikat,Kargo Darat,4200000,2026-11-10
LOG-104,  aris   setiawan ,Kargo Udara,6750000,12-11-2026`,
  },
};

const EMPTY_MARKERS = new Set(['', 'null', 'n/a', 'na', 'none', '-']);

function normalizeDate(raw: string): string | null {
  const s = raw.trim();
  let year = 0;
  let month = 0;
  let day = 0;

  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
    const [y, m, d] = s.split('-').map(Number);
    year = y;
    month = m;
    day = d;
  } else if (/^\d{2}[/-]\d{2}[/-]\d{4}$/.test(s)) {
    const [d, m, y] = s.split(/[/-]/).map(Number);
    year = y;
    month = m;
    day = d;
  } else {
    return null;
  }

  const dt = new Date(Date.UTC(year, month - 1, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() + 1 !== month ||
    dt.getUTCDate() !== day
  ) {
    return null;
  }
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function toTitleCase(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

export function PythonLabSection() {
  const [presetKey, setPresetKey] = useState<string>('ritel');
  const [csvInput, setCsvInput] = useState<string>(PRESET_DATASETS.ritel.csv);
  const [deduplicate, setDeduplicate] = useState<boolean>(true);
  const [imputeCategory, setImputeCategory] = useState<boolean>(true);
  const [requirePositiveAmount, setRequirePositiveAmount] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'clean' | 'rejected' | 'report'>('clean');
  const [runCounter, setRunCounter] = useState<number>(1);

  const result = useMemo(() => {
    const lines = csvInput
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length <= 1) {
      return {
        totalRead: 0,
        cleanRows: [] as CleanRow[],
        rejectedRows: [] as RejectedRow[],
        totalAmount: 0,
        categoryTotals: {} as Record<string, number>,
      };
    }

    const dataLines = lines.slice(1);
    const seenIds = new Set<string>();
    const cleanRows: CleanRow[] = [];
    const rejectedRows: RejectedRow[] = [];
    const categoryTotals: Record<string, number> = {};
    let totalAmount = 0;

    dataLines.forEach((line, idx) => {
      const cols = line.split(',');
      const rawId = (cols[0] ?? '').trim().toUpperCase();
      const rawCustomer = (cols[1] ?? '').trim();
      const rawCategory = (cols[2] ?? '').trim();
      const rawAmount = (cols[3] ?? '').trim();
      const rawDate = (cols[4] ?? '').trim();

      const reasons: string[] = [];

      if (EMPTY_MARKERS.has(rawId.toLowerCase())) {
        reasons.push('transaction_id kosong');
      } else if (deduplicate && seenIds.has(rawId)) {
        reasons.push(`transaction_id duplikat (${rawId})`);
      }

      if (EMPTY_MARKERS.has(rawCustomer.toLowerCase())) {
        reasons.push('nama pelanggan kosong');
      }

      const amountNum = Number(rawAmount);
      if (rawAmount === '' || Number.isNaN(amountNum)) {
        reasons.push('nominal bukan angka valid');
      } else if (requirePositiveAmount && amountNum <= 0) {
        reasons.push('nominal harus > 0');
      }

      const normalizedDate = normalizeDate(rawDate);
      if (!normalizedDate) {
        reasons.push(`tanggal tidak valid ('${rawDate}')`);
      }

      const isCatEmpty = EMPTY_MARKERS.has(rawCategory.toLowerCase());
      if (isCatEmpty && !imputeCategory) {
        reasons.push('kategori kosong');
      }

      if (reasons.length > 0) {
        rejectedRows.push({
          rowNumber: idx + 1,
          rawLine: line,
          reasons,
        });
      } else {
        seenIds.add(rawId);
        const category = isCatEmpty ? 'Umum' : toTitleCase(rawCategory);
        const clean: CleanRow = {
          transaction_id: rawId,
          customer: toTitleCase(rawCustomer),
          category,
          amount: amountNum,
          date: normalizedDate!,
        };
        cleanRows.push(clean);
        totalAmount += amountNum;
        categoryTotals[category] = (categoryTotals[category] ?? 0) + amountNum;
      }
    });

    return {
      totalRead: dataLines.length,
      cleanRows,
      rejectedRows,
      totalAmount,
      categoryTotals,
    };
  }, [csvInput, deduplicate, imputeCategory, requirePositiveAmount, runCounter]);

  const markdownReport = useMemo(() => {
    const validRate =
      result.totalRead > 0
        ? ((result.cleanRows.length / result.totalRead) * 100).toFixed(1)
        : '0.0';
    const catLines = Object.entries(result.categoryTotals)
      .sort((a, b) => b[1] - a[1])
      .map(([cat, val]) => `- ${cat}: Rp ${val.toLocaleString('id-ID')}`)
      .join('\n');

    return `# Laporan Audit Python Data Processor

- Total baris dibaca: ${result.totalRead}
- Baris valid lolos: ${result.cleanRows.length} (${validRate}%)
- Baris ditolak (karantina): ${result.rejectedRows.length}
- Total nilai transaksi valid: Rp ${result.totalAmount.toLocaleString('id-ID')}

## Agregasi per Kategori
${catLines || '- Tidak ada data valid'}

## Ringkasan Baris Ditolak
${
  result.rejectedRows.length > 0
    ? result.rejectedRows
        .map((r) => `- Baris ${r.rowNumber}: ${r.reasons.join('; ')}`)
        .join('\n')
    : '- Semua baris valid tanpa error'
}`;
  }, [result]);

  const handleDownloadCleanCsv = () => {
    const header = 'transaction_id,customer,category,amount,date';
    const rows = result.cleanRows.map(
      (r) => `${r.transaction_id},${r.customer},${r.category},${r.amount.toFixed(2)},${r.date}`
    );
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clean_data.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadReport = () => {
    const blob = new Blob([markdownReport], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePresetChange = (key: string) => {
    setPresetKey(key);
    setCsvInput(PRESET_DATASETS[key].csv);
  };

  return (
    <section id="lab-python" className="border-b border-slate-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-700">
              Lab Interaktif · Output Bulan 1
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Simulator Python Data Processor
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Uji langsung logika pembersihan, validasi skema, karantina baris rusak, dan pembuatan laporan otomatis sebelum Anda menulisnya di terminal Python Windows 11.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(PRESET_DATASETS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                onClick={() => handlePresetChange(key)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  presetKey === key
                    ? 'border-sky-600 bg-sky-50 text-sky-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="csv-raw-input"
                  className="font-display text-sm font-semibold text-slate-900"
                >
                  Input CSV Mentah (Dapat Diedit)
                </label>
                <button
                  type="button"
                  onClick={() => setCsvInput(PRESET_DATASETS[presetKey].csv)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Sampel</span>
                </button>
              </div>

              <textarea
                id="csv-raw-input"
                value={csvInput}
                onChange={(e) => setCsvInput(e.target.value)}
                rows={11}
                spellCheck={false}
                className="mt-3 w-full rounded-lg border border-slate-300 bg-slate-900 p-3.5 font-mono text-xs leading-relaxed text-slate-100 focus:border-sky-500 focus:outline-none"
              />

              <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
                <p className="text-xs font-semibold text-slate-700">Aturan Pembersihan &amp; Validasi</p>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={deduplicate}
                    onChange={(e) => setDeduplicate(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                  />
                  <span>Tolak transaction_id duplikat</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={imputeCategory}
                    onChange={(e) => setImputeCategory(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                  />
                  <span>Imputasi kategori kosong menjadi &quot;Umum&quot;</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={requirePositiveAmount}
                    onChange={(e) => setRequirePositiveAmount(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-600"
                  />
                  <span>Wajibkan nominal bernilai positif (&gt; 0)</span>
                </label>
              </div>

              <button
                type="button"
                onClick={() => setRunCounter((c) => c + 1)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Jalankan Processor</span>
              </button>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Dibaca</p>
                <p className="mt-1 font-display text-xl font-bold text-slate-900 tabular-nums">
                  {result.totalRead} baris
                </p>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                <p className="flex items-center gap-1 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Lolos Valid</span>
                </p>
                <p className="mt-1 font-display text-xl font-bold text-emerald-900 tabular-nums">
                  {result.cleanRows.length} baris
                </p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4">
                <p className="flex items-center gap-1 text-xs font-medium text-rose-800">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ditolak</span>
                </p>
                <p className="mt-1 font-display text-xl font-bold text-rose-900 tabular-nums">
                  {result.rejectedRows.length} baris
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Valid</p>
                <p className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                  Rp {result.totalAmount.toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
                <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('clean')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === 'clean'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Data Bersih ({result.cleanRows.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('rejected')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === 'rejected'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Karantina Error ({result.rejectedRows.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('report')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      activeTab === 'report'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Laporan Audit (.md)
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadCleanCsv}
                    disabled={result.cleanRows.length === 0}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unduh CSV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unduh Laporan</span>
                  </button>
                </div>
              </div>

              <div className="p-5">
                {activeTab === 'clean' && (
                  <div className="overflow-x-auto">
                    {result.cleanRows.length === 0 ? (
                      <p className="py-6 text-center text-sm text-slate-500">
                        Tidak ada baris valid yang lolos kriteria saat ini.
                      </p>
                    ) : (
                      <table className="w-full border-collapse text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500">
                            <th className="py-2 pr-4 font-semibold">ID</th>
                            <th className="py-2 pr-4 font-semibold">Pelanggan</th>
                            <th className="py-2 pr-4 font-semibold">Kategori</th>
                            <th className="py-2 pr-4 font-semibold text-right">Nominal (Rp)</th>
                            <th className="py-2 font-semibold">Tanggal ISO</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {result.cleanRows.map((row) => (
                            <tr key={row.transaction_id} className="text-slate-700">
                              <td className="py-2.5 pr-4 font-mono font-medium text-slate-900">
                                {row.transaction_id}
                              </td>
                              <td className="py-2.5 pr-4">{row.customer}</td>
                              <td className="py-2.5 pr-4">{row.category}</td>
                              <td className="py-2.5 pr-4 text-right font-mono tabular-nums">
                                {row.amount.toLocaleString('id-ID')}
                              </td>
                              <td className="py-2.5 font-mono tabular-nums">{row.date}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                {activeTab === 'rejected' && (
                  <div className="space-y-3">
                    {result.rejectedRows.length === 0 ? (
                      <p className="py-6 text-center text-sm text-slate-500">
                        Semua baris valid, tidak ada baris yang ditolak.
                      </p>
                    ) : (
                      result.rejectedRows.map((item) => (
                        <div
                          key={`${item.rowNumber}-${item.rawLine}`}
                          className="rounded-lg border border-rose-200 bg-rose-50/40 p-3.5 text-xs"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono font-semibold text-rose-800 tabular-nums">
                              Baris #{item.rowNumber} · Ditolak
                            </span>
                            <span className="font-medium text-rose-700">
                              {item.reasons.join(' · ')}
                            </span>
                          </div>
                          <p className="mt-1.5 font-mono text-slate-600 break-all">{item.rawLine}</p>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {activeTab === 'report' && (
                  <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                    <code>{markdownReport}</code>
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
