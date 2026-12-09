# Moodboard App

A personal visual inspiration board designed to collect, organize, and customize references in one place. Each user has their own space to add images and arrange ideas through an intuitive interface.

🇧🇷 [Português](README.md) | 🇺🇸 **English**

## 🔗 Live Demo

- **Try the app:** [Moodboard App](https://moodboard-app-mu.vercel.app)

## 🚀 Tech Stack
* **React + Vite:** UI building and state management.
* **Firebase:** user authentication and data storage with Firestore.
* **Cloudinary:** image upload and hosting.
* **Dnd-kit:** drag-and-drop functionality.
* **React Hot Toast:** notifications and visual feedback.
* **Cypress & Postman:** End-to-End (E2E) test automation and API integration testing.

## ✨ Features
* User registration and login.
* Individual workspace to organize visual references.
* Image upload with custom titles.
* Dynamic masonry-style grid layout.
* Item reordering via Drag and Drop.
* Image editing and deletion.
* Responsive interface with mobile support.

## 🧠 Technical Decisions
Key architectural choices implemented during development:

* **Separation of concerns:** data manipulation logic and Firestore real-time listeners were isolated into a custom hook (`useMoodboard`), keeping UI components clean.
* **Batch writes (`writeBatch`):** image reordering uses Firebase batch writes to persist new positions in a single atomic operation.
* **Mobile-friendly Drag and Drop:** dedicated sensors were configured for desktop (`MouseSensor`) and touch devices (`TouchSensor` with delay), preventing accidental drags while scrolling.
* **Environment variables:** Firebase and Cloudinary credentials are safely stored in environment variables (`.env`).

## 🧪 Quality Assurance (QA) & Testing
Alongside application development, this repository includes a structured Quality Engineering suite covering multiple testing layers:

* **Test Documentation:** Test plans and scenarios written in BDD/Gherkin covering Happy Paths and Negative Testing ([view test cases](./docs-qa/casos-de-teste-auth.md)).
* **Defect Management:** Structured bug reports identified during exploratory testing, including severity, priority, steps to reproduce, and visual evidence ([view bug reports](./docs-qa/bug-reports.md)).
* **API Testing:** Postman collection designed to validate the Cloudinary API integration contract, featuring automated JavaScript assertions for success (`200 OK`) and failure (`400 Bad Request`) responses ([view collection](./docs-qa/postman)).
* **E2E Automation:** End-to-End automated test suite built with Cypress to validate authentication rules directly against the deployed environment ([view test specs](./cypress/e2e/auth.cy.js)).

### How to run automated tests locally
1. Install project dependencies:
```bash
npm install
```
2. Open the interactive Cypress Test Runner:
```bash
npx cypress open
```
3. Run tests in headless mode:
```bash
npx cypress run
```