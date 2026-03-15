# Climatiq x Tese - Meeting Scheduler Build Challenge

This is a premium meeting scheduling application built for the Software Engineer Intern Technical Assessment.

## Tech Stack
- **Frontend**: React.js with TypeScript
- **Styling**: Tailwind CSS v4 (Climatiq Design Language)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: Node.js, Express, Nodemailer

## Core Features
- **Step 1: Interactive Calendar**: Custom-built monthly calendar (March 2026) with logic to disable past dates and weekends.
- **Step 2: Time Slot Selection**: 15-minute intervals with automatic timezone conversion (supporting UTC+05:00 to UTC+07:00).
- **Step 3: Multi-step Booking Form**: Validation for required fields (First Name, Surname, Email).
- **Step 4: Confirmation & Celebration**: Success screen with celebratory graphics and a real/simulated email notification showing meeting details.
- **Responsive Design**: Fully optimized for desktop and mobile viewports.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Setup Backend (SMTP)**:
   - Ensure the backend dependencies are installed: `npm install express nodemailer cors dotenv`
   - Create a `.env` file in the root with your SMTP credentials:
     ```env
     EMAIL_USER=tangentsub@gmail.com
     EMAIL_PASS=your_app_password_here
     ```
   - Start the backend server:
     ```bash
     node server/index.js
     ```

4. **Access the App**:
   Open [http://localhost:5173/](http://localhost:5173/) in your browser.

## Project Structure
- `src/App.tsx`: Main application logic and state management.
- `server/index.js`: Express server for SMTP email notifications.
- `src/index.css`: Tailwind configuration and global styles.
- `PROMPT_LOG.md`: Mandatory log of all AI prompts used during development.

## Developer Note
The application follows the Climatiq branding with a dark navy theme, glassmorphism, and vibrant green accents as requested.
