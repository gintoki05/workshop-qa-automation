# Koleksi Prompt Templates untuk QA

> Kumpulan prompt yang siap pakai untuk berbagai kebutuhan QA.
> Ganti bagian dalam `[...]` dengan informasi spesifik Anda.

---

## 1. Test Case Generation Template

**Nama:** Generate Test Cases dari Requirements

**Kapan Digunakan:**
- Saat menerima user story atau requirement baru
- Saat perlu membuat test cases yang komprehensif dengan cepat
- Saat ingin memastikan cakupan testing yang lengkap (positive, negative, edge cases)

**Template Prompt:**

```
Kamu adalah Senior QA Engineer dengan pengalaman 10 tahun.
Buatkan test cases yang komprehensif untuk fitur berikut:

## User Story / Requirement
[Paste user story atau requirement di sini]

## Acceptance Criteria
[Paste acceptance criteria di sini]

## Instruksi
Buatkan test cases dengan kategori:
1. Positive / Happy Path
2. Negative
3. Edge Cases
4. Boundary Value
5. Security (jika relevan)

## Format Output
Untuk setiap test case, gunakan format:
| Field | Value |
|-------|-------|
| TC ID | [PREFIX]-[NUMBER] |
| Judul | [Deskripsi singkat] |
| Precondition | [Kondisi awal] |
| Steps | [Langkah-langkah bernomor] |
| Expected Result | [Hasil yang diharapkan] |
| Priority | High / Medium / Low |
| Kategori | Positive / Negative / Edge Case |
```

**Contoh Penggunaan:**

```
Kamu adalah Senior QA Engineer dengan pengalaman 10 tahun.
Buatkan test cases yang komprehensif untuk fitur berikut:

## User Story
Sebagai pengguna, saya ingin bisa mereset password melalui email,
sehingga saya bisa mengakses akun jika lupa password.

## Acceptance Criteria
- User memasukkan email terdaftar di halaman "Lupa Password"
- Sistem mengirim email berisi link reset yang berlaku 24 jam
- User membuat password baru yang memenuhi kebijakan password
- Password lama tidak bisa digunakan kembali (5 password terakhir)

## Instruksi
Buatkan test cases dengan kategori:
1. Positive / Happy Path
2. Negative
3. Edge Cases
4. Boundary Value
5. Security (jika relevan)

## Format Output
[sama seperti template di atas]
```

---

## 2. Bug Report Template

**Nama:** Generate Bug Report dari Deskripsi

**Kapan Digunakan:**
- Saat menemukan bug dan perlu mendokumentasikannya dengan cepat
- Saat ingin membuat bug report yang terstruktur dan profesional
- Saat perlu menambahkan analisis teknis pada laporan bug

**Template Prompt:**

```
Kamu adalah Senior QA Engineer. Buatkan bug report profesional dari
deskripsi berikut:

## Deskripsi Bug
[Jelaskan apa yang terjadi, kapan, di mana, dengan kondisi apa]

## Environment
- Platform: [Web/Android/iOS]
- Browser/Device: [Chrome 120 / Samsung Galaxy S23 / dll]
- App Version: [versi aplikasi]
- OS: [Windows 11 / Android 14 / iOS 17 / dll]

## Format Output
Buat bug report dengan format:
1. Bug ID
2. Title (singkat, deskriptif, dimulai dengan area fitur)
3. Severity: Critical / Major / Minor / Trivial
4. Priority: P1 / P2 / P3 / P4
5. Environment
6. Precondition
7. Steps to Reproduce (detail, bernomor, bisa diikuti siapa saja)
8. Actual Result
9. Expected Result
10. Workaround (jika ada)
11. Possible Root Cause
12. Attachments needed (screenshot, video, logs)
13. Skenario terkait yang perlu di-cek (impact analysis)
```

**Contoh Penggunaan:**

```
Kamu adalah Senior QA Engineer. Buatkan bug report profesional dari
deskripsi berikut:

## Deskripsi Bug
Di halaman profil user, saat upload foto profil dengan ukuran lebih
dari 5MB, aplikasi menampilkan pesan "Upload berhasil" tapi foto
tidak berubah. Jika di-refresh, foto masih foto lama. Ini terjadi
di Chrome dan Firefox, tapi di Safari upload gagal dengan error
"File terlalu besar".

## Environment
- Platform: Web
- Browser: Chrome 120, Firefox 121, Safari 17
- App Version: 2.5.0
- OS: macOS Sonoma 14.2

## Format Output
[sama seperti template di atas]
```

---

## 3. Test Automation Template

**Nama:** Convert Manual Test ke Automation Script

**Kapan Digunakan:**
- Saat perlu mengautomasi manual test case yang sudah ada
- Saat ingin membuat automation script dengan best practices
- Saat perlu men-generate Page Object Model

**Template Prompt:**

