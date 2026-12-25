# sec.ladder

Practice-first security curriculum. Every lesson anchors on a real artifact — an auth.log entry, an IAM policy, a packet capture, a vulnerable function — then checks whether you can read it.

**Live: https://sharadpatelcs.github.io/secladder/**

## Format

- 4 tracks: Foundations (Beginner) → Core Security (Intermediate) → Advanced → Expert
- 19 modules, each stating the exact skill practiced (e.g. "Read a Linux auth.log entry to distinguish brute force from credential stuffing")
- 78 lessons: short concept intro + a real artifact (log / policy / pcap / code / terminal output) + notes + hand-drawn diagram + 3-question knowledge check
- 19 module assessments, pass at 4/5
- Full-text search across every lesson

## Design

Flat 1px-border surfaces on near-black, one green accent, Inter for prose, JetBrains Mono for labels, logs and code. No gradients, no emoji, no gamified chrome — the header shows lessons completed and nothing else.

## Stack

Vanilla HTML/CSS/JS. Hash routing. Zero dependencies, zero build step. Progress in `localStorage`, nothing leaves the browser.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## License

MIT
