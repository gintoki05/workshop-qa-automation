# Lab 2: Menulis Test Automation dengan AI

> **Durasi:** 45 menit
> **Tingkat:** Menengah

---

## Tujuan Pembelajaran

Setelah menyelesaikan lab ini, peserta mampu:
- Menggunakan AI untuk mengkonversi manual test case ke automation script
- Men-generate Page Object Model dari HTML structure
- Menggunakan AI untuk men-debug failing test

## Prasyarat

- Pemahaman dasar tentang **Playwright** atau **Cypress**
- Familiar dengan **JavaScript/TypeScript**
- Sudah menyelesaikan Lab 1
- (Opsional) Node.js terinstall untuk menjalankan script

---

## Exercise 1: Convert Manual Test Case ke Playwright Script (15 menit)

### Konteks

Anda memiliki manual test case berikut yang perlu diautomasi:

```
Test Case: TC-LOGIN-001
Judul: Verifikasi login berhasil dengan kredensial valid

Precondition:
- User sudah terdaftar dengan email: testuser@example.com, password: Test@1234
- Halaman login bisa diakses di https://app.example.com/login

Steps:
1. Buka halaman login
2. Masukkan email "testuser@example.com" di field email
3. Masukkan password "Test@1234" di field password
4. Klik tombol "Masuk"
5. Tunggu hingga halaman dashboard muncul

Expected Result:
- User diarahkan ke halaman /dashboard
- Nama user ditampilkan di navbar
- Pesan "Selamat datang, Test User" muncul
```

### Langkah 1: Prompt Dasar untuk Konversi

```
Konversi manual test case berikut ke Playwright test script menggunakan
TypeScript:

[paste test case di atas]

Gunakan best practices:
- Gunakan data-testid untuk selector
- Tambahkan assertion yang proper
- Gunakan async/await pattern
- Tambahkan meaningful test description
```

### Langkah 2: Minta Penambahan Best Practices

```
Tingkatkan script Playwright di atas dengan:

1. Setup dan teardown (beforeEach, afterEach)
2. Custom error messages pada setiap assertion
3. Screenshot on failure
4. Retry logic untuk flaky elements
5. Environment variable untuk base URL dan credentials
6. Proper wait strategy (bukan hard-coded timeout)
```

### Langkah 3: Generate Multiple Test Cases Sekaligus

```
Dari script login di atas, buatkan juga Playwright test untuk skenario:

1. Login gagal - email salah
2. Login gagal - password salah
3. Login gagal - field kosong
4. Account lockout setelah 5x gagal

Gunakan describe block yang rapi dan data-driven approach jika memungkinkan.
Pastikan setiap test independent (tidak bergantung pada test lain).
```

### Contoh Output yang Diharapkan