```
Kamu adalah Senior SDET. Konversi manual test case berikut ke
automation script.

## Manual Test Case
[Paste manual test case di sini]

## Teknologi
- Framework: [Playwright / Cypress / Selenium]
- Bahasa: [TypeScript / JavaScript / Python / Java]
- Pattern: [Page Object Model / Screenplay / dll]

## Informasi Aplikasi
- Base URL: [URL aplikasi]
- Selector strategy: [data-testid / CSS / XPath]
- Authentication: [cara login yang dipakai]

## Persyaratan
1. Gunakan [selector strategy] untuk semua element
2. Implementasikan dengan pattern [POM / dll]
3. Tambahkan proper wait strategy (bukan hard-coded timeout)
4. Tambahkan assertion yang bermakna dengan custom error messages
5. Buat test independent (tidak bergantung test lain)
6. Tambahkan setup dan cleanup
7. Gunakan data-driven approach jika ada variasi data
8. Tambahkan komentar yang menjelaskan setiap langkah

## Format Output
Berikan:
1. Page Object file (jika menggunakan POM)
2. Test file
3. Test data / fixtures (jika perlu)
```

**Contoh Penggunaan:**

```
Kamu adalah Senior SDET. Konversi manual test case berikut ke
automation script.

## Manual Test Case
TC-SEARCH-001: Pencarian produk berhasil
1. Buka halaman utama
2. Klik search bar
3. Ketik "sepatu running"
4. Klik tombol cari atau tekan Enter
5. Verifikasi halaman hasil pencarian muncul
6. Verifikasi minimal 1 produk ditampilkan
7. Verifikasi semua produk mengandung kata "sepatu" atau "running"

## Teknologi
- Framework: Playwright
- Bahasa: TypeScript
- Pattern: Page Object Model

## Informasi Aplikasi
- Base URL: https://shop.example.com
- Selector strategy: data-testid
- Authentication: tidak perlu login

## Persyaratan
[sama seperti template di atas]
```

---

## 4. Code Review Template

**Nama:** Review Test Automation Code

**Kapan Digunakan:**
- Saat perlu me-review test automation script yang dibuat tim
- Saat ingin meningkatkan kualitas test code yang sudah ada
- Saat mencari potensi masalah (flaky test, bad practices, dll)

**Template Prompt:**

```
Kamu adalah Senior SDET yang ahli dalam [framework].
Review test automation code berikut:

## Kode
```[bahasa]
[Paste kode di sini]
```

## Konteks
- Framework: [Playwright / Cypress / Selenium]
- Ini adalah test untuk: [deskripsi singkat fitur]

## Yang Perlu Di-review
1. **Correctness**: Apakah test logic benar? Apakah assertion tepat?
2. **Reliability**: Apakah ada potensi flaky test? Race condition?
3. **Maintainability**: Apakah kode mudah dibaca dan dipelihara?
4. **Best Practices**: Apakah mengikuti best practices [framework]?
5. **Performance**: Apakah ada unnecessary waits atau redundant steps?
6. **Coverage**: Apakah ada skenario yang terlewat?

## Format Output
Untuk setiap temuan:
- Lokasi (baris ke berapa)
- Kategori (Bug / Improvement / Best Practice / Performance)
- Severity (Critical / Major / Minor / Suggestion)
- Deskripsi masalah
- Kode yang disarankan (jika ada)

Di akhir, berikan skor keseluruhan (1-10) dan ringkasan.
```

**Contoh Penggunaan:**

```
Kamu adalah Senior SDET yang ahli dalam Playwright.
Review test automation code berikut:

## Kode
```typescript
test('checkout flow', async ({ page }) => {
  await page.goto('/products');
  await page.click('.product:first-child button');
  await page.waitForTimeout(3000);
  await page.click('.cart-icon');
  await page.waitForTimeout(2000);
  expect(await page.locator('.cart-item').count()).toBe(1);
  await page.click('#checkout-btn');
  await page.fill('#address', '123 Main St');
  await page.click('#pay-btn');
  await page.waitForTimeout(5000);
  expect(await page.url()).toContain('/success');
});
```

## Konteks
- Framework: Playwright
- Ini adalah test untuk: flow checkout e-commerce

## Yang Perlu Di-review
[sama seperti template di atas]
```

---

## 5. Test Data Generation Template

**Nama:** Generate Test Data

**Kapan Digunakan:**
- Saat perlu test data yang bervariasi dan realistis
- Saat perlu boundary value dan negative test data
- Saat perlu test data dalam format tertentu (JSON, CSV, SQL)

**Template Prompt:**

```
Buatkan test data untuk form/API berikut:

## Spesifikasi Field
[Daftar field dengan aturan validasi masing-masing]

## Kebutuhan Test Data
1. **Valid Data**: [jumlah] set data valid yang realistis
   - Konteks: [Indonesia / International / dll]
   - Variasi: [data yang beragam untuk setiap field]

2. **Invalid Data**: Untuk setiap field, buat data:
   - Field kosong
   - Format salah
   - Boundary value (batas bawah, tepat batas, batas atas, di luar batas)
   - Special characters
   - Injection strings (SQL injection, XSS)

3. **Edge Cases**:
   - Unicode characters
   - Sangat panjang (melebihi batas)
   - Whitespace only
   - Emoji
   - HTML tags

## Format Output
Berikan dalam format [JSON / CSV / Tabel Markdown / SQL INSERT].

Untuk invalid data, sertakan:
- Field yang di-test
- Nilai yang dimasukkan
- Jenis test
- Expected error message
```

