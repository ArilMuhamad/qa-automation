# QA Automation (Playwright + GitHub Actions)

Template repo untuk Web E2E Automation Testing **TalentsMapping** menggunakan **Playwright** dan **GitHub Actions**, dipisah untuk 3 environment:

| Environment | URL | Workflow GitHub Actions |
| --- | --- | --- |
| **Development** | https://dev.talentsmapping.id/ | `.github/workflows/test-dev.yml` |
| **Staging** | https://staging.talentsmapping.id/ | `.github/workflows/test-staging.yml` |
| **Production** | https://talentsmapping.id/ | `.github/workflows/test-prod.yml` |

## Menjalankan Secara Lokal

Install dependencies & browser:
```bash
npm install
npx playwright install chromium
```

Jalankan per environment (macOS/Linux/Git Bash):
```bash
npm run test:dev
npm run test:staging
npm run test:prod
```

Jalankan per environment (Windows PowerShell):
```powershell
$env:ENV="dev"; npx playwright test
$env:ENV="staging"; npx playwright test
$env:ENV="prod"; npx playwright test
```

Untuk melihat laporan HTML:
```bash
npm run report
```