```typescript
import { test, expect } from '@playwright/test';

// Konfigurasi
const BASE_URL = process.env.BASE_URL || 'https://app.example.com';

test.describe('Login Feature', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/login`);
    await expect(page.getByTestId('login-form')).toBeVisible();
  });

  test('TC-LOGIN-001: Login berhasil dengan kredensial valid', async ({ page }) => {
    // Step 1-2: Masukkan email
    await page.getByTestId('email-input').fill('testuser@example.com');

    // Step 3: Masukkan password
    await page.getByTestId('password-input').fill('Test@1234');

    // Step 4: Klik tombol Masuk
    await page.getByTestId('login-button').click();

    // Step 5: Verifikasi redirect ke dashboard
    await expect(page).toHaveURL(/.*\/dashboard/, {
      timeout: 10000,
    });

    // Verifikasi nama user di navbar
    await expect(page.getByTestId('user-name')).toHaveText('Test User');

    // Verifikasi pesan selamat datang
    await expect(page.getByText('Selamat datang, Test User')).toBeVisible();
  });

  test('TC-LOGIN-002: Login gagal - email salah', async ({ page }) => {
    await page.getByTestId('email-input').fill('wrong@example.com');
    await page.getByTestId('password-input').fill('Test@1234');
    await page.getByTestId('login-button').click();

    await expect(page.getByTestId('error-message')).toHaveText(
      'Email atau password salah'
    );
    await expect(page).toHaveURL(/.*\/login/);
  });

  // Data-driven test untuk validasi field kosong
  const emptyFieldCases = [
    { name: 'email kosong', email: '', password: 'Test@1234', error: 'Email wajib diisi' },
    { name: 'password kosong', email: 'testuser@example.com', password: '', error: 'Password wajib diisi' },
    { name: 'semua field kosong', email: '', password: '', error: 'Email wajib diisi' },
  ];

  for (const tc of emptyFieldCases) {
    test(`TC-LOGIN-003: Login gagal - ${tc.name}`, async ({ page }) => {
      if (tc.email) await page.getByTestId('email-input').fill(tc.email);
      if (tc.password) await page.getByTestId('password-input').fill(tc.password);
      await page.getByTestId('login-button').click();

      await expect(page.getByText(tc.error)).toBeVisible();
    });
  }
});
```

### Tips untuk Exercise 1

- Berikan AI **informasi tentang selector** yang digunakan di aplikasi Anda (data-testid, class names, dll).
- Minta AI menjelaskan **setiap baris kode** jika Anda belum familiar dengan Playwright.
- Selalu minta **assertion yang spesifik**, bukan hanya cek URL.
- Gunakan **data-driven approach** untuk test yang serupa tapi beda data.

---

## Exercise 2: Generate Page Object Model dari HTML (15 menit)

### Konteks

Anda memiliki HTML structure halaman login berikut:

```html
<div class="login-container" data-testid="login-page">
  <form class="login-form" data-testid="login-form">
    <h1 class="title">Masuk ke Akun Anda</h1>

    <div class="form-group">
      <label for="email">Email</label>
      <input
        type="email"
        id="email"
        name="email"
        data-testid="email-input"
        placeholder="Masukkan email Anda"
        required
      />
      <span class="error-text" data-testid="email-error"></span>
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <div class="password-wrapper">
        <input
          type="password"
          id="password"
          name="password"
          data-testid="password-input"
          placeholder="Masukkan password Anda"
          required
        />
        <button type="button" data-testid="toggle-password" class="toggle-btn">
          <i class="icon-eye"></i>
        </button>
      </div>
      <span class="error-text" data-testid="password-error"></span>
    </div>

    <div class="form-group checkbox">
      <input type="checkbox" id="remember" data-testid="remember-checkbox" />
      <label for="remember">Ingat saya</label>
    </div>

    <button type="submit" data-testid="login-button" class="btn-primary">
      Masuk
    </button>

    <div class="links">
      <a href="/forgot-password" data-testid="forgot-password-link">
        Lupa password?
      </a>
      <a href="/register" data-testid="register-link">
        Daftar akun baru
      </a>
    </div>

    <div class="alert" data-testid="alert-message" role="alert" hidden>
    </div>
  </form>
</div>
```

### Langkah 1: Generate Page Object Model

```
Dari HTML structure berikut, buatkan Page Object Model (POM) untuk Playwright
menggunakan TypeScript:

[paste HTML di atas]

Persyaratan:
- Gunakan data-testid sebagai selector utama
- Buat method untuk setiap aksi user (login, toggle password, dll)
- Tambahkan getter untuk setiap element penting
- Buat helper method untuk assertion (verifyLoginSuccess, verifyError, dll)
- Ikuti naming convention yang konsisten
- Tambahkan JSDoc comments
```

### Langkah 2: Generate Test yang Menggunakan POM

```
Dari Page Object Model LoginPage yang sudah dibuat, buatkan contoh test file
yang menggunakan POM tersebut.

Buat test untuk:
1. Login berhasil
2. Login gagal
3. Validasi field kosong
4. Fungsi show/hide password
5. Remember me checkbox
6. Navigasi ke halaman forgot password dan register

Pastikan test bersih dan hanya memanggil method dari POM, tidak langsung
mengakses selector.
```

### Contoh Output yang Diharapkan

**Page Object Model:**

```typescript
import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object Model untuk halaman Login.
 * Meng-encapsulate semua interaksi dengan halaman login.
 */
export class LoginPage {
  readonly page: Page;

  // Elements
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly togglePasswordButton: Locator;
  readonly rememberCheckbox: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;
  readonly alertMessage: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByTestId('email-input');
    this.passwordInput = page.getByTestId('password-input');
    this.loginButton = page.getByTestId('login-button');
    this.togglePasswordButton = page.getByTestId('toggle-password');
    this.rememberCheckbox = page.getByTestId('remember-checkbox');
    this.forgotPasswordLink = page.getByTestId('forgot-password-link');
    this.registerLink = page.getByTestId('register-link');
    this.alertMessage = page.getByTestId('alert-message');
    this.emailError = page.getByTestId('email-error');
    this.passwordError = page.getByTestId('password-error');
  }

  /** Navigasi ke halaman login */
  async navigate(): Promise<void> {
    await this.page.goto('/login');
    await expect(this.page.getByTestId('login-form')).toBeVisible();
  }

  /** Melakukan login dengan email dan password */
  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Klik toggle show/hide password */
  async togglePasswordVisibility(): Promise<void> {
    await this.togglePasswordButton.click();
  }

  /** Centang checkbox Remember Me */
  async checkRememberMe(): Promise<void> {
    await this.rememberCheckbox.check();
  }

  /** Verifikasi login berhasil */
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.page).toHaveURL(/.*\/dashboard/);
  }

  /** Verifikasi pesan error muncul */
  async verifyErrorMessage(message: string): Promise<void> {
    await expect(this.alertMessage).toBeVisible();
    await expect(this.alertMessage).toHaveText(message);
  }

  /** Verifikasi tipe input password (text/password) */
  async verifyPasswordFieldType(type: 'text' | 'password'): Promise<void> {
    await expect(this.passwordInput).toHaveAttribute('type', type);
  }
}
```

**Test menggunakan POM:**

```typescript
import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';

