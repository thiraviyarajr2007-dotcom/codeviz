# CodeViz 10-User Beta Test & Analytics Kit

This guide lets you run a fast, structured 10-person usability study on [https://codeviz-roan.vercel.app/](https://codeviz-roan.vercel.app/) paired with free **Microsoft Clarity** session replays and heatmaps.

## 1. Enable Free Microsoft Clarity (5 Minutes)

1. Sign in at [https://clarity.microsoft.com/](https://clarity.microsoft.com/) and create a **New Project** pointing to `https://codeviz-roan.vercel.app/`.
2. Copy your **Project ID** from **Settings → Overview**.
3. Add it cleanly without touching source code:
   - **Local testing:** copy `.env.example` to `.env.local` and set `VITE_CLARITY_PROJECT_ID=<your-project-id>`.
   - **Production (Vercel):** go to **Vercel Dashboard → Project → Settings → Environment Variables**, add `VITE_CLARITY_PROJECT_ID`, and trigger a **Redeploy**.
4. Verify: open `https://codeviz-roan.vercel.app/` in a fresh browser window and confirm `https://www.clarity.ms/tag/<your-project-id>` loads in Network DevTools. Sessions appear in Clarity within ~30 minutes.

## 2. Recruit 10 Diverse Student Testers

Aim for:
- **4 complete beginners** (first-year CS / non-CS students learning Python variables & loops)
- **3 intermediate learners** (preparing for DSA / coding interviews)
- **3 systems/DB learners** (testing C pointers & SQL joins on desktop + mobile)

## 3. Guided 5-Minute Beta Tasks (Send to Testers)

> **Message to send:**
> "Hey! I built **CodeViz** ([https://codeviz-roan.vercel.app/](https://codeviz-roan.vercel.app/)) to help beginners visually see how code executes step by step in Python, DSA, C pointers, and SQL. Could you spend 5 minutes trying these 4 quick tasks and fill out this 2-minute form? Honest criticism is gold!"

1. **Discover & Reset Demo (`/courses`):** Filter tracks by `DSA`, click **Start Fresh (0%)** if you want a clean slate, and open **Python Programming**.
2. **Guided Lesson + Browser Python Run (`/workspace?course=python&lesson=py-7`):** Follow the **Recommended Path**, step through the trace using **Next** or `ArrowRight`, answer **Quick Check**, intentionally write a syntax error and fix it, then click **Verify Solution**.
3. **Interactive Visualizers (`/visualize/bubble-sort`, `/visualize/c-pointers`):** Try custom inputs, toggle Dark Mode in the visualizer header, and test `ArrowRight` / `Space`.
4. **Practice & Mobile Check (`/practice`, `/workspace/mobile`):** Answer 2 quiz questions, intentionally miss 1, check the feedback + **Explore in Visualizer →** link, and skim the mobile layout.

## 4. 2-Minute Google Form Template

1. **Role / Background:** Beginner (0–6 months) / Intermediate (6–24 months) / Advanced
2. **First Impression (1–5):** Within 10 seconds, was it clear what CodeViz does and how to start?
3. **Biggest 'Aha!' Moment:** Which visualizer or explanation made a concept click fastest?
4. **Biggest Confusion / Friction:** Where did you hesitate, get confused, or encounter a UI/content bug? (Include page URL if possible.)
5. **Device & Viewport:** Desktop / Tablet / Phone (browser name)
6. **Would you use CodeViz again alongside tutorials/courses?** Yes / Maybe / No — why?
