# Lab 3: Eksplorasi AI Tools & Workflow

> **Durasi:** 30 menit
> **Tingkat:** Pemula - Menengah

---

## Tujuan Pembelajaran

Setelah menyelesaikan lab ini, peserta mampu:
- Menggunakan AI untuk menulis bug report yang terstruktur
- Men-generate API test dari dokumentasi
- Membuat test plan untuk fitur baru menggunakan AI

## Prasyarat

- Sudah menyelesaikan Lab 1 dan Lab 2
- Akses ke ChatGPT atau Claude

---

## Exercise 1: Menulis Bug Report dengan AI (10 menit)

### Konteks

Anda menemukan bug berikut saat testing:

```
Situasi:
Saya sedang menguji fitur checkout di aplikasi e-commerce mobile.
Saat user memilih metode pembayaran "Transfer Bank BCA", lalu klik
tombol "Bayar Sekarang", aplikasi menampilkan loading spinner selama
sekitar 10 detik, kemudian kembali ke halaman keranjang tanpa pesan
error apapun. Saldo tidak terpotong, order tidak terbuat.

Ini hanya terjadi jika total belanja di atas Rp 1.000.000.
Untuk total di bawah Rp 1.000.000, pembayaran berhasil seperti biasa.

Device: Samsung Galaxy S23, Android 14
App version: 3.2.1
Koneksi: WiFi stabil
```

### Langkah 1: Generate Bug Report dari Deskripsi Informal

```
Kamu adalah Senior QA Engineer. Dari deskripsi bug berikut, buatkan bug report
yang profesional dan terstruktur:

[paste deskripsi bug di atas]

Gunakan format berikut:
- Bug ID
- Title (singkat, deskriptif)
- Severity (Critical/Major/Minor/Trivial)
- Priority (P1/P2/P3/P4)
- Environment
- Precondition
- Steps to Reproduce (numbered, detail)
- Actual Result
- Expected Result
- Workaround (jika ada)
- Additional Info (screenshot placeholder, logs)
- Possible Root Cause (hipotesis)
```

### Langkah 2: Minta AI Menambahkan Detail Teknis

```
Dari bug report di atas, tambahkan:

1. Suggested test cases untuk regresi setelah bug diperbaiki
2. Skenario terkait yang perlu di-cek (impact analysis)
3. Informasi teknis yang perlu dikumpulkan dari developer (API logs, database query, dll)
4. Estimasi dampak ke user (berapa banyak user yang terkena)
```

### Contoh Output yang Diharapkan

```markdown
## Bug Report

**Bug ID:** BUG-2024-0142
**Title:** Checkout gagal tanpa error message untuk transaksi di atas Rp 1.000.000 via Transfer Bank BCA

**Severity:** Critical
**Priority:** P1 - Urgent
**Status:** Open
**Reporter:** [Nama QA]
**Assignee:** -

### Environment
- Device: Samsung Galaxy S23
- OS: Android 14
- App Version: 3.2.1
- Network: WiFi (stabil)
- Payment Method: Transfer Bank BCA

### Precondition
1. User sudah login ke aplikasi
2. User memiliki minimal 1 produk di keranjang dengan total > Rp 1.000.000
3. User sudah memasukkan alamat pengiriman yang valid

### Steps to Reproduce
1. Buka aplikasi dan login dengan akun valid
2. Tambahkan produk ke keranjang hingga total > Rp 1.000.000
3. Buka halaman keranjang dan klik "Checkout"
4. Isi alamat pengiriman
5. Pilih metode pengiriman (Regular/Express)
6. Pada halaman pembayaran, pilih "Transfer Bank BCA"
7. Klik tombol "Bayar Sekarang"
8. Amati loading spinner selama ~10 detik

### Actual Result
- Loading spinner muncul selama ~10 detik
- Aplikasi kembali ke halaman keranjang tanpa pesan error
- Order tidak terbuat di sistem
- Saldo user tidak terpotong
- Tidak ada notifikasi atau feedback ke user

### Expected Result
- Pembayaran berhasil diproses
- User diarahkan ke halaman konfirmasi order
- Order terbuat di sistem dengan status "Menunggu Pembayaran"
- User menerima instruksi transfer bank

### Workaround
- User dapat memecah pesanan menjadi beberapa transaksi
  dengan total di bawah Rp 1.000.000

### Possible Root Cause
- Kemungkinan ada limit pada payment gateway API untuk
  nominal tertentu
- Timeout pada API call yang tidak di-handle dengan baik

### Additional Info
- Perlu: API response log saat pembayaran gagal
- Perlu: Pengecekan konfigurasi limit di payment gateway
```