test.describe('Login Page', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('login berhasil dengan kredensial valid', async () => {
    await loginPage.login('testuser@example.com', 'Test@1234');
    await loginPage.verifyLoginSuccess();
  });

  test('toggle show/hide password', async () => {
    await loginPage.passwordInput.fill('Test@1234');
    await loginPage.verifyPasswordFieldType('password');

    await loginPage.togglePasswordVisibility();
    await loginPage.verifyPasswordFieldType('text');

    await loginPage.togglePasswordVisibility();
    await loginPage.verifyPasswordFieldType('password');
  });
});
```

### Tips untuk Exercise 2

- Berikan **HTML yang lengkap** ke AI agar selector yang di-generate akurat.
- Minta AI menggunakan **data-testid** sebagai prioritas utama selector (paling stabil).
- Page Object sebaiknya **tidak berisi assertion logic** yang terlalu spesifik. Buat method helper terpisah.
- Minta AI menambahkan **TypeScript types** untuk autocomplete yang lebih baik.

---

## Exercise 3: Debug Failing Test dengan AI (15 menit)

### Konteks

Anda memiliki test script Playwright berikut yang gagal saat dijalankan. Tugas Anda adalah menggunakan AI untuk menemukan dan memperbaiki masalahnya.

### Test Code yang Bermasalah

```typescript
import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {

  test('menambahkan produk ke keranjang', async ({ page }) => {
    await page.goto('https://app.example.com/products');

    // Klik tombol "Tambah ke Keranjang" pada produk pertama
    await page.click('.product-card:first-child .add-to-cart');

    // Tunggu notifikasi muncul
    const notification = page.locator('.notification-success');
    expect(notification).toBeVisible();

    // Verifikasi jumlah item di keranjang
    const cartBadge = page.locator('.cart-badge');
    expect(cartBadge).toHaveText('1');

    // Buka halaman keranjang
    page.click('.cart-icon');

    // Verifikasi produk ada di keranjang
    await page.waitForTimeout(5000);
    const cartItem = page.locator('.cart-item');
    expect(cartItem).toHaveCount(1);

    // Verifikasi total harga
    const totalPrice = page.locator('.total-price');
    expect(totalPrice).toContainText('Rp');
  });

  test('menghapus produk dari keranjang', async ({ page }) => {
    // Langsung buka keranjang tanpa setup
    await page.goto('https://app.example.com/cart');

    const deleteBtn = page.locator('.delete-item').first();
    await deleteBtn.click();

    // Tunggu animasi selesai
    await page.waitForTimeout(2000);

    const emptyMessage = page.locator('.empty-cart-message');
    expect(emptyMessage).toBeVisible();
  });
});
```

### Langkah 1: Minta AI Mengidentifikasi Masalah

```
Analisa Playwright test script berikut. Temukan semua bug dan masalah:

[paste kode bermasalah di atas]

