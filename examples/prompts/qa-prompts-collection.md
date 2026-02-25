# Koleksi Prompt AI untuk QA Engineer

Kumpulan prompt siap pakai yang telah dikurasi untuk membantu QA Engineer dalam pekerjaan sehari-hari. Setiap prompt dilengkapi dengan placeholder `[...]` yang bisa disesuaikan dengan konteks proyek Anda.

---

## 1. Test Planning

### 1.1 Membuat Test Plan dari Requirement

**Prompt:**
```
Buatkan test plan lengkap untuk fitur [NAMA_FITUR] berdasarkan requirement berikut:

[PASTE_REQUIREMENT]

Sertakan:
- Scope testing (in-scope dan out-of-scope)
- Test strategy (jenis testing yang diperlukan)
- Entry dan exit criteria
- Risk assessment
- Estimasi effort dalam story points
```

**Contoh Penggunaan:**
```
Buatkan test plan lengkap untuk fitur "Reset Password" berdasarkan requirement berikut:

User bisa reset password melalui email. Sistem mengirim link reset yang valid 24 jam.
Password baru harus minimal 8 karakter dengan kombinasi huruf dan angka.

Sertakan:
- Scope testing (in-scope dan out-of-scope)
- Test strategy (jenis testing yang diperlukan)
- Entry dan exit criteria
- Risk assessment
- Estimasi effort dalam story points
```

**Tips:** Semakin detail requirement yang diberikan, semakin akurat test plan yang dihasilkan. Jangan lupa review ulang hasilnya karena AI mungkin melewatkan konteks bisnis spesifik.

---

### 1.2 Identifikasi Risk Area

**Prompt:**
```
Analisis fitur [NAMA_FITUR] pada aplikasi [JENIS_APLIKASI] dan identifikasi area berisiko tinggi untuk testing.

Konteks teknis:
- Tech stack: [TECH_STACK]
- Integrasi dengan: [SISTEM_LAIN]
- User base: [JUMLAH_USER]

Berikan output dalam format tabel dengan kolom: Area, Risk Level (High/Medium/Low), Dampak, dan Rekomendasi Testing.
```

**Contoh Penggunaan:**
```
Analisis fitur "Payment Gateway Integration" pada aplikasi e-commerce dan identifikasi area berisiko tinggi untuk testing.

Konteks teknis:
- Tech stack: React, Node.js, PostgreSQL
- Integrasi dengan: Midtrans, Bank BCA API
- User base: 50.000 user aktif

Berikan output dalam format tabel dengan kolom: Area, Risk Level, Dampak, dan Rekomendasi Testing.
```

**Tips:** Tambahkan informasi tentang insiden atau bug yang pernah terjadi sebelumnya agar AI bisa memberikan analisis yang lebih kontekstual.

---

### 1.3 Sprint Test Strategy

**Prompt:**
```
Buatkan test strategy untuk sprint berikut dengan durasi [DURASI_SPRINT]:

User stories yang akan dikerjakan:
[LIST_USER_STORIES]

Constraint:
- QA engineer tersedia: [JUMLAH_QA]
- Environment yang tersedia: [LIST_ENVIRONMENT]
- Automation coverage saat ini: [PERSENTASE]%

Prioritaskan testing berdasarkan business value dan risk.
```

**Contoh Penggunaan:**
```
Buatkan test strategy untuk sprint berikut dengan durasi 2 minggu:

User stories:
1. US-101: User bisa login dengan Google SSO
2. US-102: Admin bisa export laporan ke PDF
3. US-103: Notifikasi email untuk order baru

Constraint:
- QA engineer tersedia: 2 orang
- Environment: staging, UAT
- Automation coverage saat ini: 40%

Prioritaskan testing berdasarkan business value dan risk.
```

**Tips:** Selalu sesuaikan output AI dengan kapasitas tim yang sebenarnya. AI cenderung memberikan strategi yang ideal tapi tidak selalu realistis.

---

## 2. Test Case Design

### 2.1 Generate Test Cases dari User Story

**Prompt:**
```
Buatkan test cases untuk user story berikut:

"Sebagai [ROLE], saya ingin [ACTION], sehingga [BENEFIT]"

Acceptance Criteria:
[LIST_AC]

Sertakan:
- Positive test cases
- Negative test cases
- Boundary value cases
- Edge cases
Format: ID | Judul | Precondition | Steps | Expected Result | Priority
```

