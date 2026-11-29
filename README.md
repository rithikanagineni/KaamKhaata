# 🇮🇳 KaamKhaata – Voice-First Work & Wage Assistant

### Making work, attendance and wages easier to manage through voice.

KaamKhaata is a voice-friendly workforce and wage management platform designed for India's daily-wage workers and small employers. It brings work records, attendance, earnings and payments into one simple application, with dedicated portals for workers and employers.

Workers can record workdays, wages and payments using voice or text, review the extracted information, and confirm before saving. Employers can manage their workforce, post attendance, track payments and review individual worker records.

**Built for accessibility. Designed for transparency. Made for everyday work.**

---

## 🌟 Why KaamKhaata?

Many daily-wage workers and small employers still depend on notebooks, verbal agreements, phone calls and scattered messages to manage work and payments.

This can create problems such as:
- Difficulty remembering the number of days worked.
- Unclear wage and advance payment records.
- Difficulty tracking pending payments.
- Manual attendance management.
- Repeated communication between workers and employers.
- Language and typing barriers when using digital applications.

KaamKhaata aims to make these everyday activities easier through voice interaction, simple dashboards and transparent work records.

## ✨ Key Features

### 👷 Worker Portal

A personal workspace that helps workers understand their work and financial records.

- **Personal Dashboard:** View earnings, attendance, payments and pending wages.
- **Voice-Based Work Entry:** Record workdays, daily wages, advances and salary payments by speaking.
- **Text-Based Entry:** Enter work and payment information manually whenever preferred.
- **Editable Voice Transcripts:** Review and correct recognized speech before processing.
- **Smart Record Extraction:** Extract supported work and payment details into editable fields.
- **Confirmation Before Saving:** Review all extracted information and confirm before creating a financial record.
- **Weekly Attendance:** View personal attendance through a visual weekly attendance interface.
- **Attendance History:** Review previously recorded attendance.
- **Payment History:** View personal payment records and detailed transactions.
- **Earnings Overview:** Understand total earnings, received payments and pending balances.
- **AI Finance Assistant:** Ask questions about saved earnings, workdays, advances, payments and pending balances.
- **Weekly and Monthly Reports:** Review work and earnings summaries.
- **Employer Profiles:** View employer information and related work details.
- **Reminders and Work Notes:** Manage in-app reminders and personal work notes.
- **Data Export:** Export visible records as CSV or use the browser's print-to-PDF option.

### 🏢 Employer Portal

A dedicated workforce management workspace for small employers and contractors.

- **Employer Dashboard:** Get an overview of workers, jobs, attendance and payments.
- **Worker Management:** Manage the workforce and active worker records.
- **Job Management:** Create and manage job listings.
- **Attendance Management:** Record and post attendance for individual active workers.
- **Workday Tracking:** Record attendance, working hours and overtime.
- **Payment Management:** Record salary payments and advances.
- **Individual Worker Profiles:** Open a worker's profile and review their relevant information.
- **Attendance History:** View attendance records for individual workers.
- **Payment History:** Review individual worker payment records.
- **Payment Receipts:** Open detailed payment receipts.
- **AI Finance Assistant:** Ask questions about records available to the signed-in employer.

### 🎙️ Voice-First Experience

Speaking should be a natural way to record work information, not just an additional feature.

KaamKhaata includes:

- Browser-based speech recognition where supported.
- Speech synthesis for spoken responses where supported.
- English, Hindi and Telugu interface language options.
- Editable speech transcripts.
- Text-entry fallback when speech recognition is unavailable.
- Structured extraction of supported work and payment information.
- User confirmation before saving voice-entered financial records.

**Example voice input:**

> "I worked for six days this week. My daily wage is 700 rupees. I received 1000 rupees as an advance."

KaamKhaata extracts the information and presents a confirmation summary:

| Detail | Amount |
|---|---:|
| Working days | 6 |
| Daily wage | ₹700 |
| Total earnings | ₹4,200 |
| Advance received | ₹1,000 |
| Pending balance | ₹3,200 |

The user can review and edit the details before confirming.

### 🤖 AI Finance Assistant

The finance assistant helps users understand their saved financial information through natural-language questions.

Example questions:

- How much have I earned this month?
- How many days have I worked?
- How much payment have I received?
- What is my pending balance?
- How much advance have I received?
- Show my recent payments.
- What is the outstanding balance with an employer?

The finance assistant and worker Voice assistant are separate features.

**Technical note:** The current finance assistant uses deterministic local TypeScript parsing and saved browser records. It does not connect to an external AI model or require an API key.

---

## 🔄 How KaamKhaata Works

### Worker Workflow

1. Sign in to the Worker Portal.
2. Open the Voice assistant.
3. Speak or type work and payment details.
4. Review the recognized transcript.
5. Correct the extracted information if required.
6. Confirm the record before saving.
7. View updated earnings, payment history and financial summaries.

