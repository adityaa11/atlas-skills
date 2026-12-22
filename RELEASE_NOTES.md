# Atlas Skills — V.A.2.0.0

Release notes ini mencakup seluruh perubahan di branch `worker1` terhadap
`main` pada commit dasar `734c595`. Daftar commit di bawah mencatat perubahan
yang sudah ada sebelum penetapan versi ini. Versi aplikasi berubah
dari `0.2.0` menjadi `V.A.2.0.0`. Catatan ini menjelaskan isi branch; pembuatan
tag, push, dan publikasi rilis adalah langkah terpisah.

## Perubahan untuk repo yang menggunakan `export`

### Project Context

- Format Project Context kini memiliki registry, resolver, dan spesifikasi
  versi `v1`, `v2`, serta `v3`. Format terbaru untuk dokumen baru adalah `v3`.
  Nomor **format** berbeda dari revisi **dokumen** `project-vN.md`.
- Format `v3` menyusun permintaan proyek dalam enam bagian utama: Context,
  Stakeholders and Governance, Visi Produk, Definisi Domain, Business
  Workflows, serta Success and Acceptance. Definisi objek domain dipisahkan
  dari aturan proses dan alur utama harus sampai ke hasil bisnis.
- Review interaktif memperbarui pasangan Project Context dan supporting record
  yang current untuk klarifikasi biasa. Revisi `vN` baru dibuat saat perubahan
  yang diterima mengubah batas atau tujuan proyek secara material, saat
  migrasi format, atau saat diminta secara eksplisit. Klaim, keputusan, sumber,
  dan pertanyaan terbuka tetap ditelusuri dalam supporting record.
- Referensi PRD SAFARA dan dokumen proposal struktur Project Context ditambahkan
  sebagai bahan penyusunan format. Keduanya bukan template domain wajib.

### Stack Context

- Stack Context memperoleh registry dan spesifikasi format `v1` sampai `v5`.
  Format terbaru untuk dokumen baru adalah `v5`, dengan pasangan
  `stack-vN.md` dan `supporting-stack-vN.md`.
- Pemilihan stack dimulai dari **Case Discovery Inventory** yang diturunkan
  dari aturan, alur, pengecualian, dan batas dalam Project Context. Supporting
  record mencatat pemetaan sumber ke case agar kebutuhan material yang belum
  tertangani terlihat.
- Dokumen pembaca memisahkan Stack Overview, penanganan tiap case, kandidat
  yang perlu validasi manual, perilaku lintas stack, skenario validasi, risiko,
  dan keputusan yang ditunda. Teknologi terpilih memerlukan versi atau lini
  rilis yang diteliti, pemeriksaan kompatibilitas, dan catatan advisori kritis
  yang relevan sebelum status `ready`.
- Alur penilaian memeriksa kepemilikan autentikasi secara eksplisit ketika
  proyek memiliki akun atau tindakan terlindungi; pilihan tersebut tidak
  disimpulkan hanya dari database atau platform hosting.

### Penyimpanan artifact dan alur ticket

- Dalam layout hasil `export`, `contexts/index.md` memilih satu pasangan
  Project Context dan satu pasangan Stack Context yang current. Indeks lokal
  `project/index.md` dan `stack/index.md` membantu navigasi bagian dokumen.
  Nomor berkas atau waktu perubahan tidak menentukan revisi current.
- Implementation Context dan ticket set diarahkan ke pasangan context yang
  dipilih indeks tersebut. Semua artifact mengacu pada commit kode yang tepat;
  commit artifact hanya memasukkan berkas yang dimiliki operasi itu.
- Ticket baru memperoleh locator stabil `tickets/by-id/<TICKET-ID>.md`.
  Locator menunjuk ticket efektif, ticket set, dan catatan GO, CFC, CK, serta
  HMN terbaru yang ada. Isi dan otoritas keputusan tetap berada pada artifact
  yang ditautkan.
- README menjelaskan layout artifact, setup mount, navigasi context, dan cara
  menemukan catatan ticket.

## Perubahan khusus pengujian di checkout `atlas-skills`

- Checkout ini memiliki `atlas-workflow.yaml` untuk artifact repository test;
  path lokal dan mount `.atlas` diabaikan oleh Git.
- Saat test mode aktif, setiap eksekusi skill direkam dalam dataset yang
  memiliki ID project yang sama dengan bundle `contexts/<id>/`. Project baru
  memakai ID tetap `pc-<UUID v4>`.
- `contexts/index.md` menjadi titik penemuan proyek pada **test mode**.
  Kartu katalog menemukan bundle, sedangkan `contexts/<id>/index.md` memilih
  revisi context current untuk bundle itu. Ticket, checkpoint, feedback, dan
  evidence test berada dalam bundle yang sama.

Layout multi-bundle tersebut **tidak berlaku** pada repo hasil `export`.
Release ini belum menambahkan dukungan beberapa Project Context aktif dalam
satu artifact store hasil `export`.

## Commit perubahan di `worker1` sebelum penetapan versi

| Commit | Perubahan |
| --- | --- |
| `b3fbf07` | Konfigurasi artifact store lokal untuk test dan aturan Git ignore. |
| `19b1326` | Registry/resolver format Project Context, format `v1`–`v2`, dan alur review berversi. |
| `1849c02` | Format Project Context `v3`, panduan review, dan referensi PRD SAFARA. |
| `2fbd174` | Penegasan pemilik isi bagian dan alur kerja pada format Project Context `v3`. |
| `27f5964` | Indeks current, navigasi lokal, layout artifact, dan dokumentasi README. |
| `41dca3c` | Locator ticket untuk ticket set serta catatan GO/CFC/CK/HMN. |
| `07aaf7c` | Format Stack Context `v1`–`v5`, penemuan case, pemetaan sumber, dan validasi. |
| `5af988b` | Identitas project bundle dan pemisahan artifact pada test mode. |
| `fc96e95` | Arsip laporan SkillEvaluator untuk `create-project-context`. |
| `26a39f8` | Draft release note awal; digantikan oleh catatan `V.A.2.0.0` ini. |

## Kompatibilitas dan verifikasi

- Artifact lama tidak dimigrasikan otomatis. Saat context diperbarui, periksa
  indeks current, pasangan dokumen dan supporting record, serta tautan lokal.
  Pertahankan revisi historis pada path yang sudah tercatat.
- Resolver format memilih Project Context `v3` dan Stack Context `v5`.
  Perintah `atlas-skills version` membaca nilai dari file `VERSION`.
- Laporan SkillEvaluator yang diarsipkan berstatus **incomplete**: evidence
  Tier 2 yang diwajibkan belum lengkap dan Tier 3 belum dijalankan. Laporan
  itu tidak menyatakan bahwa seluruh kualitas release sudah lulus.

Rekaman test dan launcher evaluator yang terkait berada di repository
`atlas-skills-artifacts`, bukan di branch `worker1` repository ini.