**Contoh Penggunaan:**
```
Buatkan test cases untuk user story berikut:

"Sebagai user, saya ingin mendaftar akun baru, sehingga saya bisa mengakses fitur premium"

Acceptance Criteria:
- Email harus valid dan belum terdaftar
- Password minimal 8 karakter, mengandung huruf besar, kecil, dan angka
- Username 3-20 karakter, hanya alfanumerik
- Setelah registrasi, user menerima email verifikasi

Sertakan positive, negative, boundary, dan edge cases.
Format: ID | Judul | Precondition | Steps | Expected Result | Priority
```

**Tips:** Minta AI untuk menjelaskan teknik test design yang digunakan (equivalence partitioning, boundary value analysis, dll.) agar Anda bisa memvalidasi kelengkapannya.

---

### 2.2 Exploratory Testing Charter

**Prompt:**
```
Buatkan 5 exploratory testing charter untuk fitur [NAMA_FITUR] dengan format:

"Explore [TARGET] with [RESOURCES] to discover [INFORMATION]"

Konteks fitur:
[DESKRIPSI_FITUR]

Untuk setiap charter, berikan:
- Time box yang disarankan
- Area fokus
- Heuristic yang bisa digunakan (SFDPOT, HICCUPPS, dll.)
- Potensi bug yang mungkin ditemukan
```

**Contoh Penggunaan:**
```
Buatkan 5 exploratory testing charter untuk fitur "Image Upload pada Profile User" dengan format:

"Explore [TARGET] with [RESOURCES] to discover [INFORMATION]"

Konteks: User bisa upload foto profil (JPG, PNG, max 5MB), di-crop otomatis jadi square, dan ditampilkan di header serta comment section.
```

**Tips:** Gunakan charter ini sebagai titik awal. Selama exploratory testing, catat deviasi dari charter dan temuan tak terduga.

---

### 2.3 Test Case untuk Integrasi API

**Prompt:**
```
Buatkan test cases untuk API endpoint berikut:

Endpoint: [METHOD] [URL]
Request Body:
[JSON_BODY]

Response yang diharapkan:
[JSON_RESPONSE]

Business rules:
[LIST_RULES]

Sertakan test cases untuk:
- Happy path
- Validasi setiap field
- Authentication & authorization
- Error handling (4xx, 5xx)
- Rate limiting
- Concurrent requests
```

**Contoh Penggunaan:**
```
Buatkan test cases untuk API endpoint berikut:

Endpoint: POST /api/v1/orders
Request Body:
{
  "product_id": "string",
  "quantity": "integer",
  "shipping_address": "string",
  "payment_method": "string"
}

Business rules:
- Quantity minimal 1, maksimal 100
- Product harus tersedia (stock > 0)
- Alamat wajib diisi
- Payment method: "credit_card", "bank_transfer", "ewallet"
```

**Tips:** Selalu tambahkan konteks business rules yang spesifik. AI tidak tahu aturan bisnis Anda kecuali Anda memberitahukannya.

---

### 2.4 Accessibility Test Checklist

**Prompt:**
```
Buatkan accessibility test checklist untuk halaman [NAMA_HALAMAN] berdasarkan WCAG 2.1 Level AA.

Elemen pada halaman:
[LIST_ELEMEN_UI]

Kelompokkan berdasarkan:
- Perceivable (bisa dilihat/didengar)
- Operable (bisa dioperasikan)
- Understandable (bisa dipahami)
- Robust (kompatibel dengan assistive technology)

Sertakan cara testing manual dan tools yang bisa digunakan.
```

**Contoh Penggunaan:**
```
Buatkan accessibility test checklist untuk halaman "Checkout" yang memiliki:
- Form input (nama, alamat, nomor telepon)
- Dropdown pilihan kurir
- Radio button metode pembayaran
- Tabel ringkasan pesanan
- Tombol "Bayar Sekarang"
```

**Tips:** Gunakan checklist ini bersama tools seperti axe DevTools atau Lighthouse untuk validasi otomatis.

---

## 3. Test Automation

### 3.1 Generate Page Object Model

**Prompt:**
```
Buatkan Page Object Model dalam [BAHASA/FRAMEWORK] untuk halaman [NAMA_HALAMAN].

Elemen-elemen pada halaman:
[LIST_ELEMEN]

Sertakan:
- Locator strategy (prioritaskan data-testid, lalu aria-label, terakhir CSS selector)
- Method untuk setiap user action
- Wait strategy yang appropriate
- JSDoc/comment untuk setiap method
```

