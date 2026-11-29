# KaamKhaata – Voice-first work, attendance and wage tracker

KaamKhaata is a demo prototype for daily-wage workers and small employers in India. Workers can view employer-posted records and add clearly labelled self-reported work/payment entries through the confirmed voice assistant; employers manage worker records, jobs, attendance and payments.

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Run with Docker

```bash
docker compose up --build
```

Open `http://localhost:3000`.

## Demo portals

The login screen provides worker sign-in only. Employers can sign in or register a company account.

### Worker portal
- Workers sign in using credentials supplied by their employer.
- Personal attendance dashboard with monthly calendar, workday and wage totals, recent records, and a weekly-hours chart when employers enter hours.
- Can see only their own attendance and payment records.
- Can open employer profiles from attendance history.
- Workers have two separate assistants: the voice assistant records work and payment details through speech or text, with editable extracted details and confirmation before saving; it also retains work/attendance reports and reminders. The AI finance assistant is conversational Q&A over saved earnings, workdays, payments, advances and pending balances. Both support voice or text in English, Hindi or Telugu.
- Can review and correct extracted workdays, wage, payment, employer and date before confirming a self-reported work/payment entry. Confirmed work and payment records update the dashboard and history and survive refresh in browser storage.
- Can create an in-browser reminder after confirmation.
- Cannot edit or delete employer-posted attendance or payments; self-reported records added through the voice assistant remain labelled for employer reconciliation.

### Employer portal
- Employers can register a company profile or sign in to an existing account.
- Dashboard and job/shift controls.
- Add workers with name, email, password, company, phone, location, role and wage details.
- Worker directory and individual worker profiles, including attendance and payment history.
- Both portals have editable profile pages.
- Employers can open the voice/text AI finance assistant to ask questions about their own workforce records; they do not have the worker voice-entry assistant.
- Deleting a worker profile disables that account's sign-in while preserving historical attendance and payment records.
- Attendance page to post Present, Half day or Absent records and optionally record hours/overtime for an active worker.
- Each worker profile shows only that worker's attendance and payment history for the signed-in employer.
- Payments page to record salary or advance payments, capture payment method and recording timestamp, notify only the selected worker, and open a detailed receipt in either portal.
- CSV export and browser print-to-PDF for the records visible to the signed-in account.

## Demo data and limitations

- This is a front-end prototype. Profiles, account records, attendance, payments and jobs are stored in browser `localStorage`; they survive logout and reload and sync between open tabs in the same browser, but clearing site data resets them.
- Passwords are PBKDF2-hashed in the browser, but this is not secure authentication: users can edit browser storage, data is not shared across devices, and there is no server-side authorization. Use a backend identity provider and database before using real worker data or passwords.
- Demo sign-in: worker `ravi@example.com` / `Ravi@123`; employer `ramesh@example.com` / `Ramesh@123`. Do not reuse these demo credentials.
- Speech recognition and speech playback depend on browser support, microphone permission and (for recognition in some browsers) an internet connection. Typed input is available as a fallback.
- Voice understanding is deterministic local pattern matching, not an AI model. Financial answers use records visible to the signed-in portal. Work and payment entries are never saved until the user reviews and confirms them; worker-entered voice records are labelled self-reported and should be reconciled with employer records. Browser speech recognition support and accuracy vary; recognition may use browser-provided services, while wage parsing and record storage remain local.
- Reminders are stored in this browser and surface in the app when it is open after the scheduled time. They are not operating-system notifications and cannot reliably alert while the browser is closed.
- The prototype does not yet model leave balances, holiday calendars, completed-job records, deductions, spending, or configurable overtime rates. Hours/overtime can be recorded but are not used to calculate extra pay.
- Payments created before timestamped receipts were added do not have a recorded-time or payment-method value; their details show that those fields were not recorded.
- PDF output uses the browser print dialog; choose “Save as PDF”. It is not a server-generated document.
- No external API key is required to start the app.
