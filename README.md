# Workshop: AI untuk QA Engineer

Panduan lengkap untuk fasilitator workshop "Memanfaatkan AI dalam Quality Assurance". Workshop ini dirancang untuk QA Engineer yang ingin mengintegrasikan AI (ChatGPT, Claude, dll.) ke dalam workflow testing sehari-hari.

---

## Daftar Isi

- [Overview](#overview)
- [Prerequisites](#prerequisites)
- [Setup](#setup)
- [Struktur Proyek](#struktur-proyek)
- [Agenda Workshop](#agenda-workshop)
- [Panduan Per Sesi](#panduan-per-sesi)
- [Troubleshooting](#troubleshooting)
- [Lisensi](#lisensi)

---

## Overview

**Durasi:** 1 hari (8 jam, termasuk istirahat)
**Peserta:** 10-25 orang
**Level:** Intermediate (QA Engineer dengan pengalaman minimal 1 tahun)

**Tujuan Workshop:**

1. Memahami kemampuan dan keterbatasan AI untuk QA
2. Mampu menulis prompt yang efektif untuk berbagai kebutuhan QA
3. Mampu menggunakan AI untuk test planning, test case design, dan automation
4. Memahami cara review dan refine output AI agar production-ready

**Yang BUKAN tujuan workshop:**

- Menggantikan QA Engineer dengan AI
- Mempelajari AI/ML secara mendalam
- Membuat model AI sendiri

---

## Prerequisites

### Untuk Peserta

| Kebutuhan | Detail |
|-----------|--------|
| **Laptop** | Windows, macOS, atau Linux |
| **Browser** | Chrome atau Firefox (versi terbaru) |
| **Node.js** | Versi 18 atau lebih baru ([download](https://nodejs.org/)) |
| **Code Editor** | VS Code direkomendasikan |
| **Akun AI** | Minimal salah satu: ChatGPT, Claude, atau Gemini |
| **Pengalaman** | Familiar dengan konsep testing dasar (test case, bug report, test plan) |
| **Bahasa** | Pemahaman dasar TypeScript/JavaScript (untuk sesi automation) |

### Untuk Fasilitator

- Semua yang di atas, plus:
- Akun ChatGPT Plus atau Claude Pro (untuk demo fitur lanjutan)
- Proyektor atau screen sharing
- Akses internet yang stabil
- Salinan slide presentasi (folder `slides/`)

---

## Setup

### 1. Clone atau Download Proyek

```bash
git clone <repository-url>
cd Tutor
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Jalankan Materi Workshop

```bash
npm start
```

Buka browser ke `http://localhost:4000`. Anda akan melihat materi workshop (slides) untuk sesi kelas.

Untuk latihan login sample app, buka `examples/sample-app/index.html` di browser.

**Kredensial login sample app:**

| Username | Password |
|----------|----------|
| admin | admin123 |
| user1 | password1 |
| tester | test123 |

### 4. Jalankan Test Automation (Opsional)

```bash
# Playwright
npm i -D @playwright/test
npx playwright install
npx playwright test playground/automation/playground-example.spec.js

# Cypress
npx cypress open
```

### 5. Verifikasi Setup

Checklist sebelum workshop dimulai:

- [ ] `npm start` berjalan tanpa error
- [ ] Sample app bisa diakses di browser
- [ ] Login berhasil dengan kredensial di atas
- [ ] Peserta punya akses ke minimal satu AI tool (ChatGPT/Claude)

---

## Struktur Proyek

```
Tutor/
├── README.md                  # File ini
├── package.json               # Dependencies dan scripts
├── slides/                    # Materi presentasi
├── examples/
│   ├── prompts/
│   │   └── qa-prompts-collection.md   # Koleksi prompt siap pakai
│   ├── automation/
│   │   ├── playwright-example.ts      # Contoh Playwright + TypeScript
│   │   └── cypress-example.cy.js      # Contoh Cypress e-commerce
│   └── sample-app/
│       └── index.html                 # Aplikasi latihan testing
└── hands-on/                  # Template untuk hands-on exercise
```

---

## Agenda Workshop

| Waktu | Sesi | Durasi |
|-------|------|--------|
| 08:30 - 09:00 | Registrasi dan Setup | 30 menit |
| 09:00 - 09:45 | **Sesi 1:** Pengenalan AI untuk QA | 45 menit |
| 09:45 - 10:30 | **Sesi 2:** Prompt Engineering untuk QA | 45 menit |
| 10:30 - 10:45 | *Coffee Break* | 15 menit |
| 10:45 - 12:00 | **Sesi 3:** Hands-on - Test Planning & Test Case Design | 75 menit |
| 12:00 - 13:00 | *Istirahat Makan Siang* | 60 menit |
| 13:00 - 14:15 | **Sesi 4:** AI untuk Test Automation | 75 menit |
| 14:15 - 15:00 | **Sesi 5:** Hands-on - Automation dengan AI | 45 menit |
| 15:00 - 15:15 | *Coffee Break* | 15 menit |
| 15:15 - 16:00 | **Sesi 6:** Bug Analysis & Advanced Use Cases | 45 menit |
| 16:00 - 16:30 | **Sesi 7:** Bug Hunting Challenge | 30 menit |
| 16:30 - 17:00 | Wrap-up, Q&A, dan Feedback | 30 menit |

---

## Panduan Per Sesi

### Sesi 1: Pengenalan AI untuk QA (09:00 - 09:45)

**Tujuan:** Peserta memahami landscape AI tools dan relevansinya untuk QA.

**Talking Points:**

- Apa itu Generative AI dan LLM (penjelasan sederhana, bukan teknis)
- Demo singkat: minta AI menulis test case vs menulis manual
- Perbandingan tools: ChatGPT vs Claude vs Gemini untuk kebutuhan QA
- Yang bisa dan TIDAK bisa dilakukan AI (set ekspektasi yang realistis)
- Etika: jangan paste data sensitif (credentials, PII) ke AI publik

**Demo:**

1. Buka ChatGPT/Claude
2. Tunjukkan prompt sederhana: "Buatkan test case untuk fitur login"
3. Tunjukkan bagaimana prompt yang lebih detail menghasilkan output lebih baik
4. Tunjukkan keterbatasan: minta AI test aplikasi real-time (tidak bisa)

**Pertanyaan yang Sering Muncul:**

- *"Apakah AI akan menggantikan QA?"* -- Tidak. AI adalah tool yang mempercepat pekerjaan, bukan pengganti critical thinking dan domain knowledge QA.
- *"Apakah aman memasukkan kode perusahaan ke ChatGPT?"* -- Tergantung kebijakan perusahaan. Jelaskan opsi enterprise (ChatGPT Enterprise, Claude for Business) dan opsi self-hosted.

---

### Sesi 2: Prompt Engineering untuk QA (09:45 - 10:30)

**Tujuan:** Peserta mampu menulis prompt yang menghasilkan output berkualitas.

**Talking Points:**

- Anatomi prompt yang baik: role, konteks, instruksi spesifik, format output
- Teknik: zero-shot, few-shot, chain-of-thought
- Template prompt untuk kebutuhan QA (buka `examples/prompts/qa-prompts-collection.md`)
- Iterasi: jarang sekali prompt pertama menghasilkan output sempurna

**Demo:**

1. Tunjukkan prompt buruk vs prompt baik untuk task yang sama
2. Demonstrasikan iterasi: refine output step by step
3. Walk through 3-4 prompt dari koleksi prompt

**Aktivitas Peserta (10 menit):**

Minta peserta mencoba 2 prompt dari koleksi dan modifikasi sesuai proyek mereka.

**Tips Fasilitator:**

- Siapkan beberapa contoh requirement fiktif yang realistis
- Peserta sering terkejut betapa detailnya prompt harus ditulis -- tekankan bahwa "garbage in, garbage out"
- Jika ada peserta yang belum punya akun AI, pasangkan dengan peserta lain

---

### Sesi 3: Hands-on - Test Planning & Test Case Design (10:45 - 12:00)

**Tujuan:** Peserta mempraktikkan penggunaan AI untuk test planning dan test case design.

**Setup:**

1. Buka sample app (`npm start` atau buka `examples/sample-app/index.html` langsung)
2. Bagikan requirement fiktif untuk sample app (ada di `hands-on/`)

**Aktivitas (60 menit):**

1. **Test Plan (20 menit):** Peserta menggunakan AI untuk membuat test plan untuk sample app
2. **Test Cases (25 menit):** Peserta generate test cases, lalu review dan refine
3. **Diskusi (15 menit):** Bandingkan hasil antar peserta, diskusikan apa yang di-miss AI

**Talking Points saat Diskusi:**

- Apakah AI melewatkan test case penting? (biasanya edge cases dan skenario bisnis spesifik)
- Seberapa banyak yang perlu diubah dari output AI?
- Apa yang lebih efisien: menulis dari nol atau refine output AI?

**Tips Fasilitator:**

- Berkeliling dan bantu peserta yang stuck
- Siapkan contoh output "ideal" untuk perbandingan
- Catat pola umum: test case apa yang AI selalu miss

---

### Sesi 4: AI untuk Test Automation (13:00 - 14:15)

**Tujuan:** Peserta memahami cara menggunakan AI untuk generate dan refine test automation code.

**Talking Points:**

- Workflow: requirement -> AI generate -> human review -> refine -> commit
- Page Object Model generation dengan AI
- Kapan AI membantu vs kapan lebih cepat menulis manual
- Code review output AI: hal-hal yang sering salah (locator, wait strategy, assertions)

**Demo:**

1. Buka `examples/automation/playwright-example.ts`
2. Walk through kode, tunjukkan bagian `[AI-GENERATED]` vs `[MANUALLY REFINED]`
3. Jelaskan mengapa perubahan manual diperlukan
4. Buka `examples/automation/cypress-example.cy.js` untuk perbandingan framework

**Pertanyaan yang Sering Muncul:**

- *"Framework mana yang paling didukung AI?"* -- Playwright dan Cypress punya training data paling banyak, jadi output AI cenderung lebih akurat.
- *"Apakah AI bisa generate test untuk aplikasi internal yang tidak pernah dilihat?"* -- Ya, tapi perlu berikan konteks (HTML structure, API spec) agar hasilnya relevan.

---

### Sesi 5: Hands-on - Automation dengan AI (14:15 - 15:00)

**Tujuan:** Peserta mempraktikkan generate test automation code dengan AI.

**Aktivitas (35 menit):**

1. Peserta pilih satu skenario dari test case yang dibuat di Sesi 3
2. Gunakan AI untuk generate Playwright atau Cypress test script
3. Review dan refine kode yang dihasilkan
4. Jalankan test terhadap sample app (jika waktu memungkinkan)

**Tips Fasilitator:**

- Tidak semua peserta familiar dengan Playwright/Cypress, pasangkan yang experienced dengan yang pemula
- Fokus pada proses (prompt -> review -> refine), bukan pada apakah test-nya pass
- Siapkan snippet kode cadangan jika ada yang benar-benar stuck

---

### Sesi 6: Bug Analysis & Advanced Use Cases (15:15 - 16:00)

**Tujuan:** Peserta mampu menggunakan AI untuk analisis bug dan use case lanjutan.

**Talking Points:**

- Menggunakan AI untuk root cause analysis
- Generate bug report yang lengkap dari deskripsi informal
- AI untuk API testing (generate collection, contract test)
- AI untuk performance test script
- AI untuk test data generation

**Demo:**

1. Tunjukkan contoh analisis bug menggunakan prompt dari koleksi
2. Demo generate API test dari OpenAPI spec
3. Demo generate test data yang realistis

---

### Sesi 7: Bug Hunting Challenge (16:00 - 16:30)

**Tujuan:** Peserta menerapkan semua yang dipelajari untuk menemukan bug di sample app.

**Setup:**

1. Pastikan sample app berjalan
2. Jelaskan aturan: peserta menggunakan AI untuk membantu menemukan dan mendokumentasikan bug

**Aturan Challenge:**

- Waktu: 25 menit
- Gunakan AI untuk membantu (tapi boleh juga manual)
- Setiap bug harus didokumentasikan dengan format bug report
- Poin: Critical=3, High=2, Medium=1, Low=0.5

**Bug yang Tersembunyi di Sample App (untuk fasilitator):**

1. Password tidak divalidasi kosong (Medium)
2. Password case-insensitive (High -- security issue)
3. Todo bisa ditambahkan dengan hanya spasi (Low)
4. XSS vulnerability pada todo input (Critical)
5. Type coercion pada delete todo (Low)
6. Statistik salah saat filter aktif (Medium)
7. Enter di form login tidak trigger submit (Low)
8. Session di localStorage, bukan sessionStorage (Medium)
9. Tidak ada rate limiting pada login (High)
10. Tidak ada konfirmasi sebelum delete (Low)

**Tips Fasilitator:**

- Jangan bocorkan jumlah bug yang ada
- Beri hint jika tidak ada yang menemukan bug critical (XSS) setelah 15 menit
- Di akhir, review semua bug bersama-sama dan diskusikan mana yang ditemukan dengan bantuan AI vs manual

---

### Wrap-up (16:30 - 17:00)

**Agenda:**

1. Recap key takeaways (5 menit)
2. Q&A terbuka (15 menit)
3. Feedback form (5 menit)
4. Sharing resources dan next steps (5 menit)

**Key Takeaways untuk Ditekankan:**

- AI adalah tool, bukan pengganti -- tetap butuh critical thinking QA
- Kualitas output = kualitas prompt
- Selalu review dan verifikasi output AI
- Mulai dari yang kecil: gunakan AI untuk satu task dulu, lalu expand
- Jaga kerahasiaan data saat menggunakan AI publik

---

## Troubleshooting

### `npm install` gagal

```bash
# Coba hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install

# Jika masih gagal, coba dengan registry alternatif
npm install --registry https://registry.npmmirror.com
```

### Sample app tidak bisa diakses

- Pastikan port 4000 tidak digunakan aplikasi lain
- Coba buka langsung file `examples/sample-app/index.html` di browser (tanpa server)

### Playwright / Cypress tidak terinstall

```bash
# Playwright
npm i -D @playwright/test
npx playwright install

# Cypress
npx cypress install
```

### Peserta tidak punya akun AI

- Sediakan beberapa akun cadangan (buat sebelum workshop)
- Atau pasangkan dengan peserta lain yang punya akun
- Alternatif gratis: Bing Chat, Google Gemini (versi gratis), HuggingChat

### Internet lambat atau tidak tersedia

- Siapkan screenshot/recording demo sebagai backup
- Sample app berjalan offline (file HTML statis)
- Siapkan contoh output AI dalam format teks untuk dibagikan

---

## Lisensi

MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