**Contoh Penggunaan:**
```
Buatkan Page Object Model dalam TypeScript/Playwright untuk halaman Login.

Elemen:
- Input username (id: "username")
- Input password (id: "password")
- Checkbox "Remember Me"
- Tombol "Login"
- Link "Forgot Password"
- Error message container

Sertakan locator strategy, action methods, wait strategy, dan JSDoc.
```

**Tips:** Review locator yang dihasilkan AI dan pastikan sesuai dengan DOM actual. AI sering mengasumsikan struktur HTML yang mungkin berbeda dari implementasi nyata.

---

### 3.2 Generate Test Script dari Test Case Manual

**Prompt:**
```
Konversi test cases manual berikut menjadi automated test script menggunakan [FRAMEWORK]:

[PASTE_TEST_CASES_MANUAL]

Requirement:
- Gunakan Page Object Model yang sudah ada di [PATH_POM]
- Tambahkan proper assertions
- Handle dynamic waits
- Tambahkan meaningful test descriptions
- Gunakan data-driven approach jika memungkinkan
```

**Contoh Penggunaan:**
```
Konversi test cases manual berikut menjadi Cypress test script:

TC-001: Verify login dengan kredensial valid
1. Buka halaman login
2. Masukkan username "testuser"
3. Masukkan password "Test@123"
4. Klik tombol Login
5. Verifikasi redirect ke dashboard
6. Verifikasi nama user tampil di header

Gunakan Page Object Model dan data-driven approach.
```

**Tips:** Selalu jalankan script yang dihasilkan AI dan perbaiki error yang muncul. AI tidak bisa memverifikasi apakah locator dan flow-nya benar tanpa akses ke aplikasi.

---

### 3.3 Refactor Test Code

**Prompt:**
```
Refactor test automation code berikut agar lebih maintainable dan mengikuti best practices:

```[BAHASA]
[PASTE_CODE]
```

Fokus pada:
- Menghilangkan duplikasi (DRY principle)
- Proper error handling
- Meaningful variable/function naming
- Separation of concerns
- Reusable helper functions
- Proper wait strategies (hindari hard-coded sleep)

Jelaskan setiap perubahan yang dilakukan dan alasannya.
```

**Contoh Penggunaan:**
Paste kode test yang ada dan minta AI untuk merefactornya dengan penjelasan.

**Tips:** Refactor secara bertahap. Jangan langsung apply semua perubahan sekaligus -- verifikasi setiap perubahan masih menghasilkan test yang pass.

---

### 3.4 Generate CI/CD Pipeline Config

**Prompt:**
```
Buatkan konfigurasi [CI_TOOL] pipeline untuk menjalankan test automation dengan setup berikut:

- Framework: [TEST_FRAMEWORK]
- Browser: [LIST_BROWSER]
- Environment: [TARGET_ENV]
- Trigger: [TRIGGER_CONDITION]

Sertakan:
- Parallel execution setup
- Test report generation (Allure/HTML)
- Screenshot on failure
- Slack/Teams notification
- Artifact retention policy
```

**Contoh Penggunaan:**
```
Buatkan konfigurasi GitHub Actions pipeline untuk menjalankan test automation:

- Framework: Playwright dengan TypeScript
- Browser: Chromium, Firefox
- Environment: staging (https://staging.example.com)
- Trigger: setiap push ke branch main dan pull request

Sertakan parallel execution, HTML report, screenshot on failure, dan Slack notification.
```

**Tips:** Pastikan secrets (API keys, credentials) menggunakan environment variables dan bukan hardcoded di pipeline config.

---

## 4. Bug Analysis

### 4.1 Analisis Root Cause dari Bug

**Prompt:**
```
Analisis kemungkinan root cause dari bug berikut:

Bug Description: [DESKRIPSI_BUG]
Steps to Reproduce:
[STEPS]
Expected Result: [EXPECTED]
Actual Result: [ACTUAL]

Konteks teknis:
- Stack: [TECH_STACK]
- Terjadi di environment: [ENVIRONMENT]
- Frekuensi: [SELALU/INTERMITTENT/JARANG]

Berikan:
1. Top 3 kemungkinan root cause (urutkan dari paling mungkin)
2. Cara memverifikasi setiap hipotesis
3. Area lain yang mungkin terdampak (blast radius)
4. Saran untuk fix
```

