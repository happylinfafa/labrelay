# LabRelay

LabRelay helps patients and caregivers compare repeat lab draws and prepare for follow-up visits. Built by Xin Long for UMKC Hack-A-Roo and CS 5588 — Data Science Capstone, taught by Yugyung Lee.

## Run locally

Open `index.html` in a browser. The post-operative blood count example loads automatically. Choose another fictional case or enter a de-identified lab report. No setup, API key, or server is needed for the rules-based workflow.

## Features

- Three fictional cases with three draws each, including post-operative blood counts, kidney function, and liver markers.
- Support for 25 lab tests and up to 12 draws per timeline.
- Structured extraction with local rules or optional Gemini Nano via the Chrome Prompt API on supported devices. Review candidate rows against source excerpts before saving.
- Comparable-unit trend lines, report-specific range flags, and a downloadable visit checklist.

## Evaluation and scope

Case-level checks covered date selection, mixed-unit safeguards, reference bands, and checklist output on the three fictional cases. End-to-end AI extraction accuracy has not been benchmarked. Report text stays in the browser. LabRelay is an educational prototype for visit preparation. Consult your care team for medical decisions.

## References

- [MedlinePlus: How to Understand Your Lab Results](https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/)
- [MedlinePlus: Complete Blood Count](https://medlineplus.gov/lab-tests/complete-blood-count-cbc/)
- [Chrome for Developers: Prompt API](https://developer.chrome.com/docs/ai/prompt-api)
