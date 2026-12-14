export interface CompetencyStandard {
  id: string;
  competency: string;
  targetStandard: string;
  phaseLabel: string;
  verificationProof: string;
}

export interface PhaseGraduationGate {
  phaseId: 'fase-1' | 'fase-2' | 'fase-3' | 'fase-4' | 'fase-5';
  phaseCode: string;
  phaseTitle: string;
  monthsRange: string;
  gateRule: string;
  requiredMonths: number[];
  checklist: string[];
}

export interface PortfolioCriterion {
  id: string;
  title: string;
  detail: string;
}

export interface OfficialDocResource {
  id: string;
  name: string;
  category: 'Bahasa & Analisis' | 'Database & Modeling' | 'Big Data & Streaming' | 'Infrastruktur & Cloud';
  url: string;
  focusNote: string;
}

export const PHASE_GATES: PhaseGraduationGate[] = [
  {
    phaseId: 'fase-1',
    phaseCode: 'Fase I',
    phaseTitle: 'Fondasi Data Engineering',
    monthsRange: 'Bulan 1–3',
    gateRule: 'Lulus jika mampu membangun ETL Python teruji (pytest) dari REST API ke skema Star Schema PostgreSQL terindeks tanpa error manual.',
    requiredMonths: [1, 2, 3],
    checklist: [
      'Menyelesaikan Python Data Processor dengan validasi baris & laporan otomatis.',
      'Menjalankan pipeline ETL REST API -> Parquet -> PostgreSQL dengan type hints dan pytest.',
      'Merancang Sales Data Warehouse (Star Schema) dan membuktikan speedup query via EXPLAIN ANALYZE.',
    ],
  },
  {
    phaseId: 'fase-2',
    phaseCode: 'Fase II',
    phaseTitle: 'Analisis Data dan Statistik',
    monthsRange: 'Bulan 4–5',
    gateRule: 'Lulus jika mampu menghasilkan laporan statistik reproducible lintas Python dan R (Quarto/ggplot2) lengkap dengan uji hipotesis dan deteksi anomali.',
    requiredMonths: [4, 5],
    checklist: [
      'Membersihkan & menggabungkan dataset di R Tidyverse serta mencocokkan hasil agregasi dengan Python Pandas.',
      'Menjalankan uji hipotesis (t-test/Chi-Square), analisis tren regresi, serta deteksi outlier IQR/MAD.',
      'Menerbitkan laporan HTML/PDF Quarto dari pipeline data quality profiling.',
    ],
  },
  {
    phaseId: 'fase-3',
    phaseCode: 'Fase III',
    phaseTitle: 'Big Data Infrastructure',
    monthsRange: 'Bulan 6–8',
    gateRule: 'Lulus jika mampu mengoperasikan stack Linux/Docker Compose portabel, memproses log di HDFS/Hive, dan mengoptimalkan job PySpark.',
    requiredMonths: [6, 7, 8],
    checklist: [
      'Menjalankan platform data multi-container (PostgreSQL + ETL Python + backup Bash) via docker compose up.',
      'Mengunggah file ke HDFS, mengeksekusi MapReduce di YARN, dan menjalankan query tabel Hive Parquet.',
      'Mengoptimalkan pemrosesan jutaan baris di PySpark (Broadcast Join, Partitioning, Caching).',
    ],
  },
  {
    phaseId: 'fase-4',
    phaseCode: 'Fase IV',
    phaseTitle: 'Advanced Data Engineering',
    monthsRange: 'Bulan 9–10',
    gateRule: 'Lulus jika mampu mengorkestrasi pipeline harian idempoten di Airflow beserta alerting kegagalan dan memproses stream Kafka real-time ke database.',
    requiredMonths: [9, 10],
    checklist: [
      'Membangun DAG Airflow terjadwal dengan incremental/CDC load, validasi data, Spark job, dan notifikasi gagal.',
      'Mengimplementasikan Kafka Producer & Consumer Group dengan manual offset commit.',
      'Memproses event stream di Spark Structured Streaming menggunakan Event Time & Watermark ke PostgreSQL.',
    ],
  },
  {
    phaseId: 'fase-5',
    phaseCode: 'Fase V',
    phaseTitle: 'Professional Engineering',
    monthsRange: 'Bulan 11–12',
    gateRule: 'Lulus jika berhasil mendeploy satu Platform Big Data end-to-end dari sumber data hingga hasil analisis pengguna lengkap dengan CI/CD, observability, dan DR.',
    requiredMonths: [11, 12],
    checklist: [
      'Membangun Data Lakehouse (Bronze–Silver–Gold Parquet/Iceberg), model dbt teruji, dan akses kontrol RBAC/IAM.',
      'Menyediakan structured JSON logging, automated testing (pytest + dbt test), serta CI/CD GitHub Actions.',
      'Mendemonstrasikan Capstone Platform Big Data utuh dari sumber hingga analisis pengguna + skrip backup/restore DR.',
    ],
  },
];

