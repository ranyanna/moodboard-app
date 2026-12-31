# Moodboard App

A personal visual inspiration board built to collect and organize references in one place. Each person gets their own login-protected space where they can add images, reorder them by dragging, and edit or delete whatever they like.

🇧🇷 [Português](README.md) | 🇺🇸 **English**

## 🔗 Live Demo

- **Try the app:** [moodboard-app-mu.vercel.app](https://moodboard-app-mu.vercel.app)
- Each user only sees their own board, so create an account to try it out. An email and a password of at least 8 characters are all it takes. The interface is in Portuguese.

## ✨ Features

- Sign up, log in, and log out with email and password.
- Individual board: each user can only access their own images.
- Image upload with a title.
- Uniform, responsive grid that adapts to the screen width and shows each image in full.
- Drag-and-drop reordering, with the order kept after a reload.
- Editing item titles and deleting items.
- Responsive interface with touch support on mobile devices.

## 🚀 Tech Stack

- **React + Vite:** UI and build.
- **CSS Modules:** component-scoped styles.
- **Firebase:** authentication and real-time database (Firestore).
- **Cloudinary:** image upload and hosting.
- **dnd-kit:** drag and drop, with touch support.
- **React Hot Toast:** success and error notifications.
- **Cypress and Postman:** end-to-end and API integration tests.
- **Vercel:** hosting.

## 🧠 Technical Decisions

- **Data logic separated from the UI:** the Firestore real-time listener, deletion, and reordering live in the custom `useMoodboard` hook, so components stay focused on rendering.
- **Per-user isolation enforced on the server:** every document stores its owner's `userId`, and the Firestore security rules only allow reading, editing, or deleting when it matches the signed-in user. Data protection doesn't rely on front-end code alone.
- **Cloudinary instead of Firebase Storage:** Firebase Storage requires a paid plan. Uploading straight from the browser to Cloudinary keeps the project on a free tier.
- **Batch writes (`writeBatch`):** when reordering, the new positions of all cards are saved in one atomic operation.
- **Drag and drop on mobile:** `MouseSensor` for desktop and `TouchSensor` with a delay for touch, so scrolling with a finger doesn't drag a card by accident.
- **Portuguese UI, English code:** the interface text is in Portuguese because of the target audience, while the code and commit messages are in English, following [Conventional Commits](https://www.conventionalcommits.org/).
- **Uniform grid instead of masonry:** CSS column masonry doesn't match dnd-kit's drag sorting (the visual order and the list order differ). A uniform grid keeps dragging smooth, and object-fit: contain keeps each image fully visible.
- **Optimized image delivery:** the original file stays untouched on Cloudinary, and the app requests a reduced version through the URL itself (800 px max width, with automatic format and quality). Images are also lazy-loaded (`loading="lazy"`). This cuts the downloaded size without changing the stored data.

## 🔒 Security

- Each user can only access their own data, enforced by Firestore rules on the server.
- Uploads restricted to images, with type and size (up to 10 MB) validation before sending and a limit on accepted formats in Cloudinary.
- HTTP security headers configured on the hosting.
- Dependencies updated and audited with `npm audit`, with no known vulnerabilities.
- Credentials kept out of the repository, in environment variables.
- Passwords require at least 8 characters.

## 🧪 Quality Assurance (QA) and Testing

Besides the application itself, the repository includes test documentation and automation across several layers:

- **Test plan:** scenarios in Given/When/Then (BDD) format, covering happy paths and negative tests ([view test cases](./docs-qa/casos-de-teste-auth.md)).
- **Defect management:** bug reports found during exploratory testing, with severity, priority, steps to reproduce, and evidence. The reported bugs were fixed and validated on retest ([view reports](./docs-qa/bug-reports.md)).
- **API testing:** a Postman collection that validates the Cloudinary integration, with assertions for success (`200 OK`) and failure (`400 Bad Request`) ([view collection](./docs-qa/postman)).
- **E2E testing:** Cypress tests that validate login rules directly against the deployed environment ([view specs](./cypress/e2e/auth.cy.js)).

To run the automated tests:

```bash
npx cypress open   # interactive runner
npx cypress run    # headless mode
```

## 🎨 Credits

- Login and sign-up photos by [Miriam Przybylo](https://unsplash.com/@miriamprzybylo), [Tracy Anderson](https://unsplash.com/@tracyface3) and [Jack Hamilton](https://unsplash.com/@jacc), via [Unsplash](https://unsplash.com).
- Visual design based on a prototype generated with Lovable, adapted to JavaScript and CSS Modules with AI assistance.

## 👩‍💻 Author

**Ranyanna Ayala**, Software Engineering student.
[GitHub](https://github.com/ranyanna)