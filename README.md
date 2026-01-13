<div align="center">
  
  <img src="public/placeholder-logo.svg" alt="EduQuizAI Logo" width="100" height="100" />

  <h1>🎓 EduQuizAI</h1>
  
  <p>
    <strong>The Intelligent Assessment Platform for Modern Education</strong>
  </p>

  <p>
    <a href="#-overview">Overview</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-getting-started">Getting Started</a> •
    <a href="#-usage">Usage</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=flat&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-18.0-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Firebase-Backend-FFCA28?style=flat&logo=firebase&logoColor=black" alt="Firebase" />
    <img src="https://img.shields.io/badge/Gemini-AI-8E75B2?style=flat&logo=google-gemini" alt="Gemini" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=flat&logo=tailwind-css" alt="Tailwind" />
  </p>
</div>

<br />

## 🚀 Overview

**EduQuizAI** is a comprehensive educational platform that leverages **Google's Gemini 2.5 Flash** model to revolutionize how quizzes are created, taken, and graded. 

It bridges the gap between teachers and students by automating the tedious parts of assessment. Teachers can generate curriculum-aligned quizzes from PDFs or text in seconds, while students get instant, AI-driven feedback on their performance.

## ✨ Key Features

### 🍎 For Teachers
* **🤖 AI Quiz Generation:** Instantly create quizzes from uploaded PDFs, raw text notes, or topic names.
* **⚙️ Customization:** Control difficulty (Bloom's Taxonomy levels), question types (MCQ, True/False, Short Answer), and language (English/Spanish).
* **📊 Analytics Dashboard:** Visualize class performance and identify learning gaps with detailed charts.
* **🏫 Class Management:** Create classes, manage rosters, and assign quizzes with a few clicks.
* **✅ Automated Grading:** AI auto-grades short-answer questions and provides rationale for the score.

### 🎓 For Students
* **🕹️ Student Playground:** Generate unlimited practice quizzes on any topic to prepare for exams.
* **📝 Interactive Quiz Taker:** A smooth, distraction-free interface for taking assigned tests.
* **💡 Instant Feedback:** specific explanations for every answer to reinforce learning immediately.
* **📈 Progress Tracking:** View past attempts and track improvement over time.

## 🛠 Tech Stack

| Component | Technology |
| :--- | :--- |
| **Framework** | Next.js 14 (App Router) |
| **Styling** | Tailwind CSS 4, Shadcn/ui, Lucide React |
| **Authentication** | Firebase Auth (Google & Email) |
| **Database** | Cloud Firestore |
| **AI Model** | Google Gemini 2.5 Flash |
| **PDF Processing** | PDF.js |
| **Analytics** | Recharts |

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

* **Node.js** (v18 or higher)
* **Firebase Project** (Firestore & Auth enabled)
* **Google Gemini API Key**

### Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/yourusername/eduquizai.git](https://github.com/yourusername/eduquizai.git)
    cd eduquizai
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env.local` file in the root directory and add your keys:
    ```bash
    NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
    
    # Firebase Configuration
    NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
    ```

4.  **Run the Development Server**
    ```bash
    npm run dev
    ```

    Open [http://localhost:3000](http://localhost:3000) with your browser.

## 💡 Usage

### Role Selection
Upon logging in for the first time, users identify as either a **Teacher** or a **Student**. This locks their profile to a specific dashboard view.

### Generating a Quiz (Teacher)
1.  Navigate to the **AI Generator** tab.
2.  **Upload a PDF** (e.g., a textbook chapter) or paste lecture notes.
3.  Select the **Question Distribution** (e.g., 5 MCQs, 2 Short Answers).
4.  Click **Generate**. The AI will parse the content and produce a structured quiz.
5.  Review, Edit, and **Save to Bank**.

### Taking a Quiz (Student)
1.  Go to the **Dashboard** to see assigned quizzes from your class.
2.  Or, use the **Playground** to generate a "Practice Quiz" for yourself.
3.  Complete the quiz and receive an instant grade with feedback.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
