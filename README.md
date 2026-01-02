# ActivateIQ 🚀

**Activation-Focused Churn & Retention for Small SaaS**

ActivateIQ is a specialized analytics platform designed for indie and small SaaS founders. Unlike complex general-purpose tools (Mixpanel, Amplitude), ActivateIQ focuses entirely on **User Activation**—the #1 predictor of retention. It helps founders define "Magic Moments," track drop-offs, and provides prescriptive "Playbooks" to fix churn before it happens.

---

## 🌟 Key Features

### 1. **Activation Modeling Wizard**
   - Guided setup to define your product's "Magic Moment".
   - Select from templates (B2B SaaS, Dev Tools, Content Platforms).
   - Define specific event sequences and time windows.

### 2. **Real-Time Dashboard**
   - **Activation Rate:** Track the percentage of users reaching value.
   - **Revenue at Risk:** See the monetary impact of churn signals.
   - **Funnel Analysis:** Visualize exactly where users drop off during onboarding.

### 3. **Churn Risk Detection**
   - **Signal Analysis:** Automatically flags users based on inactivity windows and feature abandonment.
   - **Risk Scoring:** Categorizes users into High, Medium, and Low risk.
   - **Actionable Lists:** Export at-risk user lists or trigger email campaigns directly.

### 4. **Prescriptive Insights Feed**
   - **AI-Driven Patterns:** "Users who don't invite a teammate within 24h churn 4x more."
   - **Action Playbooks:** ready-to-use solutions (e.g., email templates, code snippets for in-app modals) to fix specific retention issues.

### 5. **Interactive UI**
   - **Glassmorphism Design:** Modern, dark-mode aesthetic built with Tailwind CSS.
   - **3D Backgrounds:** Subtle, performant particle effects using React Three Fiber.
   - **Smooth Transitions:** Powered by Framer Motion.

---

## 🛠 Tech Stack

- **Frontend Framework:** React 19
- **Routing:** React Router DOM v7
- **Styling:** Tailwind CSS
- **Visualization:** Recharts (Responsive charts and funnels)
- **Animations:** Framer Motion
- **3D Graphics:** React Three Fiber / Drei
- **Icons:** Lucide React
- **State Management:** React Context API

---

## 📂 Project Structure

```bash
/
├── components/         # Reusable UI components (Cards, Buttons, Modals, 3D Background)
├── context/           # Global State (Auth, User Data, Metrics, Notifications)
├── views/             # Page Views
│   ├── Dashboard.tsx      # Main analytics overview
│   ├── ChurnRisk.tsx      # Risk analysis & user tables
│   ├── InsightsFeed.tsx   # Prescriptive insights & playbooks
│   ├── ActivationSetup.tsx # Onboarding wizard
│   ├── UserProfile.tsx    # Settings & Subscription
│   ├── LandingPage.tsx    # Marketing front page
│   └── SignIn.tsx         # Authentication
├── constants.ts       # Mock data for MVP simulation
├── types.ts           # TypeScript interfaces
├── App.tsx            # Main router and layout logic
└── index.tsx          # Entry point
```

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm start
   # or
   npm run dev
   ```

3. **Explore the App**
   - **Landing Page:** The entry point for unauthenticated users.
   - **Login:** Use any email (e.g., `founder@startup.io`) to simulate login.
   - **Dashboard:** interact with the date pickers and charts.
   - **Insights:** Click "Implement Fix" to see Action Playbooks.

---

## 🔮 Future Roadmap

- **Stripe Integration:** For real-time revenue data sync.
- **Segment/PostHog Integration:** Live event ingestion.
- **AI Copilot:** Generative AI for custom retention email copy.
- **Webhooks:** Automate actions (e.g., Slack alerts on High Risk detection).

---

## 📄 License

MIT License. Built for the SaaS Community.
