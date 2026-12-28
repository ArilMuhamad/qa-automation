# QA Automation (Playwright + GitHub Actions)

Template repo untuk Web E2E Automation Testing menggunakan **Playwright** dan **GitHub Actions**.

## Menjalankan Secara Lokal

```bash
npm install
npx playwright install chromium
npm test
```

Untuk melihat laporan HTML:

```bash
npm run report
```

## GitHub Actions

Workflow otomatis berjalan di `.github/workflows/playwright.yml` setiap kali:
- Ada `push` ke branch `main` / `master`
- Ada `pull_request` ke branch `main` / `master`
- Dijalankan manual lewat tab **Actions → Playwright Tests → Run workflow**

Hasil report HTML tersimpan otomatis sebagai **Artifact** (`playwright-report`) di setiap run.
