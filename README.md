# DecisionLens AI

**AI-powered decision analysis platform built with Firebase AI Logic.**

DecisionLens AI helps users examine important decisions by generating structured AI-powered analysis. It combines Firebase services with AI inference to provide an accessible decision-support experience.

## Live Application

https://decisionlens-ai-tau.vercel.app

## Key Features

- **Firebase Authentication:** Secure user sign-up and login.
- **AI Decision Analysis:** Generate structured analysis from a user's decision or situation.
- **Firebase AI Logic:** Integrates AI inference through Firebase AI Logic.
- **Hybrid Inference:** Supports on-device and cloud inference modes.
- **Cloud Firestore:** Saves user-specific decision analyses.
- **Firebase App Check:** Adds application verification and protection.

## Technology Stack

- React
- Vite
- JavaScript
- Firebase Authentication
- Firebase AI Logic
- Cloud Firestore
- Firebase App Check
- Vercel

## Architecture Overview

1. Users sign in using Firebase Authentication.
2. Users submit a decision or situation for analysis.
3. Firebase AI Logic processes the input using the configured inference mode.
4. The generated analysis is displayed in the application.
5. The analysis and inference metadata are saved in Cloud Firestore under the authenticated user's account.

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/MNRB123/DecisionLens-AI.git
cd DecisionLens-AI
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a `.env.local` file in the project root and add the Firebase configuration variables required by `src/firebase.js`.

Do not commit API keys, private credentials, or environment files to GitHub.

### 4. Start the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
```

## Project Links

- **Live App:** https://decisionlens-ai-tau.vercel.app
- **GitHub:** https://github.com/MNRB123/DecisionLens-AI

## Hackathon Project

Built for the Firebase Hybrid AI Hackathon.

This project explores how Firebase AI Logic and Firebase services can support AI-powered decision analysis with cloud and on-device inference capabilities.

## Developer

Mukesh Ramchandani

---

This project was developed as an independent implementation. Features and capabilities are described according to the application's actual implementation and testing.