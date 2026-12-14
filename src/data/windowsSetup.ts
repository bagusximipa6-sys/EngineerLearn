export interface SetupCommand {
  label: string;
  shell: 'PowerShell (Admin)' | 'PowerShell' | 'Ubuntu WSL2' | 'R Console';
  code: string;
  note?: string;
}

export interface SetupGuideModule {
  id: string;
  stepNumber: string;
  title: string;
  target: string;
  estimatedTime: string;
  overview: string;
  prerequisites: string[];
  commands: SetupCommand[];
  verificationCommand: string;
  expectedOutput: string;
  windowsPitfalls: {
    issue: string;
    fix: string;
  }[];
}

export const WINDOWS_11_SETUP_MODULES: SetupGuideModule[] = [
  {
    id: 'python',
    stepNumber: '01',
    title: 'Python 3.12 & Virtual Environment',
    target: 'Windows 11 Native (PowerShell)',
    estimatedTime: '20 menit',
    overview:
      'Python adalah bahasa utama Data Engineer untuk ingestion, pembersihan data, scripting otomatisasi, dan PySpark. Gunakan instalasi resmi atau winget agar PATH terdaftar bersih serta selalu isolasi proyek dengan venv.',
    prerequisites: [
      'Windows 11 64-bit terbarui',
      'Akses Windows Terminal / PowerShell',
    ],
    commands: [
      {
        label: 'Instal Python 3.12 melalui winget',
        shell: 'PowerShell',
        code: `winget install Python.Python.3.12 --scope user`,
        note: 'Jika mengunduh installer manual dari python.org, wajib centang opsi "Add python.exe to PATH".',
      },
      {
        label: 'Izinkan eksekusi skrip aktivasi venv di PowerShell',
        shell: 'PowerShell',
        code: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`,
        note: 'Menghindari error "running scripts is disabled on this system" saat menjalankan .venv\\Scripts\\Activate.ps1.',
      },
      {
        label: 'Buat struktur folder kerja & virtual environment Bulan 1',
        shell: 'PowerShell',
        code: `mkdir C:\\DataEngineering\\bulan-01-python
cd C:\\DataEngineering\\bulan-01-python
python -m venv .venv
.\\.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip`,
      },
    ],
    verificationCommand: 'python --version && pip --version',
    expectedOutput: 'Python 3.12.x | pip 24.x from ...\\.venv\\Lib\\site-packages\\pip',
    windowsPitfalls: [
      {
        issue: 'Mengetik "python" malah membuka Microsoft Store',
        fix: 'Buka Settings > Apps > Advanced app settings > App execution aliases, lalu matikan alias untuk python.exe dan python3.exe.',
      },
      {
        issue: 'Error UnicodeDecodeError saat membaca CSV di Windows',
        fix: 'Selalu tambahkan parameter encoding="utf-8" saat memanggil open() di Python karena Windows default memakai cp1252.',
      },
    ],
  },
  {
    id: 'r-lang',
    stepNumber: '02',
    title: 'Bahasa R, Rtools44 & RStudio Desktop',
    target: 'Windows 11 Native',
    estimatedTime: '25 menit',
    overview:
      'R digunakan pada Fase I & III untuk profiling statistik kualitas data, pemrosesan cepat dengan data.table, format kolumnar Apache Arrow, serta integrasi SparklyR.',
    prerequisites: [
      'Koneksi internet stabil (~350 MB unduhan)',
      'Hak akses instalasi aplikasi desktop',
    ],
    commands: [
      {
        label: 'Instal R, Rtools44, dan RStudio via winget',
        shell: 'PowerShell',
        code: `winget install RProject.R
winget install RProject.Rtools
winget install Posit.RStudio`,
        note: 'Rtools44 wajib ada di Windows 11 agar R bisa mengompilasi paket berkinerja tinggi seperti data.table atau arrow dari source.',
      },
      {
        label: 'Tambahkan R ke Windows PATH (PowerShell sesi saat ini atau User PATH)',
        shell: 'PowerShell',
        code: `$rBin = (Get-ChildItem "C:\\Program Files\\R" | Sort-Object Name -Descending | Select-Object -First 1).FullName + "\\bin\\x64"
[Environment]::SetEnvironmentVariable("Path", $env:Path + ";$rBin", "User")`,
      },
      {
        label: 'Instal paket inti Data Engineering di R Console',
        shell: 'R Console',
        code: `install.packages(c("tidyverse", "data.table", "arrow", "DBI", "RPostgres", "jsonlite"))`,
      },
    ],
    verificationCommand: 'Rscript -e "library(data.table); cat(packageVersion(\'data.table\') |> as.character())"',
    expectedOutput: '1.16.x (atau versi terbaru tanpa pesan error kompilasi)',
    windowsPitfalls: [
      {
        issue: 'Folder User Windows mengandung spasi atau karakter non-ASCII menyebabkan error library R',
        fix: 'Atur environment variable R_LIBS_USER ke folder tanpa spasi seperti C:\\R\\library.',
      },
      {
        issue: 'Gagal menginstal paket yang butuh kompilasi C/C++',
        fix: 'Pastikan versi Rtools44 cocok dengan R 4.4.x dan restart RStudio setelah instalasi Rtools.',
      },
    ],
  },
  {
    id: 'wsl2-docker',
    stepNumber: '03',
    title: 'WSL2 Ubuntu 24.04 & Docker Desktop',
    target: 'Windows Subsystem for Linux 2',
    estimatedTime: '30 menit',
    overview:
      'Ekosistem Hadoop, Spark, Kafka, dan Airflow dirancang untuk Linux. Menjalankan Hadoop langsung di Windows native sering bermasalah dengan file permission dan skrip bash. WSL2 memberi lingkungan Ubuntu asli di dalam Windows 11.',
    prerequisites: [
      'Virtualisasi CPU (VT-x / AMD-V) aktif di BIOS',
      'RAM minimal 16 GB disarankan untuk klaster lokal (8 GB minimum)',
    ],
    commands: [
      {
        label: 'Aktifkan WSL2 dan instal Ubuntu 24.04 LTS',
        shell: 'PowerShell (Admin)',
        code: `wsl --install -d Ubuntu-24.04`,
        note: 'Restart Windows 11 setelah perintah selesai, lalu buat username & password Linux saat Ubuntu terbuka pertama kali.',
      },
      {
        label: 'Batasi penggunaan RAM WSL2 agar Windows tetap responsif (.wslconfig)',
        shell: 'PowerShell',
        code: `@"
[wsl2]
memory=6GB
processors=4
swap=2GB
"@ | Out-File -FilePath "$env:USERPROFILE\\.wslconfig" -Encoding ascii`,
        note: 'Sesuaikan memory=6GB (untuk laptop RAM 16GB) atau memory=4GB (untuk RAM 8GB). Jalankan "wsl --shutdown" setelah membuat file.',
      },
      {
        label: 'Instal Docker Desktop dan aktifkan WSL2 Engine',
        shell: 'PowerShell',
        code: `winget install Docker.DockerDesktop`,
        note: 'Buka Docker Desktop > Settings > Resources > WSL Integration, lalu aktifkan Ubuntu-24.04.',
      },
    ],
    verificationCommand: 'wsl -l -v && docker --version',
    expectedOutput: 'Ubuntu-24.04   Running   2 | Docker version 27.x.x',
    windowsPitfalls: [
      {
        issue: 'Performa I/O sangat lambat saat memproses jutaan baris dari /mnt/c/...',
        fix: 'Simpan dataset besar & proyek Hadoop/Spark di dalam filesystem Linux (~/) seperti ~/projects/, bukan di /mnt/c/.',
      },
      {
        issue: 'WSL memakan habis RAM Windows setelah menjalankan Spark/Docker',
        fix: 'Pastikan file .wslconfig sudah berada di %USERPROFILE%\\.wslconfig dan lakukan wsl --shutdown untuk menerapkan batas memori.',
      },
    ],
  },
  {
    id: 'hadoop-spark',
    stepNumber: '04',
    title: 'Java JDK 11, Apache Hadoop & PySpark',
    target: 'Ubuntu 24.04 (WSL2)',
    estimatedTime: '35 menit',
    overview:
      'Instalasi Hadoop 3.3.6 dalam mode Pseudo-Distributed (NameNode, DataNode, ResourceManager, NodeManager) di dalam WSL2 Ubuntu agar perintah hdfs, yarn, Hive, dan Spark berjalan identik dengan server produksi.',
    prerequisites: [
      'Ubuntu 24.04 di WSL2 sudah berjalan (Langkah 03)',
      'Akses terminal Ubuntu WSL2',
    ],
    commands: [
      {
        label: 'Instal OpenJDK 11 dan OpenSSH Server di Ubuntu WSL2',
        shell: 'Ubuntu WSL2',
        code: `sudo apt update && sudo apt install -y openjdk-11-jdk openssh-server wget curl
ssh-keygen -t rsa -P '' -f ~/.ssh/id_rsa
cat ~/.ssh/id_rsa.pub >> ~/.ssh/authorized_keys
chmod 0600 ~/.ssh/authorized_keys
sudo service ssh start`,
      },
      {
        label: 'Unduh Apache Hadoop 3.3.6 dan konfigurasi ~/.bashrc',
        shell: 'Ubuntu WSL2',
        code: `wget https://archive.apache.org/dist/hadoop/common/hadoop-3.3.6/hadoop-3.3.6.tar.gz
tar -xzf hadoop-3.3.6.tar.gz -C ~/
mv ~/hadoop-3.3.6 ~/hadoop

cat << 'EOF' >> ~/.bashrc
export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64
export HADOOP_HOME=$HOME/hadoop
export HADOOP_CONF_DIR=$HADOOP_HOME/etc/hadoop
export PATH=$PATH:$HADOOP_HOME/bin:$HADOOP_HOME/sbin
EOF
source ~/.bashrc`,
      },
      {
        label: 'Format NameNode HDFS & instal PySpark di lingkungan Python WSL2',
        shell: 'Ubuntu WSL2',
        code: `hdfs namenode -format
start-dfs.sh
start-yarn.sh
pip3 install pyspark==3.5.3`,
        note: 'Pastikan core-site.xml (fs.defaultFS=hdfs://localhost:9000) dan hdfs-site.xml (dfs.replication=1) sudah diisi sebelum format.',
      },
    ],
    verificationCommand: 'jps && hdfs dfs -ls /',
    expectedOutput: 'NameNode, DataNode, SecondaryNameNode, ResourceManager, NodeManager aktif tanpa error',
    windowsPitfalls: [
      {
        issue: 'Error "JAVA_HOME is not set" saat menjalankan start-dfs.sh',
        fix: 'Tambahkan export JAVA_HOME=/usr/lib/jvm/java-11-openjdk-amd64 secara eksplisit di dalam file ~/hadoop/etc/hadoop/hadoop-env.sh.',
      },
      {
        issue: 'SSH localhost meminta password atau connection refused di WSL2',
        fix: 'Jalankan "sudo service ssh start" setiap kali sesi WSL2 baru dimulai dari nol.',
      },
    ],
  },
  {
    id: 'tooling',
    stepNumber: '05',
    title: 'Git, VS Code & PostgreSQL',
    target: 'Windows 11 + WSL2 Integration',
    estimatedTime: '20 menit',
    overview:
      'Lengkapi workstation dengan Git untuk dokumentasi harian Sesi 3, VS Code dengan ekstensi Remote-WSL untuk mengedit kode di Windows maupun Ubuntu secara mulus, serta PostgreSQL untuk latihan SQL relasional.',
    prerequisites: [
      'Akun GitHub aktif untuk portofolio proyek',
    ],
    commands: [
      {
        label: 'Instal Git, VS Code, dan DBeaver via winget',
        shell: 'PowerShell',
        code: `winget install Git.Git
winget install Microsoft.VisualStudioCode
winget install dbeaver.dbeaver`,
      },
      {
        label: 'Konfigurasi identitas Git & standar line-ending LF',
        shell: 'PowerShell',
        code: `git config --global user.name "Nama Anda"
git config --global user.email "email@anda.com"
git config --global core.autocrlf input
git config --global init.defaultBranch main`,
        note: 'core.autocrlf input mencegah konflik line ending CRLF Windows saat skrip dijalankan di WSL2/Docker.',
      },
      {
        label: 'Instal ekstensi wajib VS Code dari terminal',
        shell: 'PowerShell',
        code: `code --install-extension ms-python.python
code --install-extension ms-vscode-remote.remote-wsl
code --install-extension REditorSupport.r
code --install-extension mtxr.sqltools`,
      },
    ],
    verificationCommand: 'git --version && code --version',
    expectedOutput: 'git version 2.4x.x.windows.1 | 1.9x.x',
    windowsPitfalls: [
      {
        issue: 'Skrip bash yang dibuat di Windows error "$\\r: command not found" di WSL2',
        fix: 'Di VS Code kanan bawah, ubah line ending dari CRLF menjadi LF sebelum menyimpan file .sh atau konfigurasi Hadoop.',
      },
    ],
  },
];