Untuk setiap masalah yang ditemukan, jelaskan:
1. Baris mana yang bermasalah
2. Apa masalahnya
3. Kenapa itu masalah
4. Bagaimana cara memperbaikinya
```

### Langkah 2: Minta AI Memperbaiki Kode

```
Perbaiki semua masalah yang ditemukan pada script di atas.
Berikan versi kode yang sudah diperbaiki lengkap, dengan komentar
yang menjelaskan setiap perbaikan yang dilakukan.
```

### Langkah 3: Minta AI Menambahkan Error Handling

```
Dari kode yang sudah diperbaiki, tambahkan:
1. Proper error handling dan custom error messages
2. Retry mechanism untuk unstable elements
3. Screenshot capture saat test gagal
4. Logging untuk debugging
5. Cleanup di afterEach (hapus item dari cart)
```

### Daftar Bug yang Harus Ditemukan

Berikut adalah bug yang tersembunyi dalam kode di atas. Gunakan AI untuk menemukan semuanya:

| # | Baris | Masalah | Penjelasan |
|---|-------|---------|------------|
| 1 | `expect(notification).toBeVisible()` | Missing `await` | Assertion Playwright bersifat async, tanpa `await` test tidak menunggu hasilnya |
| 2 | `expect(cartBadge).toHaveText('1')` | Missing `await` | Sama seperti di atas |
| 3 | `page.click('.cart-icon')` | Missing `await` | Aksi click harus di-await agar selesai sebelum lanjut |
| 4 | `page.waitForTimeout(5000)` | Hard-coded timeout | Tidak reliable, gunakan `waitForSelector` atau auto-waiting assertion |
| 5 | `expect(cartItem).toHaveCount(1)` | Missing `await` | Assertion async tanpa await |
| 6 | `expect(totalPrice).toContainText('Rp')` | Missing `await` | Assertion async tanpa await |
| 7 | Test kedua | Tidak ada test data setup | Test bergantung pada state dari test lain, melanggar prinsip test independence |
| 8 | `.product-card:first-child .add-to-cart` | Brittle CSS selector | Sebaiknya gunakan data-testid |
| 9 | `waitForTimeout(2000)` | Anti-pattern | Hard-coded wait, gunakan proper assertion atau waitFor |

### Contoh Output Kode yang Sudah Diperbaiki

```typescript
import { test, expect } from '@playwright/test';

test.describe('Shopping Cart', () => {

  test.beforeEach(async ({ page }) => {
    // Setup: pastikan keranjang kosong sebelum setiap test
    await page.goto('https://app.example.com/cart');
    // Logika untuk mengosongkan keranjang jika perlu
  });

  test('menambahkan produk ke keranjang', async ({ page }) => {
    await page.goto('https://app.example.com/products');

    // FIX: gunakan data-testid selector
    await page.getByTestId('add-to-cart-btn').first().click();

    // FIX: tambahkan await pada assertion
    const notification = page.locator('[data-testid="notification-success"]');
    await expect(notification).toBeVisible();

    // FIX: tambahkan await
    const cartBadge = page.getByTestId('cart-badge');
    await expect(cartBadge).toHaveText('1');

    // FIX: tambahkan await pada click
    await page.getByTestId('cart-icon').click();

    // FIX: gunakan assertion auto-waiting, bukan waitForTimeout
    const cartItem = page.getByTestId('cart-item');
    await expect(cartItem).toHaveCount(1);

    // FIX: tambahkan await
    const totalPrice = page.getByTestId('total-price');
    await expect(totalPrice).toContainText('Rp');
  });

  test('menghapus produk dari keranjang', async ({ page }) => {
    // FIX: setup test data dulu (tambahkan produk ke keranjang)
    await page.goto('https://app.example.com/products');
    await page.getByTestId('add-to-cart-btn').first().click();
    await expect(page.getByTestId('notification-success')).toBeVisible();

    // Baru buka keranjang
    await page.getByTestId('cart-icon').click();
    await expect(page.getByTestId('cart-item')).toHaveCount(1);

    // Hapus item
    await page.getByTestId('delete-item-btn').first().click();

    // FIX: gunakan assertion auto-waiting
    const emptyMessage = page.getByTestId('empty-cart-message');
    await expect(emptyMessage).toBeVisible();
  });
});
```

### Tips untuk Exercise 3

- Saat minta AI men-debug, **sertakan juga error message** dari test runner jika ada.
- Minta AI menjelaskan **kenapa** sesuatu salah, bukan hanya memberikan fix.
- Pola kesalahan yang paling umum di Playwright: **missing `await`** pada assertion dan action.
- Gunakan AI untuk **review kode** sebelum menjalankan test, lebih efisien daripada debug setelah gagal.
- Biasakan menggunakan **auto-waiting assertion** daripada `waitForTimeout`.

---

## Ringkasan & Poin Penting

### Prompt Cheat Sheet untuk Test Automation

| Kebutuhan | Prompt Pattern |
|-----------|---------------|
| Convert manual ke automation | "Konversi test case berikut ke [framework] script: ..." |
| Generate POM | "Dari HTML berikut, buatkan Page Object Model untuk [framework]: ..." |
| Debug test | "Analisa test script berikut, temukan semua bug: ..." |
| Tambah best practices | "Tingkatkan script berikut dengan [best practice]: ..." |
| Data-driven test | "Buat data-driven test dari skenario berikut: ..." |

### Checklist Sebelum Lanjut ke Lab 3

- [ ] Saya bisa mengkonversi manual test case ke Playwright script menggunakan AI
- [ ] Saya memahami pattern Page Object Model dan bisa men-generate-nya dengan AI
- [ ] Saya bisa menggunakan AI untuk men-debug dan memperbaiki failing test
- [ ] Saya memahami common pitfalls dalam test automation (missing await, hard-coded timeout, dll)
