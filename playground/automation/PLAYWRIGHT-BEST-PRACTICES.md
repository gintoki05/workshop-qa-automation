# Playwright Best Practices (Workshop)

## Prinsip Utama

- Gunakan selector stabil: `getByRole`, `getByLabel`, `getByTestId`.
- Hindari selector rapuh berbasis struktur DOM panjang.
- Hindari `waitForTimeout`; andalkan auto-waiting Playwright.
- Pastikan setiap test independen (tidak bergantung urutan test lain).
- Simpan flow berulang di Page Object Model.

## Assertion

- Prioritaskan web-first assertions:
- `toBeVisible()`
- `toHaveURL()`
- `toContainText()`
- `toHaveValue()`

## Flaky Test Prevention

- Jangan hardcode sleep.
- Gunakan data test yang deterministic.
- Isolasi state user/session per test.
- Aktifkan trace/screenshot saat failure untuk analisis cepat.

## Review Checklist Sebelum Commit

- Apakah locator sudah semantik dan stabil?
- Apakah assertion mewakili ekspektasi bisnis?
- Apakah ada `waitForTimeout` yang tidak perlu?
- Apakah test bisa dijalankan sendiri dan tetap pass?
- Apakah ada duplikasi yang sebaiknya dipindah ke helper/POM?

