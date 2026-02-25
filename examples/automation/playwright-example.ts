/**
 * Contoh Test Automation dengan Playwright + TypeScript
 * Mendemonstrasikan pola AI-assisted testing untuk workshop QA AI
 *
 * File ini menunjukkan bagaimana QA Engineer bisa menggunakan AI untuk:
 * 1. Generate Page Object Model
 * 2. Generate test cases dari requirement
 * 3. Refine dan improve hasil AI secara manual
 */

import { test, expect, type Page, type Locator } from "@playwright/test";

// =============================================================================
// PAGE OBJECT MODEL
// [AI-GENERATED] - Dibuat menggunakan prompt:
// "Buatkan Page Object Model dalam TypeScript/Playwright untuk halaman Login
//  dengan field username, password, remember me checkbox, dan tombol login"
// =============================================================================

class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByTestId("username");
    this.passwordInput = page.getByTestId("password");
    this.rememberMeCheckbox = page.getByLabel("Ingat saya");
    this.loginButton = page.getByRole("button", { name: "Masuk" });
    this.errorMessage = page.getByTestId("error-message");
    this.forgotPasswordLink = page.getByRole("link", {
      name: "Lupa password?",
    });
  }

  /** Navigasi ke halaman login */
  async goto() {
    await this.page.goto("/login");
    await this.page.waitForLoadState("domcontentloaded");
  }

  /** Login dengan kredensial yang diberikan */
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Login dengan opsi remember me */
  async loginWithRememberMe(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.rememberMeCheckbox.check();
    await this.loginButton.click();
  }

  /** Ambil teks error message */
  async getErrorText(): Promise<string> {
    await this.errorMessage.waitFor({ state: "visible", timeout: 5000 });
    return (await this.errorMessage.textContent()) ?? "";
  }
}

// =============================================================================
// [AI-GENERATED] Page Object untuk Dashboard
// Dibuat menggunakan prompt:
// "Buatkan POM untuk halaman Dashboard yang menampilkan nama user di header,
//  navigation menu, dan tabel data"
// =============================================================================

class DashboardPage {
  readonly page: Page;
  readonly userDisplayName: Locator;
  readonly logoutButton: Locator;
  readonly navigationMenu: Locator;
  readonly dataTable: Locator;
  readonly welcomeMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userDisplayName = page.getByTestId("user-display-name");
    this.logoutButton = page.getByRole("button", { name: "Keluar" });
    this.navigationMenu = page.getByRole("navigation");
    this.dataTable = page.getByTestId("data-table");
    this.welcomeMessage = page.getByTestId("welcome-message");
  }

  /** Verifikasi halaman dashboard sudah dimuat */
  async expectLoaded() {
    await expect(this.welcomeMessage).toBeVisible({ timeout: 10000 });
  }

  /** Ambil nama user yang ditampilkan */
  async getUserName(): Promise<string> {
    return (await this.userDisplayName.textContent()) ?? "";
  }

  /** Logout dari dashboard */
  async logout() {
    await this.logoutButton.click();
  }
}

// =============================================================================
// PAGE OBJECT UNTUK FORM VALIDATION
// [MANUALLY REFINED] - Awalnya di-generate AI, lalu ditambahkan:
// - Helper method untuk isi form sebagian (partial fill)
// - Method untuk verifikasi inline validation per field
// - Handling untuk form submission yang async
// =============================================================================

class RegistrationFormPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly confirmPasswordInput: Locator;
  readonly phoneInput: Locator;
  readonly termsCheckbox: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.getByTestId("reg-name");
    this.emailInput = page.getByTestId("reg-email");
    this.passwordInput = page.getByTestId("reg-password");
    this.confirmPasswordInput = page.getByTestId("reg-confirm-password");
    this.phoneInput = page.getByTestId("reg-phone");
    this.termsCheckbox = page.getByLabel("Saya setuju dengan syarat dan ketentuan");
    this.submitButton = page.getByRole("button", { name: "Daftar" });
    this.successMessage = page.getByTestId("success-message");
  }

  async goto() {
    await this.page.goto("/register");
    await this.page.waitForLoadState("domcontentloaded");
  }

  /**
   * Isi seluruh form registrasi.
   * [MANUALLY REFINED] Ditambahkan parameter opsional agar bisa partial fill
   * untuk testing skenario field kosong.
   */
  async fillForm(data: {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    phone?: string;
    acceptTerms?: boolean;
  }) {
    if (data.name !== undefined) await this.nameInput.fill(data.name);
    if (data.email !== undefined) await this.emailInput.fill(data.email);
    if (data.password !== undefined)
      await this.passwordInput.fill(data.password);
    if (data.confirmPassword !== undefined)
      await this.confirmPasswordInput.fill(data.confirmPassword);
    if (data.phone !== undefined) await this.phoneInput.fill(data.phone);
    if (data.acceptTerms) await this.termsCheckbox.check();
  }

  async submit() {
    await this.submitButton.click();
  }

  /**
   * Ambil pesan error inline untuk field tertentu.
   * [MANUALLY REFINED] AI awalnya generate satu method per field,
   * direfactor jadi satu method generik yang menerima nama field.
   */
  async getFieldError(fieldTestId: string): Promise<string> {
    const errorLocator = this.page.getByTestId(`${fieldTestId}-error`);
    await errorLocator.waitFor({ state: "visible", timeout: 3000 });
    return (await errorLocator.textContent()) ?? "";
  }

  /** Cek apakah field tertentu menampilkan error */
  async hasFieldError(fieldTestId: string): Promise<boolean> {
    const errorLocator = this.page.getByTestId(`${fieldTestId}-error`);
    return errorLocator.isVisible();
  }
}

