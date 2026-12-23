# Heart Transplant Matcher

A client-side web application for matching heart transplant donors with waiting-list recipients based on **Predicted Heart Mass (PHM)**, blood type compatibility, and priority allocation rules.

> **⚠️ AI-Generated Software Disclaimer:** This software was created with the assistance of AI (artificial intelligence). Its source code, formulas, ranking logic, and generated reports should be independently reviewed and verified before relying on them. It is provided for educational and research purposes only and has not been independently validated for clinical decision-making.

## 📋 Overview

This application implements the research findings from Kransdorf et al. (2019), which demonstrated that Predicted Heart Mass (PHM) is the optimal metric for donor-recipient size matching in heart transplantation, superior to traditional metrics like weight, height, BMI, or BSA.

The app allows users to:

1. Upload an Excel (`.xlsx`) file with waiting-list recipient data
2. Enter donor details — hospital (selected from a regionally grouped list of 95 Greek & Cyprus hospitals, or custom), graft availability date, biometrics, and blood type
3. Calculate PHM ratios, match categories, risk levels, ABO compatibility, and Rhesus mismatch warnings
4. Rank recipients using the 5-level allocation order (including accumulated `days_in_status` and initial listing date tie-breaker)
5. Generate a printable PDF report with prominent color-coded risk and ABO match indicators
6. Keep all data 100% local in the browser for patient privacy (no backend or server uploads)

## 🔬 Scientific Basis

The application implements the PHM formulas and risk thresholds from:

> Kransdorf et al. "Predicted heart mass is the optimal metric for size match in heart transplantation." *The Journal of Heart and Lung Transplantation* 38.2 (2019): 156–165.

Key findings implemented in this tool:
- PHM ratio below `0.86` is classified as **High Risk** (associated with increased mortality risk)
- Optimal PHM range is `0.983–1.039` (**R - Well-Matched**)
- PHM is a more accurate predictor of outcomes than traditional size-matching metrics

## 🚀 Getting Started

### Online Demo

Try the application online at: https://milio90.github.io/heart-transplant-matcher/

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Milio90/heart-transplant-matcher.git
   cd heart-transplant-matcher
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser to `http://localhost:5173/heart-transplant-matcher/`

## 📊 How to Use

### Preparing Your Data

Create an Excel **`.xlsx`** file with the recipient list on the **first worksheet**. Header matching is case-insensitive and trimmed; unknown extra columns are ignored.

**Required columns:**
- `dateAdded` — Initial date the patient was added to the waiting list (accepts Excel dates, serial numbers, or date strings; used as tie-breaker)
- `id` — Hospital / Patient ID
- `name` — Patient name
- `gender` — `male` / `female`
- `age` — Age in years
- `height` — Height in cm
- `weight` — Weight in kg
- `status` — Priority level (`1`–`7`, where `1` is highest priority; defaults to `7` if unparseable)
- `days_in_status` — Accumulated days in the patient's current status (blank, negative, or non-numeric cells are treated as `0`; Excel formula cells are supported)

**Optional column:**
- `bloodType` — Blood type including Rh factor (`A+`, `A-`, `B+`, `B-`, `AB+`, `AB-`, `O+`, `O-`). If omitted, a warning is displayed and ABO/Rhesus matching is disabled.

### Using the Application

1. Upload your `.xlsx` file with recipient data
2. Select the donor **Hospital** (from 95 public, university, and military hospitals across Greece and Cyprus grouped by region, or choose **Custom (enter manually)**)
3. Enter the **Graft Available Date**, **Gender**, **Blood Type**, **Age** (years), **Height** (cm), and **Weight** (kg)
4. Click **Calculate Matches**
5. Review the ranked results table and the ABO compatibility reference chart
6. Click **Download PDF Report** to open a formatted, printable report

## 📈 Understanding the Results & Allocation Rules

Each row in the results table includes:
- **Status** (`1`–`7`, color-coded: `1–2` critical, `3–4` high, `5–7` standard priority)
- **Days in Status** (accumulated waiting time in the current status)
- **ABO Compatible** (`✓` / `✗`, checked ignoring Rh factor)
- **Rh Warning** (`⚠` when an `Rh-` recipient is paired with an `Rh+` donor)
- **PHM Ratio** (`Donor PHM / Recipient PHM`)
- **Match Category** (Kransdorf et al. septiles from `U3 - Severely Undersized` to `O3 - Severely Oversized`)
- **Risk Level** (`High Risk` if PHM ratio `< 0.86`, `Acceptable` if `≥ 0.86`)

### Match Ranking Order

Results are sorted in the following order of priority:
1. **PHM Risk Level** (`Acceptable` before `High Risk`)
2. **ABO Blood Type Compatibility** (compatible before incompatible)
3. **Patient Status** (ascending: `1` = highest priority, `7` = lowest)
4. **Accumulated Days in Status** (descending: most days in current status first; blank treated as `0`)
5. **Date Added** to waiting list (ascending: oldest initial listing date first as tie-breaker)

### Status Waiting-Time Rules (for preparing `days_in_status`)

- **Status upgrade** (e.g., `3` → `2`): waiting time in the new higher status starts at `0` days.
- **Status downgrade**: the patient recovers previously accumulated time in that status, **plus** time spent in higher-priority statuses is credited toward lower-priority statuses.
- **Initial listing date (`dateAdded`)**: remains the fixed baseline and serves as the final tie-breaker.

## 📄 PDF Report Generation

The application generates a standalone printable report containing:
- Donor hospital, graft available date, biometrics, blood type, and donor PHM
- Ranked recipient table including **Days in Status**, color-coded risk levels, **prominent color-coded ABO Match indicators** (`✓` / `✗`), and Rhesus warnings (`⚠`)
- Summary of all 5 sorting criteria, risk categories, and status priority levels
- `print-color-adjust: exact` styling so background colors print reliably

To save as PDF:
1. Click **Download PDF Report** after calculating matches *(allow pop-ups for this site if prompted by your browser)*
2. Use your browser's print dialog (`Ctrl+P` / `Cmd+P`) to print or save as PDF

## 🔒 Privacy & Security

- All Excel parsing, PHM calculations, matching, and PDF generation run entirely locally in your browser
- No patient data is sent to any backend or external server
- All user- and file-supplied values in the printable report are HTML-escaped, and Excel headers are restricted to an explicit whitelist

## 🧰 Technologies Used

- React 19
- Vite 6
- Tailwind CSS 4
- ExcelJS (client-side `.xlsx` parsing)
- Browser-based print / PDF generation
- GitHub Pages (`gh-pages`)

## ⚠️ Disclaimer

- **AI-Generated Software:** This software was created using AI (artificial intelligence). Users and reviewers should independently inspect and validate all calculations, sorting logic, and outputs before any reliance on them.
- **Educational & Research Use Only:** This tool is intended strictly for educational and research purposes. It has not been independently validated for clinical use. Clinical and organ-allocation decisions must always be made by qualified healthcare professionals in accordance with applicable national guidelines.

## 📝 License

MIT