### Employer Workflow

1. Sign in to the Employer Portal.
2. Manage workers and job listings.
3. Select an active worker.
4. Record and post attendance.
5. Record salary payments or advances.
6. Review individual worker attendance and payment history.
7. Open payment receipts and manage workforce records.

---

## 💰 Wage Calculation Logic

KaamKhaata uses straightforward calculations to help users understand their earnings.

**Total Earnings**

`Working Days × Daily Wage`

**Pending Balance**

`Recorded Earnings − Recorded Payments Received`

Important calculation rules:

- Advances are counted as payments received.
- Advances are not deducted twice.
- Monetary values are represented in INR (₹).
- Employer-recorded overtime is not currently included in wage calculations.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend application |
| TypeScript | Application logic and type safety |
| Vite | Development server and build tool |
| Recharts | Financial charts and visualizations |
| Lucide React | Icons and interface elements |
| Browser LocalStorage | Prototype data persistence |
| Web Speech API | Browser-based speech recognition and synthesis |
| Docker | Containerized application |
| Nginx | Production frontend serving |

---

## 🚀 Getting Started

You can run KaamKhaata locally or through Docker.

### Prerequisites

- Node.js 20 or later
- npm
- Docker Desktop (for Docker execution)

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Open the project folder

```bash
cd kaamkhaata
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local address displayed by Vite, usually:

```text
http://localhost:5173
```

### 5. Build for production

```bash
npm run build
```

### 6. Run using Docker

```bash
docker compose up --build
```

Open:

```text
http://localhost:3000
```

---

## 🔐 Demo Accounts

Use the following credentials on the sign-in screen to explore both portals.

| Account | Email | Password |
|---|---|---|
| Worker | ravi@example.com | Ravi@123 |
| Employer | ramesh@example.com | Ramesh@123 |

These are public demonstration credentials intended only for testing the prototype.

Do not reuse these credentials or enter real passwords.

---

## 🌍 Language and Accessibility

KaamKhaata is designed with India's diverse language needs in mind.

Current interface language options:

- 🇮🇳 English
- 🇮🇳 हिंदी (Hindi)
- 🇮🇳 తెలుగు (Telugu)

The voice interaction experience depends on browser speech recognition and speech synthesis support.

Users can switch to text input whenever voice recognition is unavailable or inaccurate.

---

## 🔒 Data, Privacy and Current Limitations

KaamKhaata is currently a front-end prototype.

The following limitations are important:

- User profiles, attendance, payments, jobs, reminders and preferences are stored in browser `localStorage`.
- Records persist in the same browser but are not synchronized across different devices or users.
- There is currently no application server or database.
- The demo authentication system is not production-grade authentication.
- Browser storage can be inspected or modified by the device user.
- The finance assistant uses deterministic local parsing rather than an externally connected AI model.
- Speech recognition availability and accuracy depend on the browser, device, microphone, language, accent and network.
- Some browser speech-recognition implementations may use browser-provided external services.
- Reminders are in-app only and do not guarantee background notifications.
- Overtime is recorded but is not currently included in wage calculations.
- Leave balances, holiday calendars, deductions, spending and configurable overtime rates are not currently implemented.

**Important:** Do not use this prototype to store real sensitive personal or financial information. A production deployment requires secure authentication, server-side authorization, shared database storage, backups and appropriate privacy safeguards.

---

## 🔮 Future Enhancements

Our vision is to develop KaamKhaata into a more complete voice-first workforce management platform.

Potential future improvements include:

- Secure authentication for workers and employers.
- Shared cloud database and real-time synchronization.
- More Indian language and regional accent support.
- AI-powered voice understanding.
- Voice-based attendance queries and payment summaries.
- Automated payment reminders.
- Digital wage slips and downloadable receipts.
- Leave and holiday management.
- Overtime wage calculations.
- Job discovery and worker-employer matching.
- Secure employer-worker communication.
- Mobile-first experience and offline support.

---

## 🎯 Our Vision

We believe technology should make everyday work easier for everyone, including people who may not be comfortable typing into complex applications.

KaamKhaata aims to reduce the gap between traditional workforce management and accessible digital tools.

By bringing work records, attendance, wages and payments together with voice-friendly interaction, we hope to make everyday work management more transparent and understandable.

**Less paperwork. Clearer records. Better access through voice.**

---

## 🏆 Project Information

| Detail | Information |
|---|---|
| Project | KaamKhaata |
| Category | Voice-First Workforce & Wage Management |
| Hackathon | Scaler × Wispr – Build for Bharat |
| Round | Round 2 |
| Theme | Livelihoods and Small Business |
| Initial Geography | Telangana, India |
| Project Type | Working Prototype |

---

## 👩‍💻 Developed By

**Rithika Nagineni**

Artificial Intelligence & Machine Learning Student

---


### 🇮🇳 KaamKhaata

**Making everyday work easier, one voice at a time.**