**Contoh Penggunaan:**

```
Buatkan test data untuk form/API berikut:

## Spesifikasi Field
- username: wajib, 3-20 karakter, alfanumerik dan underscore saja
- email: wajib, format email valid, unique
- age: wajib, angka, 17-120
- bio: opsional, maksimal 500 karakter

## Kebutuhan Test Data
1. Valid Data: 5 set data valid yang realistis
   - Konteks: Indonesia
   - Variasi: campuran nama, usia, panjang bio

2. Invalid Data: Untuk setiap field, buat data:
   [sama seperti template di atas]

## Format Output
Berikan dalam format JSON, siap dipakai sebagai test fixture.
```

---

## 6. API Test Generation Template

**Nama:** Generate API Test dari Dokumentasi

**Kapan Digunakan:**
- Saat menerima dokumentasi API baru yang perlu di-test
- Saat perlu membuat API test suite yang komprehensif
- Saat perlu test untuk validasi, security, dan performance API

**Template Prompt:**

```
Kamu adalah Senior QA Engineer yang ahli dalam API testing.
Buatkan API test dari dokumentasi berikut:

## Dokumentasi API
[Paste dokumentasi API: endpoint, method, request/response schema,
status codes, authentication]

## Framework & Bahasa
- Tool: [Playwright API Testing / Postman / Rest Assured / Supertest]
- Bahasa: [TypeScript / JavaScript / Java / Python]

## Cakupan Test
1. **Functional Testing**:
   - Happy path untuk setiap endpoint
   - CRUD flow lengkap (jika applicable)
   - Verifikasi response status code
   - Verifikasi response body schema
   - Verifikasi response headers

2. **Negative Testing**:
   - Request tanpa authentication
   - Request dengan data tidak valid
   - Request ke resource yang tidak ada
   - Request dengan method yang salah
   - Duplicate resource creation

3. **Boundary Testing**:
   - Field minimum dan maximum length
   - Pagination limits
   - Rate limiting

4. **Security Testing**:
   - SQL injection pada input fields
   - XSS payload pada input fields
   - Expired/invalid token
   - Akses resource milik user lain (authorization)

## Format Output
Berikan test code lengkap dengan:
- Test data helpers / factories
- Authentication setup
- Cleanup logic
- Komentar yang menjelaskan setiap test
- Assertion yang spesifik untuk setiap response field
```

**Contoh Penggunaan:**

```
Kamu adalah Senior QA Engineer yang ahli dalam API testing.
Buatkan API test dari dokumentasi berikut:

## Dokumentasi API
POST /api/products
- Auth: Bearer token (role: admin)
- Body: { "name": "string (3-200)", "price": "number (> 0)",
          "category": "string (enum: electronics|fashion|food)",
          "stock": "integer (>= 0)" }
- 201: { "id": "uuid", "name", "price", "category", "stock", "createdAt" }
- 400: { "error": "Validation failed", "details": [...] }
- 401: { "error": "Unauthorized" }
- 403: { "error": "Forbidden" } (non-admin role)

GET /api/products?page=1&limit=10&category=electronics
- Auth: Bearer token (any role)
- 200: { "data": [...], "pagination": { "page", "limit", "total" } }

## Framework & Bahasa
- Tool: Playwright API Testing
- Bahasa: TypeScript

## Cakupan Test
[sama seperti template di atas]
```

---

## Panduan Penggunaan Prompt Templates

### Cara Menggunakan Templates Ini

1. **Pilih template** yang sesuai dengan kebutuhan Anda
2. **Salin template** ke ChatGPT, Claude, atau AI tool pilihan Anda
3. **Ganti placeholder** `[...]` dengan informasi spesifik proyek Anda
4. **Review output** yang dihasilkan AI
5. **Iterasi** jika hasilnya belum sesuai harapan
6. **Simpan prompt** yang sudah disesuaikan untuk penggunaan berikutnya

### Tips Umum

| Tips | Penjelasan |
|------|------------|
| Berikan role | "Kamu adalah Senior QA Engineer..." membuat output lebih profesional |
| Berikan konteks | Semakin detail konteks, semakin relevan output |
| Tentukan format | Minta format spesifik (tabel, JSON, code block) agar mudah dipakai |
| Iterasi | Jarang sekali prompt pertama menghasilkan output sempurna |
| Verifikasi | Selalu review dan validasi output AI sebelum digunakan |
| Simpan yang berhasil | Bangun library prompt yang terbukti efektif |

### Customization

Anda bisa meng-customize template di atas dengan menambahkan:

- **Standar perusahaan**: naming convention, format bug report internal, dll
- **Tech stack spesifik**: framework, bahasa pemrograman, tools yang dipakai
- **Domain knowledge**: aturan bisnis, regulasi, standar industri
- **Bahasa output**: minta output dalam Bahasa Indonesia atau bahasa lain sesuai kebutuhan tim
