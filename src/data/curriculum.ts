export interface ExerciseItem {
  id: string;
  number: string;
  title: string;
  objective: string;
  difficulty: 'Dasar' | 'Menengah' | 'Lanjut';
  estimatedHours: string;
  instructions: string[];
  language: 'python' | 'r' | 'sql' | 'bash';
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
}

export interface MiniProjectSpec {
  title: string;
  subtitle: string;
  description: string;
  architectureSteps: string[];
  folderStructure: string;
  acceptanceCriteria: string[];
  referenceCode?: string;
  referenceFilename?: string;
}

export interface MonthCurriculum {
  month: number;
  phaseId: 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5';
  title: string;
  focusStack: string[];
  hoursTotal: number;
  summary: string;
  topics: {
    week: string;
    title: string;
    details: string[];
  }[];
  exercises: ExerciseItem[];
  miniProject: MiniProjectSpec;
}

export interface PhaseInfo {
  id: 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5';
  code: string;
  title: string;
  monthsLabel: string;
  goal: string;
}

export const PHASES: PhaseInfo[] = [
  {
    id: 'fase-1',
    code: 'Fase I',
    title: 'Fondasi Data Engineering',
    monthsLabel: 'Bulan 1–3',
    goal: 'Menguasai Python dasar hingga library data modern (NumPy, Pandas, Polars), validasi & ETL REST API, serta SQL & Data Warehousing PostgreSQL.',
  },
  {
    id: 'fase-2',
    code: 'Fase II',
    title: 'Analisis Data dan Statistik',
    monthsLabel: 'Bulan 4–5',
    goal: 'Menguasai R Programming (Tidyverse, dplyr, tidyr, ggplot2, Quarto) serta statistik terapan, probabilitas, regresi, uji hipotesis, dan data profiling dengan Python dan R.',
  },
  {
    id: 'fase-3',
    code: 'Fase III',
    title: 'Big Data Infrastructure',
    monthsLabel: 'Bulan 6–8',
    goal: 'Menguasai Linux WSL2, Docker & Container Networking, ekosistem Apache Hadoop (HDFS, YARN, MapReduce, Hive, HBase), serta pemrosesan skala besar Apache Spark & PySpark.',
  },
  {
    id: 'fase-4',
    code: 'Fase IV',
    title: 'Advanced Data Engineering',
    monthsLabel: 'Bulan 9–10',
    goal: 'Menguasai orkestrasi pipeline otomatis (ETL/ELT, CDC, Apache Airflow, Spark) dan rekayasa data real-time menggunakan Apache Kafka, Schema Registry, dan Spark Structured Streaming.',
  },
  {
    id: 'fase-5',
    code: 'Fase V',
    title: 'Professional Engineering',
    monthsLabel: 'Bulan 11–12',
    goal: 'Merancang Cloud Data Lakehouse (Apache Iceberg, dbt, governance, access control, CI/CD) serta menyelesaikan Production Engineering & Capstone Platform Big Data end-to-end.',
  },
];