### Tips untuk Exercise 1

- Semakin **detail deskripsi situasi** yang Anda berikan, semakin bagus bug report yang dihasilkan AI.
- Selalu minta AI menambahkan **"Steps to Reproduce"** yang bisa diikuti siapa saja.
- Minta AI menyarankan **severity dan priority** beserta alasannya.
- Gunakan output AI sebagai **draft**, lalu review dan tambahkan detail spesifik sebelum submit.

---

## Exercise 2: Generate API Test dari Dokumentasi (10 menit)

### Konteks

Anda memiliki dokumentasi API berikut:

```
API: User Management

Base URL: https://api.example.com/v1

---

POST /users
Description: Membuat user baru
Headers: Content-Type: application/json, Authorization: Bearer {token}

Request Body:
{
  "name": "string (required, 2-100 chars)",
  "email": "string (required, valid email format)",
  "phone": "string (required, E.164 format)",
  "role": "string (required, enum: admin|editor|viewer)"
}

Response 201:
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string",
  "role": "string",
  "createdAt": "ISO 8601 datetime"
}

Response 400: { "error": "Validation error", "details": [...] }
Response 401: { "error": "Unauthorized" }
Response 409: { "error": "Email already exists" }

---

GET /users/{id}
Description: Mendapatkan detail user berdasarkan ID
Headers: Authorization: Bearer {token}

Response 200:
{
  "id": "uuid",
  "name": "string",
  "email": "string",
  "phone": "string",
  "role": "string",
  "createdAt": "ISO 8601 datetime",
  "updatedAt": "ISO 8601 datetime"
}

Response 404: { "error": "User not found" }

---

PUT /users/{id}
Description: Update data user
Headers: Content-Type: application/json, Authorization: Bearer {token}
Request Body: (same as POST, all fields optional)

Response 200: (updated user object)
Response 404: { "error": "User not found" }

---

DELETE /users/{id}
Description: Hapus user (soft delete)
Headers: Authorization: Bearer {token}

Response 204: No Content
Response 404: { "error": "User not found" }
```

### Langkah 1: Generate API Test dengan Playwright

```
Dari dokumentasi API berikut, buatkan API test menggunakan Playwright
(APIRequestContext):

[paste API documentation di atas]

Buatkan test untuk:
1. CRUD lengkap (Create, Read, Update, Delete)
2. Validasi semua error response (400, 401, 404, 409)
3. Boundary value testing untuk setiap field
4. Verifikasi response schema

Gunakan best practices:
- Setup dan cleanup di setiap test
- Data factory untuk generate test data
- Helper function untuk common assertions
- Environment variables untuk base URL dan token
```

### Langkah 2: Tambahkan Negative dan Security Test

```
Tambahkan API test cases untuk:

1. Security Testing:
   - Request tanpa authorization header
   - Request dengan expired token
   - Request dengan token role yang tidak sesuai
   - SQL injection pada field input
   - XSS payload pada field input

2. Negative Testing:
   - Request body kosong
   - Field dengan tipe data salah (angka untuk email, dll)
   - ID format yang salah pada URL parameter
   - Request ke endpoint yang tidak ada
   - Method yang tidak didukung (PATCH pada endpoint yang hanya ada PUT)
```

### Contoh Output yang Diharapkan

```typescript
import { test, expect, APIRequestContext } from '@playwright/test';

const BASE_URL = process.env.API_URL || 'https://api.example.com/v1';
const AUTH_TOKEN = process.env.AUTH_TOKEN || 'test-bearer-token';

// Helper: generate test data
function createUserData(overrides = {}) {
  return {
    name: 'Test User',
    email: `testuser-${Date.now()}@example.com`,
    phone: '+6281234567890',
    role: 'viewer',
    ...overrides,
  };
}

// Helper: default headers
function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${AUTH_TOKEN}`,
  };
}