**Contoh Penggunaan:**
```
Bug: Saldo user berkurang dua kali setelah melakukan pembayaran.
Steps: User klik "Bayar" sekali, tapi saldo terpotong dua kali.
Expected: Saldo berkurang sekali sesuai jumlah pembayaran.
Actual: Saldo berkurang dua kali lipat.

Stack: React frontend, Go backend, PostgreSQL
Environment: Production
Frekuensi: Intermittent (sekitar 5% transaksi)
```

**Tips:** Semakin banyak data yang Anda berikan (log, network request, timing), semakin akurat analisis AI. Sertakan stack trace jika tersedia.

---

### 4.2 Menulis Bug Report yang Efektif

**Prompt:**
```
Bantu saya menulis bug report yang lengkap dan jelas berdasarkan temuan berikut:

Apa yang saya temukan: [DESKRIPSI_INFORMAL]
Di halaman/fitur: [LOKASI]
Screenshot/recording: [ADA/TIDAK]

Buatkan bug report dengan format:
- Title (singkat, deskriptif)
- Severity & Priority
- Environment (browser, OS, device)
- Steps to Reproduce (detail, numbered)
- Expected vs Actual Result
- Additional Info (logs, screenshot reference)
- Suggested Labels/Tags
```

**Contoh Penggunaan:**
```
Apa yang saya temukan: tombol submit di form registrasi bisa diklik berkali-kali dan bikin data duplikat
Di halaman: /register
Screenshot: ada
```

**Tips:** Bug report yang baik memungkinkan developer mereproduksi masalah tanpa bertanya balik. Gunakan AI untuk memastikan tidak ada informasi yang terlewat.

---

### 4.3 Analisis Log untuk Identifikasi Bug

**Prompt:**
```
Analisis log berikut dan identifikasi potensi masalah:

```
[PASTE_LOG]
```

Yang saya cari:
- Error patterns
- Warning yang mungkin jadi masalah
- Performance anomaly
- Security concerns

Berikan ringkasan temuan dalam format:
1. Severity (Critical/High/Medium/Low)
2. Deskripsi masalah
3. Log line yang relevan
4. Rekomendasi tindakan
```

**Contoh Penggunaan:**
Paste application log atau server log dan minta AI menganalisis pola error.

**Tips:** Hapus informasi sensitif (API key, token, data pribadi) sebelum paste log ke AI. Gunakan masking untuk data sensitif.

---

### 4.4 Regression Impact Analysis

**Prompt:**
```
Berdasarkan perubahan code berikut, identifikasi area yang perlu di-regression test:

```diff
[PASTE_DIFF/CHANGELOG]
```

Konteks:
- Modul yang berubah: [NAMA_MODUL]
- Dependensi: [MODUL_TERKAIT]

Berikan:
1. Daftar fitur yang terdampak langsung
2. Daftar fitur yang mungkin terdampak tidak langsung
3. Prioritas regression test (must test, should test, nice to test)
4. Estimasi effort regression testing
```

**Contoh Penggunaan:**
Paste git diff atau changelog dan minta AI menganalisis dampak perubahannya.

**Tips:** Kombinasikan analisis AI dengan pengetahuan tim tentang arsitektur sistem untuk hasil yang lebih akurat.

---

## 5. Test Data

### 5.1 Generate Test Data

**Prompt:**
```
Buatkan test data untuk testing fitur [NAMA_FITUR] dengan spesifikasi:

Data entity: [NAMA_ENTITY]
Fields:
[LIST_FIELDS_DAN_TIPE]

Buatkan:
- 5 data valid (happy path)
- 5 data untuk boundary testing
- 5 data invalid (berbagai jenis error)
- 3 data untuk edge cases

Format output: [JSON/CSV/SQL INSERT]
Pastikan data realistis tapi bukan data pribadi asli.
```

**Contoh Penggunaan:**
```
Buatkan test data untuk testing fitur registrasi user:

Fields:
- nama_lengkap (string, 3-100 char)
- email (valid email format)
- password (min 8 char, huruf besar+kecil+angka)
- tanggal_lahir (date, user harus >= 17 tahun)
- nomor_telepon (format Indonesia, 10-13 digit)

Format: JSON array
```

**Tips:** Gunakan data yang mewakili variasi lokal (nama Indonesia, nomor telepon Indonesia, alamat Indonesia) untuk testing yang lebih realistis.

---

### 5.2 Generate SQL Test Data

