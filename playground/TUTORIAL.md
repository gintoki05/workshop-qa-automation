# Tutorial Playground Workshop QA

Panduan ini dibuat agar peserta bisa langsung praktik Playwright dalam 30-45 menit.

## Tujuan

- Memahami alur QA: prompt -> test scenario -> eksekusi -> catatan hasil.
- Mencoba automation Playwright sederhana tanpa mengganggu materi utama.

## Persiapan

1. Pastikan berada di root project `qa`.
2. Buka folder `playground`.
3. Siapkan tool AI (ChatGPT/Claude/Gemini) untuk latihan prompt.
4. Baca `playground/automation/PLAYWRIGHT-BEST-PRACTICES.md`.

## Langkah 1: Buat Prompt Test Scenario

1. Buat file baru di `playground/prompts`, contoh: `login-scenario.md`.
2. Isi dengan prompt berikut:

```md
Kamu adalah Senior QA Engineer.
Buatkan test scenario untuk fitur login dengan cakupan:
- Positive
- Negative
- Boundary
- Security

Format output:
ID | Category | Scenario | Expected Result | Priority
```

3. Jalankan prompt di AI tool pilihan.
4. Simpan hasil output AI ke file yang sama (`login-scenario.md`).

## Langkah 2: Validasi Hasil Prompt (Black-box mindset)

Checklist validasi cepat:

- Apakah ada skenario username/password kosong?
- Apakah ada invalid credential?
- Apakah ada case SQL Injection/XSS?
- Apakah expected result jelas dan terukur?
- Apakah priority sudah realistis?

Simpan temuan di `playground/notes/prompt-review.md`.

## Langkah 3: Coba Automation Playwright

1. Buka file `playground/automation/playground-example.spec.js`.
2. Ganti test placeholder sesuai skenario yang sudah dibuat.
3. Fokus latihan:
- Penamaan test harus jelas.
- Satu test untuk satu perilaku.
- Gunakan locator semantik (`getByRole`, `getByTestId`).
- Hindari `waitForTimeout`.

Contoh isi minimal:

```js
import { test, expect } from "@playwright/test";

test("should show error when username is empty", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.getByTestId("password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByTestId("error")).toContainText("Username is required");
});
```

## Langkah 4: Catat Hasil Eksperimen

Buat file `playground/notes/session-1.md` berisi:

- Prompt yang paling efektif
- 3 test scenario terbaik
- 1 hal yang masih membingungkan
- 1 action item untuk perbaikan

## Output Akhir yang Diharapkan

- `prompts/login-scenario.md`
- `notes/prompt-review.md`
- `automation/playground-example.spec.js` (format Playwright)
- `notes/session-1.md`

## Tips Fasilitator

- Tegaskan bahwa automation adalah bagian dari QA, bukan keseluruhan QA.
- Minta peserta membandingkan output AI sebelum vs sesudah prompt diperjelas.
- Diskusikan gap: test yang belum muncul dari AI tapi penting secara bisnis.
