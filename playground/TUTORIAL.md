# Tutorial Playground Workshop QA

Panduan ini menyambungkan output Sesi 3 (test plan dan test case) ke automation Playwright yang runnable.

## Tujuan

- Peserta mengikuti alur end-to-end: Plan -> Case -> Script -> Run -> Improve.
- Output akhir berupa file automation nyata di folder `playground`.

## Persiapan

1. Pastikan berada di root project `qa`.
2. Pastikan file dari Sesi 3 sudah ada:
- `playground/prompts/login-scenario.md`
- `playground/notes/prompt-review.md`
- `playground/notes/session-1.md`
3. Gunakan Codex atau Google Antigravity IDE.
4. Baca `playground/automation/PLAYWRIGHT-BEST-PRACTICES.md`.
5. Install Playwright:

```bash
npm i -D @playwright/test
npx playwright install
```

## Langkah 1: Pilih 3 Test Case Prioritas

1. Ambil test case dari output Sesi 3.
2. Pilih 3 skenario prioritas High (disarankan: 1 login positif, 1 login negatif, 1 todo flow).
3. Simpan ke `playground/notes/selected-testcases.md` dengan format:

```md
TC ID | Scenario | Priority | Reason to Automate
```

## Langkah 2: Konversi ke Script Playwright

1. Buka `playground/automation/playground-example.spec.js`.
2. Minta AI mengonversi 3 test case ke Playwright test.
3. Tempel hasil ke file tersebut.

Checklist implementasi:
- Satu test untuk satu perilaku.
- Gunakan locator stabil (`getByRole`, `getByLabel`, atau `data-test`).
- Gunakan assertion web-first.
- Jangan pakai `waitForTimeout`.

## Langkah 3: Jalankan Automation

Jalankan:

```bash
npx playwright test playground/automation/playground-example.spec.js
```

Jika perlu lihat report:

```bash
npx playwright show-report
```

## Langkah 4: Catat Hasil Run

Buat `playground/notes/automation-result.md` berisi:

- Daftar test yang pass.
- Daftar test yang fail.
- Root cause singkat untuk test yang fail.
- Fix plan (aksi perbaikan berikutnya).

## Output Akhir yang Wajib Ada

- `playground/notes/selected-testcases.md`
- `playground/automation/playground-example.spec.js`
- `playground/notes/automation-result.md`

## Kriteria Sukses Sesi

- Peserta tidak berhenti di test plan.
- Peserta menghasilkan minimal 1 file Playwright runnable.
- Peserta bisa menjelaskan hubungan antara test case Sesi 3 dan script automation yang dibuat.