test.describe('User Management API', () => {
  let apiContext: APIRequestContext;
  let createdUserId: string;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: BASE_URL,
    });
  });

  test.afterAll(async () => {
    // Cleanup: hapus user yang dibuat selama test
    if (createdUserId) {
      await apiContext.delete(`/users/${createdUserId}`, {
        headers: authHeaders(),
      });
    }
    await apiContext.dispose();
  });

  test('POST /users - membuat user baru berhasil', async () => {
    const userData = createUserData();

    const response = await apiContext.post('/users', {
      headers: authHeaders(),
      data: userData,
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.name).toBe(userData.name);
    expect(body.email).toBe(userData.email);
    expect(body.phone).toBe(userData.phone);
    expect(body.role).toBe(userData.role);
    expect(body).toHaveProperty('createdAt');

    createdUserId = body.id;
  });

  test('POST /users - gagal tanpa authorization', async () => {
    const response = await apiContext.post('/users', {
      headers: { 'Content-Type': 'application/json' },
      data: createUserData(),
    });

    expect(response.status()).toBe(401);
    const body = await response.json();
    expect(body.error).toBe('Unauthorized');
  });

  test('POST /users - gagal dengan email duplikat', async () => {
    const userData = createUserData({ email: 'existing@example.com' });

    // Buat user pertama
    await apiContext.post('/users', {
      headers: authHeaders(),
      data: userData,
    });

    // Buat user kedua dengan email sama
    const response = await apiContext.post('/users', {
      headers: authHeaders(),
      data: userData,
    });

    expect(response.status()).toBe(409);
  });

  test('GET /users/{id} - mendapatkan detail user', async () => {
    const response = await apiContext.get(`/users/${createdUserId}`, {
      headers: authHeaders(),
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.id).toBe(createdUserId);
  });

  test('GET /users/{id} - user tidak ditemukan', async () => {
    const response = await apiContext.get('/users/nonexistent-id', {
      headers: authHeaders(),
    });

    expect(response.status()).toBe(404);
  });
});
```

### Tips untuk Exercise 2

- Berikan **dokumentasi API selengkap mungkin** (endpoint, request/response schema, error codes).
- Minta AI men-generate **test data factory** agar test data konsisten dan mudah dikelola.
- Untuk API testing, selalu test **happy path dulu**, baru negative dan edge cases.
- Minta AI menambahkan **response schema validation** untuk memastikan kontrak API terjaga.

---

## Exercise 3: Buat Test Plan dengan AI (10 menit)

### Konteks

Tim Anda akan merilis fitur baru:

```
Fitur: Notifikasi Real-time

Deskripsi:
Aplikasi e-commerce akan menambahkan fitur notifikasi real-time yang
memberitahu user tentang:
1. Status pesanan berubah (dikemas, dikirim, selesai)
2. Promo dan diskon baru
3. Produk wishlist tersedia kembali (restock)
4. Chat baru dari penjual

Teknologi: WebSocket untuk web, Firebase Cloud Messaging (FCM) untuk mobile
Platform: Web (Chrome, Firefox, Safari), Android, iOS
Target release: 2 minggu dari sekarang

Stakeholder: Product Manager, Backend Team, Mobile Team, Web Frontend Team
```

### Langkah 1: Generate Test Plan

```
Kamu adalah QA Lead. Buatkan test plan yang komprehensif untuk fitur berikut:

[paste deskripsi fitur di atas]

Test plan harus mencakup:
1. Scope (in-scope dan out-of-scope)
2. Test Strategy (level testing, jenis testing)
3. Test Environment requirements
4. Test Scenarios per kategori notifikasi
5. Cross-platform testing matrix
6. Performance testing plan (berapa banyak notifikasi per detik)
7. Risk assessment dan mitigation
8. Timeline dan effort estimation
9. Entry criteria dan exit criteria
10. Deliverables
```

### Langkah 2: Detailkan Test Scenarios

```
Dari test plan di atas, detailkan test scenarios untuk kategori
"Status pesanan berubah" yang mencakup:

1. Functional testing:
   - Notifikasi muncul saat status berubah
   - Isi notifikasi sesuai (judul, pesan, deep link)
   - Klik notifikasi mengarahkan ke halaman yang benar

2. Real-time testing:
   - Delay antara status berubah dan notifikasi muncul
   - Notifikasi saat app di foreground vs background vs killed

3. Edge cases:
   - Multiple status change dalam waktu singkat
   - Notifikasi saat device offline, lalu online
   - User logout saat ada notifikasi pending
   - Notifikasi untuk order yang sudah di-cancel

4. Cross-platform:
   - Perbedaan behavior di web vs Android vs iOS
```

### Contoh Output yang Diharapkan

```markdown
# Test Plan: Fitur Notifikasi Real-time
## Versi 1.0

### 1. Scope

**In-scope:**
- Notifikasi status pesanan (dikemas, dikirim, selesai)
- Notifikasi promo dan diskon
- Notifikasi restock wishlist
- Notifikasi chat baru
- Platform: Web (Chrome, Firefox, Safari), Android, iOS
- Koneksi WebSocket (web) dan FCM (mobile)

