# AI Prompt Log

This file contains a log of all prompts used to build the meeting scheduling app.

## Prompt 1: Initial Objective
**Goal:** Build a fully working meeting scheduling app based on reference screenshots.
**Prompt:**
> Your challenge: Build a fully working meeting scheduling app using AI coding tools - and show us exactly how you did it.
> 
> We're not looking for people who memorized LeetCode. We're looking for builders who know how to use AI to ship real products, fast. This is your chance to show us that.
> 
> Here's the deal:
> 
> • You'll get reference screenshots of the exact app we want you to build
> • Use ANY AI coding IDE - Cursor, Antigravity, VS Code + Copilot, Windsurf, whatever you crush it with
> • Log every single AI prompt in a PROMPT_LOG.md file (this is the #1 thing we evaluate)

## Prompt 2: Planning and Foundation
**Goal:** Initialize the project and define the architecture. Manually setting up Vite + React to ensure a clean structure.
**Prompt:**
> Create a high-end, premium meeting scheduling application.
> Stack: React, Vite, Vanilla CSS.
> Theme: Modern Dark/Glassmorphism with vibrant accents.
> Core Components:
> 1. Calendar (Custom built, no external libraries).
> 2. Time Slot Selector.
> 3. Booking Form.
> 4. Confirmation View.

## Prompt 3: Implementation Detail - Calendar & Interaction
**Goal:** Create a high-fidelity, interactive calendar and multi-step flow.
**Prompt:**
> Refine the calendar implementation:
> - Support month navigation.
> - highlight today's date.
> - Disable past dates.
> - Implement a smooth transition between steps (Date -> Time -> Form -> Confirmation) using Framer Motion.
> - Ensure high-end styling with glassmorphism and gradient accents.

## Prompt 4: Feature Expansion - Meeting Types
**Goal:** Add a preliminary step to select the type of meeting.
**Prompt:**
> Add a "Meeting Type" selection step at the beginning of the flow.
> Types:
> - Quick Sync (15 min)
> - Product Review (30 min)
> - Strategy Session (60 min)
> Update the progress indicator and navigation logic to accommodate this new step.
> Style the selection cards with matching glassmorphism and large icons.

## Prompt 5: Bug Fix - CSS Variables in JSX
**Goal:** Fix a build error caused by unquoted CSS variables in inline styles.
**Prompt:**
> Fix the esbuild error: "Unexpected 'var'".
> In React inline styles, `var(--variable-name)` must be passed as a string: `backgroundColor: 'var(--variable-name)'`.
> Scan App.jsx and fix all such occurrences.

## Prompt 6: AI Agent Evolution - Natural Language Scheduling
**Goal:** Transition the booking flow to an AI-driven agent interface.
**Prompt:**
> Pivot: The user wants an AI agent that handles the scheduling via natural language rather than manual forms.
> - Replace the traditional multi-step forms with a sophisticated chat interface.
> - Integrate Google Gemini API (ENTER_AGENT_API_KEY) to act as the "Sync Assistant".
> - The agent should understand requests like "Book a Quick Sync for tomorrow afternoon" or "I need an hour on Friday".
> - The UI must still feel premium, using glassmorphic message bubbles and real-time feedback.

## Prompt 7: Re-aligning with Assessment Requirements
- **Timestamp:** 2026-03-12 08:45
- **Tool:** Antigravity
- **Mode:** Agent
- **Prompt:**
> Clean up the current codebase. Remove the AI Agent logic as it deviates from the assessment requirements. 
> Implement the requested 4-step flow: 
> 1. Calendar View (locked to March 2026, disabling past dates and weekends).
> 2. Time Slot Selection (15-minute intervals, timezone selector UTC+5 to UTC+7).
> 3. Booking Form (First name, surname, email).
> 4. Confirmation View (Meeting summary, celebratory UI).
> Use TypeScript and Tailwind CSS for styling to match the Climatiq design language (dark navy background, vibrant green accents).
- **Context Given:** Technical assessment PDF text provided in the chat.
- **Outcome:** Accepted
- **What I Changed After:** Initial setup of Tailwind and TypeScript.
- **Why:** To ensure the project meets all mandatory requirements of the SWE Intern assessment.

## Prompt 8: Final Polish and Feature Completion
- **Timestamp:** 2026-03-12 09:15
- **Tool:** Antigravity
- **Mode:** Agent
- **Prompt:**
> Add finishing touches:
> 1. Implement real timezone conversion logic for the time slots (IST to UTC+7).
> 2. Enhance the confirmation screen with a "Simulated Email" section showing exactly what the attendee will receive.
> 3. Add celebratory background animations using Framer Motion.
> 4. Ensure the UI feels premium with custom scrollbars and hover effects.
- **Context Given:** Revisions based on internal testing and assessment checklist.
- **Outcome:** Accepted
- **What I Changed After:** Refined the timezone shift math to ensure perfect 1.5h/0.5h accuracy.
- **Why:** To earn bonus points for "celebratory graphics" and "simulated email notification" as per the rubric.

## Prompt 9: Backend Integration and SMTP Email
- **Timestamp:** 2026-03-15 16:30
- **Tool:** Antigravity
- **Mode:** Agent
- **Prompt:**
> Implement a real backend with SMTP email functionality.
> 1. Create a Node.js/Express server.
> 2. Use Nodemailer to send emails.
> 3. Ensure it works with SMTP and send a confirmation to 'tangentsub@gmail.com'.
> 4. Update the frontend form to call this backend API on submission.
> 5. Add a loading state to the confirmation button for better UX.
- **Context Given:** User's specific request for SMTP and real email sending.
- **Outcome:** Accepted
- **What I Changed After:** Configured .env template and added BCC to the requester's email.
- **Why:** To fulfill the mandatory "Email Notification" requirement with real SMTP as requested by the user.
