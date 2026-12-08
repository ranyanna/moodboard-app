# Moodboard App

A personal visual inspiration board designed to collect, organize, and customize references in one place. Each user has their own space to add images and arrange ideas through an intuitive interface.

🇧🇷 [Português](README.md) | 🇺🇸 **English**

## 🔗 Live Demo

- **Try the app:** [Moodboard App](https://moodboard-app-mu.vercel.app)

## 🚀 Technologies

- **React + Vite:** interface development and state management.
- **Firebase:** authentication and data storage with Firestore.
- **Cloudinary:** image upload and hosting.
- **Dnd-kit:** Drag and Drop functionality.
- **React Hot Toast:** notifications and visual feedback.

## ✨ Features

- User registration and login.
- Individual space for organizing visual references.
- Image uploads with titles.
- Dynamic masonry-style grid layout.
- Drag and Drop to rearrange images.
- Edit and delete images.
- Responsive interface with mobile device support.

## 🧠 Technical Decisions

Some implementation choices made during development:

1. **Separation of Concerns:** data management logic and Firestore listeners were organized into a custom hook (`useMoodboard`), keeping visual components cleaner and more focused.

2. **Batch Writes (`writeBatch`):** image reordering uses Firebase batch writes to save the updated positions in a single atomic operation.

3. **Mobile Drag and Drop:** separate sensors were implemented for desktop (`MouseSensor`) and touch devices (`TouchSensor` with delay), helping prevent accidental dragging while navigating the page.

4. **Environment Variables:** Firebase and Cloudinary configuration keys are stored in environment variables (`.env`).