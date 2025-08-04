# Manne Vamsi - Personal Portfolio

This is a professional, single-page personal portfolio website for Manne Vamsi, built with Next.js, Tailwind CSS, and Firebase. It features a modern, clean design inspired by lovable.de and v0.dev, with a strong focus on user experience and responsiveness.

The portfolio showcases projects, internships, skills, and achievements, and includes an AI-powered smart reply feature for the contact form.

## Core Features

-   **Single-Page Design**: Interactive, single-page layout for smooth navigation and engagement.
-   **Project Showcase**: A showcase of projects with video placeholders, tech stack details, and direct links to GitHub and more details.
-   **Internship Overview**: Displays details for completed internships with links to certificates and descriptions.
-   **Contact Form with Smart Reply**: A responsive contact form that uses a GenAI flow to generate personalized email responses based on the submission.
-   **Firebase Integration**: Leverages Firebase for hosting and backend services.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with React.js)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
-   **AI**: [Genkit](https://firebase.google.com/docs/genkit)
-   **Deployment**: [Firebase Hosting](https://firebase.google.com/docs/hosting)

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

-   [Node.js](https://nodejs.org/) (version 18 or later recommended)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   [Firebase CLI](https://firebase.google.com/docs/cli)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Firebase Configuration

1.  **Create a Firebase project:**
    -   Go to the [Firebase Console](https://console.firebase.google.com/).
    -   Click "Add project" and follow the steps to create a new project.

2.  **Set up your web app:**
    -   In your new Firebase project, go to Project Settings (click the gear icon).
    -   In the "Your apps" card, click the web icon (`</>`) to add a new web app.
    -   Register your app and you'll be given a `firebaseConfig` object.

3.  **Configure credentials:**
    -   Create a new file `src/lib/firebase.ts`.
    -   Copy the `firebaseConfig` object from the Firebase console into this file. The file should look like this:

    ```typescript
    // src/lib/firebase.ts
    // Your web app's Firebase configuration
    const firebaseConfig = {
      apiKey: "YOUR_API_KEY",
      authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
      projectId: "YOUR_PROJECT_ID",
      storageBucket: "YOUR_PROJECT_ID.appspot.com",
      messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
      appId: "YOUR_APP_ID"
    };

    export { firebaseConfig };
    ```
    > **Note:** The existing `src/lib/firebase.ts` file contains placeholder values. You must replace them with your actual project credentials.

4. **Set up Google AI for Genkit:**
    - Go to [Google AI Studio](https://aistudio.google.com/app/apikey) to get an API key.
    - Create a `.env` file in the root of the project.
    - Add your API key to the `.env` file:
    ```
    GOOGLE_API_KEY=your_google_ai_api_key
    ```


### Running the Development Server

To run the app in development mode, use the following command:

```bash
npm run dev
```

This will start the Next.js development server, typically on `http://localhost:9002`.

To run the Genkit flows locally for development, use:
```bash
npm run genkit:dev
```
This will start the Genkit development UI, typically on `http://localhost:4000`.

---

## Deployment

This project is configured for deployment to Firebase Hosting.

1.  **Login to Firebase:**
    ```bash
    firebase login
    ```

2.  **Initialize Firebase in your project (if not already done):**
    ```bash
    firebase init
    ```
    - Select "Hosting: Configure and deploy Firebase Hosting sites".
    - Choose "Use an existing project" and select the Firebase project you created.
    - When asked for your public directory, enter `.next`.
    - Configure as a single-page app (rewrite all urls to /index.html)? **No**.
    - Set up automatic builds and deploys with GitHub? **(Optional)** Choose 'y' or 'n' based on your preference.

3.  **Build the project:**
    ```bash
    npm run build
    ```

4.  **Deploy to Firebase Hosting:**
    ```bash
    firebase deploy --only hosting
    ```

After deployment is complete, your website will be live at `https://your-project-id.web.app`.
