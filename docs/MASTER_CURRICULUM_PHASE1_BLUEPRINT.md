# CodeViz Master Curriculum Architecture (Phase 1 Blueprint)

All 5 tracks follow a unified **10-Section, 5-Level, 3-Tier Certification** architecture (~61–66 lessons per track, 10–20 minutes active learning per lesson).

## Cross-Track Overview

| Track | Sections | Lessons | Est. Time | Basic Tier (Sec 1–5) | Advanced Tier (Sec 6–10) | Execution Mode |
| --- | --- | --- | --- | --- | --- | --- |
| **1. C Programming** | 10 | 66 | 24–28 hrs | 34 lessons + Mid-Capstone | 32 lessons + Adv/Mastery Capstones | Trace Simulator + Memory Visualizer |
| **2. Python Programming** | 10 | 64 | 22–26 hrs | 34 lessons + Mid-Capstone | 30 lessons + Adv/Mastery Capstones | In-Browser Pyodide Sandbox |
| **3. SQL & Databases** | 10 | 63 | 20–24 hrs | 33 lessons + Mid-Capstone | 30 lessons + Adv/Mastery Capstones | In-Browser SQLite WASM Sandbox |
| **4. Linear DSA** | 10 | 64 | 22–26 hrs | 35 lessons + Mid-Capstone | 29 lessons + Adv/Mastery Capstones | Interactive Array/List/Stack Visualizer |
| **5. Non-Linear DSA** | 10 | 61 | 24–28 hrs | 32 lessons + Mid-Capstone | 29 lessons + Adv/Mastery Capstones | Interactive Tree/Heap/Graph Visualizer |
| **Total Platform** | **50** | **318** | **112–132 hrs** | **5 Basic Certifications** | **5 Advanced + 5 Mastery Certs** | **Unified CodeViz Workspace** |

## Unified 5-Level Pedagogy
- **Level 1 — Foundation (Easy):** Sections 1–2 (Syntax, mental models, basic I/O, core control flow)
- **Level 2 — Core Concepts (Easy–Medium):** Sections 3–4 (Logic building, modularization, core structures)
- **Level 3 — Intermediate (Medium):** Sections 5–6 (Multi-concept integration, Basic Certification bridge into deeper systems)
- **Level 4 — Advanced (Medium–Hard / Hard):** Sections 7–8 (Memory, concurrency, optimization, advanced patterns)
- **Level 5 — Mastery (Hard / Expert):** Sections 9–10 (Architecture, custom library design, production-grade projects)

## Implementation Tracks
1. **C Programming** (`c-pointers`): 10 Sections · 66 Lessons · Basic (Sec 1–5) / Advanced (Sec 6–10) / Mastery
2. **Python Programming** (`python`): 10 Sections · 64 Lessons · Basic (Sec 1–5) / Advanced (Sec 6–10) / Mastery
3. **SQL & Databases** (`sql-postgresql`): 10 Sections · 63 Lessons · Basic (Sec 1–5) / Advanced (Sec 6–10) / Mastery
4. **Linear DSA** (`dsa`): 10 Sections · 64 Lessons · Basic (Sec 1–5) / Advanced (Sec 6–10) / Mastery
5. **Non-Linear DSA** (`dsa-nonlinear`): 10 Sections · 61 Lessons · Basic (Sec 1–5) / Advanced (Sec 6–10) / Mastery

> Note: Keep all existing lesson/problem IDs intact when mapping new lessons into each track, and keep all new curriculum content code-split out of the entry JS bundle (`< 100 kB` raw).
