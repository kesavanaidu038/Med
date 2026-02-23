# MedXtract AI: Neural Clinical Intelligence

MedXtract AI is an advanced medical document analysis platform that leverages state-of-the-art AI to transform chaotic medical prescriptions and reports into structured, actionable intelligence. Built with a "tech-doctor" persona, it provides high-precision OCR, NER, and multi-lingual support to bridge the gap between complex medical jargon and patient understanding.

![MedXtract AI Banner](https://picsum.photos/seed/medical/1200/400)

## 🚀 Key Features

### 🔍 Neural Core Analysis
- **OCR Engine**: High-fidelity text extraction from scanned images, handwritten notes, and PDFs.
- **NER Layer**: Intelligent Named Entity Recognition that extracts brand names, generic formulations, dosages, frequencies, and durations.
- **Database Verification**: Cross-references extracted medicines against an internal "Neural Database" to ensure clinical accuracy and safety.

### 🌍 Multi-Lingual Accessibility
- Supports 10+ languages including **English, Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi, Gujarati, and Punjabi**.
- Automatically translates patient-friendly explanations, food habits, and precautions into the user's preferred language.

### 💬 Helix AI Assistant
- A friendly, tech-savvy AI medical assistant that helps users navigate the platform, understand their prescriptions, and explains medical concepts in simple terms.

### 🛡️ Safety & Intelligence
- **Hybrid Matching Logic**: Combines exact string matching with fuzzy logic and vector similarity for high-precision entity mapping.
- **Safety Guardrails**: Identifies unverified medicines with prominent warning banners and visual cues.
- **Food & Precautions**: Generates personalized dietary advice and safety guidelines based on the prescribed medication.

### 📊 Management Dashboard
- **Admin Panel**: Manage the internal medicine knowledge base.
- **Temporal Archive**: Track and review previous uploads with a detailed history view.
- **User Profiles**: Secure authentication and personalized settings.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Motion (Framer Motion), Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: SQLite (better-sqlite3) for local persistence.
- **AI/ML**: Google Gemini API (gemini-3-flash-preview) for OCR, NER, and Chat.
- **Authentication**: Firebase Auth.
- **Animations**: GSAP, Framer Motion.

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- Gemini API Key
- Firebase Project Credentials

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/medxtract-ai.git
   cd medxtract-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   VITE_FIREBASE_API_KEY=your_firebase_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

## 📜 License

This project is licensed under the Apache-2.0 License.

---

*Disclaimer: MedXtract AI is for demonstration purposes only and is not a replacement for professional medical advice, diagnosis, or treatment.*