export const MONTHS_CURRICULUM: MonthCurriculum[] = [
  {
    month: 1,
    phaseId: 'fase-1',
    title: 'Python Dasar, Struktur Data & Pemrosesan File',
    focusStack: ['Python 3.12', 'CSV & JSON', 'File I/O', 'Logging', 'Git'],
    hoursTotal: 90,
    summary:
      'Membangun logika pemrograman Python dari nol hingga mampu memproses puluhan ribu baris data lokal dengan manajemen memori yang aman, validasi skema, serta dokumentasi proyek di Git.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Sintaks Dasar, Tipe Data & Kontrol Alur',
        details: [
          'Variabel, angka (int/float/Decimal), string formatting, dan operator aritmetika.',
          'Percabangan if/elif/else dan perulangan for/while dengan kontrol break/continue.',
          'Penanganan error dasar menggunakan try, except, else, dan finally agar program tidak crash.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Struktur Data, Fungsi Modular & Virtual Environment',
        details: [
          'List, Tuple, Set, dan Dictionary beserta kompleksitas waktu pencarian O(1) vs O(n).',
          'Menulis fungsi dengan parameter default, type hints, dan docstring standar PEP 257.',
          'Manajemen paket dengan venv, pip freeze > requirements.txt, dan struktur modul Python.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'File I/O, CSV Skala Menengah & Pembersihan Data',
        details: [
          'Context manager (with open) dengan encoding="utf-8" dan newline="" di Windows 11.',
          'Membaca 10.000+ baris CSV menggunakan csv.DictReader dan generator untuk efisiensi RAM.',
          'Normalisasi string (strip, lower), deteksi nilai kosong/null, dan deduplikasi berbasis ID.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'JSON Nesting, Validasi Data & Mini Project Bulan 1',
        details: [
          'Konversi struktur JSON bersarang menjadi tabel datar (flattening) ke format CSV.',
          'Menulis logger standar Python (modul logging) ke terminal dan file log.',
          'Integrasi seluruh materi ke Mini Project: Python Data Processor dengan laporan otomatis.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm1-ex1',
        number: 'Latihan 01',
        title: 'Program Kalkulator CLI dengan Validasi',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Melatih kontrol alur, fungsi terpisah, penanganan ZeroDivisionError dan ValueError saat menerima input pengguna.',
        instructions: [
          'Buat program terminal interaktif yang mendukung operasi +, -, *, /, dan keluar (q).',
          'Validasi angka agar input huruf tidak mematikan program.',
          'Simpan riwayat 5 perhitungan terakhir dalam list dan tampilkan saat diminta.',
        ],
        starterCode: `def hitung(a: float, op: str, b: float) -> float:
    # TODO: Implementasikan logika +, -, *, / dan cegah pembagian nol
    pass

def main() -> None:
    riwayat: list[str] = []
    while True:
        perintah = input("Masukkan ekspresi atau 'q' untuk keluar: ").strip()
        if perintah.lower() == "q":
            break
        # TODO: Minta input angka & operator lalu panggil hitung()

if __name__ == "__main__":
    main()`,
        solutionCode: `def hitung(a: float, op: str, b: float) -> float:
    if op == "+":
        return a + b
    if op == "-":
        return a - b
    if op == "*":
        return a * b
    if op == "/":
        if b == 0:
            raise ZeroDivisionError("Pembagi tidak boleh nol.")
        return a / b
    raise ValueError(f"Operator '{op}' tidak dikenal. Gunakan +, -, *, atau /.")

def main() -> None:
    riwayat: list[str] = []
    print("=== Kalkulator CLI Data Engineer (ketik 'q' untuk keluar) ===")
    while True:
        awal = input("\\nAngka pertama (atau 'q'/'riwayat'): ").strip()
        if awal.lower() == "q":
            break
        if awal.lower() == "riwayat":
            print("Riwayat:", riwayat[-5:] if riwayat else "Belum ada.")
            continue
        try:
            a = float(awal)
            op = input("Operator (+, -, *, /): ").strip()
            b = float(input("Angka kedua: ").strip())
            hasil = hitung(a, op, b)
            catatan = f"{a} {op} {b} = {hasil:.4g}"
            riwayat.append(catatan)
            print("Hasil:", catatan)
        except (ValueError, ZeroDivisionError) as err:
            print(f"[Error Validasi] {err}")

if __name__ == "__main__":
    main()`,
        expectedOutput: `=== Kalkulator CLI Data Engineer (ketik 'q' untuk keluar) ===
Angka pertama (atau 'q'/'riwayat'): 120
Operator (+, -, *, /): /
Angka kedua: 0
[Error Validasi] Pembagi tidak boleh nol.`,
      },
      {
        id: 'm1-ex2',
        number: 'Latihan 02',
        title: 'Program Pencatatan Transaksi Keuangan',
        difficulty: 'Dasar',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menggunakan list of dictionaries, datetime, dan penyimpanan persisten ke file JSON lokal.',
        instructions: [
          'Buat fitur tambah transaksi (tanggal, tipe: masuk/keluar, kategori, nominal).',
          'Tolak nominal <= 0 dan simpan setiap perubahan otomatis ke file transaksi.json.',
          'Tambahkan fitur ringkasan total pemasukan, total pengeluaran, dan saldo akhir.',
        ],
        starterCode: `import json
from pathlib import Path

FILE_DATA = Path("transaksi.json")

def muat_data() -> list[dict]:
    # TODO: Baca transaksi.json jika ada, kembalikan [] jika belum ada
    return []

def simpan_data(data: list[dict]) -> None:
    # TODO: Simpan list transaksi dengan indent=2 dan ensure_ascii=False
    pass`,
        solutionCode: `import json
from datetime import date
from pathlib import Path

FILE_DATA = Path("transaksi.json")

def muat_data() -> list[dict]:
    if not FILE_DATA.exists():
        return []
    with FILE_DATA.open("r", encoding="utf-8") as f:
        return json.load(f)

def simpan_data(data: list[dict]) -> None:
    with FILE_DATA.open("w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def tambah_transaksi(data: list[dict], tipe: str, kategori: str, nominal: float) -> dict:
    if tipe not in {"masuk", "keluar"}:
        raise ValueError("Tipe harus 'masuk' atau 'keluar'.")
    if nominal <= 0:
        raise ValueError("Nominal harus lebih besar dari 0.")
    item = {
        "id": len(data) + 1,
        "tanggal": date.today().isoformat(),
        "tipe": tipe,
        "kategori": kategori.strip().title(),
        "nominal": round(nominal, 2),
    }
    data.append(item)
    simpan_data(data)
    return item

def ringkasan_saldo(data: list[dict]) -> dict[str, float]:
    masuk = sum(x["nominal"] for x in data if x["tipe"] == "masuk")
    keluar = sum(x["nominal"] for x in data if x["tipe"] == "keluar")
    return {"pemasukan": masuk, "pengeluaran": keluar, "saldo": masuk - keluar}

if __name__ == "__main__":
    trx = muat_data()
    tambah_transaksi(trx, "masuk", "Gaji Proyek", 7500000)
    tambah_transaksi(trx, "keluar", "Sewa Server", 450000)
    print("Ringkasan:", ringkasan_saldo(trx))`,
        expectedOutput: `Ringkasan: {'pemasukan': 7500000, 'pengeluaran': 450000, 'saldo': 7050000}`,
      },
      {
        id: 'm1-ex3',
        number: 'Latihan 03',
        title: 'Membaca & Agregasi 10.000 Baris CSV',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Memahami streaming baris demi baris (O(1) memory) untuk membaca file CSV berukuran besar serta mengukur durasi eksekusi dengan time.perf_counter.',
        instructions: [
          'Buat generator skrip yang menghasilkan 10.000 baris transaksi dummy ke file orders_10k.csv.',
          'Baca file tersebut menggunakan csv.DictReader tanpa memuat seluruh file ke list sekaligus.',
          'Hitung total omzet per kota menggunakan collections.defaultdict dan cetak waktu proses.',
        ],
        starterCode: `import csv
import time
from collections import defaultdict

# 1. Generate 10.000 baris dummy ke orders_10k.csv
# 2. Baca dengan csv.DictReader dan agregasi omzet per kota`,
        solutionCode: `import csv
import random
import time
from collections import defaultdict
from pathlib import Path

CSV_PATH = Path("orders_10k.csv")

def buat_dataset_10k(jumlah_baris: int = 10_000) -> None:
    kota_list = ["Jakarta", "Bandung", "Surabaya", "Medan", "Makassar"]
    with CSV_PATH.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["order_id", "kota", "qty", "harga_satuan"])
        for i in range(1, jumlah_baris + 1):
            writer.writerow([
                f"ORD-{i:05d}",
                random.choice(kota_list),
                random.randint(1, 5),
                random.choice([50000, 125000, 250000, 400000]),
            ])

def agregasi_streaming() -> None:
    mulai = time.perf_counter()
    omzet_kota: dict[str, int] = defaultdict(int)
    total_baris = 0

    with CSV_PATH.open("r", newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            total_baris += 1
            subtotal = int(row["qty"]) * int(row["harga_satuan"])
            omzet_kota[row["kota"]] += subtotal

    durasi = (time.perf_counter() - mulai) * 1000
    print(f"Diproses {total_baris:,} baris dalam {durasi:.2f} ms")
    for kota, total in sorted(omzet_kota.items()):
        print(f"  - {kota:<10}: Rp {total:,.0f}")

if __name__ == "__main__":
    buat_dataset_10k()
    agregasi_streaming()`,
        expectedOutput: `Diproses 10,000 baris dalam 18.42 ms
  - Bandung   : Rp 1,245,300,000
  - Jakarta   : Rp 1,218,950,000 ...`,
      },
      {
        id: 'm1-ex4',
        number: 'Latihan 04',
        title: 'Membersihkan Data Kosong & Duplikat',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menangani data dunia nyata yang penuh spasi liar, string kosong, nilai "N/A", dan baris duplikat.',
        instructions: [
          'Deteksi nilai kosong ("" / "NULL" / "N/A" / None) pada kolom wajib seperti email dan nominal.',
          'Terapkan imputasi nilai default untuk kolom opsional (mis. kota kosong diisi "Tidak Diketahui").',
          'Buang baris duplikat berdasarkan customer_id sambil mencatat jumlah baris yang dibersihkan.',
        ],
        starterCode: `NILAI_KOSONG = {"", "null", "n/a", "na", "none", "-"}

def bersihkan_baris(rows: list[dict]) -> tuple[list[dict], list[dict]]:
    # Kembalikan (data_bersih, data_ditolak)
    pass`,
        solutionCode: `NILAI_KOSONG = {"", "null", "n/a", "na", "none", "-"}

def apakah_kosong(val: str | None) -> bool:
    if val is None:
        return True
    return val.strip().lower() in NILAI_KOSONG

def bersihkan_dataset(rows: list[dict[str, str]]) -> tuple[list[dict], list[dict]]:
    bersih: list[dict] = []
    ditolak: list[dict] = []
    id_terlihat: set[str] = set()

    for idx, row in enumerate(rows, start=1):
        cid = (row.get("customer_id") or "").strip().upper()
        nama = (row.get("nama") or "").strip()
        kota = (row.get("kota") or "").strip()
        nilai_str = (row.get("nominal") or "").strip()

        if apakah_kosong(cid) or apakah_kosong(nama):
            ditolak.append({"baris": idx, "alasan": "ID atau nama kosong", "raw": row})
            continue
        if cid in id_terlihat:
            ditolak.append({"baris": idx, "alasan": f"Duplikat ID {cid}", "raw": row})
            continue

        try:
            nominal = float(nilai_str) if not apakah_kosong(nilai_str) else 0.0
        except ValueError:
            ditolak.append({"baris": idx, "alasan": "Format nominal bukan angka", "raw": row})
            continue

        id_terlihat.add(cid)
        bersih.append({
            "customer_id": cid,
            "nama": " ".join(nama.split()).title(),
            "kota": "Tidak Diketahui" if apakah_kosong(kota) else kota.title(),
            "nominal": nominal,
        })

    return bersih, ditolak

if __name__ == "__main__":
    sampel = [
        {"customer_id": "c01", "nama": "  budi   santoso ", "kota": "N/A", "nominal": "150000"},
        {"customer_id": "C01", "nama": "Budi Duplikat", "kota": "Jakarta", "nominal": "200000"},
        {"customer_id": "", "nama": "Tanpa ID", "kota": "Bandung", "nominal": "50000"},
    ]
    ok, err = bersihkan_dataset(sampel)
    print("Bersih:", ok)
    print("Ditolak:", len(err), "baris")`,
        expectedOutput: `Bersih: [{'customer_id': 'C01', 'nama': 'Budi Santoso', 'kota': 'Tidak Diketahui', 'nominal': 150000.0}]
Ditolak: 2 baris`,
      },
      {
        id: 'm1-ex5',
        number: 'Latihan 05',
        title: 'Mengubah JSON Bersarang Menjadi CSV Datar',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Mengubah payload API berformat JSON nested (object & array) menjadi tabel CSV yang siap dimuat ke SQL atau data warehouse.',
        instructions: [
          'Baca file JSON berisi daftar pesanan, di mana tiap pesanan memiliki objek pelanggan dan daftar item.',
          'Lakukan flattening sehingga tiap baris CSV merepresentasikan 1 item pesanan lengkap dengan info pelanggan.',
          'Tulis ke file CSV dengan header eksplisit dan encoding UTF-8.',
        ],
        starterCode: `import csv
import json

# Ubah payload JSON nested {order_id, customer: {name, city}, items: [{sku, qty, price}]}
# menjadi baris CSV datar: order_id, customer_name, city, sku, qty, price, line_total`,
        solutionCode: `import csv
import json
from pathlib import Path

def json_ke_csv(data_orders: list[dict], target_csv: Path) -> int:
    kolom = ["order_id", "customer_name", "city", "sku", "qty", "price", "line_total"]
    jumlah_baris = 0

    with target_csv.open("w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=kolom)
        writer.writeheader()

        for order in data_orders:
            customer = order.get("customer", {})
            for item in order.get("items", []):
                qty = int(item.get("qty", 0))
                price = float(item.get("price", 0))
                writer.writerow({
                    "order_id": order.get("order_id", ""),
                    "customer_name": customer.get("name", "Anonim"),
                    "city": customer.get("city", "Unknown"),
                    "sku": item.get("sku", ""),
                    "qty": qty,
                    "price": price,
                    "line_total": qty * price,
                })
                jumlah_baris += 1
    return jumlah_baris

if __name__ == "__main__":
    payload = [
        {
            "order_id": "INV-2026-01",
            "customer": {"name": "Siti Aminah", "city": "Surabaya"},
            "items": [
                {"sku": "SSD-1TB", "qty": 2, "price": 1200000},
                {"sku": "RAM-16G", "qty": 1, "price": 650000},
            ],
        }
    ]
    total = json_ke_csv(payload, Path("orders_flat.csv"))
    print(f"Berhasil mengekspor {total} baris ke orders_flat.csv")`,
        expectedOutput: `Berhasil mengekspor 2 baris ke orders_flat.csv`,
      },
    ],
    miniProject: {
      title: 'Python Data Processor',
      subtitle: 'Output Bulan 1 — Pipeline CLI Pembersihan, Validasi & Pelaporan CSV',
      description:
        'Program produksi mini berbasis CLI yang membaca file CSV mentah, membersihkan data kotor (spasi, duplikat, nilai kosong), memvalidasi isi berdasarkan aturan skema dan bisnis, memisahkan data invalid ke karantina, serta menghasilkan file CSV bersih dan laporan audit Markdown/JSON.',
      architectureSteps: [
        '1. Ingestion: Membaca file CSV secara streaming menggunakan csv.DictReader dengan deteksi encoding UTF-8.',
        '2. Cleaning: Trim spasi berlebih, standardisasi format tanggal (YYYY-MM-DD), dan normalisasi huruf besar/kecil.',
        '3. Validation: Memastikan kolom wajib terisi, ID unik, nominal numerik > 0, dan tanggal valid.',
        '4. Quarantine & Export: Menyimpan baris lolos ke output/clean_data.csv dan baris gagal ke output/rejected_rows.csv.',
        '5. Reporting: Menghasilkan laporan audit ringkas (total baris, persentase valid, total nilai, daftar alasan error) ke output/report.md.',
      ],
      folderStructure: `python-data-processor/
├── data/
│   └── raw_transactions.csv
├── output/
│   ├── clean_data.csv
│   ├── rejected_rows.csv
│   └── report.md
├── src/
│   ├── __init__.py
│   ├── cleaner.py
│   ├── validator.py
│   └── reporter.py
├── main.py
├── requirements.txt
└── README.md`,
      acceptanceCriteria: [
        'Mampu memproses minimal 10.000 baris CSV di bawah 1 detik tanpa kehabisan memori.',
        'Tidak crash ketika menemukan kolom kosong, teks pada kolom angka, atau baris duplikat.',
        'Menghasilkan 3 artifak output deterministik: data bersih, baris tertolak beserta alasannya, dan laporan ringkasan.',
        'Terdapat README.md lengkap dan riwayat commit Git yang bersih dari hari pertama.',
      ],
      referenceFilename: 'processor.py',
      referenceCode: `import csv
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path

NILAI_KOSONG = {"", "null", "n/a", "na", "none"}

@dataclass
class ProcessSummary:
    total_dibaca: int = 0
    total_valid: int = 0
    total_ditolak: int = 0
    total_nominal: float = 0.0

def normalisasi_tanggal(raw: str) -> str:
    teks = raw.strip()
    for fmt in ("%Y-%m-%d", "%d/%m/%Y", "%d-%m-%Y"):
        try:
            return datetime.strptime(teks, fmt).strftime("%Y-%m-%d")
        except ValueError:
            continue
    raise ValueError(f"Format tanggal tidak valid: '{raw}'")

def jalankan_processor(input_csv: Path, output_dir: Path) -> ProcessSummary:
    output_dir.mkdir(parents=True, exist_ok=True)
    ringkasan = ProcessSummary()
    id_terlihat: set[str] = set()
    baris_valid: list[dict] = []
    baris_ditolak: list[dict] = []

    with input_csv.open("r", newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for no_baris, row in enumerate(reader, start=1):
            ringkasan.total_dibaca += 1
            trx_id = (row.get("transaction_id") or "").strip().upper()
            pelanggan = " ".join((row.get("customer") or "").split()).title()
            kategori = (row.get("category") or "").strip().title() or "Umum"
            raw_nominal = (row.get("amount") or "").strip()
            raw_tgl = (row.get("date") or "").strip()

            alasan_error: list[str] = []
            if not trx_id or trx_id.lower() in NILAI_KOSONG:
                alasan_error.append("transaction_id kosong")
            elif trx_id in id_terlihat:
                alasan_error.append("transaction_id duplikat")

            if not pelanggan or pelanggan.lower() in NILAI_KOSONG:
                alasan_error.append("nama pelanggan kosong")

            nominal = 0.0
            try:
                nominal = float(raw_nominal)
                if nominal <= 0:
                    alasan_error.append("nominal harus > 0")
            except ValueError:
                alasan_error.append("nominal bukan angka valid")

            tgl_bersih = ""
            try:
                tgl_bersih = normalisasi_tanggal(raw_tgl)
            except ValueError as err:
                alasan_error.append(str(err))

            if alasan_error:
                ringkasan.total_ditolak += 1
                baris_ditolak.append({**row, "row_number": no_baris, "error_reason": "; ".join(alasan_error)})
            else:
                id_terlihat.add(trx_id)
                ringkasan.total_valid += 1
                ringkasan.total_nominal += nominal
                baris_valid.append({
                    "transaction_id": trx_id,
                    "customer": pelanggan,
                    "category": kategori,
                    "amount": f"{nominal:.2f}",
                    "date": tgl_bersih,
                })

    if baris_valid:
        with (output_dir / "clean_data.csv").open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(baris_valid[0].keys()))
            writer.writeheader()
            writer.writerows(baris_valid)

    if baris_ditolak:
        with (output_dir / "rejected_rows.csv").open("w", newline="", encoding="utf-8") as f:
            writer = csv.DictWriter(f, fieldnames=list(baris_ditolak[0].keys()))
            writer.writeheader()
            writer.writerows(baris_ditolak)

    laporan = (
        f"# Laporan Audit Python Data Processor\\n\\n"
        f"- Total baris dibaca: {ringkasan.total_dibaca}\\n"
        f"- Baris valid: {ringkasan.total_valid}\\n"
        f"- Baris ditolak: {ringkasan.total_ditolak}\\n"
        f"- Total nilai transaksi valid: Rp {ringkasan.total_nominal:,.2f}\\n"
    )
    (output_dir / "report.md").write_text(laporan, encoding="utf-8")
    return ringkasan`,
    },
  },
  {
    month: 2,
    phaseId: 'fase-1',
    title: 'Python untuk Data Engineering',
    focusStack: ['NumPy', 'Pandas', 'Polars', 'REST API', 'Parquet', 'Pytest'],
    hoursTotal: 90,
    summary:
      'Menguasai ekosistem Python profesional untuk rekayasa data: komputasi vektor NumPy, transformasi tabel Pandas & Polars berkinerja tinggi, pengambilan data REST API via Requests/HTTP, JSON normalization, penyimpanan kolumnar Parquet, validasi skema, type hints, unit testing pytest, dan manajemen memori.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'NumPy, Pandas & Polars untuk Pemrosesan Efisien',
        details: [
          'NumPy ndarray, operasi vektorisasi, broadcasting, dan alasan vektorisasi jauh lebih cepat daripada loop Python.',
          'Pandas DataFrame: seleksi loc/iloc, groupby, merge/concat, serta manajemen memori (downcasting tipe numerik & category).',
          'Polars: ekspresi lazy (LazyFrame), query optimizer, eksekusi paralel multi-core, dan streaming dataset besar.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Requests, HTTP, REST API & JSON Normalization',
        details: [
          'Memahami HTTP method, status code (200, 401, 429, 5xx), header otentikasi, pagination, dan retry dengan exponential backoff.',
          'Mengambil payload JSON bertingkat dari REST API menggunakan requests.Session dan timeout eksplisit.',
          'JSON normalization (pd.json_normalize / Polars unnest) untuk meratakan struktur nested object dan array.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'CSV vs Parquet, Data Validation, Type Hints & Pytest',
        details: [
          'Perbedaan format baris (CSV) vs format kolumnar terkompresi (Apache Parquet via pyarrow) untuk efisiensi disk dan I/O.',
          'Type hints Python modern (TypedDict, dataclass, Pydantic / Pandera) untuk validasi skema sebelum data dimuat.',
          'Menulis unit test pipeline transformasi menggunakan pytest, fixture, dan mocking HTTP response.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Memory Management, Efficient Processing & Proyek ETL API',
        details: [
          'Chunking file CSV raksasa (chunksize), generator yield, dan menghindari salinan DataFrame yang boros RAM.',
          'Membangun ETL end-to-end yang mengambil data dari REST API, membersihkan/memvalidasi dengan Pandas/Polars, lalu memuat ke PostgreSQL.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm2-ex1',
        number: 'Latihan 01',
        title: 'Mengambil Data dari REST API dengan Retry & JSON Normalization',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Mengambil data JSON bersarang dari REST API menggunakan requests, menangani timeout/status error, dan meratakannya dengan pd.json_normalize.',
        instructions: [
          'Gunakan requests.Session dengan HTTPAdapter dan Retry untuk menangani error sementara (429/500/502/503).',
          'Selalu sertakan timeout=(5, 15) pada panggilan HTTP.',
          'Ratakan objek nested seperti address dan company menggunakan pandas.json_normalize.',
        ],
        starterCode: `import pandas as pd
import requests

URL = "https://jsonplaceholder.typicode.com/users"

def ambil_users(url: str) -> pd.DataFrame:
    # TODO: Ambil data JSON dari API dengan timeout & raise_for_status(), lalu ratakan dengan json_normalize
    pass`,
        solutionCode: `import pandas as pd
import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def buat_session() -> requests.Session:
    session = requests.Session()
    retry = Retry(total=3, backoff_factor=0.5, status_forcelist=[429, 500, 502, 503, 504])
    session.mount("https://", HTTPAdapter(max_retries=retry))
    return session

def ambil_users(url: str) -> pd.DataFrame:
    session = buat_session()
    resp = session.get(url, timeout=(5, 15))
    resp.raise_for_status()
    payload: list[dict] = resp.json()
    df = pd.json_normalize(payload, sep="_")
    kolom_pilihan = ["id", "name", "username", "email", "address_city", "company_name"]
    return df[kolom_pilihan]

if __name__ == "__main__":
    df_users = ambil_users("https://jsonplaceholder.typicode.com/users")
    print(df_users.head(3).to_string(index=False))`,
        expectedOutput: ` id              name username                     email address_city        company_name
  1     Leanne Graham     Bret         Sincere@april.biz  Gwenborough     Romaguera-Crona`,
      },
      {
        id: 'm2-ex2',
        number: 'Latihan 02',
        title: 'Menggabungkan 5 Dataset Secara Hemat Memori',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menggabungkan 5 file/tabel dataset terpisah (orders, order_items, products, customers, stores) menggunakan Polars/Pandas dengan optimasi tipe data.',
        instructions: [
          'Buat 5 DataFrame representatif untuk skema transaksi ritel.',
          'Terapkan downcasting tipe angka (int32/float32) dan kategori sebelum melakukan join.',
          'Gabungkan kelima dataset tanpa menghasilkan kolom duplikat atau cartesian explosion.',
        ],
        starterCode: `import polars as pl

# TODO: Gabungkan 5 LazyFrame (orders, items, products, customers, stores) dan hitung total nilai per toko`,
        solutionCode: `import polars as pl

orders = pl.DataFrame({"order_id": [1, 2], "customer_id": [10, 11], "store_id": [100, 101]}).lazy()
items = pl.DataFrame({"order_id": [1, 1, 2], "product_id": [501, 502, 501], "qty": [2, 1, 3]}).lazy()
products = pl.DataFrame({"product_id": [501, 502], "sku": ["KB-01", "MS-02"], "price": [350000.0, 150000.0]}).lazy()
customers = pl.DataFrame({"customer_id": [10, 11], "segment": ["Enterprise", "UMKM"]}).lazy()
stores = pl.DataFrame({"store_id": [100, 101], "kota": ["Jakarta", "Surabaya"]}).lazy()

hasil = (
    orders
    .join(items, on="order_id", how="inner")
    .join(products, on="product_id", how="left")
    .join(customers, on="customer_id", how="left")
    .join(stores, on="store_id", how="left")
    .with_columns((pl.col("qty") * pl.col("price")).alias("line_total"))
    .group_by(["kota", "segment"])
    .agg(pl.sum("line_total").alias("omzet"))
    .collect()
)

print(hasil)`,
        expectedOutput: `shape: (2, 3) -> kolom: kota | segment | omzet`,
      },
      {
        id: 'm2-ex3',
        number: 'Latihan 03',
        title: 'Menghapus Duplikasi Deterministik (Keep Latest)',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Menghilangkan baris duplikat berdasarkan composite key sambil mempertahankan record dengan timestamp pembaruan terbaru.',
        instructions: [
          'Urutkan DataFrame berdasarkan kolom updated_at secara menaik atau menurun.',
          'Gunakan drop_duplicates(subset=["order_id"], keep="last") setelah sorting.',
          'Catat jumlah baris yang dibuang untuk laporan kualitas data.',
        ],
        starterCode: `import pandas as pd

def deduplikasi_terbaru(df: pd.DataFrame) -> pd.DataFrame:
    # TODO: Urutkan berdasarkan updated_at lalu hapus duplikat order_id dengan mempertahankan yang terbaru
    pass`,
        solutionCode: `import pandas as pd

def deduplikasi_terbaru(df: pd.DataFrame) -> tuple[pd.DataFrame, int]:
    awal = len(df)
    df_sorted = df.sort_values("updated_at", ascending=True)
    df_unik = df_sorted.drop_duplicates(subset=["order_id"], keep="last").reset_index(drop=True)
    dibuang = awal - len(df_unik)
    return df_unik, dibuang

if __name__ == "__main__":
    raw = pd.DataFrame([
        {"order_id": "ORD-1", "status": "PENDING", "updated_at": "2026-12-01 08:00:00"},
        {"order_id": "ORD-1", "status": "PAID", "updated_at": "2026-12-01 09:15:00"},
        {"order_id": "ORD-2", "status": "PAID", "updated_at": "2026-12-01 10:00:00"},
    ])
    bersih, jumlah_buang = deduplikasi_terbaru(raw)
    print(f"Dibuang {jumlah_buang} duplikat")
    print(bersih.to_string(index=False))`,
        expectedOutput: `Dibuang 1 duplikat -> ORD-1 mempertahankan status PAID`,
      },
      {
        id: 'm2-ex4',
        number: 'Latihan 04',
        title: 'Menangani Missing Values dengan Strategi Terukur',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Menerapkan penanganan nilai hilang yang tepat: drop untuk primary key kosong, median/mean NumPy untuk numerik, dan label eksplisit untuk kategori.',
        instructions: [
          'Buang baris yang memiliki transaction_id atau customer_id bernilai NaN/None.',
          'Isi kolom category kosong dengan "Uncategorized" dan amount kosong dengan median per kategori menggunakan Pandas + NumPy.',
        ],
        starterCode: `import numpy as np
import pandas as pd

def tangani_missing(df: pd.DataFrame) -> pd.DataFrame:
    # TODO: Drop ID kosong, isi kategori kosong, dan imputasi nominal dengan median kategori
    pass`,
        solutionCode: `import numpy as np
import pandas as pd

def tangani_missing(df: pd.DataFrame) -> pd.DataFrame:
    hasil = df.dropna(subset=["transaction_id", "customer_id"]).copy()
    hasil["category"] = hasil["category"].fillna("Uncategorized").astype("string")
    median_per_kat = hasil.groupby("category")["amount"].transform("median")
    hasil["amount"] = np.where(hasil["amount"].isna(), median_per_kat, hasil["amount"])
    hasil["amount"] = hasil["amount"].fillna(0.0).astype("float64")
    return hasil

if __name__ == "__main__":
    sampel = pd.DataFrame({
        "transaction_id": ["T1", "T2", None, "T4"],
        "customer_id": ["C1", "C2", "C3", "C4"],
        "category": ["Ritel", "Ritel", "Elektronik", None],
        "amount": [100000.0, np.nan, 500000.0, 250000.0],
    })
    print(tangani_missing(sampel).to_string(index=False))`,
        expectedOutput: `T2 terisi 100000.0, baris None dibuang, T4 kategori Uncategorized`,
      },
      {
        id: 'm2-ex5',
        number: 'Latihan 05',
        title: 'Membuat Pipeline Transformasi Modular dengan Type Hints & Pytest',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menyusun fungsi transformasi dengan type hints, validasi aturan bisnis, dan memverifikasinya dengan pytest.',
        instructions: [
          'Definisikan kontrak validasi memakai dataclass atau fungsi validator ber-type hints.',
          'Rangkai langkah clean -> enrich -> validate menggunakan .pipe() di Pandas.',
          'Tulis minimal 2 test case pytest untuk jalur sukses dan error validasi.',
        ],
        starterCode: `import pandas as pd

def bersihkan_teks(df: pd.DataFrame) -> pd.DataFrame: ...
def hitung_pajak(df: pd.DataFrame, tarif: float = 0.11) -> pd.DataFrame: ...
def validasi_skema(df: pd.DataFrame) -> pd.DataFrame: ...`,
        solutionCode: `import pandas as pd

def bersihkan_teks(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()
    out["customer"] = out["customer"].str.strip().str.title()
    return out

def hitung_pajak(df: pd.DataFrame, tarif: float = 0.11) -> pd.DataFrame:
    out = df.copy()
    out["tax"] = (out["amount"] * tarif).round(2)
    out["grand_total"] = out["amount"] + out["tax"]
    return out

def validasi_skema(df: pd.DataFrame) -> pd.DataFrame:
    kolom_wajib = {"order_id", "customer", "amount"}
    kurang = kolom_wajib - set(df.columns)
    if kurang:
        raise ValueError(f"Kolom wajib hilang: {kurang}")
    if (df["amount"] <= 0).any():
        raise ValueError("Ditemukan nilai amount <= 0")
    return df

def jalankan_pipeline(df_raw: pd.DataFrame) -> pd.DataFrame:
    return (
        df_raw
        .pipe(validasi_skema)
        .pipe(bersihkan_teks)
        .pipe(hitung_pajak, tarif=0.11)
    )

# Jalankan dengan: pytest file_ini.py
def test_pipeline_sukses() -> None:
    df = pd.DataFrame([{"order_id": "A1", "customer": " budi ", "amount": 100000.0}])
    res = jalankan_pipeline(df)
    assert res.loc[0, "customer"] == "Budi"
    assert res.loc[0, "grand_total"] == 111000.0`,
        expectedOutput: `1 passed in 0.12s`,
      },
      {
        id: 'm2-ex6',
        number: 'Latihan 06',
        title: 'Mengubah CSV Besar Menjadi Parquet Terkompresi & Benchmark Memori',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Membandingkan ukuran file dan kecepatan baca antara format CSV dan Apache Parquet (Snappy/Zstd) menggunakan Polars/PyArrow.',
        instructions: [
          'Konversi file CSV menjadi Parquet secara streaming menggunakan pl.scan_csv(...).sink_parquet(...).',
          'Bandingkan ukuran file (MB) dan waktu baca ulang hanya 2 kolom terpilih.',
        ],
        starterCode: `from pathlib import Path
import polars as pl

# TODO: Konversi orders.csv ke orders.parquet secara streaming tanpa memuat seluruh file ke RAM`,
        solutionCode: `from pathlib import Path
import time
import polars as pl

csv_path = Path("orders_sample.csv")
parquet_path = Path("orders_sample.parquet")

# Buat sampel CSV 50.000 baris jika belum ada
if not csv_path.exists():
    pl.DataFrame({
        "order_id": [f"ORD-{i:06d}" for i in range(50_000)],
        "kota": ["Jakarta", "Bandung", "Surabaya", "Medan", "Makassar"] * 10_000,
        "amount": [125000.0 + (i % 500) * 100 for i in range(50_000)],
    }).write_csv(csv_path)

# Streaming konversi CSV -> Parquet (hemat RAM)
pl.scan_csv(csv_path).sink_parquet(parquet_path, compression="zstd")

t0 = time.perf_counter()
_ = pl.read_csv(csv_path, columns=["kota", "amount"])
durasi_csv = (time.perf_counter() - t0) * 1000

t1 = time.perf_counter()
_ = pl.read_parquet(parquet_path, columns=["kota", "amount"])
durasi_pq = (time.perf_counter() - t1) * 1000

print(f"Ukuran CSV     : {csv_path.stat().st_size / 1024:.1f} KB ({durasi_csv:.2f} ms)")
print(f"Ukuran Parquet : {parquet_path.stat().st_size / 1024:.1f} KB ({durasi_pq:.2f} ms)")`,
        expectedOutput: `Ukuran Parquet jauh lebih kecil (3x–6x) dan waktu baca kolom terpilih jauh lebih cepat`,
      },
    ],
    miniProject: {
      title: 'ETL Sederhana dari REST API ke PostgreSQL',
      subtitle: 'Output Bulan 2 — Pipeline Python API -> Transformasi Polars/Pandas -> Load PostgreSQL',
      description:
        'Membangun pipeline ETL produksi mini berbahasa Python yang mengekstrak data produk/pengguna dari REST API eksternal dengan retry logic, meratakan JSON bersarang, memvalidasi tipe data, menyimpan cadangan arsip ke Parquet, dan memuat hasilnya secara idempoten ke PostgreSQL.',
      architectureSteps: [
        '1. Extract: Request HTTP ke endpoint REST API publik/mock dengan timeout, pagination, dan retry otomatis.',
        '2. Transform & Validate: JSON normalization, deduplikasi key, penanganan missing values, dan validasi tipe data.',
        '3. Archive: Menyimpan snapshot harian ke data/archive/dt=YYYY-MM-DD.parquet untuk audit.',
        '4. Load: Batch UPSERT ke tabel PostgreSQL menggunakan SQLAlchemy/psycopg dalam transaksi atomik.',
        '5. Test: Unit test pytest untuk fungsi normalisasi & validasi tanpa bergantung jaringan internet.',
      ],
      folderStructure: `api-to-postgres-etl/
├── data/archive/
├── src/
│   ├── extract.py
│   ├── transform.py
│   ├── load.py
│   └── main.py
├── tests/test_transform.py
├── .env.example
└── requirements.txt`,
      acceptanceCriteria: [
        'Memanfaatkan type hints pada seluruh fungsi utama dan diuji oleh pytest.',
        'Pipeline aman dijalankan berulang kali (idempotent upsert ke PostgreSQL tanpa duplikat).',
        'Snapshot data tersimpan juga dalam format Parquet terkompresi.',
      ],
      referenceFilename: 'etl_api_to_postgres.py',
      referenceCode: `import os
from datetime import date
from pathlib import Path
import pandas as pd
import requests
from sqlalchemy import create_engine, text

API_URL = "https://jsonplaceholder.typicode.com/posts"

def extract_posts(url: str) -> list[dict]:
    resp = requests.get(url, timeout=(5, 15))
    resp.raise_for_status()
    return resp.json()

def transform_posts(raw_posts: list[dict]) -> pd.DataFrame:
    df = pd.json_normalize(raw_posts)
    df = df.dropna(subset=["id", "userId", "title"]).drop_duplicates(subset=["id"], keep="last")
    df = df.rename(columns={"id": "post_id", "userId": "user_id"})
    df["title"] = df["title"].str.strip()
    df["ingested_date"] = date.today().isoformat()
    return df[["post_id", "user_id", "title", "ingested_date"]]

def load_to_postgres(df: pd.DataFrame, db_url: str) -> int:
    engine = create_engine(db_url)
    create_sql = """
    CREATE TABLE IF NOT EXISTS stg_api_posts (
        post_id INTEGER PRIMARY KEY,
        user_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        ingested_date DATE NOT NULL
    );
    """
    upsert_sql = """
    INSERT INTO stg_api_posts (post_id, user_id, title, ingested_date)
    VALUES (:post_id, :user_id, :title, :ingested_date)
    ON CONFLICT (post_id) DO UPDATE SET
        user_id = EXCLUDED.user_id,
        title = EXCLUDED.title,
        ingested_date = EXCLUDED.ingested_date;
    """
    records = df.to_dict(orient="records")
    with engine.begin() as conn:
        conn.execute(text(create_sql))
        conn.execute(text(upsert_sql), records)
    return len(records)

if __name__ == "__main__":
    raw = extract_posts(API_URL)
    clean_df = transform_posts(raw)
    Path("archive").mkdir(exist_ok=True)
    clean_df.to_parquet(f"archive/posts_{date.today().isoformat()}.parquet", index=False)
    pg_url = os.getenv("DATABASE_URL", "postgresql+psycopg://postgres:postgres@localhost:5432/dataeng")
    total = load_to_postgres(clean_df, pg_url)
    print(f"Berhasil memuat/upsert {total} record ke PostgreSQL dan arsip Parquet.")`,
    },
  },
  {
    month: 3,
    phaseId: 'fase-1',
    title: 'SQL dan Database Engineering',
    focusStack: ['PostgreSQL', 'DDL & DML', 'CTE & Window Functions', 'Indexing & EXPLAIN', 'Star Schema'],
    hoursTotal: 90,
    summary:
      'Menguasai rekayasa basis data relasional dan analitik dengan PostgreSQL: mulai dari DDL/DML, constraints, transaksi ACID, query analitik (JOIN, GROUP BY, Subqueries, CTE, Window Functions), hingga indexing, optimasi query, normalisasi 3NF, dan perancangan Star/Snowflake Schema.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Relational Database, PostgreSQL, DDL/DML & Constraints',
        details: [
          'Konsep RDBMS, ACID Transactions (BEGIN, COMMIT, ROLLBACK), serta isolasi transaksi.',
          'DDL (CREATE/ALTER/DROP) & DML (SELECT, INSERT, UPDATE, DELETE) dengan tipe data presisi (NUMERIC, TIMESTAMPTZ, BIGINT).',
          'Integrity Constraints: PRIMARY KEY, FOREIGN KEY, UNIQUE, NOT NULL, dan CHECK constraint.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Query Analitik: JOIN, GROUP BY, Subqueries, CTE & Window Functions',
        details: [
          'INNER, LEFT, FULL OUTER JOIN, dan agregasi bertingkat dengan GROUP BY + HAVING.',
          'Subqueries vs Common Table Expressions (WITH / Recursive CTE) untuk keterbacaan kode SQL.',
          'Window Functions: ROW_NUMBER(), RANK(), DENSE_RANK(), LAG(), LEAD(), dan running totals OVER(...).',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Indexing, Query Optimization & Jutaan Record',
        details: [
          'Membaca rencana eksekusi EXPLAIN (ANALYZE, BUFFERS) untuk membedakan Sequential Scan vs Index Scan.',
          'B-Tree Index, Composite Index (urutan kolom selektif), dan Partial Index di PostgreSQL.',
          'Strategi mengelola jutaan record bertahap: batch insert/delete, table partitioning berbasis tanggal, dan VACUUM ANALYZE.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Database Normalization vs Star & Snowflake Schema',
        details: [
          'Normalisasi OLTP (1NF, 2NF, 3NF) untuk mencegah anomali update pada sistem transaksional.',
          'Denormalisasi terkontrol untuk OLAP: Fact Table, Dimension Table, Surrogate Key, Star Schema, dan Snowflake Schema.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm3-ex1',
        number: 'Latihan 01',
        title: 'Membuat Database Penjualan dengan Constraints & Transaksi ACID',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'sql',
        objective:
          'Merancang tabel OLTP penjualan (customers, products, orders, order_items) lengkap dengan Foreign Key, CHECK constraints, dan transaksi atomik.',
        instructions: [
          'Buat skema tabel dengan PRIMARY KEY, FOREIGN KEY, CHECK (price >= 0), dan UNIQUE pada email.',
          'Simulasikan transaksi pembelian dalam blok BEGIN ... COMMIT sehingga stok berkurang atomik bersama pencatatan order.',
        ],
        starterCode: `-- Tulis DDL untuk tabel customers, products, orders, dan order_items dengan constraints lengkap`,
        solutionCode: `CREATE TABLE IF NOT EXISTS customers (
    customer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) UNIQUE NOT NULL,
    city VARCHAR(80) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
    product_id SERIAL PRIMARY KEY,
    sku VARCHAR(40) UNIQUE NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    unit_price NUMERIC(14, 2) NOT NULL CHECK (unit_price >= 0),
    stock_qty INTEGER NOT NULL CHECK (stock_qty >= 0)
);

CREATE TABLE IF NOT EXISTS orders (
    order_id BIGSERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(customer_id),
    order_status VARCHAR(20) NOT NULL CHECK (order_status IN ('PENDING', 'PAID', 'CANCELLED')),
    ordered_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS order_items (
    order_item_id BIGSERIAL PRIMARY KEY,
    order_id BIGINT NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(product_id),
    qty INTEGER NOT NULL CHECK (qty > 0),
    line_price NUMERIC(14, 2) NOT NULL CHECK (line_price >= 0)
);

-- Contoh transaksi ACID
BEGIN;
INSERT INTO customers (full_name, email, city) VALUES ('Budi Santoso', 'budi@contoh.id', 'Jakarta');
INSERT INTO products (sku, product_name, category, unit_price, stock_qty) VALUES ('LAP-01', 'Laptop Kerja', 'Elektronik', 12000000, 10);
INSERT INTO orders (customer_id, order_status) VALUES (1, 'PAID');
INSERT INTO order_items (order_id, product_id, qty, line_price) VALUES (1, 1, 1, 12000000);
UPDATE products SET stock_qty = stock_qty - 1 WHERE product_id = 1;
COMMIT;`,
        expectedOutput: `CREATE TABLE (4x) -> COMMIT berhasil tanpa pelanggaran constraint`,
      },
      {
        id: 'm3-ex2',
        number: 'Latihan 02',
        title: 'Mengelola Jutaan Record Secara Bertahap (Batching & Partitioning)',
        difficulty: 'Lanjut',
        estimatedHours: '3 jam',
        language: 'sql',
        objective:
          'Membangkitkan 1.000.000+ record uji menggunakan generate_series() dan menerapkan Range Partitioning serta batch deletion agar tabel tidak lock.',
        instructions: [
          'Buat tabel berpartisi bulanan PARTITION BY RANGE (trx_date).',
          'Isi 1.000.000 baris sintetis secara bertahap dan praktikkan DELETE bertahap berbasis CTE LIMIT agar WAL log tidak membengkak.',
        ],
        starterCode: `-- Buat tabel partitioned_sales dan isi 1 juta baris dengan generate_series()`,
        solutionCode: `CREATE TABLE partitioned_sales (
    sale_id BIGINT GENERATED ALWAYS AS IDENTITY,
    customer_id INTEGER NOT NULL,
    region VARCHAR(20) NOT NULL,
    amount NUMERIC(12, 2) NOT NULL,
    trx_date DATE NOT NULL
) PARTITION BY RANGE (trx_date);

CREATE TABLE partitioned_sales_2026_11 PARTITION OF partitioned_sales
    FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
CREATE TABLE partitioned_sales_2026_12 PARTITION OF partitioned_sales
    FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');

-- Insert 1.000.000 baris sintetis untuk uji skala
INSERT INTO partitioned_sales (customer_id, region, amount, trx_date)
SELECT
    (random() * 50000)::INT + 1,
    (ARRAY['Jawa', 'Sumatera', 'Kalimantan', 'Sulawesi'])[floor(random() * 4 + 1)],
    round((random() * 900000 + 50000)::NUMERIC, 2),
    DATE '2026-11-01' + ((random() * 59)::INT)
FROM generate_series(1, 1000000);

ANALYZE partitioned_sales;

-- Pola penghapusan bertahap 10.000 baris per batch agar aman di produksi
WITH target_batch AS (
    SELECT ctid FROM partitioned_sales
    WHERE amount < 55000
    LIMIT 10000
)
DELETE FROM partitioned_sales p
USING target_batch t
WHERE p.ctid = t.ctid;`,
        expectedOutput: `INSERT 0 1000000 -> ANALYZE selesai -> DELETE batch aman tanpa table lock panjang`,
      },
      {
        id: 'm3-ex3',
        number: 'Latihan 03',
        title: 'Query Laporan Bisnis dengan CTE & Window Functions',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'sql',
        objective:
          'Menyusun laporan pendapatan bulanan, pertumbuhan MoM (Month-over-Month), dan Top 3 pelanggan per wilayah menggunakan CTE + LAG + DENSE_RANK.',
        instructions: [
          'Hitung total penjualan per wilayah per bulan dalam CTE pertama.',
          'Gunakan LAG() untuk membandingkan penjualan dengan bulan sebelumnya dan hitung persentase pertumbuhan.',
        ],
        starterCode: `-- Tulis query CTE + LAG() + DENSE_RANK() pada tabel partitioned_sales`,
        solutionCode: `WITH omzet_bulanan AS (
    SELECT
        region,
        DATE_TRUNC('month', trx_date)::DATE AS bulan,
        COUNT(*) AS jumlah_transaksi,
        SUM(amount) AS total_omzet
    FROM partitioned_sales
    GROUP BY region, DATE_TRUNC('month', trx_date)
),
pertumbuhan AS (
    SELECT
        region,
        bulan,
        jumlah_transaksi,
        total_omzet,
        LAG(total_omzet) OVER (PARTITION BY region ORDER BY bulan) AS omzet_bulan_lalu
    FROM omzet_bulanan
)
SELECT
    region,
    bulan,
    jumlah_transaksi,
    total_omzet,
    ROUND(((total_omzet - omzet_bulan_lalu) / NULLIF(omzet_bulan_lalu, 0)) * 100, 2) AS pertumbuhan_persen
FROM pertumbuhan
ORDER BY region, bulan;`,
        expectedOutput: `region | bulan | jumlah_transaksi | total_omzet | pertumbuhan_persen`,
      },
      {
        id: 'm3-ex4',
        number: 'Latihan 04',
        title: 'Membandingkan Kinerja Query Sebelum & Sesudah Indexing (EXPLAIN ANALYZE)',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'sql',
        objective:
          'Mengukur waktu eksekusi dan jumlah disk buffer read sebelum dan sesudah membuat Composite Index di PostgreSQL.',
        instructions: [
          'Jalankan EXPLAIN (ANALYZE, BUFFERS) untuk filter customer_id dan rentang trx_date sebelum index dibuat.',
          'Buat Composite B-Tree Index pada (customer_id, trx_date) lalu jalankan ulang EXPLAIN ANALYZE.',
        ],
        starterCode: `-- Jalankan EXPLAIN ANALYZE sebelum & sesudah CREATE INDEX`,
        solutionCode: `-- 1. SEBELUM INDEXING (menghasilkan Parallel Seq Scan)
EXPLAIN (ANALYZE, BUFFERS)
SELECT sale_id, amount, trx_date
FROM partitioned_sales
WHERE customer_id = 12345
  AND trx_date >= '2026-12-01';

-- 2. BUAT COMPOSITE INDEX
CREATE INDEX idx_sales_cust_date
ON partitioned_sales (customer_id, trx_date);

-- 3. SESUDAH INDEXING (berubah menjadi Index Scan dengan jauh lebih sedikit shared hit/read buffers)
EXPLAIN (ANALYZE, BUFFERS)
SELECT sale_id, amount, trx_date
FROM partitioned_sales
WHERE customer_id = 12345
  AND trx_date >= '2026-12-01';`,
        expectedOutput: `Execution Time turun drastis dari ~80-250 ms (Parallel Seq Scan) menjadi < 1 ms (Index Scan)`,
      },
      {
        id: 'm3-ex5',
        number: 'Latihan 05',
        title: 'Merancang Data Warehouse Sederhana (Star vs Snowflake Schema)',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'sql',
        objective:
          'Mengubah tabel ternormalisasi 3NF menjadi model Star Schema dengan tabel dimensi waktu, produk, pelanggan, dan tabel fakta penjualan.',
        instructions: [
          'Pisahkan atribut deskriptif ke tabel dim_date, dim_customer, dan dim_product dengan surrogate key.',
          'Simpan metrik numerik terukur (qty, gross_amount, discount, net_amount) di fact_sales.',
        ],
        starterCode: `-- Buat skema dwh dan definisikan dim_date, dim_customer, dim_product, serta fact_sales`,
        solutionCode: `CREATE SCHEMA IF NOT EXISTS dwh;

CREATE TABLE dwh.dim_date (
    date_key INTEGER PRIMARY KEY, -- Format YYYYMMDD
    full_date DATE UNIQUE NOT NULL,
    day_of_week SMALLINT NOT NULL,
    month_num SMALLINT NOT NULL,
    month_name VARCHAR(15) NOT NULL,
    quarter_num SMALLINT NOT NULL,
    year_num SMALLINT NOT NULL
);

CREATE TABLE dwh.dim_product (
    product_sk SERIAL PRIMARY KEY,
    product_id_src INTEGER UNIQUE NOT NULL,
    sku VARCHAR(40) NOT NULL,
    product_name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL
);

CREATE TABLE dwh.dim_customer (
    customer_sk SERIAL PRIMARY KEY,
    customer_id_src INTEGER UNIQUE NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    city VARCHAR(80) NOT NULL
);

CREATE TABLE dwh.fact_sales (
    sales_sk BIGSERIAL PRIMARY KEY,
    date_key INTEGER NOT NULL REFERENCES dwh.dim_date(date_key),
    product_sk INTEGER NOT NULL REFERENCES dwh.dim_product(product_sk),
    customer_sk INTEGER NOT NULL REFERENCES dwh.dim_customer(customer_sk),
    qty INTEGER NOT NULL,
    gross_amount NUMERIC(14, 2) NOT NULL,
    net_amount NUMERIC(14, 2) NOT NULL
);`,
        expectedOutput: `Skema dwh siap menerima populasi ETL dari tabel OLTP`,
      },
    ],
    miniProject: {
      title: 'Sales Data Warehouse (PostgreSQL Star Schema)',
      subtitle: 'Output Bulan 3 — Gudang Data Penjualan Teroptimasi & Query Analitik',
      description:
        'Merancang dan membangun Sales Data Warehouse lengkap di PostgreSQL menggunakan Star Schema (dim_date, dim_customer, dim_product, dim_store, dan fact_sales berpartisi), dilengkapi pipeline SQL ETL dari lapisan staging OLTP, index terukur, serta suite query laporan manajemen.',
      architectureSteps: [
        '1. Staging OLTP: Data transaksi mentah dinormalisasi dan divalidasi dengan constraints.',
        '2. Dimensional Modeling: Transformasi menuju Star Schema (Surrogate Keys + dim_date terisi otomatis).',
        '3. Performance Engineering: Partitioning pada fact_sales & Composite Index pada foreign keys.',
        '4. Reporting Layer: Materialized View untuk ringkasan omzet harian, retensi pelanggan, dan margin produk.',
      ],
      folderStructure: `sales-data-warehouse/
├── sql/
│   ├── 01_oltp_source.sql
│   ├── 02_star_schema_ddl.sql
│   ├── 03_etl_load_dwh.sql
│   ├── 04_indexes_and_benchmark.sql
│   └── 05_executive_reports.sql
└── README.md`,
      acceptanceCriteria: [
        'Memisahkan dengan jelas skema OLTP (3NF) dan OLAP (Star Schema).',
        'Membuktikan penurunan waktu query laporan sebelum dan sesudah indexing via EXPLAIN ANALYZE.',
        'Seluruh script SQL bersifat idempotent dan terdokumentasi di README.',
      ],
      referenceFilename: 'sales_dwh_star_schema.sql',
      referenceCode: `-- Sales Data Warehouse: Contoh ETL Population & Materialized View
-- 1. Isi dim_date otomatis untuk tahun 2026
INSERT INTO dwh.dim_date (date_key, full_date, day_of_week, month_num, month_name, quarter_num, year_num)
SELECT
    TO_CHAR(d, 'YYYYMMDD')::INT AS date_key,
    d::DATE AS full_date,
    EXTRACT(ISODOW FROM d)::SMALLINT,
    EXTRACT(MONTH FROM d)::SMALLINT,
    TO_CHAR(d, 'TMMonth'),
    EXTRACT(QUARTER FROM d)::SMALLINT,
    EXTRACT(YEAR FROM d)::SMALLINT
FROM generate_series('2026-01-01'::DATE, '2026-12-31'::DATE, '1 day') AS d
ON CONFLICT (date_key) DO NOTHING;

-- 2. Populasi dim_product & dim_customer secara idempotent
INSERT INTO dwh.dim_product (product_id_src, sku, product_name, category)
SELECT product_id, sku, product_name, category FROM products
ON CONFLICT (product_id_src) DO UPDATE SET
    product_name = EXCLUDED.product_name,
    category = EXCLUDED.category;

-- 3. Materialized View Laporan Kategori Bulanan
CREATE MATERIALIZED VIEW IF NOT EXISTS dwh.mv_monthly_category_sales AS
SELECT
    dd.year_num,
    dd.month_num,
    dp.category,
    COUNT(fs.sales_sk) AS total_orders,
    SUM(fs.qty) AS total_units,
    SUM(fs.net_amount) AS total_revenue
FROM dwh.fact_sales fs
JOIN dwh.dim_date dd ON fs.date_key = dd.date_key
JOIN dwh.dim_product dp ON fs.product_sk = dp.product_sk
GROUP BY dd.year_num, dd.month_num, dp.category;`,
    },
  },
  {
    month: 4,
    phaseId: 'fase-2',
    title: 'R Programming',
    focusStack: ['R 4.4 & RStudio', 'Tidyverse', 'dplyr & tidyr', 'ggplot2', 'R Markdown / Quarto'],
    hoursTotal: 90,
    summary:
      'Menguasai Bahasa R dari instalasi R & RStudio hingga manipulasi data modern dengan ekosistem Tidyverse (dplyr, tidyr), visualisasi diagnostik ggplot2, pelaporan otomatis R Markdown / Quarto, serta perbandingan langsung alur kerja analisis data antara Python dan R.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Instalasi R & RStudio, Tipe Data & Struktur Dasar R',
        details: [
          'Instalasi R, Rtools44, dan RStudio Desktop di Windows 11 beserta manajemen proyek (.Rproj).',
          'Variabel, tipe data dasar (numeric, integer, character, logical, factor), serta struktur Vector, Matrix, dan List.',
          'Memahami perilaku indexing berbasis 1 (1-based) dan operasi vektorisasi di R.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Data Frame, Function, Control Flow & Import/Export Data',
        details: [
          'Manipulasi Data Frame dasar, seleksi baris/kolom, dan penanganan nilai NA.',
          'Control flow (if/else, for, while) dan penulisan Function modular di R.',
          'Import dan export berbagai format data (CSV, TSV, Excel, RDS, Parquet) menggunakan readr dan arrow.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Tidyverse: dplyr & tidyr untuk Transformasi Data',
        details: [
          'Native pipe (|>) dan transformasi deklaratif dplyr: select(), filter(), mutate(), arrange(), summarise(), group_by(), serta *_join().',
          'Merapikan struktur tabel lebar/panjang dengan tidyr: pivot_longer(), pivot_wider(), separate(), dan drop_na().',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Visualisasi ggplot2, R Markdown / Quarto & Komparasi Python',
        details: [
          'Grammar of Graphics pada ggplot2: aes(), geom_col(), geom_line(), geom_histogram(), facet_wrap(), dan tema publikasi.',
          'Menyusun dokumen laporan reproducible menggunakan R Markdown atau Quarto (.qmd) yang memadukan narasi, kode R/Python, dan grafik.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm4-ex1',
        number: 'Latihan 01',
        title: 'Membaca Dataset CSV dengan readr & Inspeksi Struktur',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'r',
        objective:
          'Memahami cara mengimpor dataset CSV besar dengan tipe kolom eksplisit menggunakan readr::read_csv() dan memeriksa ringkasan strukturnya.',
        instructions: [
          'Gunakan read_csv() dengan parameter col_types agar tipe tanggal dan angka tidak salah tebak.',
          'Tampilkan struktur tabel menggunakan glimpse() dan summary().',
        ],
        starterCode: `library(readr)
library(dplyr)

# TODO: Baca file sales_raw.csv dengan tipe kolom eksplisit dan tampilkan glimpse()`,
        solutionCode: `library(readr)
library(dplyr)

df_sales <- read_csv(
  "sales_raw.csv",
  col_types = cols(
    order_id = col_character(),
    order_date = col_date(format = "%Y-%m-%d"),
    region = col_character(),
    category = col_character(),
    amount = col_double()
  ),
  na = c("", "NA", "NULL", "N/A")
)

glimpse(df_sales)
summary(df_sales)`,
        expectedOutput: `Rows: 10,000 | Columns: 5 (order_id <chr>, order_date <date>, ...)`,
      },
      {
        id: 'm4-ex2',
        number: 'Latihan 02',
        title: 'Membersihkan Data dengan dplyr & tidyr',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Membersihkan spasi berlebih, menyeragamkan huruf, membuang duplikat, dan mengisi missing values memakai dplyr + tidyr.',
        instructions: [
          'Gunakan str_trim() & str_to_title() pada kolom teks.',
          'Gunakan distinct(order_id, .keep_all = TRUE) untuk menghapus duplikat dan replace_na() untuk kategori kosong.',
        ],
        starterCode: `library(dplyr)
library(tidyr)
library(stringr)

# TODO: Bersihkan tibble kotor menggunakan pipe |>`,
        solutionCode: `library(dplyr)
library(tidyr)
library(stringr)

raw <- tibble(
  order_id = c("O1", "O1", "O2", "O3"),
  customer = c("  budi santoso ", "Budi Duplikat", "rina   kusuma", NA),
  category = c("ritel", "ritel", NA, "elektronik"),
  amount = c(150000, 150000, 275000, -5000)
)

clean_df <- raw |>
  filter(!is.na(customer), amount > 0) |>
  distinct(order_id, .keep_all = TRUE) |>
  mutate(
    customer = str_squish(str_to_title(customer)),
    category = replace_na(category, "Umum") |> str_to_title()
  )

print(clean_df)`,
        expectedOutput: `# A tibble: 2 x 4 -> O1 (Budi Santoso, Ritel) dan O2 (Rina Kusuma, Umum)`,
      },
      {
        id: 'm4-ex3',
        number: 'Latihan 03',
        title: 'Menggabungkan Dataset dengan dplyr Joins & pivot_longer',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Menggabungkan tabel transaksi, pelanggan, dan produk lalu merapikan tabel ringkasan menggunakan tidyr.',
        instructions: [
          'Lakukan left_join() antara orders, customers, dan products berdasarkan ID.',
          'Gunakan pivot_wider() untuk membuat matriks perbandingan omzet antar wilayah dan kategori.',
        ],
        starterCode: `library(dplyr)
library(tidyr)

# TODO: Gabungkan 3 tibble lalu bentuk tabel silang kategori x wilayah`,
        solutionCode: `library(dplyr)
library(tidyr)

orders <- tibble(order_id = 1:3, cust_id = c(10, 11, 10), prod_id = c("P1", "P2", "P2"), qty = c(2, 1, 3))
customers <- tibble(cust_id = c(10, 11), kota = c("Jakarta", "Bandung"))
products <- tibble(prod_id = c("P1", "P2"), kategori = c("Laptop", "Aksesori"), harga = c(10000000, 250000))

ringkasan <- orders |>
  left_join(customers, by = "cust_id") |>
  left_join(products, by = "prod_id") |>
  mutate(total = qty * harga) |>
  group_by(kota, kategori) |>
  summarise(omzet = sum(total), .groups = "drop") |>
  pivot_wider(names_from = kategori, values_from = omzet, values_fill = 0)

print(ringkasan)`,
        expectedOutput: `# A tibble: 2 x 3 -> Jakarta (Aksesori 750000, Laptop 20000000) | Bandung (Aksesori 250000, Laptop 0)`,
      },
      {
        id: 'm4-ex4',
        number: 'Latihan 04',
        title: 'Menghitung Statistik Deskriptif per Kelompok',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'r',
        objective:
          'Menghitung mean, median, standar deviasi, IQR, min, dan max transaksi per kategori dengan fungsi kustom R.',
        instructions: [
          'Buat function hitung_ringkasan(df, group_col, val_col) yang dapat dipakai ulang.',
          'Gunakan across() atau summarise() untuk menghasilkan metrik statistik lengkap.',
        ],
        starterCode: `library(dplyr)

# TODO: Buat fungsi ringkasan statistik deskriptif per kategori`,
        solutionCode: `library(dplyr)

hitung_ringkasan <- function(df) {
  df |>
    group_by(kategori) |>
    summarise(
      n = n(),
      rata_rata = mean(nominal, na.rm = TRUE),
      median = median(nominal, na.rm = TRUE),
      std_dev = sd(nominal, na.rm = TRUE),
      iqr = IQR(nominal, na.rm = TRUE),
      min_val = min(nominal, na.rm = TRUE),
      max_val = max(nominal, na.rm = TRUE),
      .groups = "drop"
    )
}

sampel <- tibble(
  kategori = c("Ritel", "Ritel", "Ritel", "Elektronik", "Elektronik", "Elektronik"),
  nominal = c(120000, 150000, 180000, 2500000, 3100000, 4200000)
)
print(hitung_ringkasan(sampel))`,
        expectedOutput: `Tabel ringkasan n, rata_rata, median, std_dev, iqr, min_val, max_val per kategori`,
      },
      {
        id: 'm4-ex5',
        number: 'Latihan 05',
        title: 'Membuat Visualisasi Diagnostik dengan ggplot2',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Menyusun grafik batang dan tren garis berstandar laporan profesional menggunakan ggplot2 dan menyimpannya dengan ggsave().',
        instructions: [
          'Buat bar chart total omzet per kategori diurutkan dari nilai tertinggi dengan reorder().',
          'Tambahkan label nilai Rupiah, tema minimal (theme_minimal()), dan simpan ke file PNG beresolusi 300 DPI.',
        ],
        starterCode: `library(ggplot2)
library(dplyr)

# TODO: Buat ggplot bar chart dan simpan dengan ggsave()`,
        solutionCode: `library(ggplot2)
library(dplyr)

df_plot <- tibble(
  kategori = c("Elektronik", "Ritel", "Logistik", "Kuliner"),
  omzet_juta = c(420, 310, 195, 260)
)

grafik <- ggplot(df_plot, aes(x = reorder(kategori, omzet_juta), y = omzet_juta)) +
  geom_col(fill = "#0284C7", width = 0.65) +
  geom_text(aes(label = paste0("Rp ", omzet_juta, " Jt")), hjust = -0.15, size = 3.5) +
  coord_flip() +
  scale_y_continuous(expand = expansion(mult = c(0, 0.2))) +
  labs(
    title = "Total Omzet Penjualan per Kategori",
    subtitle = "Periode Kuartal IV 2026",
    x = NULL,
    y = "Omzet (Juta Rupiah)"
  ) +
  theme_minimal(base_size = 12)

ggsave("omzet_kategori.png", plot = grafik, width = 8, height = 4.5, dpi = 300)`,
        expectedOutput: `File omzet_kategori.png tersimpan dengan tata letak bersih dan label angka terbaca`,
      },
      {
        id: 'm4-ex6',
        number: 'Latihan 06',
        title: 'Membandingkan Hasil Analisis Python (Pandas) dan R (dplyr)',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Membaca dataset CSV/Parquet yang sama di Python dan R, lalu memverifikasi kesamaan hasil agregasi dan perbedaan perilaku (NA, tipe faktor, pembulatan).',
        instructions: [
          'Jalankan agregasi grup yang sama pada file transaksi_bersih.csv di Python (Pandas) dan di R (dplyr).',
          'Catat dan verifikasi kesamaan total, median, dan cara penanganan missing values di kedua bahasa.',
        ],
        starterCode: `# Jalankan skrip R ini setelah menghasilkan output CSV dari Pandas dan bandingkan angkanya`,
        solutionCode: `library(readr)
library(dplyr)

# Membaca file yang sama seperti di Python Pandas: df = pd.read_csv("transaksi_bersih.csv")
df_r <- read_csv("transaksi_bersih.csv", show_col_types = FALSE)

ringkasan_r <- df_r |>
  group_by(category) |>
  summarise(
    jumlah = n(),
    total = sum(amount, na.rm = TRUE),
    rata_rata = mean(amount, na.rm = TRUE),
    .groups = "drop"
  ) |>
  arrange(desc(total))

print(ringkasan_r)
# Di Python ekuivalen dengan:
# df.groupby("category", as_index=False).agg(jumlah=("amount","count"), total=("amount","sum"), rata_rata=("amount","mean"))`,
        expectedOutput: `Output angka agregasi R identik dengan output Pandas Python hingga 2 angka desimal`,
      },
    ],
    miniProject: {
      title: 'Quarto Cross-Language Exploratory Report (R + Python)',
      subtitle: 'Output Bulan 4 — Laporan Eksplorasi & Visualisasi Data Reproducible',
      description:
        'Dokumen Quarto (.qmd) / R Markdown yang menelan data penjualan bersih dari Sales Data Warehouse atau Parquet, menjalankan pembersihan & transformasi lanjutan di R Tidyverse, membuat rangkaian visualisasi ggplot2, serta memvalidasi konsistensi hasil terhadap skrip Python Pandas.',
      architectureSteps: [
        '1. Data Ingestion: Membaca CSV/Parquet hasil pipeline Bulan 2–3 menggunakan readr / arrow.',
        '2. Tidyverse Transformation: Pembersihan teks, pivoting tabel, dan agregasi per segmen.',
        '3. Visual Diagnostics: Grafik distribusi, tren kategori, dan boxplot dengan ggplot2.',
        '4. Reproducible Publishing: Render otomatis ke laporan HTML/PDF melalui Quarto CLI.',
      ],
      folderStructure: `r-quarto-analytics/
├── data/sales_clean.parquet
├── scripts/compare_python.py
├── report.qmd
└── output/report.html`,
      acceptanceCriteria: [
        'Seluruh pipeline R menggunakan alur deklaratif Tidyverse (dplyr & tidyr).',
        'Laporan HTML ter-render bersih melalui quarto render report.qmd dengan grafik ggplot2 tertanam.',
      ],
    },
  },
  {
    month: 5,
    phaseId: 'fase-2',
    title: 'Statistik dan Data Modeling',
    focusStack: ['Descriptive & Probability', 'Distributions', 'Regression', 'Hypothesis Testing', 'Outlier & Time Series', 'Data Profiling'],
    hoursTotal: 90,
    summary:
      'Menguasai fondasi statistik kuantitatif dan pemodelan data untuk Data Engineer: statistik deskriptif, probabilitas & distribusi, teknik sampling, korelasi & regresi, uji hipotesis (A/B test), deteksi outlier, analisis deret waktu (time series), serta audit data quality & data profiling lintas Python dan R.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Descriptive Statistics, Probability, Distribution & Sampling',
        details: [
          'Ukuran pemusatan & sebaran (mean, median, variance, std dev, skewness, kurtosis, kuantil).',
          'Konsep probabilitas, teorema Bayes dasar, serta distribusi Normal, Binomial, Poisson, dan Log-Normal pada data transaksi.',
          'Teknik sampling: Random Sampling, Stratified Sampling, dan menghindari sampling bias saat mengevaluasi data produksi.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Correlation, Regression & Hypothesis Testing',
        details: [
          'Korelasi Pearson vs Spearman (non-parametrik) beserta jebakan korelasi vs kausalitas.',
          'Regresi linear sederhana & berganda (lm() di R / statsmodels di Python) untuk membaca tren dan koefisien.',
          'Uji hipotesis: p-value, confidence interval, t-test dua sampel, dan Chi-Square test untuk validasi A/B test.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Outlier Detection & Time Series Analysis',
        details: [
          'Deteksi anomali kuantitatif: metode IQR (1.5×IQR), Z-score, dan Modified Z-score (MAD) untuk data skewed.',
          'Komponen Time Series: Trend, Seasonality, Moving Average (SMA/EMA), serta pertumbuhan MoM & YoY.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Data Quality & Automated Data Profiling (Python + R)',
        details: [
          'Dimensi kualitas data: Completeness, Uniqueness, Validity, Consistency, Timeliness, dan Accuracy.',
          'Membangun Data Profiler yang mendeteksi drift distribusi (KS-test / PSI) sebelum data masuk ke model ML atau dashboard.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm5-ex1',
        number: 'Latihan 01',
        title: 'Menganalisis Penjualan Bulanan & Distribusi Transaksi',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Menghitung metrik distribusi penjualan bulanan (mean, median, skewness, persentil P50/P90/P99) untuk memahami bentuk sebaran transaksi.',
        instructions: [
          'Kelompokkan transaksi per bulan dan hitung statistik pemusatan serta persentil ke-90 dan ke-99.',
          'Identifikasi apakah distribusi transaksi condong kanan (right-skewed) dengan membandingkan mean vs median.',
        ],
        starterCode: `library(dplyr)

# TODO: Analisis penjualan bulanan lengkap dengan kuantil P50, P90, P99`,
        solutionCode: `library(dplyr)
library(lubridate)

set.seed(123)
trx <- tibble(
  tgl = seq(as.Date("2026-01-01"), as.Date("2026-06-30"), by = "day") |> sample(600, replace = TRUE),
  nominal = round(rlnorm(600, meanlog = 12, sdlog = 0.75), 0)
)

bulanan <- trx |>
  mutate(bulan = floor_date(tgl, "month")) |>
  group_by(bulan) |>
  summarise(
    total_trx = n(),
    total_omzet = sum(nominal),
    mean_trx = mean(nominal),
    median_trx = median(nominal),
    p90 = quantile(nominal, 0.90),
    p99 = quantile(nominal, 0.99),
    .groups = "drop"
  ) |>
  arrange(bulan)

print(bulanan)`,
        expectedOutput: `Tabel 6 bulan menunjukkan mean > median (indikasi distribusi right-skewed khas transaksi ritel)`,
      },
      {
        id: 'm5-ex2',
        number: 'Latihan 02',
        title: 'Menganalisis Tren Pertumbuhan (Time Series & Regresi Linear)',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menghitung Moving Average 3-bulan, pertumbuhan MoM, dan mencocokkan garis tren regresi linear pada data penjualan.',
        instructions: [
          'Hitung persentase perubahan bulanan (pct_change) dan 3-month rolling average dengan Pandas.',
          'Gunakan NumPy polyfit (derajat 1) untuk mendapatkan slope tren pertumbuhan bulanan dan nilai R².',
        ],
        starterCode: `import numpy as np
import pandas as pd

# TODO: Hitung MoM growth, rolling mean 3 bulan, dan slope regresi linear`,
        solutionCode: `import numpy as np
import pandas as pd

df = pd.DataFrame({
    "bulan_ke": np.arange(1, 13),
    "omzet_jt": [120, 128, 125, 138, 145, 152, 149, 162, 170, 181, 190, 205],
})

df["mom_growth_pct"] = (df["omzet_jt"].pct_change() * 100).round(2)
df["ma_3_bulan"] = df["omzet_jt"].rolling(window=3).mean().round(2)

slope, intercept = np.polyfit(df["bulan_ke"], df["omzet_jt"], 1)
prediksi = slope * df["bulan_ke"] + intercept
r2 = 1 - np.sum((df["omzet_jt"] - prediksi) ** 2) / np.sum((df["omzet_jt"] - df["omzet_jt"].mean()) ** 2)

print(df.to_string(index=False))
print(f"Rata-rata kenaikan tren: +{slope:.2f} Jt/bulan (R^2 = {r2:.3f})")`,
        expectedOutput: `Rata-rata kenaikan tren: +7.18 Jt/bulan (R^2 = 0.961)`,
      },
      {
        id: 'm5-ex3',
        number: 'Latihan 03',
        title: 'Mencari Anomali dengan Metode IQR & Modified Z-Score',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Mendeteksi transaksi anomali pada data miring (skewed) menggunakan batas Tukey IQR dan Modified Z-Score berbasis Median Absolute Deviation (MAD).',
        instructions: [
          'Hitung Q1, Q3, dan IQR = Q3 - Q1; tandai data di luar [Q1 - 1.5*IQR, Q3 + 1.5*IQR].',
          'Hitung juga Modified Z-Score = 0.6745 * (x - median) / MAD untuk perbandingan ketahanan terhadap outlier ekstrem.',
        ],
        starterCode: `import numpy as np

# TODO: Deteksi anomali memakai metode IQR dan Modified Z-Score`,
        solutionCode: `import numpy as np
import pandas as pd

nilai = np.array([105, 110, 98, 102, 115, 108, 120, 95, 112, 890, 104, 15])
s = pd.Series(nilai)

q1, q3 = s.quantile(0.25), s.quantile(0.75)
iqr = q3 - q1
batas_bawah, batas_atas = q1 - 1.5 * iqr, q3 + 1.5 * iqr

median = np.median(nilai)
mad = np.median(np.abs(nilai - median))
mod_z = 0.6745 * (nilai - median) / (mad if mad != 0 else 1)

hasil = pd.DataFrame({
    "nilai": nilai,
    "anomali_iqr": (nilai < batas_bawah) | (nilai > batas_atas),
    "mod_z": np.round(mod_z, 2),
    "anomali_mad": np.abs(mod_z) > 3.5,
})
print(hasil[hasil["anomali_iqr"] | hasil["anomali_mad"]])`,
        expectedOutput: `Nilai ekstrem 890 dan 15 terdeteksi sebagai anomali oleh kedua metode`,
      },
      {
        id: 'm5-ex4',
        number: 'Latihan 04',
        title: 'Menguji Hipotesis Perbedaan Rata-Rata (Welch t-test di R & Python)',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'r',
        objective:
          'Menguji apakah promo diskon baru benar-benar menaikkan rata-rata nilai keranjang belanja secara signifikan secara statistik (alpha = 0.05).',
        instructions: [
          'Rumuskan H0 (tidak ada perbedaan rata-rata) dan H1 (rata-rata kelompok promo berbeda).',
          'Jalankan Welch Two Sample t-test menggunakan t.test() di R dan interpretasikan p-value serta 95% confidence interval.',
        ],
        starterCode: `# TODO: Jalankan t.test() antara kelompok kontrol vs kelompok promo`,
        solutionCode: `set.seed(7)
kontrol <- rnorm(120, mean = 210000, sd = 45000)
promo   <- rnorm(120, mean = 232000, sd = 48000)

uji <- t.test(promo, kontrol, alternative = "two.sided", var.equal = FALSE)
print(uji)

if (uji$p.value < 0.05) {
  cat(sprintf("Tolak H0 (p = %.5f): Promo berdampak signifikan.\\n", uji$p.value))
} else {
  cat(sprintf("Gagal tolak H0 (p = %.5f): Belum cukup bukti perbedaan.\\n", uji$p.value))
}`,
        expectedOutput: `Welch Two Sample t-test: p-value < 0.05 -> Tolak H0: Promo berdampak signifikan`,
      },
      {
        id: 'm5-ex5',
        number: 'Latihan 05',
        title: 'Menghasilkan Laporan Profiling & Kualitas Data Otomatis',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Membuat fungsi data profiler yang mengecek kelengkapan (missing rate), keunikan, anomali IQR, dan korelasi antar kolom lalu menyimpannya menjadi laporan Markdown.',
        instructions: [
          'Hitung persentase null, jumlah nilai unik, min, median, max, dan jumlah outlier tiap kolom numerik.',
          'Ekspor hasil profiling ke file data_quality_profile.md.',
        ],
        starterCode: `import pandas as pd

def profil_dataset(df: pd.DataFrame) -> str:
    # TODO: Hasilkan tabel ringkasan kualitas & statistik per kolom dalam format Markdown
    pass`,
        solutionCode: `import pandas as pd

def profil_dataset(df: pd.DataFrame) -> str:
    baris = ["# Laporan Data Profiling & Kualitas Data\\n", f"Total baris: {len(df)} | Total kolom: {df.shape[1]}\\n"]
    baris.append("| Kolom | Tipe | Null (%) | Unik | Mean | Median |")
    baris.append("|---|---|---:|---:|---:|---:|")

    for col in df.columns:
        null_pct = df[col].isna().mean() * 100
        unik = df[col].nunique(dropna=True)
        if pd.api.types.is_numeric_dtype(df[col]):
            mean_v = f"{df[col].mean():.2f}"
            med_v = f"{df[col].median():.2f}"
        else:
            mean_v, med_v = "-", "-"
        baris.append(f"| {col} | {df[col].dtype} | {null_pct:.1f}% | {unik} | {mean_v} | {med_v} |")

    return "\\n".join(baris)

if __name__ == "__main__":
    sampel = pd.DataFrame({
        "order_id": ["A1", "A2", "A3", "A4"],
        "qty": [2, 1, None, 5],
        "amount": [100000, 150000, 200000, 950000],
    })
    print(profil_dataset(sampel))`,
        expectedOutput: `Tabel Markdown profil kualitas seluruh kolom lengkap dengan persentase null & statistik`,
      },
    ],
    miniProject: {
      title: 'Statistical Data Analysis menggunakan Python dan R',
      subtitle: 'Output Bulan 5 — Pipeline Profiling, Uji Hipotesis & Pemodelan Statistik Lintas Bahasa',
      description:
        'Proyek terpadu yang menggabungkan Python (profiling otomatis, time series rolling trend, regresi linear, dan deteksi anomali) dengan R (distribusi statistik, uji hipotesis Welch t-test, visualisasi diagnostik ggplot2, dan penerbitan laporan Quarto) di atas dataset transaksi Sales Data Warehouse.',
      architectureSteps: [
        '1. Python Data Profiler: Mengekstrak data dari PostgreSQL/Parquet, mengaudit missing rate & duplikat, dan mengekspor metrik kualitas.',
        '2. Time Series & Anomaly Engine (Python): Menghitung tren pertumbuhan MoM, moving average, regresi linear, serta menandai outlier IQR/MAD.',
        '3. Hypothesis & Distribution Modeling (R): Memvalidasi perbedaan segmen/promo dengan uji hipotesis (t-test/Chi-Square) dan korelasi.',
        '4. Executive Statistical Report (Quarto): Menggabungkan grafik ggplot2 dan temuan kuantitatif ke laporan HTML/PDF siap presentasi.',
      ],
      folderStructure: `statistical-data-analysis/
├── data/sales_monthly.parquet
├── python/
│   ├── 01_data_profiler.py
│   └── 02_trend_and_anomalies.py
├── r/
│   ├── 01_hypothesis_tests.R
│   └── 02_statistical_plots.R
├── report.qmd
└── README.md`,
      acceptanceCriteria: [
        'Mencakup seluruh elemen inti: statistik deskriptif, distribusi, korelasi, regresi, uji hipotesis, anomali, dan time series.',
        'Python dan R bertukar dataset bersih melalui format kolumnar Parquet tanpa kehilangan tipe data.',
        'Menghasilkan laporan statistik akhir yang menyertakan angka p-value, koefisien tren, dan daftar anomali terdeteksi.',
      ],
      referenceFilename: 'statistical_pipeline.py',
      referenceCode: `import numpy as np
import pandas as pd

def analisis_statistik_penjualan(df: pd.DataFrame) -> dict:
    # 1. Statistik deskriptif & data quality
    null_rate = df.isna().mean().to_dict()
    desc = df["amount"].describe(percentiles=[0.25, 0.5, 0.75, 0.95]).to_dict()

    # 2. Deteksi outlier IQR
    q1, q3 = desc["25%"], desc["75%"]
    iqr = q3 - q1
    outliers = df[(df["amount"] < q1 - 1.5 * iqr) | (df["amount"] > q3 + 1.5 * iqr)]

    # 3. Agregasi time series bulanan & regresi tren
    bulanan = (
        df.assign(month=pd.to_datetime(df["date"]).dt.to_period("M"))
        .groupby("month", as_index=False)["amount"]
        .sum()
    )
    bulanan["idx"] = np.arange(len(bulanan))
    slope = float(np.polyfit(bulanan["idx"], bulanan["amount"], 1)[0]) if len(bulanan) > 1 else 0.0

    return {
        "null_rate": null_rate,
        "summary_amount": desc,
        "outlier_count": len(outliers),
        "monthly_trend_slope": round(slope, 2),
    }`,
    },
  },
  {
    month: 6,
    phaseId: 'fase-3',
    title: 'Linux, Docker dan Infrastruktur',
    focusStack: ['Linux CLI', 'Bash Scripting', 'SSH & Env Vars', 'Docker', 'Docker Compose', 'Volumes & Networking'],
    hoursTotal: 90,
    summary:
      'Membangun fondasi infrastruktur Data Engineer di Ubuntu WSL2 dan containerization: navigasi Linux command line, filesystem, permissions, process management, Bash scripting, SSH, environment variables, Docker, Docker Compose, container networking, persistent volume, dan resource management.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Linux Command Line, Filesystem, Permissions & Process Management',
        details: [
          'Struktur filesystem Linux (/etc, /var, /opt, /home), navigasi CLI, pipe, grep, awk, dan find.',
          'Manajemen kepemilikan & izin akses (chmod, chown, user/group) serta pemantauan proses (ps, top/htop, kill, systemctl).',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Bash Scripting, SSH & Environment Variables',
        details: [
          'Menulis skrip Bash yang andal dengan set -euo pipefail, variabel, fungsi, loop, dan penjadwalan cron.',
          'Konfigurasi SSH key-based authentication tanpa password untuk komunikasi antar node/server.',
          'Pengelolaan rahasia dan konfigurasi via environment variables (.env) tanpa hardcode di kode.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Docker Fundamentals, Dockerfile & Resource Management',
        details: [
          'Arsitektur Image vs Container, menulis Dockerfile ramping untuk aplikasi ETL Python.',
          'Persistensi data menggunakan Docker Volume & Bind Mount serta pembatasan CPU/RAM (--memory, --cpus).',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Docker Compose & Container Networking',
        details: [
          'Mendefinisikan layanan multi-container (PostgreSQL + Python ETL + Adminer) di docker-compose.yml.',
          'Bridge network internal antar container, service discovery via hostname, healthcheck, dan backup database otomatis.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm6-ex1',
        number: 'Latihan 01',
        title: 'Menjalankan PostgreSQL Menggunakan Docker dengan Volume & Resource Limit',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'bash',
        objective:
          'Menjalankan instance PostgreSQL terisolasi dengan persistent volume, environment variable password, dan batas memori.',
        instructions: [
          'Buat named volume pg_data agar data tabel tidak hilang saat container dihapus.',
          'Jalankan container postgres:16 dengan batas memori 1GB (--memory=1g) dan verifikasi koneksi psql.',
        ],
        starterCode: `#!/usr/bin/env bash
# TODO: Buat docker volume, jalankan container postgres:16 dengan env & port 5432`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

docker volume create pg_data
docker network create data_net || true

docker run -d \\
  --name pg_warehouse \\
  --network data_net \\
  --memory="1g" \\
  --cpus="1.5" \\
  -e POSTGRES_USER=de_admin \\
  -e POSTGRES_PASSWORD=rahasia_dev \\
  -e POSTGRES_DB=sales_db \\
  -v pg_data:/var/lib/postgresql/data \\
  -p 5432:5432 \\
  postgres:16-alpine

docker exec -it pg_warehouse pg_isready -U de_admin -d sales_db`,
        expectedOutput: `pg_warehouse berjalan | /var/run/postgresql:5432 - accepting connections`,
      },
      {
        id: 'm6-ex2',
        number: 'Latihan 02',
        title: 'Membuat Container Python Ramping untuk ETL',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'bash',
        objective:
          'Menulis Dockerfile Python 3.12-slim dengan non-root user dan dependensi psycopg/pandas untuk menjalankan job ETL portabel.',
        instructions: [
          'Gunakan base image python:3.12-slim agar ukuran image kecil.',
          'Instal dependensi dari requirements.txt dan jalankan skrip etl.py melalui ENTRYPOINT/CMD.',
        ],
        starterCode: `# Tulis Dockerfile & perintah docker build untuk skrip Python ETL`,
        solutionCode: `# Simpan sebagai Dockerfile
FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY src/ ./src/
RUN useradd -m etluser && chown -R etluser:etluser /app
USER etluser

CMD ["python", "src/etl.py"]

# Bangun image:
# docker build -t py-etl-worker:1.0 .`,
        expectedOutput: `Successfully built py-etl-worker:1.0 dengan ukuran < 250 MB dan berjalan sebagai non-root`,
      },
      {
        id: 'm6-ex3',
        number: 'Latihan 03',
        title: 'Menghubungkan Dua Container (Python ETL + PostgreSQL) via Compose',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'bash',
        objective:
          'Mengorkestrasi container Python dan PostgreSQL dalam satu Docker Compose network menggunakan healthcheck.',
        instructions: [
          'Gunakan depends_on dengan condition: service_healthy agar container Python menunggu Postgres siap.',
          'Hubungkan Python ke hostname "postgres" (nama service), bukan localhost.',
        ],
        starterCode: `# Tulis docker-compose.yml untuk menghubungkan service postgres dan etl_worker`,
        solutionCode: `services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_USER: \${PG_USER:-de_admin}
      POSTGRES_PASSWORD: \${PG_PASS:-rahasia_dev}
      POSTGRES_DB: sales_db
    volumes:
      - pg_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U de_admin -d sales_db"]
      interval: 5s
      timeout: 5s
      retries: 5
    networks:
      - data_net

  etl_worker:
    build: .
    environment:
      DATABASE_URL: postgresql+psycopg://de_admin:rahasia_dev@postgres:5432/sales_db
    depends_on:
      postgres:
        condition: service_healthy
    networks:
      - data_net

volumes:
  pg_data:
networks:
  data_net:`,
        expectedOutput: `Container etl_worker terhubung mulus ke postgres:5432 setelah healthcheck sehat`,
      },
      {
        id: 'm6-ex4',
        number: 'Latihan 04',
        title: 'Membuat Backup & Restore Otomatis Database PostgreSQL',
        difficulty: 'Menengah',
        estimatedHours: '2 jam',
        language: 'bash',
        objective:
          'Membuat skrip Bash untuk melakukan pg_dump terkompresi gzip dari container PostgreSQL dan merotasi arsip lama.',
        instructions: [
          'Jalankan pg_dump di dalam container menggunakan docker exec dan kompres langsung ke file .sql.gz bertanggal.',
          'Hapus file backup yang berumur lebih dari 7 hari dengan find ... -mtime +7 -delete.',
        ],
        starterCode: `#!/usr/bin/env bash
set -euo pipefail
# TODO: Backup database sales_db dari container pg_warehouse ke folder ./backups/`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

BACKUP_DIR="./backups"
mkdir -p "$BACKUP_DIR"
STAMP=$(date +%Y%m%d_%H%M%S)
TARGET="$BACKUP_DIR/sales_db_$STAMP.sql.gz"

docker exec pg_warehouse pg_dump -U de_admin -d sales_db | gzip > "$TARGET"
echo "Backup tersimpan: $TARGET ($(du -h "$TARGET" | cut -f1))"

# Retensi 7 hari
find "$BACKUP_DIR" -name "*.sql.gz" -type f -mtime +7 -delete`,
        expectedOutput: `Backup tersimpan: ./backups/sales_db_20261213_080000.sql.gz`,
      },
      {
        id: 'm6-ex5',
        number: 'Latihan 05',
        title: 'Membuat Bash Script Orkestrasi ETL Harian',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'bash',
        objective:
          'Menulis skrip wrapper Bash lengkap dengan logging ber-timestamp, validasi environment variable, dan exit code handling.',
        instructions: [
          'Muat konfigurasi dari file .env dengan aman dan validasi variabel wajib.',
          'Jalankan container ETL, simpan log eksekusi ke logs/etl_YYYY-MM-DD.log, dan kirim status sukses/gagal.',
        ],
        starterCode: `#!/usr/bin/env bash
set -euo pipefail
# TODO: Muat .env, jalankan docker compose run --rm etl_worker, dan catat log bertanggal`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

LOG_FILE="./logs/etl_$(date +%Y-%m-%d).log"
mkdir -p ./logs

if [[ -f .env ]]; then
  set -a
  source .env
  set +a
fi

echo "[$(date -Iseconds)] Memulai pipeline ETL..." | tee -a "$LOG_FILE"
if docker compose run --rm etl_worker >> "$LOG_FILE" 2>&1; then
  echo "[$(date -Iseconds)] ETL selesai sukses." | tee -a "$LOG_FILE"
else
  echo "[$(date -Iseconds)] ETL GAGAL! Periksa $LOG_FILE" | tee -a "$LOG_FILE"
  exit 1
fi`,
        expectedOutput: `[2026-12-13T08:00:00+07:00] ETL selesai sukses.`,
      },
    ],
    miniProject: {
      title: 'Containerized Data Platform',
      subtitle: 'Output Bulan 6 — Platform Data Multi-Container Portabel di Docker Compose',
      description:
        'Membangun platform data lokal siap produksi menggunakan Docker Compose yang menghubungkan container Ingestion Python, PostgreSQL Data Warehouse, Adminer UI, dan skrip Bash otomatis untuk eksekusi ETL terjadwal serta backup/restore terkompresi dengan batas resource terkontrol.',
      architectureSteps: [
        '1. Isolasi Network & Storage: Dedicated bridge network + persistent volume untuk database dan arsip Parquet.',
        '2. Containerized ETL Worker: Image Python non-root yang membaca variabel lingkungan dari .env.',
        '3. Resource Governance: Batas RAM/CPU pada setiap layanan agar stabil di laptop Windows 11 WSL2.',
        '4. Operational Scripts: Skrip Bash run_etl.sh dan backup_db.sh dengan logging lengkap.',
      ],
      folderStructure: `containerized-data-platform/
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── scripts/{run_etl.sh,backup_db.sh}
├── src/etl.py
└── backups/`,
      acceptanceCriteria: [
        'Berjalan penuh dari nol dengan satu perintah docker compose up -d tanpa instalasi Python/Postgres manual di host.',
        'Data PostgreSQL tetap utuh setelah docker compose down && docker compose up -d.',
      ],
      referenceFilename: 'docker-compose.yml',
      referenceCode: `services:
  postgres:
    image: postgres:16-alpine
    container_name: platform_pg
    restart: unless-stopped
    environment:
      POSTGRES_USER: \${PG_USER:-de_admin}
      POSTGRES_PASSWORD: \${PG_PASS:-rahasia_dev}
      POSTGRES_DB: \${PG_DB:-sales_dwh}
    volumes:
      - pg_storage:/var/lib/postgresql/data
    ports:
      - "5432:5432"
    deploy:
      resources:
        limits:
          memory: 1G
          cpus: "1.5"
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U \${PG_USER:-de_admin} -d \${PG_DB:-sales_dwh}"]
      interval: 5s
      retries: 5
    networks:
      - platform_net

  etl_runner:
    build: .
    container_name: platform_etl
    depends_on:
      postgres:
        condition: service_healthy
    environment:
      DATABASE_URL: postgresql+psycopg://\${PG_USER:-de_admin}:\${PG_PASS:-rahasia_dev}@postgres:5432/\${PG_DB:-sales_dwh}
    volumes:
      - ./data:/app/data
    deploy:
      resources:
        limits:
          memory: 512M
    networks:
      - platform_net

volumes:
  pg_storage:
networks:
  platform_net:`,
    },
  },
  {
    month: 7,
    phaseId: 'fase-3',
    title: 'Hadoop Ecosystem',
    focusStack: ['HDFS (NameNode/DataNode)', 'YARN', 'MapReduce', 'Apache Hive', 'HBase Overview'],
    hoursTotal: 90,
    summary:
      'Memahami arsitektur inti komputasi terdistribusi dan ekosistem Apache Hadoop: konsep distributed computing, HDFS (NameNode, DataNode, block storage 128MB, replication), YARN (ResourceManager, NodeManager), pemrograman MapReduce, Data Warehousing dengan Apache Hive, serta pengenalan NoSQL kolom luas Apache HBase.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Distributed Computing, Hadoop Architecture & HDFS',
        details: [
          'Konsep dasar distributed computing: partisi data, fault tolerance, data locality, dan network I/O.',
          'Arsitektur HDFS: peran NameNode (metadata di RAM), DataNode (penyimpan blok fisik), block storage (128MB), dan replication factor.',
          'Setup & menjalankan Hadoop Single-Node (Pseudo-Distributed) di Ubuntu WSL2 atau Docker.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'YARN Resource Management & MapReduce',
        details: [
          'YARN (Yet Another Resource Negotiator): ResourceManager, NodeManager, ApplicationMaster, dan alokasi Container.',
          'Mekanisme MapReduce: InputSplit -> Map -> Shuffle & Sort -> Reduce, termasuk praktik WordCount di Hadoop Streaming.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Apache Hive Data Warehousing',
        details: [
          'Arsitektur Hive (Driver, Compiler, Metastore) yang menerjemahkan SQL (HiveQL) menjadi job terdistribusi.',
          'External vs Managed Table, partisi tanggal, bucketing, serta penyimpanan Parquet di atas HDFS.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'HBase Overview & Pemrosesan Log Terdistribusi',
        details: [
          'Pengenalan Apache HBase: arsitektur NoSQL wide-column di atas HDFS (HMaster, RegionServer, RowKey, Column Family) untuk akses acak latensi rendah.',
          'Studi kasus pemrosesan log server terdistribusi dari HDFS -> MapReduce -> Hive Analytics.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm7-ex1',
        number: 'Latihan 01',
        title: 'Menjalankan Hadoop Single-Node & Memeriksa Layanan Daemon',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'bash',
        objective:
          'Menyalakan HDFS dan YARN di Ubuntu WSL2 serta memverifikasi NameNode, DataNode, ResourceManager, dan NodeManager aktif.',
        instructions: [
          'Pastikan layanan SSH localhost aktif (sudo service ssh start).',
          'Jalankan start-dfs.sh dan start-yarn.sh lalu periksa daemon dengan perintah jps dan hdfs dfsadmin -report.',
        ],
        starterCode: `#!/usr/bin/env bash
# TODO: Nyalakan SSH, start-dfs.sh, start-yarn.sh, dan cek daemon jps`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

sudo service ssh start
start-dfs.sh
start-yarn.sh

echo "=== Daftar Daemon Java Aktif ==="
jps

echo "=== Status Klaster HDFS ==="
hdfs dfsadmin -report | head -n 20`,
        expectedOutput: `NameNode, DataNode, SecondaryNameNode, ResourceManager, NodeManager aktif | Live datanodes (1)`,
      },
      {
        id: 'm7-ex2',
        number: 'Latihan 02',
        title: 'Mengunggah File ke HDFS & Inspeksi Block Storage',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'bash',
        objective:
          'Membuat struktur direktori terpartisi di HDFS, mengunggah file lokal, dan memeriksa lokasi blok serta faktor replikasinya.',
        instructions: [
          'Buat direktori /data/logs/2026-12-13 di HDFS dengan hdfs dfs -mkdir -p.',
          'Unggah file log dengan -put dan periksa metadata bloknya memakai hdfs fsck.',
        ],
        starterCode: `#!/usr/bin/env bash
# TODO: Buat folder HDFS, unggah access.log, dan cek blok dengan hdfs fsck`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -mkdir -p /data/logs/2026-12-13
hdfs dfs -put -f ./access.log /data/logs/2026-12-13/
hdfs dfs -ls -h /data/logs/2026-12-13/
hdfs fsck /data/logs/2026-12-13/access.log -files -blocks -locations`,
        expectedOutput: `Status: HEALTHY | Total blocks: 1 | Replication factor: 1`,
      },
      {
        id: 'm7-ex3',
        number: 'Latihan 03',
        title: 'Membaca & Mengunduh File dari HDFS ke Sistem Lokal',
        difficulty: 'Dasar',
        estimatedHours: '1.5 jam',
        language: 'bash',
        objective:
          'Menginspeksi isi file langsung di HDFS (head/tail/cat) dan mengunduh hasil agregasi ke filesystem lokal Ubuntu/Windows.',
        instructions: [
          'Gunakan hdfs dfs -cat ... | head -n 10 untuk membaca sebagian file tanpa mengunduh seluruhnya.',
          'Unduh file ke folder lokal menggunakan hdfs dfs -get atau -getmerge untuk menggabungkan part-file.',
        ],
        starterCode: `#!/usr/bin/env bash
# TODO: Baca 10 baris pertama dari HDFS dan unduh ke ./output_lokal/`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

hdfs dfs -cat /data/logs/2026-12-13/access.log | head -n 10
mkdir -p ./output_lokal
hdfs dfs -get /data/logs/2026-12-13/access.log ./output_lokal/access_copy.log
ls -lh ./output_lokal/`,
        expectedOutput: `10 baris log tampil di terminal dan file access_copy.log tersimpan lokal`,
      },
      {
        id: 'm7-ex4',
        number: 'Latihan 04',
        title: 'Menjalankan WordCount MapReduce di YARN (Python Streaming)',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Memahami alur Map -> Shuffle & Sort -> Reduce dengan menulis mapper.py dan reducer.py lalu mengeksekusinya di atas YARN.',
        instructions: [
          'Tulis mapper.py yang membaca stdin baris demi baris dan mencetak pasangan <kata>\\t1.',
          'Tulis reducer.py yang menjumlahkan frekuensi kata yang sama dari input terurut.',
        ],
        starterCode: `# mapper.py & reducer.py untuk Hadoop Streaming WordCount`,
        solutionCode: `# --- mapper.py ---
import sys
for line in sys.stdin:
    for word in line.strip().split():
        print(f"{word.lower()}\\t1")

# --- reducer.py ---
import sys
current_word = None
current_count = 0

for line in sys.stdin:
    word, count = line.strip().split("\\t", 1)
    count = int(count)
    if current_word == word:
        current_count += count
    else:
        if current_word is not None:
            print(f"{current_word}\\t{current_count}")
        current_word = word
        current_count = count

if current_word is not None:
    print(f"{current_word}\\t{current_count}")

# Eksekusi di YARN:
# hadoop jar $HADOOP_HOME/share/hadoop/tools/lib/hadoop-streaming-*.jar \\
#   -input /data/logs/2026-12-13 -output /data/out/wordcount \\
#   -mapper "python3 mapper.py" -reducer "python3 reducer.py"`,
        expectedOutput: `Map 100% Reduce 100% | Output part-00000 berisi frekuensi tiap kata di HDFS`,
      },
      {
        id: 'm7-ex5',
        number: 'Latihan 05',
        title: 'Membuat Tabel External Apache Hive Berpartisi Parquet',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'sql',
        objective:
          'Mendefinisikan skema Hive External Table di atas file HDFS dan mengonversinya menjadi tabel kolumnar Parquet terpartisi.',
        instructions: [
          'Buat EXTERNAL TABLE menunjuk ke lokasi HDFS log mentah.',
          'Buat tabel analitik STORED AS PARQUET dengan partisi tanggal/status HTTP.',
        ],
        starterCode: `-- Tulis DDL HiveQL External Table & Parquet Partitioned Table`,
        solutionCode: `CREATE DATABASE IF NOT EXISTS log_analytics;
USE log_analytics;

CREATE EXTERNAL TABLE IF NOT EXISTS stg_web_logs (
    ip_address STRING,
    req_time STRING,
    method STRING,
    endpoint STRING,
    status_code INT,
    latency_ms INT
)
ROW FORMAT DELIMITED
FIELDS TERMINATED BY ','
STORED AS TEXTFILE
LOCATION '/data/logs/staging'
TBLPROPERTIES ("skip.header.line.count"="1");

SET hive.exec.dynamic.partition=true;
SET hive.exec.dynamic.partition.mode=nonstrict;

CREATE TABLE IF NOT EXISTS fact_web_logs_parquet (
    ip_address STRING,
    req_time STRING,
    method STRING,
    endpoint STRING,
    latency_ms INT
)
PARTITIONED BY (status_code INT)
STORED AS PARQUET
TBLPROPERTIES ("parquet.compression"="SNAPPY");

INSERT OVERWRITE TABLE fact_web_logs_parquet PARTITION(status_code)
SELECT ip_address, req_time, method, endpoint, latency_ms, status_code
FROM stg_web_logs;`,
        expectedOutput: `Tabel fact_web_logs_parquet terbentuk terpartisi menurut status_code di HDFS`,
      },
      {
        id: 'm7-ex6',
        number: 'Latihan 06',
        title: 'Menjalankan Query Analisis Log di Apache Hive',
        difficulty: 'Menengah',
        estimatedHours: '2 jam',
        language: 'sql',
        objective:
          'Menganalisis endpoint paling lambat dan distribusi error 5xx menggunakan HiveQL dengan memanfaatkan partition pruning.',
        instructions: [
          'Hitung total hit, rata-rata latency, dan persentil P95 latency per endpoint.',
          'Filter status_code >= 500 untuk melihat manfaat partition pruning pada direktori Parquet.',
        ],
        starterCode: `-- Query HiveQL analisis latency dan error 5xx`,
        solutionCode: `SELECT
    endpoint,
    status_code,
    COUNT(*) AS total_request,
    ROUND(AVG(latency_ms), 2) AS avg_latency_ms,
    PERCENTILE_APPROX(latency_ms, 0.95) AS p95_latency_ms
FROM log_analytics.fact_web_logs_parquet
WHERE status_code >= 500
GROUP BY endpoint, status_code
ORDER BY total_request DESC
LIMIT 10;`,
        expectedOutput: `Hive hanya memindai partisi status_code=500/502/503 dan mengembalikan top endpoint bermasalah`,
      },
    ],
    miniProject: {
      title: 'Distributed Log Processing',
      subtitle: 'Output Bulan 7 — Pipeline Pemrosesan Log Web Skala Besar di Ekosistem Hadoop',
      description:
        'Pipeline pemrosesan log terdistribusi dari nol: file log server mentah diunggah ke HDFS, diproses oleh job Python MapReduce di atas YARN untuk mengekstrak jumlah error dan trafik per IP/endpoint, lalu dimodelkan ke tabel Apache Hive berformat Parquet untuk query analitik cepat.',
      architectureSteps: [
        '1. Ingestion HDFS: Skrip Bash mengunggah log mentah ke direktori HDFS terpartisi tanggal.',
        '2. MapReduce Processing: Job YARN mengekstrak ringkasan hit & status error dari jutaan baris log.',
        '3. Hive Warehouse: Menyimpan log terstruktur ke tabel Hive berformat Parquet + Snappy.',
        '4. Reporting Query: Query HiveQL mengidentifikasi endpoint latensi tinggi & lonjakan status 5xx.',
      ],
      folderStructure: `distributed-log-processing/
├── scripts/upload_logs_hdfs.sh
├── mapreduce/{log_mapper.py,log_reducer.py}
├── hive/{01_create_tables.hql,02_analytics_queries.hql}
└── README.md`,
      acceptanceCriteria: [
        'File log berhasil tersimpan di HDFS dan terverifikasi lewat hdfs fsck.',
        'Job MapReduce & query analisis Hive berjalan sukses tanpa error YARN container.',
      ],
    },
  },
  {
    month: 8,
    phaseId: 'fase-3',
    title: 'Apache Spark dan PySpark',
    focusStack: ['Spark Architecture', 'PySpark DataFrame', 'Spark SQL', 'Partition & Shuffle', 'Parquet', 'Structured Streaming'],
    hoursTotal: 90,
    summary:
      'Menguasai mesin pemrosesan Big Data in-memory Apache Spark dan PySpark: arsitektur Driver/Executors/Cluster Manager, SparkSession, RDD vs DataFrame, Transformations & Actions (lazy evaluation), Spark SQL, Joins, Partitioning, Shuffling, Caching, format Parquet, Structured Streaming dasar, dan optimasi kinerja.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Spark Architecture, SparkSession, RDD & DataFrame',
        details: [
          'Peran Spark Driver, Executors, Cluster Manager (Standalone/YARN/K8s), dan inisialisasi SparkSession.',
          'Konsep RDD (Resilient Distributed Dataset) vs DataFrame API (Catalyst Optimizer & Tungsten execution).',
          'Lazy evaluation: perbedaan narrow/wide Transformations (map, filter, groupBy) dengan Actions (count, show, write).',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Spark SQL, Joins, Partitioning & Shuffling',
        details: [
          'Mendaftarkan DataFrame sebagai TempView untuk menjalankan query Spark SQL standar.',
          'Strategi Joins (Broadcast Hash Join vs Sort-Merge Join) dan dampak Shuffling antar executor.',
          'Mengendalikan partisi memori & disk dengan repartition(), coalesce(), dan partitionBy() saat menulis Parquet.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Caching, Parquet & Performance Optimization',
        details: [
          'Kapan menggunakan .cache() / .persist(StorageLevel.MEMORY_AND_DISK) dan .unpersist().',
          'Adaptive Query Execution (AQE), membaca rencana eksekusi .explain(), dan mengatasi Data Skew.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Structured Streaming Dasar & Proyek Analitik Skala Besar',
        details: [
          'Konsep unbounded table dengan spark.readStream, trigger processingTime, dan output mode (append/update/complete).',
          'Membangun pipeline Large Scale Data Analytics end-to-end dengan PySpark & Parquet.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm8-ex1',
        number: 'Latihan 01',
        title: 'Memproses File CSV Berukuran Besar dengan Skema Eksplisit',
        difficulty: 'Dasar',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Membaca CSV berukuran besar secara paralel di PySpark tanpa inferSchema yang lambat menggunakan StructType eksplisit.',
        instructions: [
          'Definisikan StructType lengkap agar Spark tidak memindai file dua kali.',
          'Bersihkan kolom string dan filter transaksi valid sebelum menghitung jumlah baris.',
        ],
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql.types import StructType, StructField, StringType, DoubleType

# TODO: Inisialisasi SparkSession dan baca CSV besar dengan schema eksplisit`,
        solutionCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import StructType, StructField, StringType, DoubleType

spark = SparkSession.builder.appName("LargeCSVReader").master("local[*]").getOrCreate()

schema = StructType([
    StructField("order_id", StringType(), False),
    StructField("region", StringType(), True),
    StructField("category", StringType(), True),
    StructField("amount", DoubleType(), True),
])

df = (
    spark.read
    .option("header", "true")
    .schema(schema)
    .csv("data/large_orders.csv")
    .filter(F.col("amount") > 0)
)

print("Total baris valid:", df.count())
spark.stop()`,
        expectedOutput: `Total baris valid tercetak cepat tanpa pass inferSchema ganda`,
      },
      {
        id: 'm8-ex2',
        number: 'Latihan 02',
        title: 'Membuat DataFrame, Transformasi Kolom & Spark SQL',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Membuat DataFrame PySpark, menambahkan kolom turunan dengan withColumn, dan menjalankan query via createOrReplaceTempView.',
        instructions: [
          'Gunakan F.when().otherwise() untuk mengklasifikasikan segmen transaksi (Kecil/Menengah/Besar).',
          'Daftarkan DataFrame sebagai view sementara dan query memakai spark.sql().',
        ],
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

# TODO: Buat DataFrame transaksi, klasifikasikan segmen, dan query dengan Spark SQL`,
        solutionCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

spark = SparkSession.builder.appName("SparkSQLPractice").master("local[*]").getOrCreate()

data = [("O1", "Jakarta", 150000.0), ("O2", "Bandung", 2500000.0), ("O3", "Surabaya", 750000.0)]
df = spark.createDataFrame(data, ["order_id", "city", "amount"])

df_segmented = df.withColumn(
    "segment",
    F.when(F.col("amount") >= 1000000, "Enterprise")
     .when(F.col("amount") >= 500000, "Menengah")
     .otherwise("Ritel"),
)
df_segmented.createOrReplaceTempView("v_orders")

spark.sql("SELECT segment, COUNT(*) AS jml, SUM(amount) AS total FROM v_orders GROUP BY segment").show()
spark.stop()`,
        expectedOutput: `+----------+---+---------+
|   segment|jml|    total|
+----------+---+---------+
|Enterprise|  1|2500000.0| ...`,
      },
      {
        id: 'm8-ex3',
        number: 'Latihan 03',
        title: 'Menggabungkan Beberapa Dataset dengan Broadcast Join',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Menggabungkan tabel fakta order besar dengan tabel dimensi produk dan toko menggunakan Broadcast Hash Join untuk meminimalkan Shuffle.',
        instructions: [
          'Gunakan F.broadcast() pada tabel dimensi kecil saat melakukan join.',
          'Verifikasi rencana eksekusi menggunakan .explain() untuk memastikan munculnya BroadcastHashJoin.',
        ],
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

# TODO: Join fakta_orders dengan dim_produk dan dim_toko memakai F.broadcast()`,
        solutionCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

spark = SparkSession.builder.appName("MultiJoinOpt").config("spark.sql.adaptive.enabled", "true").getOrCreate()

orders = spark.createDataFrame([("O1", "P1", "S1", 2), ("O2", "P2", "S2", 5)], ["id", "prod_id", "store_id", "qty"])
dim_prod = spark.createDataFrame([("P1", "Laptop", 12000000), ("P2", "Mouse", 250000)], ["prod_id", "nama", "harga"])
dim_store = spark.createDataFrame([("S1", "Jakarta"), ("S2", "Surabaya")], ["store_id", "kota"])

joined = (
    orders
    .join(F.broadcast(dim_prod), on="prod_id", how="left")
    .join(F.broadcast(dim_store), on="store_id", how="left")
    .withColumn("revenue", F.col("qty") * F.col("harga"))
)
joined.explain()
joined.show()
spark.stop()`,
        expectedOutput: `Physical Plan menampilkan BroadcastHashJoin | Tabel revenue tampil lengkap`,
      },
      {
        id: 'm8-ex4',
        number: 'Latihan 04',
        title: 'Menghitung Agregasi & Window Ranking di PySpark',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Menghitung metrik agregat bisnis dan peringkat produk terlaris per kota menggunakan Window.partitionBy().',
        instructions: [
          'Hitung total penjualan & jumlah unit per (kota, nama produk).',
          'Gunakan Window.partitionBy("kota").orderBy(F.desc("total_omzet")) bersama F.dense_rank().',
        ],
        starterCode: `from pyspark.sql import Window
from pyspark.sql import functions as F

# TODO: Hitung ranking produk terlaris di tiap kota`,
        solutionCode: `from pyspark.sql import SparkSession, Window
from pyspark.sql import functions as F

spark = SparkSession.builder.appName("WindowAgg").master("local[*]").getOrCreate()
df = spark.createDataFrame([
    ("Jakarta", "Laptop", 24000000),
    ("Jakarta", "Monitor", 6000000),
    ("Bandung", "Mouse", 1250000),
], ["kota", "produk", "omzet"])

w = Window.partitionBy("kota").orderBy(F.desc("omzet"))
ranked = df.withColumn("peringkat", F.dense_rank().over(w))
ranked.show()
spark.stop()`,
        expectedOutput: `Setiap kota memiliki ranking 1, 2, ... terurut berdasarkan omzet tertinggi`,
      },
      {
        id: 'm8-ex5',
        number: 'Latihan 05',
        title: 'Menggunakan Partitioning & Menyimpan ke Format Parquet',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Mengoptimalkan tata letak penyimpanan Parquet di disk menggunakan partitionBy() dan coalesce() agar tidak menghasilkan ratusan file kecil.',
        instructions: [
          'Tulis DataFrame ke format Parquet dengan .partitionBy("tahun", "bulan").',
          'Gunakan .repartition("tahun", "bulan") sebelum write untuk menyelaraskan partisi memori dan folder disk.',
        ],
        starterCode: `# TODO: Tulis DataFrame ke Parquet terpartisi tanpa small files problem`,
        solutionCode: `from pyspark.sql import SparkSession

spark = SparkSession.builder.appName("ParquetPartitioning").master("local[*]").getOrCreate()
df = spark.createDataFrame([
    ("O1", 2026, 11, 500000.0),
    ("O2", 2026, 12, 750000.0),
], ["order_id", "tahun", "bulan", "amount"])

(
    df.repartition("tahun", "bulan")
    .write
    .mode("overwrite")
    .partitionBy("tahun", "bulan")
    .parquet("output/sales_parquet")
)
spark.stop()`,
        expectedOutput: `Folder output/sales_parquet/tahun=2026/bulan=11/*.parquet tersimpan rapi`,
      },
      {
        id: 'm8-ex6',
        number: 'Latihan 06',
        title: 'Mengukur Waktu Pemrosesan & Efek Caching (Benchmark)',
        difficulty: 'Lanjut',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Mengukur selisih waktu eksekusi antara pembacaan ulang dari disk vs menggunakan .cache() pada transformasi berulang.',
        instructions: [
          'Ukur durasi eksekusi dua action berurutan (.count() dan .groupBy().sum()) tanpa cache.',
          'Terapkan .cache(), panggil satu action materialisasi, lalu ukur ulang durasi action kedua.',
        ],
        starterCode: `import time
# TODO: Bandingkan waktu eksekusi PySpark sebelum dan sesudah df.cache()`,
        solutionCode: `import time
from pyspark.sql import SparkSession
from pyspark.sql import functions as F

spark = SparkSession.builder.appName("CacheBenchmark").master("local[*]").getOrCreate()
df = spark.range(0, 2_000_000).withColumn("kategori", (F.col("id") % 10))

t0 = time.perf_counter()
_ = df.filter(F.col("kategori") == 3).count()
_ = df.groupBy("kategori").count().collect()
print(f"Tanpa cache : {(time.perf_counter() - t0):.3f} detik")

df_cached = df.cache()
_ = df_cached.count()  # Materialisasi ke RAM

t1 = time.perf_counter()
_ = df_cached.filter(F.col("kategori") == 3).count()
_ = df_cached.groupBy("kategori").count().collect()
print(f"Dengan cache: {(time.perf_counter() - t1):.3f} detik")

df_cached.unpersist()
spark.stop()`,
        expectedOutput: `Eksekusi berulang dengan cache secara signifikan lebih cepat setelah materialisasi awal`,
      },
    ],
    miniProject: {
      title: 'Large Scale Data Analytics menggunakan PySpark',
      subtitle: 'Output Bulan 8 — Pipeline Analitik Terdistribusi & Structured Streaming Dasar',
      description:
        'Pipeline analitik berskala besar menggunakan PySpark yang memproses jutaan baris data transaksi dan event clickstream, menggabungkan tabel dimensi via Broadcast Join, menyimpannya ke Parquet terpartisi, mengoptimalkan kinerja via AQE & Caching, serta menyertakan modul dasar Structured Streaming.',
      architectureSteps: [
        '1. Ingestion: Membaca jutaan record CSV/JSON dengan skema StructType eksplisit.',
        '2. Distributed Transform: Deduplikasi, Broadcast Join multi-tabel, dan agregasi Window Functions.',
        '3. Storage Optimization: Menulis lapisan analitik ke format Parquet terpartisi tanggal/kategori.',
        '4. Streaming Extension: Membaca direktori file baru secara kontinu via readStream.',
      ],
      folderStructure: `pyspark-large-analytics/
├── jobs/
│   ├── 01_batch_etl_parquet.py
│   ├── 02_window_analytics.py
│   └── 03_basic_structured_stream.py
├── tests/test_spark_jobs.py
└── README.md`,
      acceptanceCriteria: [
        'Skema didefinisikan eksplisit tanpa inferSchema pada dataset besar.',
        'Dokumentasi benchmark mencatat waktu pemrosesan sebelum & sesudah optimasi partisi/cache.',
        'Output Parquet terpartisi siap dikonsumsi oleh BI atau tahap orkestrasi Fase IV.',
      ],
      referenceFilename: 'large_scale_analytics.py',
      referenceCode: `import time
from pyspark.sql import SparkSession, Window
from pyspark.sql import functions as F

def main() -> None:
    spark = (
        SparkSession.builder
        .appName("LargeScaleAnalytics")
        .config("spark.sql.adaptive.enabled", "true")
        .getOrCreate()
    )

    t0 = time.perf_counter()
    # Simulasi 1 juta event transaksi
    raw = (
        spark.range(0, 1_000_000)
        .withColumn("city", F.element_at(F.array(F.lit("Jakarta"), F.lit("Bandung"), F.lit("Surabaya")), (F.col("id") % 3 + 1).cast("int")))
        .withColumn("category", F.element_at(F.array(F.lit("Elektronik"), F.lit("Ritel"), F.lit("Logistik")), (F.col("id") % 3 + 1).cast("int")))
        .withColumn("amount", ((F.col("id") % 500) + 1) * 1000.0)
    )

    summary = (
        raw.groupBy("city", "category")
        .agg(F.count("*").alias("total_trx"), F.sum("amount").alias("total_revenue"))
    )

    w = Window.partitionBy("city").orderBy(F.desc("total_revenue"))
    top_cat = summary.withColumn("rank", F.dense_rank().over(w))
    top_cat.show()

    top_cat.write.mode("overwrite").partitionBy("city").parquet("output/large_analytics_parquet")
    print(f"Selesai dalam {(time.perf_counter() - t0):.2f} detik")
    spark.stop()

if __name__ == "__main__":
    main()`,
    },
  },
  {
    month: 9,
    phaseId: 'fase-4',
    title: 'Data Pipeline dan Orchestration',
    focusStack: ['ETL & ELT', 'Incremental & CDC', 'Apache Airflow', 'Spark Integration', 'Data Validation'],
    hoursTotal: 90,
    summary:
      'Merancang pipeline data otomatis yang andal dan tahan kegagalan: perbedaan ETL vs ELT, batch processing, incremental loading & Change Data Capture (CDC), orkestrasi Apache Airflow (DAG, task dependencies, scheduling, retries, monitoring), validasi data otomatis, serta jaminan idempotensi.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'ETL vs ELT, Batch Processing, Incremental Loading & CDC',
        details: [
          'Kapan memilih arsitektur ETL (transformasi sebelum load) vs ELT (transformasi di dalam warehouse/lakehouse).',
          'Strategi Incremental Loading berbasis watermark timestamp/ID dan konsep Change Data Capture (CDC) via log transaksi.',
          'Prinsip Idempotency: menjalankan ulang pipeline di tanggal yang sama tanpa menghasilkan data duplikat.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Apache Airflow, DAG, Task Dependencies & Scheduling',
        details: [
          'Arsitektur Airflow (Scheduler, Webserver, Executor, Metadata DB) dan anatomi DAG dengan TaskFlow API.',
          'Mengatur task dependencies (>>), cron scheduling, catchup/backfill, dan parameter logical_date ({{ ds }}).',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Retries, Data Validation & Integrasi Spark',
        details: [
          'Mengelola retries, retry_delay, exponential backoff, dan SLA miss pada task yang rentan gangguan jaringan.',
          'Menyisipkan gerbang Data Validation (schema check, row count, null check) sebelum data dipublikasikan ke tabel final.',
          'Memicu job pemrosesan PySpark dari Airflow menggunakan SparkSubmitOperator atau BashOperator.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Monitoring, Alerting Kegagalan & Automated ETL Platform',
        details: [
          'Callback on_failure_callback dan pengiriman notifikasi insiden ke Slack/Discord Webhook atau email.',
          'Menyusun Automated ETL Platform end-to-end dari API & database sumber menuju PostgreSQL & Spark.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm9-ex1',
        number: 'Latihan 01',
        title: 'Membuat Pipeline Batch Harian Idempoten dengan Incremental Watermark',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Membangun skrip pipeline harian yang hanya mengambil data baru sejak watermark terakhir dan aman dijalankan berulang kali untuk tanggal yang sama.',
        instructions: [
          'Terima parameter tanggal target (--date YYYY-MM-DD) agar eksekusi bersifat deterministik.',
          'Hapus/timpa partisi output untuk tanggal target sebelum menulis hasil baru agar idempoten.',
        ],
        starterCode: `from pathlib import Path
import pandas as pd

def run_daily_pipeline(target_date: str) -> None:
    # TODO: Filter data untuk target_date dan simpan secara idempoten per partisi tanggal
    pass`,
        solutionCode: `from pathlib import Path
import argparse
import pandas as pd

def run_daily_pipeline(target_date: str, source_csv: str, out_dir: str) -> int:
    df = pd.read_csv(source_csv)
    daily_df = df[df["order_date"] == target_date].drop_duplicates(subset=["order_id"])

    target_path = Path(out_dir) / f"dt={target_date}"
    target_path.mkdir(parents=True, exist_ok=True)
    out_file = target_path / "orders.parquet"
    daily_df.to_parquet(out_file, index=False)
    print(f"[{target_date}] Tersimpan {len(daily_df)} baris secara idempoten -> {out_file}")
    return len(daily_df)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--date", required=True)
    args = parser.parse_args()
    run_daily_pipeline(args.date, "data/orders_raw.csv", "data/staging")`,
        expectedOutput: `[2026-12-13] Tersimpan 420 baris secara idempoten -> data/staging/dt=2026-12-13/orders.parquet`,
      },
      {
        id: 'm9-ex2',
        number: 'Latihan 02',
        title: 'Mengambil Data dari REST API dengan Retry & Validasi Skema',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Mengambil data bertahap dari REST API dengan timeout, retry backoff, dan validasi field wajib sebelum disimpan ke staging.',
        instructions: [
          'Gunakan requests.Session dengan HTTPAdapter dan Retry untuk menghadapi error 429/5xx.',
          'Validasi bahwa daftar record tidak kosong dan memiliki kunci id serta updated_at.',
        ],
        starterCode: `import requests

def fetch_api_records(url: str) -> list[dict]:
    # TODO: Ambil data JSON dari API dengan retry dan validasi kunci wajib
    pass`,
        solutionCode: `import requests
from requests.adapters import HTTPAdapter
from urllib3.util.retry import Retry

def fetch_api_records(url: str) -> list[dict]:
    session = requests.Session()
    retries = Retry(total=3, backoff_factor=1.5, status_forcelist=[429, 500, 502, 503, 504])
    session.mount("https://", HTTPAdapter(max_retries=retries))

    resp = session.get(url, timeout=15)
    resp.raise_for_status()
    payload = resp.json()
    records = payload if isinstance(payload, list) else payload.get("data", [])

    for row in records:
        if "id" not in row:
            raise ValueError(f"Record tidak valid (tanpa id): {row}")
    return records

if __name__ == "__main__":
    data = fetch_api_records("https://jsonplaceholder.typicode.com/posts?_limit=5")
    print(f"Berhasil mengambil {len(data)} record tervalidasi.")`,
        expectedOutput: `Berhasil mengambil 5 record tervalidasi.`,
      },
      {
        id: 'm9-ex3',
        number: 'Latihan 03',
        title: 'Memasukkan Data ke PostgreSQL secara Incremental (Upsert / CDC)',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Memasukkan batch data baru atau perubahan CDC ke PostgreSQL menggunakan ON CONFLICT DO UPDATE dalam satu transaksi atomik.',
        instructions: [
          'Gunakan psycopg dengan execute_values atau executemany dalam blok transaksi `with conn:`.',
          'Terapkan ON CONFLICT (order_id) DO UPDATE agar record yang berubah ter-update tanpa duplikasi.',
        ],
        starterCode: `import psycopg

# TODO: Implementasikan upsert_orders(conn_str, rows) dengan ON CONFLICT DO UPDATE`,
        solutionCode: `import psycopg

UPSERT_SQL = """
INSERT INTO stg_orders (order_id, customer_id, status, amount, updated_at)
VALUES (%s, %s, %s, %s, %s)
ON CONFLICT (order_id) DO UPDATE SET
    status = EXCLUDED.status,
    amount = EXCLUDED.amount,
    updated_at = EXCLUDED.updated_at
WHERE stg_orders.updated_at <= EXCLUDED.updated_at;
"""

def upsert_orders(dsn: str, rows: list[tuple]) -> None:
    with psycopg.connect(dsn) as conn:
        with conn.cursor() as cur:
            cur.executemany(UPSERT_SQL, rows)
        conn.commit()
    print(f"Upsert selesai untuk {len(rows)} baris transaksi.")`,
        expectedOutput: `Upsert selesai untuk 120 baris transaksi tanpa duplikat pada tabel stg_orders`,
      },
      {
        id: 'm9-ex4',
        number: 'Latihan 04',
        title: 'Memproses Data Staging Menggunakan PySpark Batch Job',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Membaca file staging harian, membersihkan nilai null, menghitung agregasi kategori per tanggal, lalu menulis hasil bersih ke Parquet.',
        instructions: [
          'Terima argumen tanggal proses agar job Spark terikat pada partisi harian tertentu.',
          'Validasi jumlah baris non-nol sebelum menulis output ke folder curated.',
        ],
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

# TODO: Baca staging Parquet untuk tanggal target, agregasikan, dan tulis ke curated/`,
        solutionCode: `import sys
from pyspark.sql import SparkSession
from pyspark.sql import functions as F

def process_daily_spark(process_date: str) -> None:
    spark = SparkSession.builder.appName(f"DailyETL_{process_date}").getOrCreate()
    src = f"data/staging/dt={process_date}/orders.parquet"
    df = spark.read.parquet(src).filter(F.col("amount") > 0)

    if df.isEmpty():
        raise ValueError(f"Data staging kosong pada tanggal {process_date}")

    agg_df = (
        df.groupBy("category")
        .agg(F.count("order_id").alias("total_orders"), F.sum("amount").alias("total_revenue"))
        .withColumn("process_date", F.lit(process_date))
    )
    agg_df.write.mode("overwrite").parquet(f"data/curated/daily_summary/dt={process_date}")
    spark.stop()

if __name__ == "__main__":
    process_daily_spark(sys.argv[1])`,
        expectedOutput: `Job PySpark menulis ringkasan harian ke data/curated/daily_summary/dt=2026-12-13`,
      },
      {
        id: 'm9-ex5',
        number: 'Latihan 05',
        title: 'Menjadwalkan Proses ETL & Dependensi Task dengan Apache Airflow',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Mendefinisikan Airflow DAG terjadwal harian yang merangkai extract API -> load PostgreSQL -> validate -> transform Spark.',
        instructions: [
          'Gunakan @dag dengan schedule="0 2 * * *" (jalan pukul 02.00 setiap hari) dan retries=2.',
          'Definisikan rantai dependensi eksplisit antar task menggunakan TaskFlow API dan BashOperator.',
        ],
        starterCode: `from datetime import datetime
from airflow.decorators import dag, task

# TODO: Buat DAG daily_automated_etl dengan schedule harian, retries, dan dependensi berurutan`,
        solutionCode: `from datetime import datetime, timedelta
from airflow.decorators import dag, task
from airflow.operators.bash import BashOperator

@dag(
    dag_id="daily_automated_etl",
    start_date=datetime(2026, 1, 1),
    schedule="0 2 * * *",
    catchup=False,
    default_args={"retries": 2, "retry_delay": timedelta(minutes=5)},
    tags=["phase-4", "etl"],
)
def etl_workflow():
    @task
    def extract_from_api(ds: str | None = None) -> str:
        print(f"Extract API untuk tanggal {ds}")
        return f"/opt/airflow/data/api_{ds}.json"

    @task
    def load_to_postgres(json_path: str) -> int:
        print(f"Upsert {json_path} ke PostgreSQL stg_orders")
        return 1500

    @task
    def validate_staging(row_count: int) -> None:
        if row_count <= 0:
            raise ValueError("Data staging kosong, hentikan pipeline!")

    spark_transform = BashOperator(
        task_id="spark_transform",
        bash_command="spark-submit /opt/airflow/jobs/process_daily.py {{ ds }}",
    )

    api_file = extract_from_api()
    rows = load_to_postgres(api_file)
    validate_staging(rows) >> spark_transform

etl_workflow()`,
        expectedOutput: `Graph Airflow DAG menampilkan alur: extract_from_api -> load_to_postgres -> validate_staging -> spark_transform`,
      },
      {
        id: 'm9-ex6',
        number: 'Latihan 06',
        title: 'Membuat Notifikasi Otomatis Saat Pipeline Airflow Gagal',
        difficulty: 'Menengah',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Mengonfigurasi on_failure_callback pada Airflow DAG untuk mengirim pesan alert terstruktur ke Webhook Slack/Discord beserta link log.',
        instructions: [
          'Ambil dag_id, task_id, execution_date, dan exception dari dictionary context Airflow.',
          'Kirim payload JSON ringkas via HTTP POST ke webhook yang disimpan di environment variable.',
        ],
        starterCode: `import os
import requests

def notify_failure(context: dict) -> None:
    # TODO: Ambil info task gagal dari context dan kirim ke webhook URL
    pass`,
        solutionCode: `import os
import requests

def notify_failure(context: dict) -> None:
    webhook_url = os.getenv("ALERT_WEBHOOK_URL")
    ti = context.get("task_instance")
    err = context.get("exception")

    message = (
        f"[ALERT PIPELINE GAGAL]\\n"
        f"DAG: {ti.dag_id if ti else '-'}\\n"
        f"Task: {ti.task_id if ti else '-'}\\n"
        f"Tanggal Eksekusi: {context.get('ds')}\\n"
        f"Error: {err}\\n"
        f"Log: {ti.log_url if ti else '-'}"
    )
    print(message)
    if webhook_url:
        requests.post(webhook_url, json={"text": message}, timeout=10)

# Pasang di default_args DAG:
# default_args={"retries": 2, "on_failure_callback": notify_failure}`,
        expectedOutput: `[ALERT PIPELINE GAGAL] terkirim otomatis ke channel monitoring beserta URL log Airflow`,
      },
    ],
    miniProject: {
      title: 'Automated ETL Platform',
      subtitle: 'Output Bulan 9 — Platform Orkestrasi Batch, Incremental CDC, Spark & Alerting',
      description:
        'Platform ETL/ELT otomatis tercontainerisasi yang menjadwalkan pengambilan data incremental dari REST API & database sumber, memvalidasi kualitas payload, memuatnya secara idempoten ke PostgreSQL, memproses transformasi lanjutan di Apache Spark, dan mengirim notifikasi real-time jika terjadi kegagalan.',
      architectureSteps: [
        '1. Incremental Extraction: Mengambil delta record API & CDC dengan watermark timestamp.',
        '2. Idempotent Load & Validation: Upsert atomik ke PostgreSQL + gerbang cek null/row-count.',
        '3. Spark Batch Processing: Transformasi dan agregasi terdistribusi ke lapisan curated Parquet.',
        '4. Airflow Orchestration & Alerting: Penjadwalan cron, retry policy, dan webhook failure alert.',
      ],
      folderStructure: `automated-etl-platform/
├── docker-compose.yml
├── airflow/
│   ├── dags/automated_etl_dag.py
│   └── plugins/alerts.py
├── etl/{api_extractor.py,pg_loader.py,validator.py}
├── spark_jobs/daily_transform.py
└── tests/test_etl_idempotency.py`,
      acceptanceCriteria: [
        'Menjalankan ulang DAG untuk tanggal yang sama tidak menciptakan baris duplikat (idempoten).',
        'Task yang sengaja digagalkan memicu retry sesuai konfigurasi lalu mengirim payload alert.',
        'Seluruh layanan Airflow, PostgreSQL, dan Spark berjalan sinkron dalam Docker Compose.',
      ],
      referenceFilename: 'automated_etl_dag.py',
      referenceCode: `from datetime import datetime, timedelta
import os
import requests
from airflow.decorators import dag, task
from airflow.operators.bash import BashOperator

def alert_on_failure(context: dict) -> None:
    ti = context.get("task_instance")
    msg = f"ETL GAGAL | dag={ti.dag_id} task={ti.task_id} ds={context.get('ds')} err={context.get('exception')}"
    url = os.getenv("ALERT_WEBHOOK_URL")
    if url:
        requests.post(url, json={"text": msg}, timeout=10)

@dag(
    dag_id="automated_etl_platform",
    start_date=datetime(2026, 1, 1),
    schedule="0 1 * * *",
    catchup=False,
    default_args={
        "retries": 2,
        "retry_delay": timedelta(minutes=3),
        "on_failure_callback": alert_on_failure,
    },
    tags=["automated-etl", "production"],
)
def automated_etl_platform():
    @task
    def extract_incremental(ds: str | None = None) -> str:
        return f"/opt/airflow/data/raw/events_{ds}.json"

    @task
    def validate_and_load_pg(raw_path: str) -> str:
        # Upsert ke PostgreSQL dengan ON CONFLICT DO UPDATE
        return raw_path

    run_spark = BashOperator(
        task_id="run_spark_curated",
        bash_command="spark-submit /opt/airflow/spark_jobs/daily_transform.py {{ ds }}",
    )

    path = extract_incremental()
    loaded = validate_and_load_pg(path)
    loaded >> run_spark

automated_etl_platform()`,
    },
  },
  {
    month: 10,
    phaseId: 'fase-4',
    title: 'Real-Time Data Engineering',
    focusStack: ['Apache Kafka', 'Producer & Consumer', 'Schema Registry', 'Spark Structured Streaming', 'Event Time & Watermark'],
    hoursTotal: 90,
    summary:
      'Membangun pipeline event streaming berlatensi rendah: arsitektur Apache Kafka (Broker, Topic, Partition, Offset, Consumer Group), implementasi Producer & Consumer Python, konsep Schema Registry untuk evolusi skema aman, serta pemrosesan aliran data menggunakan Spark Structured Streaming dengan Event Time dan Watermarking.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Arsitektur Apache Kafka: Broker, Topic, Partition & Offset',
        details: [
          'Konsep event streaming vs batch, peran Broker, Topic, Partitioning key untuk menjaga urutan event per user/toko.',
          'Mekanisme Offset (earliest/latest/commit) dan skalabilitas paralel melalui Consumer Groups.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Kafka Producer, Consumer & Schema Registry Concepts',
        details: [
          'Menulis Kafka Producer (acks=all, idempotence, serialization) dan Consumer dengan graceful commit.',
          'Konsep Schema Registry (Avro/JSON Schema) dan aturan kompatibilitas (BACKWARD/FORWARD/FULL) agar stream tidak rusak saat field berubah.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Spark Structured Streaming & Stream Processing',
        details: [
          'Model pemrosesan stream sebagai unbounded table, micro-batch vs continuous trigger, dan checkpointing.',
          'Parsing payload Kafka (from_json), stateful aggregations, dan output modes (append, update, complete).',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Event Time, Watermarking & Sink ke Database',
        details: [
          'Perbedaan Event Time vs Processing Time dalam menangani keterlambatan jaringan.',
          'Menggunakan withWatermark() bersama sliding/tumbling window lalu menyimpan hasil stream ke PostgreSQL via foreachBatch.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm10-ex1',
        number: 'Latihan 01',
        title: 'Membuat Kafka Producer Andal di Python',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Membuat Producer Kafka menggunakan confluent-kafka / kafka-python dengan partition key agar urutan event per pelanggan terjaga.',
        instructions: [
          'Inisialisasi KafkaProducer dengan serializer JSON UTF-8 dan acks="all".',
          'Kirim event ke topic transaksi menggunakan customer_id sebagai key partisi dan tangani callback sukses/error.',
        ],
        starterCode: `import json
# TODO: Implementasikan KafkaProducer yang mengirim event JSON dengan key partisi`,
        solutionCode: `import json
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers=["localhost:9092"],
    acks="all",
    key_serializer=lambda k: k.encode("utf-8"),
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
)

event = {"trx_id": "TRX-1001", "customer_id": "CUST-42", "amount": 275000.0}
future = producer.send("transactions_raw", key=event["customer_id"], value=event)
metadata = future.get(timeout=10)
print(f"Terkirim ke topic={metadata.topic} partition={metadata.partition} offset={metadata.offset}")
producer.flush()`,
        expectedOutput: `Terkirim ke topic=transactions_raw partition=1 offset=0`,
      },
      {
        id: 'm10-ex2',
        number: 'Latihan 02',
        title: 'Membuat Kafka Consumer dengan Consumer Group & Manual Offset',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Membuat Consumer dalam Consumer Group yang membaca pesan dari topic Kafka dan melakukan commit offset hanya setelah pesan sukses diproses.',
        instructions: [
          'Matikan enable_auto_commit=False untuk menerapkan semantik at-least-once yang aman.',
          'Proses payload JSON dari consumer lalu panggil consumer.commit().',
        ],
        starterCode: `import json
# TODO: Buat KafkaConsumer dengan group_id dan manual commit offset`,
        solutionCode: `import json
from kafka import KafkaConsumer

consumer = KafkaConsumer(
    "transactions_raw",
    bootstrap_servers=["localhost:9092"],
    group_id="trx_auditor_group",
    auto_offset_reset="earliest",
    enable_auto_commit=False,
    value_deserializer=lambda m: json.loads(m.decode("utf-8")),
)

for msg in consumer:
    print(f"[P{msg.partition} @ {msg.offset}] Terima transaksi: {msg.value}")
    consumer.commit()`,
        expectedOutput: `[P1 @ 0] Terima transaksi: {'trx_id': 'TRX-1001', 'customer_id': 'CUST-42', 'amount': 275000.0}`,
      },
      {
        id: 'm10-ex3',
        number: 'Latihan 03',
        title: 'Mengirim Simulasi Aliran Data Transaksi Secara Real-Time',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Membangun generator stream transaksi sintetis yang menerbitkan event berkelanjutan lengkap dengan event_timestamp ke Kafka.',
        instructions: [
          'Sertakan timestamp ISO-8601 (event_time), status pembayaran, dan metode pembayaran pada setiap event.',
          'Sisipkan simulasi event terlambat (late arrival) untuk menguji logika watermark pada latihan berikutnya.',
        ],
        starterCode: `import time
# TODO: Kirim 1 event transaksi setiap 0.5 detik ke topic transactions_raw`,
        solutionCode: `from datetime import datetime, timezone
import json
import random
import time
import uuid
from kafka import KafkaProducer

producer = KafkaProducer(
    bootstrap_servers=["localhost:9092"],
    value_serializer=lambda v: json.dumps(v).encode("utf-8"),
)

cities = ["Jakarta", "Bandung", "Surabaya", "Medan"]
try:
    while True:
        payload = {
            "trx_id": str(uuid.uuid4())[:8],
            "city": random.choice(cities),
            "amount": round(random.uniform(25_000, 3_500_000), 2),
            "event_time": datetime.now(timezone.utc).isoformat(),
        }
        producer.send("transactions_raw", value=payload)
        print("Sent:", payload)
        time.sleep(0.5)
except KeyboardInterrupt:
    producer.close()`,
        expectedOutput: `Aliran JSON transaksi ber-timestamp terkirim tiap 500 ms ke broker Kafka`,
      },
      {
        id: 'm10-ex4',
        number: 'Latihan 04',
        title: 'Memproses Stream dengan Spark Structured Streaming & Watermark',
        difficulty: 'Lanjut',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Mengonsumsi stream Kafka di PySpark, mem-parsing JSON, menerapkan Event Time Watermark, dan menghitung agregasi jendela waktu 1 menit.',
        instructions: [
          'Baca topic transactions_raw lewat spark.readStream.format("kafka").',
          'Terapkan withWatermark("event_time", "2 minutes") dan groupBy(window("event_time", "1 minute"), "city").',
        ],
        starterCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

# TODO: Baca Kafka stream, parse JSON, terapkan watermark 2 menit & tumbling window 1 menit`,
        solutionCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import StructType, StringType, DoubleType, TimestampType

spark = SparkSession.builder.appName("RealtimeTrxStream").getOrCreate()
schema = (
    StructType()
    .add("trx_id", StringType())
    .add("city", StringType())
    .add("amount", DoubleType())
    .add("event_time", TimestampType())
)

stream_df = (
    spark.readStream.format("kafka")
    .option("kafka.bootstrap.servers", "localhost:9092")
    .option("subscribe", "transactions_raw")
    .load()
    .select(F.from_json(F.col("value").cast("string"), schema).alias("d"))
    .select("d.*")
)

windowed = (
    stream_df.withWatermark("event_time", "2 minutes")
    .groupBy(F.window("event_time", "1 minute").alias("win"), F.col("city"))
    .agg(F.count("trx_id").alias("trx_count"), F.sum("amount").alias("total_omzet"))
)`,
        expectedOutput: `Micro-batch Spark memproses event sesuai event_time dan membuang state lama melewati watermark 2 menit`,
      },
      {
        id: 'm10-ex5',
        number: 'Latihan 05',
        title: 'Menyimpan Hasil Pemrosesan Stream ke PostgreSQL via foreachBatch',
        difficulty: 'Lanjut',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Menulis hasil agregasi jendela waktu dari Spark Structured Streaming langsung ke tabel PostgreSQL dengan checkpoint recovery.',
        instructions: [
          'Tulis fungsi write_to_postgres(batch_df, batch_id) yang meratakan kolom window.start & window.end.',
          'Pasang checkpointLocation agar stream melanjutkan dari offset terakhir bila aplikasi restart.',
        ],
        starterCode: `# TODO: Implementasikan foreachBatch untuk menulis agregasi stream ke PostgreSQL`,
        solutionCode: `from pyspark.sql import DataFrame
from pyspark.sql import functions as F

def write_to_postgres(batch_df: DataFrame, batch_id: int) -> None:
    if batch_df.isEmpty():
        return
    flat_df = batch_df.select(
        F.col("win.start").alias("window_start"),
        F.col("win.end").alias("window_end"),
        F.col("city"),
        F.col("trx_count"),
        F.col("total_omzet"),
    )
    (
        flat_df.write.format("jdbc")
        .option("url", "jdbc:postgresql://localhost:5432/realtime_db")
        .option("dbtable", "rt_city_metrics")
        .option("user", "de_admin")
        .option("password", "rahasia_dev")
        .option("driver", "org.postgresql.Driver")
        .mode("append")
        .save()
    )
    print(f"Batch {batch_id} tersimpan ke PostgreSQL.")

# query = windowed.writeStream.outputMode("update").foreachBatch(write_to_postgres)
#     .option("checkpointLocation", "/tmp/chk/rt_city_metrics").start()`,
        expectedOutput: `Batch 0, Batch 1, ... tersimpan berkala ke tabel PostgreSQL rt_city_metrics`,
      },
    ],
    miniProject: {
      title: 'Real-Time Transaction Processing',
      subtitle: 'Output Bulan 10 — Pipeline Pemrosesan Transaksi Real-Time Kafka + PySpark + PostgreSQL',
      description:
        'Sistem pemrosesan transaksi real-time berlatensi rendah: simulator POS mengirim aliran transaksi ke klaster Apache Kafka (KRaft) terpartisi, divalidasi kontrak skemanya, diproses oleh Spark Structured Streaming dengan Event Time Watermarking untuk agregasi per menit & deteksi lonjakan transaksi, lalu disimpan ke PostgreSQL untuk konsumsi dashboard live.',
      architectureSteps: [
        '1. Event Producer: Mengirim stream transaksi real-time dengan partition key wilayah/pelanggan ke Kafka.',
        '2. Schema Validation: Memastikan payload event sesuai kontrak sebelum memasuki stream processor.',
        '3. Stateful Stream Engine: PySpark Structured Streaming menghitung metrik 1-menit dengan watermark 2-menit.',
        '4. Real-Time Sink: Menyimpan hasil windowing via foreachBatch + checkpoint ke PostgreSQL.',
      ],
      folderStructure: `realtime-transaction-processing/
├── docker-compose.yml
├── schemas/transaction_schema.json
├── producer/trx_generator.py
├── consumer/audit_consumer.py
├── streaming/spark_trx_processor.py
└── sql/init_realtime_tables.sql`,
      acceptanceCriteria: [
        'Kafka broker, Zookeeper/KRaft, dan PostgreSQL berjalan di Docker Compose.',
        'Event terlambat (late events) dalam batas watermark masih terhitung, sementara yang lewat batas dibuang bersih.',
        'Restart job Spark tidak menyebabkan kehilangan offset berkat checkpointing.',
      ],
      referenceFilename: 'spark_trx_processor.py',
      referenceCode: `from pyspark.sql import SparkSession
from pyspark.sql import functions as F
from pyspark.sql.types import StructType, StringType, DoubleType, TimestampType

def main() -> None:
    spark = SparkSession.builder.appName("RealTimeTransactionProcessing").getOrCreate()
    schema = (
        StructType()
        .add("trx_id", StringType())
        .add("city", StringType())
        .add("amount", DoubleType())
        .add("event_time", TimestampType())
    )

    raw = (
        spark.readStream.format("kafka")
        .option("kafka.bootstrap.servers", "kafka:9092")
        .option("subscribe", "transactions_raw")
        .option("startingOffsets", "latest")
        .load()
    )

    parsed = (
        raw.select(F.from_json(F.col("value").cast("string"), schema).alias("e"))
        .select("e.*")
        .filter(F.col("amount") > 0)
    )

    metrics = (
        parsed.withWatermark("event_time", "2 minutes")
        .groupBy(F.window("event_time", "1 minute").alias("w"), F.col("city"))
        .agg(F.count("*").alias("trx_count"), F.sum("amount").alias("gmv"))
    )

    query = (
        metrics.select(
            F.col("w.start").alias("window_start"),
            F.col("w.end").alias("window_end"),
            "city",
            "trx_count",
            "gmv",
        )
        .writeStream.outputMode("update")
        .format("console")
        .option("checkpointLocation", "/tmp/checkpoints/trx_metrics")
        .start()
    )
    query.awaitTermination()

if __name__ == "__main__":
    main()`,
    },
  },
  {
    month: 11,
    phaseId: 'fase-5',
    title: 'Data Warehouse dan Cloud',
    focusStack: ['Data Lakehouse', 'Apache Iceberg', 'dbt Core', 'Data Governance & Catalog', 'Cloud Object Storage', 'CI/CD'],
    hoursTotal: 90,
    summary:
      'Merancang arsitektur analitik tingkat perusahaan: perbandingan Data Lake, Data Warehouse, dan Lakehouse, format tabel terbuka Apache Iceberg, pemodelan Data Marts dengan dbt, tata kelola (Data Governance, Lineage, Data Catalog), penyimpanan cloud object storage (AWS S3 / MinIO), keamanan & kontrol akses (RBAC/IAM), serta CI/CD deployment.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'Data Lake, Data Warehouse, Lakehouse & Apache Iceberg Concepts',
        details: [
          'Evolusi arsitektur: Data Lake (murah tapi rawan data swamp) vs Warehouse (terstruktur tapi mahal) vs Data Lakehouse.',
          'Konsep Apache Iceberg: metadata snapshot, ACID transactions, hidden partitioning, schema evolution, dan time travel.',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Data Modeling & Transformasi Analitik dengan dbt',
        details: [
          'Arsitektur berlapis di dbt: staging (cleansing), intermediate (business logic), dan Data Marts (star schema siap BI).',
          'Menggunakan Jinja, ref(), source(), incremental models, serta schema tests (unique, not_null, relationships).',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Data Governance, Data Lineage, Data Catalog & Cloud Security',
        details: [
          'Memetakan Data Lineage dari sumber hingga mart melalui dbt docs dan konsep Data Catalog (OpenMetadata/Unity/Glue).',
          'Cloud Object Storage (AWS S3 / GCS / MinIO lokal), IAM policy, RBAC berbasis role, enkripsi KMS, dan PII access control.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'CI/CD Pipeline Deployment untuk Data & Infrastructure',
        details: [
          'Otomasi pengujian SQL & Python (dbt test, sqlfluff, pytest) di GitHub Actions pada setiap Pull Request.',
          'Strategi deployment otomatis ke environment staging dan production.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm11-ex1',
        number: 'Latihan 01',
        title: 'Membuat Data Lake Berlapis (Bronze / Silver / Gold) di Object Storage',
        difficulty: 'Dasar',
        estimatedHours: '2 jam',
        language: 'python',
        objective:
          'Menyiapkan bucket Data Lake di AWS S3 atau MinIO lokal dengan struktur zona Bronze (raw), Silver (cleaned), dan Gold (curated).',
        instructions: [
          'Gunakan boto3 untuk membuat bucket lakehouse-data dan mengunggah file mentah ke prefix bronze/.',
          'Terapkan penamaan partisi standar dt=YYYY-MM-DD/ untuk memudahkan discovery.',
        ],
        starterCode: `import boto3

# TODO: Hubungkan ke S3/MinIO, buat bucket lakehouse-data, dan unggah file ke zona bronze/`,
        solutionCode: `import boto3
from botocore.exceptions import ClientError

s3 = boto3.client(
    "s3",
    endpoint_url="http://localhost:9000",  # Kosongkan jika memakai AWS S3 asli
    aws_access_key_id="minioadmin",
    aws_secret_access_key="minioadmin",
)

bucket = "lakehouse-data"
try:
    s3.head_bucket(Bucket=bucket)
except ClientError:
    s3.create_bucket(Bucket=bucket)

s3.upload_file("data/orders_20261213.json", bucket, "bronze/orders/dt=2026-12-13/orders.json")
print(f"File sukses masuk zona Bronze: s3://{bucket}/bronze/orders/dt=2026-12-13/orders.json")`,
        expectedOutput: `File sukses masuk zona Bronze: s3://lakehouse-data/bronze/orders/dt=2026-12-13/orders.json`,
      },
      {
        id: 'm11-ex2',
        number: 'Latihan 02',
        title: 'Menyimpan File Parquet Terkompresi & Terpartisi ke Zona Silver',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Mengonversi data mentah JSON/CSV menjadi format kolumnar Parquet (kompresi Snappy/Zstd) dan menyimpannya ke Object Storage.',
        instructions: [
          'Gunakan PyArrow atau Polars untuk membaca data mentah dan memvalidasi tipe kolom.',
          'Tulis sebagai Parquet dengan kompresi zstd ke zona silver/ untuk menghemat kapasitas hingga 70%.',
        ],
        starterCode: `import polars as pl

# TODO: Baca JSON mentah, rapikan tipe data, lalu tulis ke format Parquet terkompresi`,
        solutionCode: `import polars as pl

df = (
    pl.read_json("data/orders_20261213.json")
    .with_columns(
        pl.col("order_date").str.to_date("%Y-%m-%d"),
        pl.col("amount").cast(pl.Float64),
    )
    .unique(subset=["order_id"])
)

out_path = "s3://lakehouse-data/silver/orders/dt=2026-12-13/orders.parquet"
# Untuk lokal/MinIO dengan storage_options:
df.write_parquet("data/silver_orders.parquet", compression="zstd")
print(f"Parquet tersimpan ({df.height} baris) dengan kompresi ZSTD.")`,
        expectedOutput: `Parquet tersimpan (10000 baris) dengan kompresi ZSTD dan tipe kolom eksplisit`,
      },
      {
        id: 'm11-ex3',
        number: 'Latihan 03',
        title: 'Membuat Tabel Analitik Iceberg / Lakehouse dengan Hidden Partitioning',
        difficulty: 'Lanjut',
        estimatedHours: '2.5 jam',
        language: 'sql',
        objective:
          'Mendefinisikan tabel analitik berstandar Apache Iceberg dengan partisi bulanan otomatis dan mendukung operasi ACID serta Time Travel.',
        instructions: [
          'Buat tabel Iceberg fact_sales yang dipartisi menggunakan transformasi months(order_ts).',
          'Sisipkan data dan periksa riwayat snapshot tabel untuk mendemonstrasikan Time Travel.',
        ],
        starterCode: `-- Tulis Spark SQL DDL untuk tabel Apache Iceberg dengan partisi months(order_ts)`,
        solutionCode: `CREATE TABLE IF NOT EXISTS lakehouse.gold.fact_sales (
    order_id STRING,
    customer_id STRING,
    category STRING,
    net_amount DECIMAL(14, 2),
    order_ts TIMESTAMP
)
USING iceberg
PARTITIONED BY (months(order_ts), category);

INSERT INTO lakehouse.gold.fact_sales VALUES
('ORD-01', 'C-10', 'Elektronik', 4500000.00, TIMESTAMP '2026-12-01 09:30:00'),
('ORD-02', 'C-11', 'Ritel', 250000.00, TIMESTAMP '2026-12-02 14:15:00');

-- Inspeksi metadata snapshot & data catalog Iceberg
SELECT snapshot_id, committed_at, operation FROM lakehouse.gold.fact_sales.snapshots;`,
        expectedOutput: `Tabel Iceberg terbuat dengan hidden partitioning bulanan & snapshot_id tercatat`,
      },
      {
        id: 'm11-ex4',
        number: 'Latihan 04',
        title: 'Membangun Transformasi Data Mart dengan dbt & Schema Tests',
        difficulty: 'Menengah',
        estimatedHours: '3 jam',
        language: 'sql',
        objective:
          'Menyusun model SQL dbt bertingkat (staging -> mart) lengkap dengan konfigurasi schema.yml untuk pengujian kualitas data otomatis.',
        instructions: [
          'Buat model mart_monthly_revenue.sql menggunakan fungsi {{ ref("stg_orders") }}.',
          'Tambahkan pengujian unique dan not_null di schema.yml dan jalankan dbt build.',
        ],
        starterCode: `-- Simpan di models/marts/mart_monthly_revenue.sql
-- TODO: Referensikan stg_orders dengan {{ ref(...) }} dan hitung total pendapatan per bulan & kategori`,
        solutionCode: `-- models/marts/mart_monthly_revenue.sql
{{ config(materialized='table') }}

WITH orders AS (
    SELECT * FROM {{ ref('stg_orders') }}
    WHERE status = 'COMPLETED'
)
SELECT
    DATE_TRUNC('month', order_date)::DATE AS sales_month,
    category,
    COUNT(DISTINCT order_id) AS total_orders,
    SUM(net_amount) AS total_revenue
FROM orders
GROUP BY 1, 2;

-- Jalankan di terminal:
-- dbt run --select mart_monthly_revenue
-- dbt test --select mart_monthly_revenue
-- dbt docs generate && dbt docs serve`,
        expectedOutput: `Completed successfully | 1 model materialized & all dbt schema tests passed`,
      },
      {
        id: 'm11-ex5',
        number: 'Latihan 05',
        title: 'Membuat Pipeline Deployment CI/CD untuk Proyek dbt & Python',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'bash',
        objective:
          'Mengotomatisasi pengecekan gaya kode (sqlfluff/ruff), unit test, dan deployment dbt ke staging/production melalui GitHub Actions.',
        instructions: [
          'Buat workflow CI yang memvalidasi SQL dbt dan skrip Python setiap kali Pull Request dibuka.',
          'Tambahkan tahap deploy otomatis hanya ketika branch main menerima merge.',
        ],
        starterCode: `# Buat .github/workflows/deploy_lakehouse.yml untuk test & deploy dbt`,
        solutionCode: `name: Lakehouse & dbt CI/CD
on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  validate-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install dbt-postgres ruff pytest
      - run: ruff check .
      - run: pytest -v
      - run: dbt parse --profiles-dir ./dbt_profiles

  deploy-production:
    needs: validate-and-test
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: echo "Menjalankan dbt build --target prod dengan kredensial terenkripsi secrets..."`,
        expectedOutput: `CI checks passed on PR -> deploy-production berjalan otomatis saat merge ke main`,
      },
    ],
    miniProject: {
      title: 'Cloud Lakehouse & dbt Analytics Platform',
      subtitle: 'Output Bulan 11 — Arsitektur Medallion S3/Iceberg, Data Marts dbt, Governance & CI/CD',
      description:
        'Membangun fondasi Cloud Data Lakehouse berarsitektur Bronze–Silver–Gold di atas S3/MinIO: file mentah dikonversi ke Parquet/Apache Iceberg, dimodelkan menjadi Data Marts melalui dbt Core lengkap dengan Data Lineage & pengujian kualitas, dilindungi kontrol akses berbasis peran, dan di-deploy otomatis lewat GitHub Actions.',
      architectureSteps: [
        '1. Cloud Object Storage Lake: Zona Bronze/Silver/Gold di S3 atau MinIO terpartisi tanggal.',
        '2. Open Table Format (Iceberg/Parquet): Penyimpanan kolumnar efisien dengan metadata snapshot.',
        '3. dbt Core Marts & Lineage: Transformasi SQL modular, data catalog docs, dan test otomatis.',
        '4. Security & CI/CD: Prinsip least-privilege IAM, masking kolom sensitif, serta auto-deploy CI/CD.',
      ],
      folderStructure: `cloud-lakehouse-dbt/
├── .github/workflows/deploy_lakehouse.yml
├── ingestion/{upload_bronze.py,silver_parquet.py}
├── dbt_warehouse/
│   ├── dbt_project.yml
│   └── models/{staging,marts}/
├── governance/{catalog_metadata.yaml,rbac_policies.sql}
└── docker-compose.yml`,
      acceptanceCriteria: [
        'Seluruh data mart diuji otomatis melalui dbt test tanpa kegagalan constraint.',
        'Grafik Data Lineage di dbt docs memetakan alur jelas dari sumber hingga tabel analitik.',
        'Pipeline CI/CD memblokir merge jika terdapat error sintaks SQL atau Python.',
      ],
      referenceFilename: 'rbac_policies.sql',
      referenceCode: `-- Contoh Access Control & Data Governance di Data Warehouse
CREATE ROLE role_data_engineer;
CREATE ROLE role_bi_analyst;

GRANT USAGE ON SCHEMA marts TO role_bi_analyst;
GRANT SELECT ON ALL TABLES IN SCHEMA marts TO role_bi_analyst;

-- Analyst hanya boleh melihat view yang PII-nya sudah disamarkan
CREATE OR REPLACE VIEW marts.v_customers_safe AS
SELECT
    customer_id,
    CONCAT(LEFT(full_name, 1), '***') AS masked_name,
    city,
    segment
FROM silver.dim_customers;

GRANT SELECT ON marts.v_customers_safe TO role_bi_analyst;
REVOKE SELECT ON silver.dim_customers FROM role_bi_analyst;`,
    },
  },
  {
    month: 12,
    phaseId: 'fase-5',
    title: 'Production Engineering dan Capstone',
    focusStack: ['System Design', 'Fault Tolerance & Consistency', 'Observability & Logging', 'Testing & Tuning', 'Disaster Recovery', 'Capstone End-to-End'],
    hoursTotal: 90,
    summary:
      'Menyatukan seluruh keahlian selama 11 bulan untuk membangun sistem skala produksi yang tangguh: System Design, fundamental sistem terdistribusi, Fault Tolerance & Data Consistency, Monitoring/Observability & Structured Logging, Testing, Performance Tuning, Disaster Recovery & Backup, Dokumentasi arsitektur, Deployment, hingga Capstone Big Data Platform lengkap dari sumber data sampai hasil analisis pengguna.',
    topics: [
      {
        week: 'Minggu 1',
        title: 'System Design, Distributed Fundamentals, Fault Tolerance & Consistency',
        details: [
          'Merancang arsitektur Big Data end-to-end berdasarkan estimasi throughput, latensi SLA, dan biaya.',
          'Memahami trade-off sistem terdistribusi (CAP theorem, replication, partitioning) serta pola Fault Tolerance (circuit breaker, dead-letter queue).',
          'Menjamin Data Consistency (exactly-once vs at-least-once + idempotent sink, ACID transactions).',
        ],
      },
      {
        week: 'Minggu 2',
        title: 'Monitoring, Observability, Structured Logging & Automated Testing',
        details: [
          'Menerapkan Structured JSON Logging dan metrik observability (freshness, volume drift, pipeline latency).',
          'Piranti testing lengkap: Unit test PySpark/Python (pytest), integration test Docker, dan data contract testing.',
        ],
      },
      {
        week: 'Minggu 3',
        title: 'Performance Tuning, Disaster Recovery, Backup & Deployment',
        details: [
          'Performance tuning menyeluruh: mengatasi Spark data skew, file compaction, indexing PostgreSQL, dan query plan analysis.',
          'Menyusun Runbook Disaster Recovery (RTO/RPO), strategi backup terotomasi lintas zona, dan deployment Docker/Cloud.',
        ],
      },
      {
        week: 'Minggu 4',
        title: 'Documentation & Eksekusi Capstone Platform Big Data End-to-End',
        details: [
          'Menulis dokumentasi arsitektur profesional (ADR, diagram alur data, panduan runbook operasional).',
          'Menyelesaikan platform Big Data terpadu dari sumber data (API & Kafka stream) hingga laporan analisis siap pakai pengguna.',
        ],
      },
    ],
    exercises: [
      {
        id: 'm12-ex1',
        number: 'Latihan 01',
        title: 'System Design & Capacity Planning Platform 100 Juta Event/Hari',
        difficulty: 'Lanjut',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menghitung kebutuhan throughput (events/detik), kapasitas storage tahunan Parquet, jumlah partisi Kafka, serta ukuran executor Spark.',
        instructions: [
          'Hitung average & peak throughput (asumsi rasio lonjakan puncak 3x).',
          'Estimasikan pertumbuhan storage mentah JSON vs Parquet terkompresi ZSTD selama 1 tahun.',
        ],
        starterCode: `# TODO: Buat kalkulator sizing System Design untuk 100 juta event/hari`,
        solutionCode: `event_per_hari = 100_000_000
rata_json_bytes = 512
rasio_kompresi = 4.5

eps_avg = event_per_hari / 86_400
eps_peak = eps_avg * 3
raw_gb_hari = (event_per_hari * rata_json_bytes) / (1024 ** 3)
parquet_tb_tahun = (raw_gb_hari / rasio_kompresi) * 365 / 1024
rekomendasi_partisi_kafka = max(12, int(eps_peak // 500) + 1)

print(f"Throughput rata-rata     : {eps_avg:,.1f} events/detik")
print(f"Throughput puncak (3x)   : {eps_peak:,.1f} events/detik")
print(f"Raw JSON harian          : {raw_gb_hari:,.2f} GB/hari")
print(f"Parquet terkompresi/thn  : {parquet_tb_tahun:,.2f} TB/tahun")
print(f"Minimal partisi Kafka    : {rekomendasi_partisi_kafka} partisi")`,
        expectedOutput: `Throughput rata-rata: 1,157.4 events/detik | Puncak: 3,472.2 events/detik | Parquet: 3.78 TB/tahun`,
      },
      {
        id: 'm12-ex2',
        number: 'Latihan 02',
        title: 'Structured Logging, Observability & Dead Letter Queue',
        difficulty: 'Lanjut',
        estimatedHours: '2.5 jam',
        language: 'python',
        objective:
          'Menerapkan logging JSON terstruktur untuk observability dan memisahkan record rusak ke Dead Letter Queue (DLQ) agar pipeline tetap fault-tolerant.',
        instructions: [
          'Catat setiap run pipeline dalam format JSON (timestamp, pipeline_name, duration_ms, rows_ok, rows_dlq).',
          'Arahkan record yang gagal validasi ke file/tabel quarantine tanpa menghentikan pemrosesan record valid.',
        ],
        starterCode: `import json
# TODO: Proses batch event dengan pemisahan valid vs DLQ dan cetak structured JSON log`,
        solutionCode: `from datetime import datetime, timezone
import json
import time

def process_fault_tolerant(events: list[dict]) -> tuple[list[dict], list[dict]]:
    t0 = time.perf_counter()
    valid, dlq = [], []
    for ev in events:
        if isinstance(ev.get("amount"), (int, float)) and ev["amount"] > 0 and ev.get("id"):
            valid.append(ev)
        else:
            dlq.append({"raw": ev, "reason": "invalid_amount_or_id"})

    log_entry = {
        "ts": datetime.now(timezone.utc).isoformat(),
        "pipeline": "orders_ingest",
        "status": "PARTIAL_SUCCESS" if dlq else "SUCCESS",
        "rows_valid": len(valid),
        "rows_dlq": len(dlq),
        "duration_ms": round((time.perf_counter() - t0) * 1000, 2),
    }
    print(json.dumps(log_entry))
    return valid, dlq

if __name__ == "__main__":
    process_fault_tolerant([{"id": "A1", "amount": 50000}, {"id": "", "amount": -10}])`,
        expectedOutput: `{"ts": "...", "pipeline": "orders_ingest", "status": "PARTIAL_SUCCESS", "rows_valid": 1, "rows_dlq": 1, ...}`,
      },
      {
        id: 'm12-ex3',
        number: 'Latihan 03',
        title: 'Testing End-to-End Pipeline & Performance Tuning Salting Skew',
        difficulty: 'Lanjut',
        estimatedHours: '3 jam',
        language: 'python',
        objective:
          'Menulis unit test PySpark dengan pytest untuk menjamin konsistensi hasil transformasi sekaligus mempraktikkan teknik salting untuk mengatasi data skew.',
        instructions: [
          'Buat fungsi transformasi murni yang dapat diuji dengan DataFrame kecil di pytest.',
          'Tambahkan teknik key salting untuk memecah key yang sangat timpang sebelum melakukan groupBy/join.',
        ],
        starterCode: `import pytest
from pyspark.sql import functions as F

# TODO: Tulis fungsi transformasi agregasi dan uji konsistensi outputnya dengan pytest`,
        solutionCode: `from pyspark.sql import DataFrame, SparkSession
from pyspark.sql import functions as F

def aggregate_with_salting(df: DataFrame, salt_buckets: int = 4) -> DataFrame:
    salted = df.withColumn("salted_key", F.concat_ws("_", F.col("city"), (F.rand() * salt_buckets).cast("int")))
    partial = salted.groupBy("city", "salted_key").agg(F.sum("amount").alias("partial_sum"))
    return partial.groupBy("city").agg(F.sum("partial_sum").alias("total_amount"))

def test_aggregate_consistency() -> None:
    spark = SparkSession.builder.master("local[2]").appName("TestSkew").getOrCreate()
    df = spark.createDataFrame([("Jakarta", 100.0), ("Jakarta", 250.0), ("Bandung", 150.0)], ["city", "amount"])
    res = {r["city"]: r["total_amount"] for r in aggregate_with_salting(df).collect()}
    assert res["Jakarta"] == 350.0
    assert res["Bandung"] == 150.0
    spark.stop()`,
        expectedOutput: `1 passed in pytest | Hasil agregasi salting 100% konsisten dengan agregasi langsung`,
      },
      {
        id: 'm12-ex4',
        number: 'Latihan 04',
        title: 'Skrip Backup, Verifikasi Checksum & Disaster Recovery Drill',
        difficulty: 'Menengah',
        estimatedHours: '2.5 jam',
        language: 'bash',
        objective:
          'Menyiapkan prosedur Disaster Recovery yang mem-backup database & metadata lakehouse, memverifikasi checksum SHA-256, dan menguji restore otomatis.',
        instructions: [
          'Buat dump terkompresi database warehouse beserta file checksum .sha256.',
          'Lakukan simulasi restore ke database uji (sandbox_restore) untuk memastikan backup benar-benar bisa dipulihkan.',
        ],
        starterCode: `#!/usr/bin/env bash
set -euo pipefail
# TODO: Backup PostgreSQL, buat sha256sum, dan uji restore ke database sementara`,
        solutionCode: `#!/usr/bin/env bash
set -euo pipefail

BACKUP_FILE="/tmp/dwh_backup_$(date +%Y%m%d).dump"
pg_dump -Fc -h localhost -U de_admin -d sales_dwh > "$BACKUP_FILE"
sha256sum "$BACKUP_FILE" > "$BACKUP_FILE.sha256"
sha256sum -c "$BACKUP_FILE.sha256"

# Uji Disaster Recovery ke database sandbox sementara
createdb -h localhost -U de_admin dwh_dr_verify || true
pg_restore -h localhost -U de_admin -d dwh_dr_verify --clean --if-exists "$BACKUP_FILE"
psql -h localhost -U de_admin -d dwh_dr_verify -c "SELECT COUNT(*) AS restored_rows FROM marts.mart_monthly_revenue;"`,
        expectedOutput: `Checksum OK | Database dwh_dr_verify terpulihkan penuh dan mengembalikan jumlah baris yang identik`,
      },
    ],
    miniProject: {
      title: 'Capstone: End-to-End Big Data Platform (Sumber Data hingga Analisis Pengguna)',
      subtitle: 'Output Bulan 12 — Platform Big Data Skala Produksi Lengkap dengan Observability & Recovery',
      description:
        'Proyek puncak selama 12 bulan: membangun satu platform Big Data utuh mulai dari sumber data nyata (REST API batch + aliran transaksi Kafka real-time), diproses melalui Airflow + PySpark + Hadoop/Lakehouse (Bronze–Silver–Gold Iceberg/Parquet), dimodelkan dengan dbt & dianalisis statistik di R/Quarto, hingga menghasilkan dashboard/laporan analisis siap pakai bagi pengguna akhir—dilengkapi testing, monitoring logging, backup DR, dan dokumentasi deployment satu perintah.',
      architectureSteps: [
        '1. Multi-Source Ingestion: Batch REST API (Airflow) + Real-Time Event Stream (Kafka) dengan Dead Letter Queue.',
        '2. Distributed Lakehouse Processing: PySpark memproses zona Bronze -> Silver (Parquet/Iceberg) dengan tuning & partisi optimal.',
        '3. Warehouse & Analytics Consumption: dbt menyusun Data Marts teruji, sementara Python & R/Quarto menyajikan laporan analitik & metrik bisnis siap pakai pengguna.',
        '4. Production Hardening: Structured JSON logging, pytest + dbt test CI/CD, backup DR otomatis, serta README & Architecture Decision Records.',
      ],
      folderStructure: `bigdata-capstone-platform/
├── .github/workflows/ci_cd.yml
├── docker-compose.yml
├── docs/{architecture.md,disaster_recovery_runbook.md}
├── ingestion/{api_batch.py,kafka_producer.py}
├── airflow/dags/master_orchestrator_dag.py
├── spark_jobs/{stream_processor.py,lakehouse_etl.py}
├── dbt_warehouse/models/{staging,marts}/
├── analytics/{r_executive_report.qmd,user_analytics_app.py}
├── ops/{backup_and_verify.sh,observability.py}
├── tests/
└── README.md`,
      acceptanceCriteria: [
        'Seluruh alur dari sumber data mentah hingga hasil analisis yang dapat dipakai pengguna berjalan end-to-end dengan satu perintah deployment.',
        'Memiliki unit test, data quality checks (dbt test & DLQ), serta structured logging untuk memantau kesehatan pipeline.',
        'Dilengkapi skrip backup + verifikasi restore DR dan dokumentasi arsitektur lengkap di repositori GitHub.',
      ],
      referenceFilename: 'observability_and_runbook.py',
      referenceCode: `from datetime import datetime, timezone
import json
import logging
import time
from typing import Callable, TypeVar

T = TypeVar("T")

class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "service": "capstone-bigdata-platform",
            "message": record.getMessage(),
        }
        return json.dumps(payload)

def get_logger(name: str) -> logging.Logger:
    logger = logging.getLogger(name)
    if not logger.handlers:
        handler = logging.StreamHandler()
        handler.setFormatter(JsonFormatter())
        logger.addHandler(handler)
        logger.setLevel(logging.INFO)
    return logger

def run_monitored_stage(stage_name: str, fn: Callable[[], T]) -> T:
    log = get_logger(stage_name)
    t0 = time.perf_counter()
    log.info(f"stage={stage_name} event=START")
    try:
        result = fn()
        ms = round((time.perf_counter() - t0) * 1000, 2)
        log.info(f"stage={stage_name} event=SUCCESS duration_ms={ms}")
        return result
    except Exception as exc:
        ms = round((time.perf_counter() - t0) * 1000, 2)
        log.error(f"stage={stage_name} event=FAILED duration_ms={ms} error={exc}")
        raise`,
    },
  },
];