**Prompt:**
```
Buatkan SQL script untuk menyiapkan test data di database [DBMS] dengan skema berikut:

[PASTE_SCHEMA/DDL]

Kebutuhan data:
- [JUMLAH] records untuk tabel [NAMA_TABEL]
- Relasi antar tabel harus konsisten (foreign key valid)
- Include data untuk skenario: [LIST_SKENARIO]

Tambahkan juga cleanup script (DELETE/TRUNCATE) yang bisa dijalankan setelah testing.
```

**Contoh Penggunaan:**
```
Buatkan SQL script untuk PostgreSQL dengan tabel users, orders, dan products.
Buat 10 users, 5 products, dan 20 orders dengan relasi yang valid.
Include skenario: user tanpa order, order dengan multiple products, order yang sudah dibatalkan.
```

**Tips:** Selalu test cleanup script terlebih dahulu di environment non-production. Pastikan urutan DELETE memperhatikan foreign key constraints.

---

## 6. API Testing

### 6.1 Generate API Test Collection

**Prompt:**
```
Buatkan test collection untuk API berikut (format [POSTMAN/REST_ASSURED/SUPERTEST]):

Base URL: [BASE_URL]
Authentication: [AUTH_TYPE]

Endpoints:
[LIST_ENDPOINT_DENGAN_METHOD]

Untuk setiap endpoint, buatkan test untuk:
- Status code validation
- Response schema validation
- Response time assertion (< [X] ms)
- Business logic validation
- Error response validation

Sertakan environment variables dan pre-request scripts jika diperlukan.
```

**Contoh Penggunaan:**
```
Buatkan Postman test collection untuk REST API:

Base URL: https://api.example.com/v1
Auth: Bearer Token

Endpoints:
- GET /users (list all, with pagination)
- POST /users (create user)
- GET /users/:id (get by ID)
- PUT /users/:id (update user)
- DELETE /users/:id (delete user)
```

**Tips:** Gunakan variable untuk data yang berubah antar environment (URL, token, test data ID) agar collection bisa dipakai di dev, staging, dan production.

---

### 6.2 Contract Testing Spec

**Prompt:**
```
Buatkan contract test specification untuk interaksi antara:
- Consumer: [NAMA_SERVICE_CONSUMER]
- Provider: [NAMA_SERVICE_PROVIDER]

API yang dikonsumsi:
[LIST_ENDPOINT_DAN_RESPONSE]

Gunakan format [PACT/OPENAPI] dan sertakan:
- Request expectations
- Response schema (required fields, types, nullable fields)
- State definitions (provider states)
- Contoh test implementation dalam [BAHASA]
```

**Contoh Penggunaan:**
```
Consumer: Order Service
Provider: Inventory Service

API: GET /api/inventory/{productId}
Response: { "productId": "string", "stock": "number", "warehouse": "string" }

Buatkan Pact contract test dalam JavaScript.
```

**Tips:** Contract testing sangat berguna dalam arsitektur microservices. Pastikan kedua tim (consumer dan provider) menyetujui contract yang dibuat.

---

### 6.3 Performance Test Script

**Prompt:**
```
Buatkan [K6/JMETER/GATLING] script untuk performance testing API berikut:

Endpoint: [METHOD] [URL]
Headers: [HEADERS]
Body: [BODY]

Skenario load:
- Ramp up: [X] users dalam [Y] detik
- Steady state: [X] users selama [Y] menit
- Ramp down: [Y] detik

Threshold:
- Response time p95 < [X] ms
- Error rate < [X]%
- Throughput > [X] req/s

Sertakan think time yang realistis dan data parameterization.
```

**Contoh Penggunaan:**
```
Buatkan k6 script untuk load testing endpoint POST /api/orders.
Ramp up 100 users dalam 30 detik, steady 100 users selama 5 menit.
Threshold: p95 < 500ms, error rate < 1%.
```

**Tips:** Jalankan performance test di environment yang mirip production. Hasil di staging bisa berbeda signifikan dengan production karena perbedaan resource.

---

## Panduan Umum Penggunaan Prompt

1. **Berikan konteks yang cukup** -- AI bekerja lebih baik dengan informasi yang lengkap
2. **Iterasi dan refine** -- Jarang sekali output pertama sudah sempurna, minta AI memperbaiki bagian yang kurang
3. **Verifikasi selalu** -- AI bisa menghasilkan output yang terlihat benar tapi salah secara logika
4. **Jaga kerahasiaan data** -- Jangan paste data sensitif (credentials, PII) ke AI
5. **Gunakan sebagai titik awal** -- Output AI adalah draft yang perlu di-review dan disesuaikan oleh manusia
