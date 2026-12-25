# sec.ladder

Practice-first security curriculum with a full CompTIA Security+ (SY0-701) track. Every lesson anchors on a real artifact — an auth.log entry, an IAM policy, a packet capture, a vulnerable function — teaches the concept in full, then checks whether you can apply it.

**Live: https://sharadpatelcs.github.io/secladder/**

## Format

- 5 tracks: Foundations (Beginner) → Core Security (Intermediate) → Advanced → **Security+ (SY0-701)** → Expert
- 25 modules, each stating the exact skill practiced
- 107 lessons: concept intro → full explanation (what/mechanism/real-world/pitfalls) → simple at-a-glance diagram → real artifact with annotated lines → detailed diagram → 3-question check
- 25 module assessments, pass at 4/5
- Full-text search across every lesson

The Security+ track covers all SY0-701 domains — concepts, threats and vulnerabilities, cryptography, architecture and identity, operations, and governance — with lesson material derived from the MIT-licensed [PacktPublishing SY0-701 study guide](https://github.com/PacktPublishing/CompTIA-Security-SY0-701-Full-Training-Guide) and its reference artifacts.

## Design

Flat 1px-border surfaces on near-black, one green accent, Inter for prose, JetBrains Mono for labels, logs and code. Every lesson carries two diagrams: a dead-simple three-box version and a detailed one. No gradients, no emoji, no gamified chrome — the header shows lessons completed and nothing else.

## Stack

Vanilla HTML/CSS/JS. Hash routing. Zero dependencies, zero build step. Progress in `localStorage`, nothing leaves the browser.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## License

MIT. Security+ lesson text derived from the Packt Publishing SY0-701 training guide (MIT).