**Out-of-scope:**
- Notifikasi email dan SMS
- Pengaturan preferensi notifikasi (akan dirilis di sprint berikutnya)
- Push notification untuk desktop browser

### 2. Test Strategy

| Level | Jenis | Cakupan |
|-------|-------|---------|
| Unit Test | Backend | Logika pengiriman notifikasi, formatting pesan |
| Integration Test | API + WebSocket/FCM | Koneksi, pengiriman, penerimaan |
| System Test | End-to-End | Full flow dari trigger sampai tampil di device |
| Performance Test | Load Test | 1000 notifikasi/detik ke 10.000 user simultan |
| Compatibility Test | Cross-platform | Web, Android, iOS |

### 3. Test Environment

| Komponen | Kebutuhan |
|----------|-----------|
| Server | Staging environment dengan WebSocket support |
| Database | Replica dari production |
| FCM | Firebase project untuk testing |
| Devices | Samsung Galaxy S23 (Android 14), iPhone 15 (iOS 17), Pixel 7 (Android 13) |
| Browser | Chrome 120+, Firefox 120+, Safari 17+ |
| Tools | Playwright (web), Appium (mobile), k6 (performance) |

### 4. Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Notifikasi terlambat lebih dari 5 detik | Medium | High | Performance test awal, monitoring latency |
| Notifikasi tidak sampai saat device offline | High | Medium | Test offline-online scenario, verify FCM queue |
| Memory leak karena WebSocket connection | Low | High | Long-running stability test selama 24 jam |
| Notifikasi duplikat | Medium | Medium | Idempotency test, dedup logic verification |

### 5. Timeline

| Minggu | Aktivitas |
|--------|-----------|
| Minggu 1 | Test case design, environment setup, integration testing |
| Minggu 2 | System testing, performance testing, cross-platform, regression, sign-off |

### 6. Exit Criteria

- Semua test cases dengan priority High sudah PASS
- Tidak ada open bug dengan severity Critical atau Major
- Performance: latency notifikasi < 3 detik untuk 95th percentile
- Cross-platform: semua platform utama sudah di-test
- Regression test suite PASS 100%
```

### Tips untuk Exercise 3

- Berikan AI **konteks bisnis** selengkap mungkin (teknologi, platform, timeline, stakeholder).
- Minta AI untuk mengidentifikasi **risiko** yang mungkin Anda lewatkan.
- Gunakan output sebagai **template awal**, lalu sesuaikan dengan kebutuhan tim Anda.
- Minta AI menghasilkan **effort estimation** agar bisa langsung dipakai saat sprint planning.

---

## Ringkasan Lab 3

### AI Tools yang Berguna untuk QA

| Kebutuhan | Tool yang Bisa Digunakan |
|-----------|--------------------------|
| Generate test cases & plans | ChatGPT, Claude, Gemini |
| Code generation & debugging | GitHub Copilot, Claude, ChatGPT |
| API testing | Postbot (Postman), AI-generated scripts |
| Visual testing | Applitools (AI-powered visual comparison) |
| Test data generation | ChatGPT, Claude, Faker.js + AI |
| Bug report writing | ChatGPT, Claude |

### Best Practices Menggunakan AI dalam QA Workflow

1. **AI sebagai asisten, bukan pengganti.** Selalu review dan validasi output AI.
2. **Iterasi prompt Anda.** Prompt pertama jarang menghasilkan output sempurna.
3. **Berikan konteks yang cukup.** Semakin detail input, semakin bagus output.
4. **Simpan prompt yang berhasil.** Bangun library prompt yang bisa dipakai ulang (lihat Lab Template).
5. **Kombinasikan tools.** Gunakan AI yang berbeda untuk task yang berbeda.
6. **Verifikasi selalu.** Jangan langsung percaya output AI tanpa pengecekan, terutama untuk kode.

### Checklist Akhir Workshop

- [ ] Saya bisa men-generate test cases dari requirements menggunakan AI
- [ ] Saya bisa mengkonversi manual test ke automation script dengan AI
- [ ] Saya bisa men-debug failing test dengan bantuan AI
- [ ] Saya bisa menulis bug report profesional dengan bantuan AI
- [ ] Saya bisa men-generate API test dari dokumentasi
- [ ] Saya bisa membuat test plan menggunakan AI
- [ ] Saya memahami kapan dan bagaimana menggunakan AI secara efektif dalam workflow QA
