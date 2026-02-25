# Lab 1: Membuat Test Case dengan AI

> **Durasi:** 45 menit
> **Tingkat:** Pemula

---

## Tujuan Pembelajaran

Setelah menyelesaikan lab ini, peserta mampu:
- Menggunakan AI untuk men-generate test cases dari requirements
- Menulis prompt yang efektif dan memperbaikinya secara iteratif
- Menghasilkan test scenarios yang komprehensif termasuk edge cases
- Men-generate test data untuk keperluan testing

## Prasyarat

- Akses ke **ChatGPT** (https://chat.openai.com) atau **Claude** (https://claude.ai)
- Pemahaman dasar tentang software testing (test case, test scenario)
- Dokumen requirements atau user story untuk latihan

---

## Exercise 1: Generate Test Cases dari User Story (15 menit)

### Konteks

Anda diberikan user story berikut untuk fitur login:

```
Sebagai pengguna terdaftar,
Saya ingin bisa login ke aplikasi menggunakan email dan password,
Sehingga saya dapat mengakses dashboard pribadi saya.

Acceptance Criteria:
- User dapat login dengan email dan password yang valid
- Sistem menampilkan pesan error jika email atau password salah
- Akun terkunci setelah 5 kali percobaan gagal
- User dapat memilih "Remember Me" untuk tetap login selama 30 hari
- Password harus di-mask secara default dengan opsi show/hide
```

### Langkah 1: Prompt Sederhana (Iterasi Pertama)

Masukkan prompt berikut ke AI:

```
Buatkan test cases untuk fitur login berikut:

User bisa login dengan email dan password. Tampilkan error jika salah.
Akun terkunci setelah 5x gagal. Ada fitur Remember Me.
```

**Amati hasilnya.** Kemungkinan besar test cases yang dihasilkan masih umum dan kurang detail.

### Langkah 2: Prompt yang Lebih Terstruktur (Iterasi Kedua)

Sekarang perbaiki prompt dengan memberikan konteks lebih lengkap:

```
Kamu adalah seorang Senior QA Engineer. Buatkan test cases yang komprehensif
untuk fitur login dengan spesifikasi berikut:

User Story:
Sebagai pengguna terdaftar, saya ingin bisa login ke aplikasi menggunakan
email dan password, sehingga saya dapat mengakses dashboard pribadi saya.

Acceptance Criteria:
1. User dapat login dengan email dan password yang valid
2. Sistem menampilkan pesan error jika email atau password salah
3. Akun terkunci setelah 5 kali percobaan gagal
4. User dapat memilih "Remember Me" untuk tetap login selama 30 hari
5. Password harus di-mask secara default dengan opsi show/hide

Format setiap test case sebagai berikut:
- Test Case ID
- Judul
- Precondition
- Steps
- Expected Result
- Priority (High/Medium/Low)
- Kategori (Positive/Negative/Edge Case)
```

### Langkah 3: Prompt Lanjutan (Iterasi Ketiga)

Tambahkan instruksi untuk cakupan yang lebih lengkap:

```
Dari test cases yang sudah dibuat, tambahkan juga test cases untuk:
1. Security testing (SQL injection, XSS pada field input)
2. Usability testing (keyboard navigation, screen reader)
3. Performance testing (response time login)
4. Cross-browser compatibility
5. Mobile responsiveness

Pastikan juga mencakup boundary value analysis untuk field email dan password.
```

### Contoh Output yang Diharapkan

Setelah iterasi ketiga, Anda seharusnya mendapatkan test cases seperti:

| TC ID | Judul | Precondition | Steps | Expected Result | Priority | Kategori |
|-------|-------|-------------|-------|-----------------|----------|----------|
| TC-LOGIN-001 | Login dengan kredensial valid | User terdaftar dengan email `user@test.com` | 1. Buka halaman login 2. Masukkan email valid 3. Masukkan password valid 4. Klik tombol Login | User berhasil login dan diarahkan ke dashboard | High | Positive |
| TC-LOGIN-002 | Login dengan email salah | User terdaftar | 1. Buka halaman login 2. Masukkan email yang tidak terdaftar 3. Masukkan password 4. Klik Login | Pesan error "Email atau password salah" ditampilkan | High | Negative |
| TC-LOGIN-003 | Account lockout setelah 5x gagal | User terdaftar | 1. Buka halaman login 2. Masukkan password salah sebanyak 5 kali | Akun terkunci, pesan "Akun Anda terkunci, coba lagi dalam 30 menit" | High | Edge Case |

### Tips untuk Exercise 1

- **Bandingkan** hasil dari prompt sederhana vs terstruktur. Perhatikan perbedaan kualitas dan kelengkapan.
- **Iterasi adalah kunci.** Jangan harap satu prompt langsung menghasilkan output sempurna.
- Gunakan **role prompting** (misal: "Kamu adalah Senior QA Engineer") untuk hasil yang lebih profesional.
- Minta AI menggunakan **format tabel** agar mudah di-copy ke test management tool.

---

## Exercise 2: Generate Test Scenarios untuk E-Commerce Checkout (15 menit)

### Konteks

Anda diberikan requirement berikut untuk fitur checkout e-commerce:

```
Fitur Checkout - E-Commerce App

Flow:
1. User menambahkan produk ke keranjang
2. User melihat ringkasan pesanan (daftar produk, kuantitas, harga)
3. User memasukkan alamat pengiriman
4. User memilih metode pengiriman (Regular 3-5 hari, Express 1-2 hari)
5. User memasukkan kode voucher (opsional)
6. User memilih metode pembayaran (Transfer Bank, E-Wallet, COD, Kartu Kredit)
7. User mengkonfirmasi pesanan
8. Sistem memproses pembayaran dan membuat order

Aturan Bisnis:
- Minimum order Rp 50.000 untuk checkout
- Free shipping untuk order di atas Rp 200.000
- Voucher hanya bisa digunakan 1x per transaksi
- Stok dicek ulang saat checkout
- COD hanya tersedia untuk area tertentu
- Kartu kredit bisa cicilan 3, 6, 12 bulan
```

### Langkah 1: Generate Test Scenarios Komprehensif

Gunakan prompt berikut:

```
Kamu adalah Senior QA Engineer di perusahaan e-commerce. Buatkan test scenarios
yang komprehensif untuk fitur checkout berikut:

[paste requirement di atas]

Kategorikan test scenarios ke dalam:
1. Happy Path / Positive Scenarios
2. Negative Scenarios
3. Edge Cases
4. Boundary Value Testing
5. Integration Testing (payment gateway, inventory)
6. Concurrency Testing

Untuk setiap scenario, sertakan:
- Scenario ID
- Deskripsi
- Test Data yang dibutuhkan
- Expected Result
- Risk Level (High/Medium/Low)
```

### Langkah 2: Fokus pada Edge Cases

Setelah mendapatkan test scenarios umum, minta AI mendalami edge cases:

```
Dari fitur checkout di atas, berikan saya edge cases dan corner cases
yang sering terlewat oleh QA, termasuk:

1. Race condition (2 user beli produk terakhir bersamaan)
2. Network failure di tengah proses pembayaran
3. Perubahan harga produk saat user sedang checkout
4. Voucher expire saat user sedang checkout
5. Session timeout saat di halaman pembayaran
6. User menekan tombol bayar 2x dengan cepat (double submit)

Untuk setiap edge case, jelaskan:
- Skenario detail
- Bagaimana cara me-reproduce
- Expected behavior yang ideal
- Risk jika tidak di-test
```

### Langkah 3: Buat Test Matrix

```
Buatkan test matrix / decision table untuk kombinasi:
- Metode pengiriman (Regular, Express)
- Metode pembayaran (Transfer Bank, E-Wallet, COD, Kartu Kredit)
- Penggunaan voucher (Ya/Tidak)
- Total belanja (di bawah 50rb, 50rb-200rb, di atas 200rb)

Tandai kombinasi mana yang valid, mana yang invalid, dan mana yang perlu
di-test dengan prioritas tinggi.
```

### Contoh Output yang Diharapkan

**Edge Cases yang Sering Terlewat:**

| # | Edge Case | Skenario | Expected Behavior | Risk |
|---|-----------|----------|-------------------|------|
| 1 | Race condition stok | 2 user checkout produk dengan sisa stok 1 secara bersamaan | Hanya 1 user yang berhasil, user lainnya mendapat notifikasi "Stok habis" | High |
| 2 | Double submit | User klik tombol "Bayar" 2 kali cepat | Pembayaran hanya diproses 1 kali, tombol di-disable setelah klik pertama | High |
| 3 | Harga berubah saat checkout | Admin mengubah harga produk saat user di halaman checkout | User dinotifikasi tentang perubahan harga dan diminta konfirmasi ulang | Medium |

### Tips untuk Exercise 2

- Minta AI untuk **berpikir dari perspektif pengguna** yang berbeda (user baru, user loyal, user dengan koneksi lambat).
- Gunakan teknik **"What if..."** untuk menemukan edge cases: "Apa yang terjadi jika...?"
- Jangan lupa test **flow balik**: cancel order, back button, refresh page.
- Minta AI mengidentifikasi **dependency** antar komponen (payment gateway, inventory service, notification service).

---

## Exercise 3: Generate Test Data untuk Form Validation (15 menit)

### Konteks

Anda memiliki form registrasi dengan field berikut:

```
Form Registrasi User:
- Nama Lengkap: wajib, 2-100 karakter, hanya huruf dan spasi
- Email: wajib, format email valid
- Password: wajib, min 8 karakter, harus ada huruf besar, huruf kecil, angka, special char
- Nomor Telepon: wajib, format Indonesia (+62xxx), 10-13 digit
- Tanggal Lahir: wajib, minimal usia 17 tahun
- Kode Pos: opsional, 5 digit angka
```

### Langkah 1: Generate Test Data Valid

```
Buatkan 10 set test data VALID untuk form registrasi berikut:

[paste spesifikasi form di atas]

Format output sebagai tabel dengan kolom:
Nama Lengkap | Email | Password | Nomor Telepon | Tanggal Lahir | Kode Pos

Pastikan data bervariasi dan realistis untuk konteks Indonesia.
```

### Langkah 2: Generate Test Data Invalid (Boundary & Negative)

```
Buatkan test data INVALID untuk setiap field pada form registrasi berikut.
Untuk setiap field, buat test data yang mencakup:

1. Boundary Value Analysis (nilai batas atas dan bawah)
2. Equivalence Partitioning (kelas valid dan invalid)
3. Special characters dan injection attempts
4. Format yang salah
5. Field kosong

[paste spesifikasi form]

Format sebagai tabel:
Field | Test Data | Jenis Test | Expected Error Message
```

### Langkah 3: Generate Test Data dalam Format JSON

```
Dari test data valid yang sudah dibuat, konversi ke format JSON yang bisa
langsung digunakan di test automation (misalnya sebagai test fixture).

Buat dalam 2 format:
1. Array of objects untuk data-driven testing
2. Separate valid dan invalid data sets

Contoh struktur:
{
  "validData": [...],
  "invalidData": {
    "emptyFields": [...],
    "invalidFormat": [...],
    "boundaryValues": [...]
  }
}
```

### Contoh Output yang Diharapkan

**Test Data Invalid - Boundary Value Analysis:**

| Field | Test Data | Jenis Test | Expected Error |
|-------|-----------|-----------|----------------|
| Nama Lengkap | "A" (1 karakter) | Boundary - bawah | "Nama minimal 2 karakter" |
| Nama Lengkap | "Ab" (2 karakter) | Boundary - minimum valid | Tidak ada error |
| Nama Lengkap | 101 karakter | Boundary - atas | "Nama maksimal 100 karakter" |
| Password | "Abcdef7!" (8 char) | Boundary - minimum valid | Tidak ada error |
| Password | "Abcde7!" (7 char) | Boundary - bawah | "Password minimal 8 karakter" |
| No Telepon | "+6281234567" (10 digit) | Boundary - minimum valid | Tidak ada error |
| No Telepon | "+628123456" (9 digit) | Boundary - bawah | "Nomor telepon tidak valid" |

**Test Data JSON untuk Automation:**

```json
{
  "validData": [
    {
      "namaLengkap": "Budi Santoso",
      "email": "budi.santoso@email.com",
      "password": "Budi@2024!",
      "nomorTelepon": "+6281234567890",
      "tanggalLahir": "1995-03-15",
      "kodePos": "12345"
    },
    {
      "namaLengkap": "Siti Nurhaliza",
      "email": "siti.n@company.co.id",
      "password": "SitiN#2024",
      "nomorTelepon": "+6285678901234",
      "tanggalLahir": "2000-11-28",
      "kodePos": "60231"
    }
  ],
  "invalidData": {
    "emptyFields": [
      {
        "namaLengkap": "",
        "expectedError": "Nama lengkap wajib diisi"
      }
    ]
  }
}
```

### Tips untuk Exercise 3

- Selalu minta AI menggunakan **data yang realistis** sesuai konteks (nama Indonesia, nomor telepon Indonesia, dll).
- Gunakan teknik **boundary value analysis**: test di batas bawah, batas atas, tepat di batas, dan 1 di luar batas.
- Minta output dalam **format yang langsung bisa dipakai** (JSON, CSV, SQL INSERT).
- Untuk **security testing**, minta AI generate data berisi SQL injection strings, XSS payloads, dan unicode characters.

---

## Ringkasan & Poin Penting

| Teknik Prompt | Kapan Digunakan | Contoh |
|---------------|-----------------|--------|
| Role Prompting | Untuk mendapatkan output yang profesional | "Kamu adalah Senior QA Engineer..." |
| Structured Prompt | Untuk output yang terformat rapi | Berikan format tabel / template |
| Iterative Refinement | Untuk meningkatkan kualitas output | Perbaiki prompt berdasarkan hasil sebelumnya |
| Constraint Setting | Untuk cakupan yang spesifik | "Fokus pada edge cases dan security testing" |
| Few-shot Prompting | Untuk format output yang konsisten | Berikan contoh 1-2 test case sebagai acuan |

### Checklist Sebelum Lanjut ke Lab 2

- [ ] Saya bisa menulis prompt terstruktur untuk generate test cases
- [ ] Saya memahami pentingnya iterasi dalam prompt engineering
- [ ] Saya bisa men-generate test data dalam berbagai format
- [ ] Saya bisa mengidentifikasi edge cases dengan bantuan AI
