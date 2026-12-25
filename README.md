# 🧗 SecLadder — Climb Cybersecurity, One Rung at a Time

A free, gamified cybersecurity learning app. **Beginner to expert**, 19 modules, 78 lessons, 329 quiz questions — fully client-side, no accounts, no tracking. Progress is saved in your browser.

**Live: https://sharadpatelcs.github.io/secladder/**

## What's inside

| Level | Track | Modules |
|---|---|---|
| 1 · Foundations (Beginner) | Security Fundamentals · Networking · Linux & OS · Crypto Basics | 4 |
| 2 · Core Security (Intermediate) | Network Defense · Web/AppSec · IAM · Threats & Malware · SecOps & IR | 5 |
| 3 · Advanced | Offensive Security · Digital Forensics · Cloud Security · Threat Intel & Hunting · Advanced Crypto & PKI | 5 |
| 4 · Expert | GRC & Compliance · Security Architecture & Zero Trust · RE & Exploit Dev · Emerging Frontiers (AI/OT/Supply Chain) · Career Playbook | 5 |

## Features

- **Progressive structure** — levels → modules → lessons, each ending with a knowledge check (instant feedback + explanations)
- **Module Challenges** — 5-question boss quiz per module, pass to complete
- **Jump to any topic** — full-text search across all 78 lessons (`xss`, `firewall`, `forensics`, `zero trust`…)
- **Gamification** — XP, 9 ranks (Novice → Grandmaster), daily streak, 14 achievement badges, confetti
- **Retention aids** — 🧠 quick-recall cards, "in the wild" real-world incident callouts, mnemonics
- **Private by design** — 100% static, no backend; progress in `localStorage`, resettable anytime

## Tech

Vanilla HTML/CSS/JS, hash-based SPA routing, zero dependencies, zero build step. Deployed on GitHub Pages from `main`.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## License

MIT