// =============================================================================
// TEST SUITE: LOGIN PAGE
// [AI-GENERATED] test cases, [MANUALLY REFINED] assertions dan wait strategy
// =============================================================================

test.describe("Login Page", () => {
  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.goto();
  });

  // --- Positive Tests ---

  test("berhasil login dengan kredensial valid", async () => {
    await loginPage.login("testuser", "Password123");

    // [MANUALLY REFINED] Tambahkan wait untuk navigasi selesai
    await dashboardPage.expectLoaded();

    const userName = await dashboardPage.getUserName();
    expect(userName).toContain("testuser");
  });

  test("berhasil login dengan remember me aktif", async ({ page }) => {
    await loginPage.loginWithRememberMe("testuser", "Password123");
    await dashboardPage.expectLoaded();

    // [MANUALLY REFINED] Verifikasi cookie remember me tersimpan
    const cookies = await page.context().cookies();
    const rememberCookie = cookies.find((c) => c.name === "remember_token");
    expect(rememberCookie).toBeDefined();
    expect(rememberCookie!.expires).toBeGreaterThan(Date.now() / 1000);
  });

  // --- Negative Tests ---

  // [AI-GENERATED] Test cases untuk login gagal
  test("menampilkan error untuk password salah", async () => {
    await loginPage.login("testuser", "WrongPassword");

    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain("Username atau password salah");
  });

  test("menampilkan error untuk username tidak terdaftar", async () => {
    await loginPage.login("nonexistent_user", "Password123");

    const errorText = await loginPage.getErrorText();
    expect(errorText).toContain("Username atau password salah");

    // [MANUALLY REFINED] Pastikan pesan error tidak membocorkan informasi
    // apakah username terdaftar atau tidak (security best practice)
    expect(errorText).not.toContain("tidak terdaftar");
    expect(errorText).not.toContain("not found");
  });

  test("menampilkan error untuk field kosong", async () => {
    await loginPage.loginButton.click();

    // [MANUALLY REFINED] Cek validasi HTML5 native
    const usernameValidation = await loginPage.usernameInput.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );
    expect(usernameValidation).toBeTruthy();
  });

  // --- Edge Cases ---

  // [MANUALLY REFINED] Test ini ditambahkan manual karena AI tidak memikirkan
  // skenario SQL injection dan XSS pada form login
  test("menangani input berbahaya dengan aman", async () => {
    const maliciousInputs = [
      "' OR '1'='1' --",
      '<script>alert("xss")</script>',
      "admin'; DROP TABLE users;--",
    ];

    for (const input of maliciousInputs) {
      await loginPage.goto();
      await loginPage.login(input, input);

      const errorText = await loginPage.getErrorText();
      expect(errorText).toContain("Username atau password salah");

      // Pastikan tidak ada script execution
      const pageContent = await loginPage.page.content();
      expect(pageContent).not.toContain("<script>alert");
    }
  });

  test("tombol login disabled selama proses request", async ({ page }) => {
    await loginPage.usernameInput.fill("testuser");
    await loginPage.passwordInput.fill("Password123");

    // [MANUALLY REFINED] Intercept API call untuk memperlambat response
    await page.route("**/api/auth/login", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.continue();
    });

    await loginPage.loginButton.click();
    await expect(loginPage.loginButton).toBeDisabled();
  });
});

// =============================================================================
// TEST SUITE: FORM VALIDATION (REGISTRATION)
// [AI-GENERATED] Struktur test dari prompt, [MANUALLY REFINED] data dan assertions
// =============================================================================