export const COMPETENCY_STANDARDS: CompetencyStandard[] = [
  {
    id: 'comp-python',
    competency: 'Python',
    targetStandard: 'Membuat ETL modular, teruji, dan terdokumentasi',
    phaseLabel: 'Fase I (Bulan 1–2)',
    verificationProof: 'Paket Python dengan type hints, logging, pytest lulus, dan docstrings jelas.',
  },
  {
    id: 'comp-sql',
    competency: 'SQL',
    targetStandard: 'Query kompleks dan optimasi',
    phaseLabel: 'Fase I (Bulan 3)',
    verificationProof: 'CTE, Window Functions, Star Schema, serta optimasi index terukur via EXPLAIN ANALYZE.',
  },
  {
    id: 'comp-r',
    competency: 'R',
    targetStandard: 'Analisis statistik dan visualisasi',
    phaseLabel: 'Fase II (Bulan 4–5)',
    verificationProof: 'Pipeline Tidyverse/ggplot2 & uji hipotesis terbit via Quarto HTML/PDF.',
  },
  {
    id: 'comp-linux',
    competency: 'Linux',
    targetStandard: 'Administrasi dasar dan scripting',
    phaseLabel: 'Fase III (Bulan 6)',
    verificationProof: 'Skrip Bash idempoten (set -euo pipefail), permissions, proses, dan SSH key.',
  },
  {
    id: 'comp-docker',
    competency: 'Docker',
    targetStandard: 'Containerization dan Compose',
    phaseLabel: 'Fase III (Bulan 6)',
    verificationProof: 'Dockerfile non-root ramping dan orkestrasi multi-container dengan healthcheck & volume.',
  },
  {
    id: 'comp-hadoop',
    competency: 'Hadoop',
    targetStandard: 'HDFS, YARN, MapReduce, Hive',
    phaseLabel: 'Fase III (Bulan 7)',
    verificationProof: 'Operasi HDFS, job streaming MapReduce di YARN, dan External Table Parquet di Hive.',
  },
  {
    id: 'comp-spark',
    competency: 'Spark',
    targetStandard: 'Pemrosesan DataFrame terdistribusi',
    phaseLabel: 'Fase III (Bulan 8)',
    verificationProof: 'Skema StructType eksplisit, Broadcast Join, partitioning, dan benchmark caching.',
  },
  {
    id: 'comp-kafka',
    competency: 'Kafka',
    targetStandard: 'Producer, consumer, streaming',
    phaseLabel: 'Fase IV (Bulan 10)',
    verificationProof: 'Producer acks=all, Consumer Group manual commit, dan Spark Structured Streaming watermark.',
  },
  {
    id: 'comp-airflow',
    competency: 'Airflow',
    targetStandard: 'DAG, scheduling, retry, monitoring',
    phaseLabel: 'Fase IV (Bulan 9)',
    verificationProof: 'DAG idempoten terjadwal dengan retries, integrasi Spark, dan webhook alert gagal.',
  },
  {
    id: 'comp-dwh',
    competency: 'Data Warehouse',
    targetStandard: 'Modeling dan ELT',
    phaseLabel: 'Fase V (Bulan 11)',
    verificationProof: 'Model dbt staging->marts, schema tests, data lineage, dan konsep Apache Iceberg.',
  },
  {
    id: 'comp-cloud',
    competency: 'Cloud',
    targetStandard: 'Object storage, IAM, deployment',
    phaseLabel: 'Fase V (Bulan 11)',
    verificationProof: 'Bucket Bronze/Silver/Gold (S3/MinIO), access control RBAC/IAM, dan CI/CD pipeline.',
  },
  {
    id: 'comp-prod',
    competency: 'Production',
    targetStandard: 'Testing, observability, recovery',
    phaseLabel: 'Fase V (Bulan 12)',
    verificationProof: 'Structured logging, Dead Letter Queue, benchmark tuning, dan uji restore backup DR.',
  },
];

export const PORTFOLIO_CRITERIA: PortfolioCriterion[] = [
  {
    id: 'pf-1',
    title: 'Minimal 4 proyek yang selesai',
    detail: 'Pilih minimal 4 proyek portofolio utama lintas fase (mis. ETL PostgreSQL, PySpark Analytics, Automated Airflow/Kafka, dan Capstone End-to-End).',
  },
  {
    id: 'pf-2',
    title: 'Semua kode berada di GitHub',
    detail: 'Repositori rapi dengan riwayat commit bermakna, .gitignore bersih (tanpa kredensial/data besar mentah), dan struktur folder modular.',
  },
  {
    id: 'pf-3',
    title: 'Memiliki dokumentasi instalasi',
    detail: 'README.md memuat prasyarat, variabel lingkungan (.env.example), dan langkah menjalankan proyek dari nol (ideal via satu perintah Docker Compose).',
  },
  {
    id: 'pf-4',
    title: 'Memiliki diagram arsitektur',
    detail: 'Menjelaskan alur data dari sumber -> ingestion -> storage -> transformasi -> konsumsi pengguna secara visual dan jelas.',
  },
  {
    id: 'pf-5',
    title: 'Memiliki automated testing',
    detail: 'Menyertakan unit/integration test (pytest, dbt test) yang bisa dijalankan otomatis secara lokal maupun di GitHub Actions CI.',
  },
  {
    id: 'pf-6',
    title: 'Memiliki contoh dataset dan output',
    detail: 'Menyediakan sampel input anonim/sintetis beserta contoh tabel output, file Parquet, atau laporan hasil agar perekrut mudah memverifikasi.',
  },
  {
    id: 'pf-7',
    title: 'Bisa menjelaskan alasan pemilihan teknologi',
    detail: 'Mampu memaparkan trade-off arsitektur (mis. mengapa Parquet dibanding CSV, mengapa Airflow + Spark, atau mengapa Kafka untuk event real-time).',
  },
  {
    id: 'pf-8',
    title: 'Bisa mendemonstrasikan pipeline dari awal sampai akhir',
    detail: 'Siap melakukan live demo menjalankan pipeline dari ekstraksi sumber mentah hingga muncul di dashboard/laporan analisis pengguna.',
  },
];

