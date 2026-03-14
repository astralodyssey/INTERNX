# InternX - AI-Powered Internship Ecosystem

InternX is a next-generation platform designed to decode careers and match potential by seamlessly connecting students with internships, particularly highlighting opportunities under the PM Internship Scheme. Note: This assumes you have the required Firebase credentials.

## 🚀 Key Features

*   **Global Match Engine & PM Scheme Integration**: A smart engine that pairs intern candidates to roles based on skill overlap. Prioritizes verifying official and government scheme (PMIS) listings with an "MCA Verified" badge.
*   **Resume OCR Scanner**: Just drop your resume! Our Tesseract.js-powered scanner automatically extracts your skills and triggers the matchmaking engine in real-time, displaying opportunities that align perfectly.
*   **1:1 Mentorship Program**: Dedicated leveling programs to prep students with resume reviews, mock interviews, and specialized company placement strategies.
*   **Twilio WhatsApp Notifications**: "One-click" apply hooks directly into Twilio's API via Firebase Cloud Functions. Students receive an instant WhatsApp alert confirming their application.
*   **Firebase Real-time Backend**: InternX leverages Firestore for lightning-fast database storage (internships, PM companies, profiles), Firebase Authentication for secure access, and Cloud Functions to isolate and manage API keys like Twilio.
*   **Dynamic UX**: Built with React and Vite, featuring custom interactive grids, sleek "Glassmorphism" UI, animated transitions, glitch effects, and robust error handling.

## 🛠️ Tech Stack

*   **Frontend**: React, Vite, CSS Modules (Custom animations/layouts), Lucide React (Icons)
*   **Backend / DB**: Firebase Web SDK (Firestore, Auth) 
*   **Services**: 
    *   Tesseract.js for client-side Optical Character Recognition (OCR) Let your resume do the talking.
    *   Twilio API for WhatsApp Notifications
    *   Adzuna API for global fallback Internship opportunities

## ⚙️ Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Hackverse-2-0/CODE-BLOODED.git
    cd CODE-BLOODED
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Variables (`.env`)**
    You need to populate a `.env` file at the root for APIs to work correctly.
    ```env
    VITE_ADZUNA_APP_ID=your_id
    VITE_ADZUNA_APP_KEY=your_key
    VITE_TWILIO_SID=your_twilio_sid
    VITE_TWILIO_AUTH_TOKEN=your_twilio_token
    VITE_TWILIO_FROM_NUMBER=whatsapp:+14155238886
    ```
    
4.  **Firebase Config**
    Set up a Firebase project and enable Firestore and Email/Password Authentication. See `src/firebase.js` to plug in your `firebaseConfig`.

5.  **Run Development Server**
    ```bash
    npm run dev
    ```

## 📜 Structure

*   `src/InternX.jsx`: Main Application housing Authentication, Dashboard, Mentorship, Opportunities, and PM Scheme views.
*   `src/ResumeUpload.jsx`: Core container for the OCR drag-and-drop feature and parsing library mapping.
*   `src/components/PMInternships.jsx`: Grid-view display filtering the top active Ministry of Corporate Affairs companies.
*   `src/api/JobSearchAPI.js` & `NotificationService.js`: Service wrappers communicating with Adzuna and Twilio.
*   `seedDatabase.js` & `seedInternships.js`: Utility scripts to populate the Firestore DB.

---

*Built for Hackverse 2.0*