test.describe("Form Validasi Registrasi", () => {
  let formPage: RegistrationFormPage;

  test.beforeEach(async ({ page }) => {
    formPage = new RegistrationFormPage(page);
    await formPage.goto();
  });

  // [AI-GENERATED] Data-driven positive test
  const validFormData = {
    name: "Budi Santoso",
    email: "budi.santoso@example.com",
    password: "SecurePass123",
    confirmPassword: "SecurePass123",
    phone: "081234567890",
    acceptTerms: true,
  };

  test("registrasi berhasil dengan data valid", async () => {
    await formPage.fillForm(validFormData);
    await formPage.submit();

    await expect(formPage.successMessage).toBeVisible({ timeout: 5000 });
  });

  // [AI-GENERATED] Boundary value tests untuk nama
  test.describe("Validasi field Nama", () => {
    test("menolak nama kurang dari 3 karakter", async () => {
      await formPage.fillForm({ ...validFormData, name: "AB" });
      await formPage.submit();

      const error = await formPage.getFieldError("reg-name");
      expect(error).toContain("minimal 3 karakter");
    });

    test("menerima nama tepat 3 karakter", async () => {
      await formPage.fillForm({ ...validFormData, name: "Adi" });
      await formPage.submit();

      const hasError = await formPage.hasFieldError("reg-name");
      expect(hasError).toBeFalsy();
    });

    // [MANUALLY REFINED] Tambahkan test untuk karakter Unicode (nama Indonesia)
    test("menerima nama dengan karakter Unicode", async () => {
      await formPage.fillForm({
        ...validFormData,
        name: "Muhammad Rafi'i Al-Fath",
      });
      await formPage.submit();

      const hasError = await formPage.hasFieldError("reg-name");
      expect(hasError).toBeFalsy();
    });
  });

  // [AI-GENERATED] Validasi email
  test.describe("Validasi field Email", () => {
    const invalidEmails = [
      { email: "tanpa-at.com", desc: "tanpa @" },
      { email: "@tanpa-local.com", desc: "tanpa local part" },
      { email: "user@", desc: "tanpa domain" },
      { email: "user@.com", desc: "domain dimulai titik" },
      { email: "user space@mail.com", desc: "mengandung spasi" },
    ];

    for (const { email, desc } of invalidEmails) {
      test(`menolak email ${desc}: "${email}"`, async () => {
        await formPage.fillForm({ ...validFormData, email });
        await formPage.submit();

        const hasError = await formPage.hasFieldError("reg-email");
        expect(hasError).toBeTruthy();
      });
    }
  });

  // [AI-GENERATED] Validasi password
  test.describe("Validasi field Password", () => {
    test("menolak password kurang dari 8 karakter", async () => {
      await formPage.fillForm({
        ...validFormData,
        password: "Short1",
        confirmPassword: "Short1",
      });
      await formPage.submit();

      const error = await formPage.getFieldError("reg-password");
      expect(error).toContain("minimal 8 karakter");
    });

    test("menolak password tanpa angka", async () => {
      await formPage.fillForm({
        ...validFormData,
        password: "NoNumbersHere",
        confirmPassword: "NoNumbersHere",
      });
      await formPage.submit();

      const error = await formPage.getFieldError("reg-password");
      expect(error).toContain("harus mengandung angka");
    });

    // [MANUALLY REFINED] Test confirm password mismatch
    test("menolak jika confirm password tidak cocok", async () => {
      await formPage.fillForm({
        ...validFormData,
        password: "SecurePass123",
        confirmPassword: "DifferentPass123",
      });
      await formPage.submit();

      const error = await formPage.getFieldError("reg-confirm-password");
      expect(error).toContain("password tidak cocok");
    });
  });

  // [MANUALLY REFINED] Validasi nomor telepon Indonesia
  test.describe("Validasi Nomor Telepon Indonesia", () => {
    const phoneTestCases = [
      { phone: "08123456789", valid: true, desc: "format 08xx valid" },
      { phone: "+6281234567890", valid: true, desc: "format +62 valid" },
      { phone: "123456", valid: false, desc: "terlalu pendek" },
      { phone: "0812345678901234", valid: false, desc: "terlalu panjang" },
      { phone: "abcdefghijk", valid: false, desc: "bukan angka" },
    ];

    for (const { phone, valid, desc } of phoneTestCases) {
      test(`${valid ? "menerima" : "menolak"} nomor telepon ${desc}`, async () => {
        await formPage.fillForm({ ...validFormData, phone });
        await formPage.submit();

        const hasError = await formPage.hasFieldError("reg-phone");
        expect(hasError).toBe(!valid);
      });
    }
  });

  // [MANUALLY REFINED] Test untuk terms and conditions
  test("menolak submit jika syarat dan ketentuan belum dicentang", async () => {
    await formPage.fillForm({ ...validFormData, acceptTerms: false });
    await formPage.submit();

    const error = await formPage.getFieldError("reg-terms");
    expect(error).toBeTruthy();
  });
});