export const OFFICIAL_DOC_RESOURCES: OfficialDocResource[] = [
  {
    id: 'doc-python',
    name: 'Python 3 Official Documentation',
    category: 'Bahasa & Analisis',
    url: 'https://docs.python.org/3/',
    focusNote: 'Referensi primer sintaks, standard library (csv, json, pathlib, logging), dan typing.',
  },
  {
    id: 'doc-pandas-polars',
    name: 'Pandas & Polars User Guide',
    category: 'Bahasa & Analisis',
    url: 'https://docs.pola.rs/',
    focusNote: 'Dokumentasi resmi lazy/eager DataFrame modern, memori efisien, dan Parquet I/O.',
  },
  {
    id: 'doc-r-tidyverse',
    name: 'R Project, Tidyverse & Quarto Docs',
    category: 'Bahasa & Analisis',
    url: 'https://www.tidyverse.org/packages/',
    focusNote: 'Referensi resmi dplyr, tidyr, readr, ggplot2, serta penerbitan laporan reproducible Quarto.',
  },
  {
    id: 'doc-postgres',
    name: 'PostgreSQL Official Documentation',
    category: 'Database & Modeling',
    url: 'https://www.postgresql.org/docs/',
    focusNote: 'Panduan lengkap DDL/DML, Window Functions, Indexing, Transactions, dan EXPLAIN ANALYZE.',
  },
  {
    id: 'doc-dbt',
    name: 'dbt Developer Hub (dbt Core)',
    category: 'Database & Modeling',
    url: 'https://docs.getdbt.com/',
    focusNote: 'Standar resmi data modeling ELT, ref()/source(), incremental models, testing, dan lineage.',
  },
  {
    id: 'doc-iceberg',
    name: 'Apache Iceberg Documentation',
    category: 'Database & Modeling',
    url: 'https://iceberg.apache.org/docs/latest/',
    focusNote: 'Spesifikasi resmi open table format Lakehouse, hidden partitioning, dan time travel.',
  },
  {
    id: 'doc-hadoop',
    name: 'Apache Hadoop & Hive Docs',
    category: 'Big Data & Streaming',
    url: 'https://hadoop.apache.org/docs/stable/',
    focusNote: 'Arsitektur resmi HDFS NameNode/DataNode, YARN ResourceManager, dan MapReduce.',
  },
  {
    id: 'doc-spark',
    name: 'Apache Spark & PySpark API Docs',
    category: 'Big Data & Streaming',
    url: 'https://spark.apache.org/docs/latest/api/python/',
    focusNote: 'Referensi resmi SparkSession, DataFrame API, Spark SQL, AQE, dan Structured Streaming.',
  },
  {
    id: 'doc-kafka',
    name: 'Apache Kafka Documentation',
    category: 'Big Data & Streaming',
    url: 'https://kafka.apache.org/documentation/',
    focusNote: 'Panduan resmi Broker, Topic/Partition, Consumer Groups, offset semantics, dan konfigurasi produksi.',
  },
  {
    id: 'doc-airflow',
    name: 'Apache Airflow Documentation',
    category: 'Big Data & Streaming',
    url: 'https://airflow.apache.org/docs/',
    focusNote: 'Referensi resmi DAG TaskFlow API, scheduling, retries, SLA, dan alerting callbacks.',
  },
  {
    id: 'doc-docker',
    name: 'Docker & Docker Compose Docs',
    category: 'Infrastruktur & Cloud',
    url: 'https://docs.docker.com/',
    focusNote: 'Panduan resmi Dockerfile best practices, Compose networking, volumes, dan resource limits.',
  },
  {
    id: 'doc-cloud-iac',
    name: 'AWS Docs, Terraform & GitHub Actions',
    category: 'Infrastruktur & Cloud',
    url: 'https://docs.aws.amazon.com/',
    focusNote: 'Referensi resmi S3 Object Storage, IAM least-privilege policies, dan dokumentasi cloud provider.',
  },
];
