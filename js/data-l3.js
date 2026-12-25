/* ===== Level 3 · Advanced ===== */
"use strict";
SEC_LEVELS.push({
  id: "l3", num: 3, name: "Level 3 · Advanced", tag: "Advanced", color: "#34d399",
  blurb: "Offensive tradecraft, forensics, cloud security, threat intelligence and deep crypto — the practitioner tier.",
  modules: [
  /* ---------------- Module 10 ---------------- */
  {
    id: "offensive", title: "Offensive Security", icon: "🗡️", tags: "pentest recon osint nmap exploitation privesc red team metasploit",
    blurb: "Think like the attacker: recon, enumeration, exploitation, privilege escalation — ethically.",
    subs: [
      {
        id: "recon", title: "Reconnaissance & OSINT", mins: 8,
        content: `
<p>Pentest phases (PTES/OSSTMM style): <strong>recon → scanning → enumeration → exploitation → post-exploitation → reporting</strong>. Recon is passive (no target contact) vs active (touches target).</p>
<p><strong>OSINT</strong> toolbox: certificate transparency logs (<code>crt.sh</code> — free subdomain enumeration), Shodan/Censys (internet-exposed devices, banners, versions), Google dorking (<code>site:target.com filetype:pdf</code>, <code>inurl:admin</code>), Wayback Machine (deleted pages, old endpoints), LinkedIn (org chart → spear-phish map), GitHub dorking (<code>filename:.env</code>, API keys in commits), WHOIS/ASN records, breach databases for password reuse patterns.</p>
<div class="keypoint">The highest-yield OSINT finding in real assessments is leaked credentials in public repos — a <code>.env</code> committed in 2019 often still works. The highest-yield personal habit: audit your OWN GitHub for secrets before someone's dork does.</div>
<p>Passive footprint tools: <code>theHarvester</code>, <code>amass</code>, <code>subfinder</code>. Deliverable of recon: an attack-surface map — domains, subdomains, exposed services, people, technologies, leaked secrets — that drives everything after.</p>
<div class="warstory">Real bounty reports routinely begin: 'found subdomain staging.target.com via crt.sh, running an outdated Jenkins with no auth'. The staging box everyone forgot is on the internet — certificate transparency made subdomain discovery a solved problem.</div>`,
        recall: "Passive = no contact. crt.sh + Shodan + GitHub dorks = 80% of wins. Attack surface map: domains, services, people, secrets. Audit your own repos for .env leaks.",
        quiz: [
          { q: "Which recon source passively reveals subdomains by design?", o: ["Nmap port scan", "Certificate Transparency logs (crt.sh)", "Ping sweep", "Traceroute"], a: 1, why: "Every TLS cert issuance is publicly logged — including internal-named hosts — no packets touched the target." },
          { q: "A committed .env file in a public repo is dangerous because it typically contains…", o: ["Compiled code", "Live secrets: API keys, database credentials", "Test data only", "Documentation"], a: 1, why: "Environment files hold credentials by convention; bots scrape public repos for them within minutes of commit." },
          { q: "OSINT differs from active scanning mainly in that OSINT…", o: ["Is slower", "Collects from third-party sources without touching the target's infrastructure", "Requires exploits", "Is illegal"], a: 1, why: "Passive recon leaves no target-side trace — no logs, no alerts — making it the stealth phase." },
        ],
      },
      {
        id: "scanning", title: "Scanning & Enumeration", mins: 8,
        content: `
<p><strong>Nmap</strong> — the essential verb set:</p>
<ul>
<li><code>nmap -sV -sC -T4 target</code> — version detection + default scripts, timed fast.</li>
<li><code>-sS</code> SYN (stealth) vs <code>-sT</code> full connect; <code>-sU</code> UDP (slow, worth it for SNMP/TFTP/DNS).</li>
<li><code>-p- </code> all 65535 ports — <em>always</em> in real assessments; top-1000 misses services on 8021.</li>
<li><code>--script vuln</code>/<code>smb-vuln*</code> — NSE script classes; <code>-O</code> OS fingerprint; <code>-A</code> aggressive everything.</li>
</ul>
<p>After ports come <strong>service enumeration</strong> — the actual reconnaissance value: SMB (<code>enum4linux</code>, <code>smbclient -L</code> — shares, null sessions, users), LDAP (domain structure), SNMP (<code>snmpwalk</code> — public community strings leak routing, users, interfaces), web (<code>whatweb</code>, dir busting with <code>feroxbuster</code>/<code>gobuster</code>, check <code>/robots.txt</code>, <code>/.git/</code>), and banner grabbing for versions → CVE lookup.</p>
<div class="keypoint">Enumeration discipline: for every open port, ask 'what information can this service give me without credentials?' — null SMB sessions, anonymous FTP, unauthenticated APIs. Most initial footholds in CTFs and real engagements come from ONE misconfigured anonymous access.</div>
<div class="warstory">Scanning noise is a blue-team signal: a full <code>-p- -A</code> scan lights up every IDS. Part of pentest craft (and legal scope discipline) is rate control — and part of detection engineering is knowing what a scan looks like in Zeek/Suricata telemetry.</div>`,
        recall: "nmap: -sV versions, -sS SYN, -sU UDP, -p- ALL ports, NSE scripts. Then enumerate per service: SMB null sessions, SNMP public, dir-bust web, banner → CVE. Anonymous access = foothold.",
        quiz: [
          { q: "Why run nmap with -p- rather than default ports?", o: ["It's faster", "Default top-1000 misses services on high ports — real attack surface", "UDP requires it", "It avoids IDS"], a: 1, why: "Services intentionally or accidentally on ports like 47001 or 8021 evade the default list — complete coverage is the professional default." },
          { q: "An anonymous (null) SMB session that lists shares and users provides…", o: ["Nothing useful", "Domain usernames and readable shares — reconnaissance gold for password spraying", "Direct admin access", "Encrypted tunnels"], a: 1, why: "User lists feed targeted spraying; readable shares may contain scripts/configs with more credentials." },
          { q: "SNMP with 'public' community string is dangerous because it can expose…", o: ["Only printer status", "Interface tables, routing info, connected users, sometimes credentials", "TLS keys", "Nothing — it's read-only and safe"], a: 1, why: "Read-only is still reconnaissance data; v2c 'public' on modern devices remains a recurring real-world finding." },
        ],
      },
      {
        id: "exploit", title: "Exploitation Fundamentals", mins: 8,
        content: `
<p>Turning a vulnerability into access. Workflow: identify version → find candidate exploit (<strong>Exploit-DB/searchsploit</strong>, <code>searchsploit apache 2.4.49</code>, GitHub PoCs, Metasploit module search) → validate applicability (exact version, config, path) → test carefully (it's someone's production) → gain shell → <strong>upgrade to a fully interactive TTY</strong> (<code>python3 -c 'import pty; pty.spawn("/bin/bash")'</code>, then <code>Ctrl-Z; stty raw -echo; fg</code> — the muscle memory of the trade).</p>
<p><strong>Shells taxonomy</strong>: <em>reverse shell</em> (target connects back to your listener — bypasses inbound filtering; the default choice), <em>bind shell</em> (target listens, you connect), <em>web shell</em> (e.g., a PHP one-liner dropped via file upload — persists across sessions, classic persistence). Listeners: <code>nc -lvnp 4444</code>, better: <code>socat</code> or pwncat for modern comfort.</p>
<p><strong>Metasploit</strong> workflow: <code>search</code> → <code>use</code> → <code>show options</code>/<code>set RHOSTS</code> → <code>check</code> (safe validation!) → <code>exploit</code>. Also know its <strong>meterpreter</strong> strengths (migrate, hashdump, portfwd) and its blindness to custom software — most real-world work is bespoke PoCs, not msfconsole.</p>
<div class="keypoint">Rule of the trade: <strong>enumerate more before exploiting</strong>. A second look at version/config usually reveals a cleaner exploit path — noisy failed exploits trip detection and can crash production services. Patience is an offensive skill.</div>
<div class="warstory">ProxyLogon/ProxyShell (2021 Exchange) chains were exploited by hundreds of unaffiliated actors within days of patch release — unpatched public-facing services are pre-owned by the time IT reads the advisory. Exploitation at scale is mostly a patching-gap harvest.</div>`,
        recall: "searchsploit → validate version → test carefully → reverse shell → pty upgrade. Reverse = connects back (bypasses inbound filters). Web shell = persistence. Metasploit: check before exploit. Enumerate twice, exploit once.",
        quiz: [
          { q: "A reverse shell is preferred over a bind shell when…", o: ["The target has no network", "Inbound firewall rules block new listens, but outbound is allowed", "You need encryption", "The target is Windows"], a: 1, why: "Egress is almost always permitted; ingress rarely is — connect-back flips the direction problem." },
          { q: "Why run Metasploit's 'check' command before 'exploit'?", o: ["It's required for licensing", "It safely validates the target is vulnerable without triggering the exploit", "It updates signatures", "It cracks passwords"], a: 1, why: "Avoid crashing production or burning your only shot with a noisy failed attempt — validate first." },
          { q: "Upgrading a raw nc shell to a pty matters because…", o: ["It encrypts traffic", "Interactive commands (sudo, su, editors) need a proper TTY", "It evades AV", "It's faster"], a: 1, why: "Password prompts and full-screen programs misbehave or fail without a TTY — the upgrade is standard post-foothold hygiene." },
        ],
      },
      {
        id: "privesc", title: "Privilege Escalation & Post-Exploitation", mins: 8,
        content: `
<p>From user → root/SYSTEM. <strong>Linux checklist</strong> (linpeas automates; know what it reports): sudo misconfigs (<code>sudo -l</code> → GTFOBins), SUID/SGUID binaries, writable cron scripts/systemd units, <code>/etc/passwd</code> writable, capabilities (<code>getcap -r / 2>/dev/null</code> — <code>cap_setuid</code> on python = instant root), kernel exploits (last resort — crashy), credentials in configs/history, NFS no_root_squash, Docker group membership (mount host filesystem).</p>
<p><strong>Windows checklist</strong>: unquoted service paths, weak service permissions (<code>accesschk</code>), AlwaysInstallElevated, scheduled tasks with writable binaries, stored credentials (<code>cmdkey /list</code>, DPAPI), UAC bypass, PrintNightmare-class service bugs, and <strong>domain escalation</strong>: Kerberoasting (crack service account tickets offline), AS-REP roasting, DCSync (replication rights → dump hashes), GPP passwords in SYSVOL.</p>
<p><strong>Post-exploitation</strong> goals: persistence (scheduled task, service, SSH key, golden ticket), privilege maintenance, lateral movement (pass-the-hash with <code>impacket</code>/<code>CrackMapExec</code>, RDP, WMI), and data staging. <strong>Every step documented with timestamps and evidence</strong> — the report is the actual product of a pentest.</p>
<div class="keypoint">Golden path discipline: after escalation, re-run enumeration <em>from the new level</em>. Root reveals the next tier of secrets (shadow hashes, other users' histories) — and on domains, SYSTEM on one box usually means credentials for three more.</div>
<div class="warstory">In AD engagements, Kerberoasting a single weak service account password ('Service#2022') routinely cascades: service account → Domain Admin via nested group oversight → full domain dump via DCSync. One reused password, entire forest.</div>`,
        recall: "Linux: sudo -l, SUID, cron, capabilities, docker group. Windows: service perms, AlwaysInstallElevated, Kerberoasting, DCSync. Post-exploitation: persist, laterally move, document everything. Re-enumerate after each escalation.",
        quiz: [
          { q: "cap_setuid on /usr/bin/python3 means…", o: ["Python is fast", "Python can set its own UID — instant root escalation", "Python is outdated", "Users can't run it"], a: 1, why: "Linux capabilities on interpreters are an escalation shortcut: python can spawn a shell with euid 0." },
          { q: "Kerberoasting attacks…", o: ["Kerberos encryption keys directly", "Service accounts: request tickets, crack them offline, no admin needed", "Domain controllers' boot", "DNS zones"], a: 1, why: "Any authenticated user can request service tickets (RC4/weak RC4-hmac worst); offline cracking of weak service passwords then yields domain footholds." },
          { q: "A pentester gets root on a web server. The professional next step is…", o: ["Immediately deface the site", "Re-enumerate from root and document findings with evidence", "Install backdoors for fun", "Delete logs"], a: 1, why: "Post-escalation enumeration finds deeper impact, and the engagement's deliverable is evidence-backed findings — not persistence for its own sake." },
        ],
      },
      {
        id: "redteam", title: "Red Team vs Penetration Test & Reporting", mins: 6,
        content: `
<p><strong>Vulnerability assessment</strong> = scan and list findings. <strong>Penetration test</strong> = scoped, attempt to exploit and prove business impact. <strong>Red team</strong> = objective-driven simulation of a real adversary over weeks: stealth, evasion, full kill chain, testing the <em>detection and response</em> org as much as the tech. <strong>Purple team</strong> = red + blue working together, live-tuning detections from red's actions.</p>
<p>Rules of engagement matter: scope (what's off-limits), time window, emergency contacts, data handling, and legal authorization (<strong>never test without written permission — CFAA/computer-misuse laws are real</strong>). Bug bounty programs define their own scope: read it precisely.</p>
<p>The <strong>report</strong> is the deliverable: executive summary (risk in business terms), findings ranked by severity (CVSS + business context), reproduction steps, evidence, and — the part clients value most — <em>prioritized, specific remediation</em>. A pentest without an actionable report is entertainment.</p>
<div class="keypoint">Severity is business impact, not CVSS alone: RCE on an isolated test box ≈ medium; stored XSS on the payments admin console ≈ critical. Reports that map findings to business risk get remediated; CVSS tables get filed.</div>
<div class="warstory">Assessments that changed organizations usually changed one number: detection time. A red team dwell of 9 days undetected led one bank to fund its entire SOC expansion — the technical findings were secondary to proving the blind spot.</div>`,
        recall: "VA = list, PT = exploit in scope, Red team = adversary simulation w/ stealth, Purple = live blue+red. Written authorization ALWAYS. Report = exec summary + severity-by-business-impact + repro + remediation.",
        quiz: [
          { q: "The primary differentiator of a red team engagement vs a pentest is…", o: ["Cheaper cost", "Stealthy, objective-driven adversary simulation that also tests detection/response", "More automated scanning", "No report needed"], a: 1, why: "Red teams emulate real tradecraft and measurement includes the blue team's performance — not just finding vulns." },
          { q: "Purple teaming means…", o: ["Third-party contractors", "Red and blue collaborating in real time to tune detections", "Management oversight", "Bug bounty"], a: 1, why: "Attacks executed transparently so defenders can build detections as they're demonstrated — highest learning rate per test." },
          { q: "Ranking a stored XSS on a payments admin console as critical while RCE on an isolated lab is medium reflects…", o: ["Poor CVSS math", "Business-context severity — impact depends on assets and exposure", "Compliance bias", "Lucky guessing"], a: 1, why: "Severity = likelihood × business impact. Context reorders textbook scores — that's the skill clients pay for." },
        ],
      },
    ],
    challenge: [
      { q: "Passive reconnaissance never…", o: ["Uses public data", "Contacts the target's own infrastructure", "Finds subdomains", "Uses search engines"], a: 1, why: "Passive = zero target-side interaction: third-party data (CT logs, Shodan, repos) only." },
      { q: "nmap -sU is slow but worth running because…", o: ["It evades firewalls", "Important services (SNMP, TFTP, DNS) speak UDP and are missed by TCP scans", "It's more accurate for HTTP", "It finds WiFi"], a: 1, why: "UDP services leak enormous recon value (snmpwalk) yet default TCP-focused scans never touch them." },
      { q: "DCSync abuse requires…", o: ["Physical access", "Directory replication rights — then dumps all domain hashes", "Kerberoasting first", "A golden ticket"], a: 1, why: "Replication privileges (often via AdminCount groups or delegated rights) let attackers masquerade as a DC and extract every hash." },
      { q: "Reverse shells typically succeed where bind shells fail because…", o: ["They're encrypted", "Outbound connections are usually permitted while inbound are blocked", "They're faster", "AV ignores them"], a: 1, why: "Firewalls default-allow egress; connect-back exploits that asymmetry." },
      { q: "The most important section of a pentest report for remediation is…", o: ["Tool output dumps", "Prioritized findings with business context and specific remediation steps", "The methodology appendix", "Scan counts"], a: 1, why: "Clients act on ranked, contextual, actionable fixes — everything else is appendix." },
    ],
  },
  /* ---------------- Module 11 ---------------- */
  {
    id: "forensics", title: "Digital Forensics & Incident Evidence", icon: "🔎", tags: "dfir forensics chain of custody memory disk volatility timeline",
    blurb: "Preserve, acquire, analyze: disk and memory forensics, artifacts, timelines and court-ready process.",
    subs: [
      {
        id: "process", title: "Evidence, Acquisition & Chain of Custody", mins: 7,
        content: `
<p>Forensic process: <strong>identify → preserve → acquire → analyze → report</strong>. The cardinal rules:</p>
<ul>
<li><strong>Never work on original media</strong> — image it, verify with hashes (MD5/SHA-256 recorded at acquisition), analyze copies.</li>
<li><strong>Order of volatility</strong> (RFC 3227): capture the most perishable first — CPU registers/cache → RAM → network state → disk → backups/archives. Memory dies at power-off; live systems change with every second.</li>
<li><strong>Chain of custody</strong>: every transfer of evidence documented (who, when, why, hash) — the record that makes evidence admissible.</li>
</ul>
<p>Acquisition types: <strong>live</strong> (running system — RAM, network connections; changes the system, document it), <strong>dead</strong> (powered off, write-blocker + bit-for-bit image), <strong>logical</strong> (files/exports — faster, less complete). Write-blockers (hardware or software) guarantee no writes to source. <strong>Triaging first vs imaging everything</strong> is the modern practice — targeted collection (memory, key artifacts) before a 12-hour full-disk copy.</p>
<div class="keypoint">Capture <strong>memory before pulling power</strong>. Ransomware keys, injected code, malware-in-RAM-only, encryption passwords — all vanish at shutdown. The most common rookie error in IR is powering off first and imaging later.</div>
<div class="warstory">In many real cases, the only surviving malware artifact was a memory-resident injected DLL — disk was clean. Teams that skipped RAM capture diagnosed 'no compromise'; teams that captured it found the full implant and its C2 domain.</div>`,
        recall: "Identify → preserve → acquire → analyze → report. Image originals, hash everything, write-blockers, document every handoff (chain of custody). Order of volatility: RAM before disk, disk before archive. Memory capture BEFORE power-off.",
        quiz: [
          { q: "Correct order of volatility (capture first → last)?", o: ["Disk → RAM → backups", "RAM → network state → disk → archival media", "Backups → RAM → disk", "Registers → archival → RAM"], a: 1, why: "Most perishable first: RAM and live network state vanish in seconds; disks survive power-off; archives last." },
          { q: "Chain of custody documentation primarily ensures…", o: ["Faster analysis", "Evidence integrity and admissibility — provable unbroken handling", "Cheaper storage", "Automatic reports"], a: 1, why: "Courts and HR accept evidence only if its handling history is complete and hash-verified." },
          { q: "A write-blocker is used to…", o: ["Encrypt the image", "Guarantee no modification of source media during acquisition", "Speed up copying", "Compress evidence"], a: 1, why: "Even OS automount touches a disk; the blocker physically/logically prevents writes so hashes stay consistent." },
        ],
      },
      {
        id: "disk", title: "Disk Forensics & Windows Artifacts", mins: 8,
        content: `
<p>Tools: <code>Autopsy</code>/The Sleuth Kit (free, the standard learning path), FTK, EnCase (commercial), <code>dd</code>/<code>dc3dd</code>/<code>FTK Imager</code> for acquisition, <code>mount -o ro,loop</code> for quick reads.</p>
<p>What lives on a Windows disk beyond files:</p>
<ul>
<li><strong>$MFT</strong> — NTFS master file table: every file's timeline (created/accessed/modified/copied).</li>
<li><strong>Registry hives</strong> — SYSTEM/SOFTWARE/SAM/NTUSER.DAT: autoruns (Run keys, services), USB history, timezone, last logged-on users.</li>
<li><strong>$UsnJrnl</strong> — change journal; <strong>Recycle Bin</strong> metadata (who deleted, when); <strong>thumbnail caches</strong> and <strong>Prefetch</strong> (program execution evidence, run counts).</li>
<li><strong>Browser artifacts</strong> — history SQLite, downloads, cookies; <strong>Event logs</strong> — Security.evtx (4624/4625 logons, 4720 account creation).</li>
<li><strong>Deleted ≠ gone</strong> — unallocated space and file carving (<code>foremost</code>, <code>photorec</code>) recover until overwritten; <strong>shadow copies (VSS)</strong> often preserve prior versions.</li>
</ul>
<div class="keypoint">Timeline analysis is the core skill: correlate MFT + registry + event logs + prefetch into one chronological narrative (log2timeline/plaso). The story — what happened when, on which account — is the finding; individual artifacts are just sentences.</div>
<div class="warstory">In an insider-theft investigation, the decisive evidence was Prefetch showing RAR.exe executed at 2 a.m. on a Saturday plus USB device history in the registry — file listing alone would have shown nothing, since the archive was moved off-site.</div>`,
        recall: "Autopsy/TSK for images. Artifacts: MFT timeline, registry autoruns + USB, Prefetch = execution, Recycle Bin = deletion, EVTX = logons, VSS = old versions. log2timeline = correlate into narrative.",
        quiz: [
          { q: "Windows Prefetch artifacts primarily prove…", o: ["File contents", "That a program executed, with run counts and timestamps", "Network connections", "User passwords"], a: 1, why: "Prefetch records executions — invaluable when an attacker deleted the binary but ran it." },
          { q: "Which Windows artifact would show when a USB device was first connected?", o: ["MFT", "Registry (SYSTEM hive USBSTOR entries)", "Prefetch", "Browser history"], a: 1, why: "The SYSTEM registry enumerates USBSTOR device history with install timestamps — classic exfiltration evidence." },
          { q: "Volume Shadow Copies are valuable because they…", o: ["Are encrypted", "Often retain earlier file versions attackers modified or deleted", "Compress logs", "Defeat hashing"], a: 1, why: "VSS snapshots predate tampering — comparing them reveals exactly what changed and when." },
        ],
      },
      {
        id: "memory", title: "Memory Forensics", mins: 7,
        content: `
<p>RAM analysis with <strong>Volatility 3</strong> (<code>vol -f mem.raw windows.info</code> first — profile/version sanity):</p>
<ul>
<li><code>pslist/pstree</code> — process list incl. hidden (<code>psscan</code> finds terminated/hidden via pool scanning); parent-child anomalies = injection.</li>
<li><code>malfind</code> — pages that are executable in private memory = injected code (the single highest-value plugin).</li>
<li><code>netscan</code> — live connections at capture time (C2 domains, beacon intervals).</li>
<li><code>hashdump</code>/<code>lsadump</code> — credentials in memory (also: plaintext strings, Kerberos tickets).</li>
<li><code>cmdline</code>, <code>dlllist</code>, <code>handles</code> — what ran with which arguments and loaded libraries.</li>
</ul>
<p>Linux memory: <code>LiME</code> acquisition, Volatility linux plugins or <code> volatility3 linux.pslist</code>; also simple wins: <code>strings mem.raw | grep -i http</code> for C2 hunting.</p>
<div class="keypoint">The killer feature: memory catches what disk-based AV can't — <strong>fileless malware, injected code, packed payloads decrypted only in RAM</strong>. If the incident smells fileless (PowerShell ancestry, no on-disk artifacts), memory is your primary evidence source.</div>
<div class="warstory">Duqu-era and modern triage both hinged on malfind: flagged regions carved out and analyzed revealed whole implant families invisible to disk scanning — cementing memory forensics as mandatory IR practice, not specialty.</div>`,
        recall: "Volatility 3: windows.info → pslist/pstree → malfind (injected code) → netscan (C2) → hashdump/cmdline. Memory sees fileless malware and decrypted payloads. Strings for quick C2 hunting.",
        quiz: [
          { q: "Volatility's malfind plugin detects…", o: ["Large files", "Executable code in private memory regions — likely process injection", "Browser history", "Disk bad sectors"], a: 1, why: "RWX pages in userland private memory are the signature of injected/shellcode payloads — the classic triage hit." },
          { q: "Memory forensics is MOST valuable in incidents involving…", o: ["Old deleted files", "Fileless malware and in-memory decryption — invisible on disk", "Printer queues", "Static websites"], a: 1, why: "Payloads that never touch disk exist only in RAM; memory analysis is the only witness." },
          { q: "Running psscan in addition to pslist helps because…", o: ["It's faster", "Pool-scanning reveals hidden or terminated processes rootkits unlinked from the list", "It needs no profile", "It images the disk"], a: 1, why: "Rootkits unlink processes from the active list; pool tag scanning finds them anyway — a classic anti-stealth technique." },
        ],
      },
      {
        id: "network", title: "Network & Log Forensics, Timelines", mins: 7,
        content: `
<p>Network evidence: full <strong>PCAP</strong> (Zeek/Suricata sensor — richest), <strong>NetFlow</strong> (metadata, cheap, months of retention), firewall/proxy/DNS logs. Analysis with Wireshark: filters (<code>ip.addr==x</code>, <code>http.request</code>, <code>dns.qry.name contains "evil"</code>), <strong>follow TCP stream</strong>, protocol hierarchy for anomalies, export HTTP objects.</p>
<p>Zeek logs deserve special mention: <code>conn.log</code> (every connection), <code>dns.log</code> (C2 tunneling lives here), <code>http.log</code>, <code>files.log</code> (downloaded files with hashes). Beacon detection = find periodicity: consistent intervals + consistent size = C2 heartbeat (Rita/Kisqueda-class tools automate it).</p>
<p>Log forensics: centralize (see SecOps module), verify integrity (<code>aide</code>, hash-rotate, or append-only/SIEM immutable tier — attackers edit local logs), and detect tampering itself (gaps, out-of-order timestamps, event 1102 'audit log cleared' — always a finding).</p>
<div class="keypoint">Data reduction wins investigations: you don't need full PCAP retention — NetFlow metadata for months + targeted PCAP for incidents is the sustainable model. When an incident hits, flow records tell you WHERE to look, and you pull packets for those windows.</div>
<div class="warstory">Exfiltration discoveries often start in dns.log: a host querying hundreds of long random subdomains for one domain is DNS tunneling in progress — invisible to content filters, unmistakable in Zeek telemetry.</div>`,
        recall: "PCAP (Zeek/Suricata) = rich, short retention. NetFlow = metadata, long retention. dns.log finds tunneling. Beaconing = periodic connections, consistent size. Event 1102 (log cleared) = always investigate.",
        quiz: [
          { q: "Detecting DNS tunneling is easiest in…", o: ["Firewall denies", "DNS query logs — volume, length and entropy of subdomains", "DHCP leases", "ARP caches"], a: 1, why: "Encoded exfil generates many long, high-entropy subdomain queries to one authoritative domain — pattern-visible only in DNS logs." },
          { q: "Event ID 1102 (audit log cleared) appearing alone should be treated as…", o: ["Routine maintenance", "A potential anti-forensics indicator requiring immediate correlation with actor activity", "A disk error", "A backup event"], a: 1, why: "Legitimate clears are scheduled and documented; a lone clear mid-incident is tampering evidence." },
          { q: "Why retain NetFlow alongside selective PCAP?", o: ["NetFlow encrypts traffic", "Flow metadata covers months cheaply and directs where to capture full packets", "PCAP is illegal", "Flows contain payloads"], a: 1, why: "Retention economics: metadata everywhere for a long time, deep packet evidence where and when it matters." },
        ],
      },
    ],
    challenge: [
      { q: "First evidence captured when arriving at a live, compromised system?", o: ["Full disk image", "RAM and volatile network state", "Browser history", "Backup tapes"], a: 1, why: "Order of volatility: memory and live state die at power-off; disk persists for later imaging." },
      { q: "Hash verification at acquisition proves…", o: ["The disk is encrypted", "The image is bit-for-bit identical to the source — integrity of evidence", "No malware exists", "Chain of custody"], a: 1, why: "Matching hashes at capture and re-verification later underpin every analytical claim made from the image." },
      { q: "A rootkit hiding processes from pslist will still be found by…", o: ["Prefetch", "Pool-tag scanning (psscan)", "DNS logs", "MD5 checks"], a: 1, why: "Pool scanning reads raw memory structures, not the linked list the rootkit manipulates." },
      { q: "Registry USBSTOR analysis is most relevant in cases of…", o: ["DDoS", "Data exfiltration to removable media", "SQL injection", "DNS spoofing"], a: 1, why: "It ties specific devices to connection times — the classic insider-copy evidence chain with MFT/Prefetch." },
      { q: "Zeek conn.log shows a host connecting to the same external IP every 60 seconds with near-identical byte counts. This indicates…", o: ["A backup job (always benign)", "Likely C2 beaconing — check periodicity against known-good schedules", "DNS tunneling", "NAT exhaustion"], a: 1, why: "Periodic + uniform = beacon signature; verify against legitimate scheduled tasks before alerting." },
    ],
  },
  /* ---------------- Module 12 ---------------- */
  {
    id: "cloud", title: "Cloud Security", icon: "☁️", tags: "aws azure gcp iam s3 buckets containers kubernetes serverless cspm",
    blurb: "Shared responsibility, cloud IAM, storage misconfig, containers/K8s and serverless — securing the datacenter you rent.",
    subs: [
      {
        id: "shared", title: "The Shared Responsibility Model", mins: 6,
        content: `
<p>The cloud's central contract. <strong>IaaS</strong> (EC2-class): provider secures the <em>infrastructure</em> (hardware, hypervisor, physical); you secure everything above — OS, patches, network ACLs, data, IAM. <strong>PaaS</strong>: provider adds runtime/OS; you own app code + config + data. <strong>SaaS</strong>: provider runs everything; you own identity, configuration, and data handling (you can still misconfigure M365).</p>
<div class="keypoint">The exam line and the reality: <strong>security <em>OF</em> the cloud = provider; security <em>IN</em> the cloud = you</strong>. Nearly every cloud breach is a customer-side misconfiguration — and 'the cloud was hacked' almost never means the provider's control plane failed.</div>
<p>Configuration is where clouds bleed: public S3 buckets, permissive security groups (0.0.0.0/0 on 22), disabled logging, over-broad IAM roles (<code>Action: "*"</code>), unencrypted RDS, exposed metadata endpoints. <strong>CSPM</strong> tooling (cloud-native: AWS Security Hub / Azure Secure Score; third-party: Wiz, Orca) continuously scores exactly these.</p>
<div class="warstory">Accenture (2017) and dozens of others: unprotected public S3 buckets with tens of thousands of records. The bucket wasn't hacked — it was configured public. Shared responsibility means the most dangerous cloud vulnerability is a checkbox.</div>`,
        recall: "IaaS: you own OS→data. PaaS: app+config+data. SaaS: identity+config+data. Provider = security OF the cloud. Breaches = customer misconfig. CSPM scans for public buckets, open SGs, wild IAM.",
        quiz: [
          { q: "In IaaS, who patches the guest operating system?", o: ["The provider", "The customer", "Shared automatically", "Nobody — managed service"], a: 1, why: "IaaS provides infrastructure only; the OS image and its patching are customer responsibility." },
          { q: "'Security OF the cloud vs IN the cloud' divides…", o: ["Dev vs prod", "Provider infrastructure duties vs customer workload duties", "Cost vs speed", "AWS vs Azure"], a: 1, why: "Provider: facilities, hardware, hypervisor. Customer: OS/config/data/IAM — everything they control." },
          { q: "A CSPM tool primarily detects…", o: ["Malware on instances", "Cloud configuration drift: public storage, open security groups, over-permissive IAM", "CPU spikes", "Code bugs"], a: 1, why: "Cloud Security Posture Management continuously evaluates configuration against benchmarks (CIS) — the misconfiguration hunter." },
        ],
      },
      {
        id: "cloudiam", title: "Cloud IAM & Storage Misconfiguration", mins: 8,
        content: `
<p>Cloud IAM principles: identities (users, <strong>roles</strong>, groups, service accounts) assume <strong>policies</strong> granting actions on resources. The professional standard is <strong>least privilege via roles + short-lived credentials</strong>: instance profiles/managed identities instead of static access keys; federated identity (OIDC from your IdP) instead of IAM users; permission boundaries and SCPs as guardrails.</p>
<p>Danger patterns to hunt in any cloud account: <code>"Effect":"Allow","Action":"*","Resource":"*"</code> (the everywhere-admin), <strong>role chaining without conditions</strong>, <code>iam:PassRole</code> granted broadly (lets you escalate into any role's permissions — a classic cloud privesc), public bucket policies, and cross-account trust misconfig. AWS-specific escalation paths are a well-mapped research area (Rhino Security's pacu tooling).</p>
<p><strong>S3/storage</strong>: Block Public Access at the account level, bucket policies over ACLs, <strong>SSE encryption by default</strong>, versioning + Object Lock (ransomware defense — see Level 2), access logs/CloudTrail data events for forensic visibility. Prevent, don't just detect: AWS Control Tower guardrails and org-wide policies beat per-bucket vigilance.</p>
<div class="keypoint"><code>iam:PassRole</code> is the cloud privesc superpower: any principal allowed to pass a role and execute code on a service (Lambda, EC2) inherits that role's permissions. Combine with a broad role list = privilege escalation without touching a single vulnerability.</div>
<div class="warstory">Capital One 2019, the cloud anatomy: SSRF → metadata service v1 (no auth) → instance role credentials → list + copy 700 S3 buckets. Metadata v2 with token headers and IMDS restrictions were the direct responses — one misconfig chain, 100M people.</div>`,
        recall: "Roles + short-lived creds > static keys. Wildcards = everywhere-admin. iam:PassRole broadly = escalation vector. S3: Block Public Access account-wide, Object Lock, CloudTrail data events. IMDSv2 vs SSRF.",
        quiz: [
          { q: "Broad iam:PassRole permission is dangerous because it…", o: ["Encrypts wrongly", "Lets a principal attach any role to services it controls — inheriting that role's privileges", "Deletes logs", "Exposes buckets"], a: 1, why: "PassRole + code execution anywhere = assume that role's identity. Chaining finds unintended admin paths." },
          { q: "The IMDSv2 change mitigates which attack chain?", o: ["SQL injection", "SSRF to metadata endpoint harvesting instance role credentials", "DNS hijack", "Brute force"], a: 1, why: "v2 requires a PUT-obtained token header; plain GET-based SSRF (like Capital One's) can no longer read credentials directly." },
          { q: "Best practice for third-party apps needing AWS access from your IdP?", o: ["Create IAM users with long-lived keys", "Federate via OIDC/SAML so they assume short-lived roles", "Share the root account", "Email access keys"], a: 1, why: "Federation eliminates static keys entirely — access is scoped, expiring, and revocable centrally." },
        ],
      },
      {
        id: "containers", title: "Container & Kubernetes Security", mins: 8,
        content: `
<p><strong>Container image security</strong>: minimal base images (distroless/alpine), pin digests not <code>:latest</code>, scan in CI (Trivy/Grype — vulnerabilities AND secrets in layers), sign images (cosign/Sigstore), one process per container, non-root user (<code>USER 1000</code>), no secrets in layers (they persist in image history).</p>
<p><strong>Runtime</strong>: namespacing/cgroups isolate, but kernel is shared — escapes happen. Don't run privileged (<code>--privileged</code> ≈ root on host), drop capabilities, read-only rootfs, seccomp/AppArmor profiles. Docker socket mount (<code>/var/run/docker.sock</code>) = host root — the most common container-to-host escalation in the wild.</p>
<p><strong>Kubernetes</strong> layers: RBAC (least-privilege ServiceAccounts — the <em>default</em> SA with wide rights is a classic finding), NetworkPolicies (default-allow everywhere — segment pod-to-pod), Pod Security Standards (restrict privileged pods), secrets (etcd encryption at rest, external vaults — base64 in etcd is NOT encryption), admission control (OPA/Gatekeeper, Kyverno), and audit logging shipped to the SIEM.</p>
<div class="keypoint">K8s escalation classic: a compromised pod with its default token mounted + permissive RBAC = <code>kubectl</code> from inside the cluster. ServiceAccount token automounting (<code>automountServiceAccountToken: false</code> when unneeded) closes one of the most common lateral paths.</div>
<div class="warstory">Tesla's 2018 incident: an unprotected Kubernetes console (no auth) exposed credentials in a dashboard, leading to cryptomining in their cloud — plus the attacker's traffic routing through their environments. One missing authentication boundary on a management UI.</div>`,
        recall: "Images: minimal, pinned, scanned (Trivy), signed, non-root, no secrets in layers. Runtime: no --privileged, drop caps, docker.sock = host root. K8s: least-priv RBAC, NetworkPolicies, PSS, encrypted secrets, audit logs, disable token automount.",
        quiz: [
          { q: "Mounting the Docker socket into a container effectively grants…", o: ["Network access only", "Host-level root — the socket controls the daemon that owns the host", "Extra memory", "Nothing significant"], a: 1, why: "Controlling dockerd = spawning privileged containers, mounting the host filesystem — full host compromise." },
          { q: "Why does disabling ServiceAccount token automount matter?", o: ["Faster pods", "Compromised pods can't use the mounted token to call the Kubernetes API", "It saves disk", "It enables NetworkPolicy"], a: 1, why: "Every pod gets credentials by default; removing unneeded ones shrinks cluster-lateral-movement paths." },
          { q: "Kubernetes secrets stored as base64 in etcd are…", o: ["Fully protected", "Encoding only — enable etcd encryption at rest or use external secret managers", "Automatically rotated", "Signed"], a: 1, why: "base64 is reversible encoding; etcd access (or backup theft) yields every secret unless encryption-at-rest is configured." },
        ],
      },
      {
        id: "serverless", title: "Serverless & Cloud-Native AppSec", mins: 6,
        content: `
<p><strong>Serverless</strong> (Lambda/Cloud Functions): no OS to patch (provider's job), but a new shape of <em>your</em> responsibilities: function IAM role least-privilege per function (not one shared god-role), environment variables in plaintext by default (use secret managers + KMS), event-source injection (S3-triggered functions processing attacker-controlled filenames — the new 'upload' attack surface), and dependency CVEs still yours.</p>
<p>Broader cloud-native appsec: <strong>API security</strong> (OWASP API Top 10: BOLA/IDOR at scale, broken auth on internal APIs, mass assignment — accept-list your model fields), <strong>service mesh</strong> mTLS for service-to-service identity (Istio/Linkerd), <strong>policy as code</strong> (OPA) enforced at admission and in CI, and <strong>IaC security</strong> — scan Terraform/CloudFormation with Checkov/tfsec before deploy; the misconfig you prevent in code is the CSPM finding you never get.</p>
<div class="keypoint">Shift cloud security into the pipeline: Checkov/tfsec in CI → admission policies at deploy → CSPM as drift-detector in runtime. Three layers, each catching what the previous missed — and each one is code you can review, not a console checkbox someone clicked.</div>
<div class="warstory">Function-role sprawl is the serverless equivalent of privilege creep: after two years, a 'read-only reporting' Lambda shares a role with S3-delete rights and SecretsManager read — discovered during an incident when the function's logs showed credential enumeration no one could explain.</div>`,
        recall: "Serverless: per-function least-priv roles, secrets via manager not env vars, event-source injection = new upload surface. API Top10: BOLA, mass assignment. mTLS mesh, OPA policy-as-code, Checkov/tfsec in CI → CSPM as drift net.",
        quiz: [
          { q: "In serverless, secrets in plaintext environment variables should be replaced by…", o: ["Longer names", "Secret manager references with KMS encryption", "Comments in code", "Client-side storage"], a: 1, why: "Env vars leak via consoles, logs and crash dumps; managed secrets add encryption, rotation and audit." },
          { q: "OWASP API #1 (BOLA) is essentially…", o: ["DNS attack", "IDOR against APIs — object access without ownership authorization", "DOS", "Bad TLS"], a: 1, why: "Broken Object Level Authorization: /api/orders/{id} trusts the ID. Same flaw, API scale — automated enumeration makes it worse." },
          { q: "IaC scanning (Checkov/tfsec) in CI prevents…", o: ["Code style issues", "Misconfigured infrastructure — public buckets, open SGs — from ever deploying", "Slow builds", "Test failures"], a: 1, why: "Catching misconfig in the template review is cheaper and stronger than detecting the deployed drift later." },
        ],
      },
    ],
    challenge: [
      { q: "In SaaS, the customer is ALWAYS responsible for…", o: ["Patch management", "Identity, configuration and data handling", "Hypervisor security", "Physical security"], a: 1, why: "Even fully managed apps leave identity, tenant config and data governance to the customer." },
      { q: "Capital One 2019's cloud chain was: SSRF → metadata service → …", o: ["Domain admin", "Instance role credentials used to access S3", "Ransomware deployment", "DNS takeover"], a: 1, why: "Metadata v1 handed role creds to any server-side request — the canonical cloud SSRF-to-data case." },
      { q: "The default Kubernetes ServiceAccount being broadly privileged is a finding because…", o: ["It slows the API", "Any compromised pod inherits cluster-wide API access via its mounted token", "It costs money", "It breaks DNS"], a: 1, why: "Pod compromise → API calls → cluster control. Token automount off + scoped RBAC shrinks the blast radius." },
      { q: "Best container image hygiene includes…", o: ["Running as root for flexibility", "Minimal pinned base images, scanned in CI, non-root user", "Latest tag always", "Secrets baked into layers"], a: 1, why: "Minimal pinned scanned non-root images shrink vulnerability surface and eliminate leaked secrets from layer history." },
      { q: "Policy-as-code (OPA/Checkov) improves cloud security mainly by…", o: ["Replacing CSPM", "Enforcing guardrails automatically at build/admission time — before misconfig deploys", "Encrypting everything", "Reducing cost"], a: 1, why: "It converts security requirements into machine-enforced rules in the pipeline — prevention over detection." },
    ],
  },
  /* ---------------- Module 13 ---------------- */
  {
    id: "threatintel", title: "Threat Intelligence & Hunting", icon: "🎯", tags: "cti ioc mitre att&ck kill chain diamond model hunting stix taxii",
    blurb: "From data to intelligence: IoCs, ATT&CK, the Diamond Model, and hypothesis-driven hunting.",
    subs: [
      {
        id: "cti", title: "CTI Lifecycle & Levels", mins: 7,
        content: `
<p><strong>Cyber Threat Intelligence</strong> = evidence-based knowledge <em>about</em> adversaries, processed for decisions. The lifecycle: <strong>planning & direction</strong> (what questions must intel answer? define requirements first) → <strong>collection</strong> → <strong>processing</strong> → <strong>analysis</strong> → <strong>dissemination</strong> → <strong>feedback</strong>. Intel that doesn't answer a stakeholder's question is data hoarding.</p>
<p>Three tiers: <strong>Strategic</strong> (who targets our sector and why — for executives), <strong>Operational</strong> (campaigns, actor groups, infrastructure — for defenders planning), <strong>Tactical</strong> (IoCs, TTPs — for tools and analysts). Sources: internal telemetry (most undervalued), ISACs/ISAOs (sector sharing), commercial feeds, open sources (abuse.ch, AlienVault OTX, malware bazaars), and vendor reporting.</p>
<div class="keypoint">Data ≠ intelligence. 'IP 1.2.3.4 is bad' is data. 'TA505 uses this ASN for phishing infrastructure in finance-sector campaigns, rotating weekly' is intelligence — it has context, actor attribution, and a decision attached (how long to block, what else to hunt).</div>
<div class="warstory">The most valuable intel product most SOCs ever produce is internal: 'our top 3 initial-access patterns from our own incident data' — it beats any feed because it's measured in YOUR environment, not averaged across the internet.</div>`,
        recall: "Lifecycle: plan (requirements first!) → collect → process → analyze → disseminate → feedback. Strategic/operational/tactical tiers. Context + attribution + decision = intelligence, not data.",
        quiz: [
          { q: "The first phase of the intel lifecycle is…", o: ["Collection", "Planning & direction — defining stakeholder requirements", "Analysis", "Dissemination"], a: 1, why: "Without defined questions, collection has no filter and analysis no target — requirements drive everything downstream." },
          { q: "Tactical intelligence primarily serves…", o: ["Board presentations", "Security tooling and analysts — IoCs, signatures, TTPs", "HR policy", "Marketing"], a: 1, why: "Tactical intel is machine/actionable: indicators into blocklists, TTPs into detection logic." },
          { q: "What separates intelligence from data?", o: ["Volume", "Context, analysis and decision-relevance", "Encryption", "Cost"], a: 1, why: "Intel answers 'so what?' — who, how, why it matters, what to do — data alone never does." },
        ],
      },
      {
        id: "frameworks", title: "IoCs, ATT&CK, Kill Chain & Diamond", mins: 8, tag: "Core models",
        content: `
<p><strong>IoC</strong> (indicator of compromise): observable evidence — hashes, IPs, domains, mutexes, registry keys, JA3 fingerprints. IoAs (indicators of <em>attack</em>) are behavioral precursors. Indicator quality = <strong>confidence + context + expiry</strong>: a raw feed of 10k IPs with no context creates alert noise, not defense.</p>
<p><strong>Lockheed Martin Cyber Kill Chain</strong> (7 stages): Reconnaissance → Weaponization → Delivery → Exploitation → Installation → C2 → Actions on Objectives. Value: think in stages to <strong>break the chain</strong> — you don't need to stop stage 1; any break wins. Criticism: models outside intrusion (insider, cloud abuse) poorly.</p>
<p><strong>MITRE ATT&CK</strong> — the current lingua franca: tactics (the WHY: Initial Access, Execution, Persistence, PrivEsc, Defense Evasion, Credential Access, Discovery, Lateral Movement, Collection, C2, Exfiltration, Impact) × techniques (the HOW: T1566 Phishing, T1053 Scheduled Task…) × sub-techniques × procedures. Use it to map detections, plan coverage, and describe actor behavior (groups get ATT&CK profiles).</p>
<p><strong>Diamond Model</strong>: every event = <strong>Adversary ↔ Capability ↔ Infrastructure ↔ Victim</strong>, connected by socio-political and technical pivots. Its superpower is analytic pivoting: know one vertex (C2 domain), enumerate the others (who else contacted it = more victims; what else on that IP = more infrastructure).</p>
<div class="keypoint">Workflow that ties it together: incident artifact → Diamond pivot → expand infrastructure/victims → map behaviors to ATT&CK techniques → check your detection coverage for those techniques → publish IoCs with confidence + expiry. That loop is threat intelligence in practice.</div>
<div class="warstory">Pivoting is how campaigns get unraveled: one victim's callback domain, resolved and co-hosted, reveals twenty more victim organizations via passive DNS — infrastructure clusters (like the famous APT29 VPN-server clusters) outlive individual IoCs.</div>`,
        recall: "IoC = observable (hash/IP/domain/mutex/JA3) with confidence+expiry. Kill Chain 7: Recon→Weaponize→Deliver→Exploit→Install→C2→Actions (break any link). ATT&CK = tactics×techniques, detection lingua franca. Diamond: Adversary-Capability-Infrastructure-Victim, pivot on vertices.",
        quiz: [
          { q: "ATT&CK 'tactics' represent…", o: ["Attack tools", "The adversary's tactical goals (why), with techniques as the methods (how)", "Vulnerability scores", "Vendor products"], a: 1, why: "Tactics = objectives (Credential Access), techniques = implementations (T1110 Brute Force) — the why/how matrix." },
          { q: "The Diamond Model's main analytic value is…", o: ["Compliance mapping", "Structured pivoting across adversary, capability, infrastructure and victim", "Network design", "Risk scoring"], a: 1, why: "Each vertex is a pivot point: one known domain → co-hosted infrastructure → additional victims → cluster attribution." },
          { q: "The Kill Chain's defensive philosophy is…", o: ["Stop all reconnaissance", "Intrusions are chains — break any single link to stop the operation", "Match every hash", "Buy one product"], a: 1, why: "Any stage disruption (delivery, installation, C2) defeats the intrusion — defense-in-depth formalized." },
        ],
      },
      {
        id: "hunting", title: "Hypothesis-Driven Threat Hunting", mins: 7,
        content: `
<p>Hunting = proactive search for threats that evaded detection. Three trigger types: <strong>hypothesis</strong> ('attackers in our env would use…'), <strong>intel-driven</strong> (new TTP report), <strong>anomaly-driven</strong> (data outlier). The mature loop: <strong>hypothesis → collect → analyze → (found? contain) → document → automate into detection</strong>. A hunt that finds nothing still ships a detection rule or validates coverage — that's how hunting compounds.</p>
<p>Classic hunts you can run this week:</p>
<ul>
<li><strong>Beaconing</strong>: periodic outbound connections, consistent size, to rarely-contacted domains (Rita on Zeek logs).</li>
<li><strong>LOLBIN abuse</strong>: <code>certutil -urlcache</code>, <code>bitsadmin /transfer</code>, <code>mshta http://</code> in process command lines.</li>
<li><strong>Suspicious service creation</strong> (T1543.003): services with random names or paths in user-writable dirs.</li>
<li><strong>Pass-the-hash/overpass</strong>: 4624 logon type 3 (network) with NTLM where Kerberos is expected, or admin logons from unusual workstations.</li>
<li><strong>DNS anomalies</strong>: high-entropy subdomains, TXT-record spikes, newly registered domains contacted within 24h.</li>
</ul>
<div class="keypoint">DeeAnn's rule of hunting craft: start from <em>data you already have</em>. The best first hunt isn't a new tool — it's querying your EDR for every process whose parent is Office (Winword/Excel spawning cmd/PowerShell), the single most common initial-access execution pattern.</div>
<div class="warstory">Hunters at one retailer found beaconing no alert ever fired on: backups scheduled nightly masked the periodicity in thresholds, but a 28-minute-interval pattern with stable 512-byte responses stood out in Rita's scoring — a year-old implant, caught by curiosity, not an alert.</div>`,
        recall: "Hunt loop: hypothesis → collect → analyze → document → automate into detection. First hunts: Office spawning shell, LOLBins, beacon periodicity, service creation in writable paths, DNS entropy.",
        quiz: [
          { q: "A hunt that finds no attacker still creates value if it…", o: ["Was fast", "Produces or validates a detection rule for that technique", "Uses new tooling", "Gets reported to media"], a: 1, why: "Hunting compounds: every iteration either catches something or closes a coverage gap permanently." },
          { q: "Winword.exe spawning powershell.exe is notable because…", o: ["Word is deprecated", "Document-macro-driven execution is a top initial-access pattern", "It indicates DNS issues", "PowerShell is banned"], a: 1, why: "Office-as-parent-of-script is the classic malicious macro execution chain — a high-signal EDR hunt." },
          { q: "Beaconing detection relies primarily on…", o: ["File hashes", "Periodicity and consistency of outbound connections", "Antivirus", "Firewall rules"], a: 1, why: "C2 implants check in on schedules with stable payloads — statistical periodicity exposes what signatures can't." },
        ],
      },
      {
        id: "sharing", title: "Sharing & Standards: STIX, TAXII, Enrichment", mins: 6,
        content: `
<p><strong>STIX</strong> (Structured Threat Information eXpression) — JSON model for indicators, observables, relationships ('APT29 <em>uses</em> malware-X <em>targets</em> sector-Y'), attack patterns, malware definitions. <strong>TAXII</strong> — the transport: collections/channels for exchanging STIX. Together they make intel machine-readable and shareable; open implementations: MISP, OpenCTI, ThreatConnect-class TIPs (Threat Intelligence Platforms) dedupe, score, expire and route indicators.</p>
<p><strong>Enrichment</strong> pipeline for any alert: IP reputation & ASN, domain age & passive DNS, hash lookups (VirusTotal, MalwareBazaar), WHOIS, GeoIP, sandbox detonation (ANY.RUN, Joe), and JA3/JA3S TLS fingerprints (client hash ≈ malware family or tool — C2指纹 without payload inspection). Automate enrichment in the SIEM/SOAR so every analyst sees the same 10 facts in 5 seconds.</p>
<div class="keypoint">Attribution honesty: infrastructure clusters and TTP overlap support attribution, but public 'APT-X did this' claims deserve skepticism — false-flagging is standard tradecraft (the APT37/APT17 confusion years). Report confidence levels, not certainties.</div>
<div class="warstory">Operation-level sharing wins: the 2021 ransomware takedowns (Emotet) succeeded because international agencies shared infrastructure maps — the botnet's command servers across hundreds of ISPs were sinkholed simultaneously. Intelligence sharing at scale is what individual defenders cannot replicate alone.</div>`,
        recall: "STIX = intel format (JSON, relationships), TAXII = transport, MISP/OpenCTI = TIPs. Enrichment: reputation, passive DNS, VT hashes, sandbox, JA3. Attribution = confidence levels, beware false flags.",
        quiz: [
          { q: "TAXII's role in threat intelligence is…", o: ["Storing malware samples", "Transport protocol for exchanging STIX-formatted intel", "Hashing files", "Network scanning"], a: 1, why: "STIX describes, TAXII delivers — format and transport, deliberately separated." },
          { q: "JA3 fingerprints help identify…", o: ["Users by password", "TLS client implementations — often mapping to malware families or tooling", "Disk errors", "Email senders"], a: 1, why: "The hashed TLS ClientHello parameters fingerprint the client stack — Cobalt Strike defaults and common C2 frameworks have recognizable JA3s." },
          { q: "Why express attribution with confidence levels?", o: ["It sounds professional", "Threat actors share infrastructure and false-flag deliberately — certainty is usually unwarranted", "Audits require it", "Tools mandate it"], a: 1, why: "Overconfident attribution misdirects defense; calibrated confidence supports better decisions." },
        ],
      },
    ],
    challenge: [
      { q: "Correct Kill Chain sequence?", o: ["Delivery → Recon → Exploit → Weaponize", "Recon → Weaponization → Delivery → Exploitation → Installation → C2 → Actions", "Exploit → Deliver → Recon → C2", "C2 → Install → Deliver → Exploit"], a: 1, why: "Lockheed Martin's seven stages in order — the pre-breach-to-objectives chain." },
      { q: "In the Diamond Model, discovering victims of shared C2 infrastructure is a pivot from…", o: ["Adversary vertex", "Infrastructure vertex to Victim vertex", "Capability vertex", "Social vertex"], a: 1, why: "Infrastructure (the C2 domain/IP) connects to every victim that contacted it — the classic passive-DNS pivot." },
      { q: "STIX is best described as…", o: ["A SIEM", "A structured format for threat intel objects and relationships", "A firewall", "A patch tool"], a: 1, why: "STIX standardizes indicators, malware, relationships and attack patterns in JSON for machine exchange." },
      { q: "The most underrated intelligence source for a SOC is…", o: ["Twitter", "Its own incident and telemetry history", "Paid feeds only", "Podcasts"], a: 1, why: "Internal data is measured in your environment — patterns from your own incidents beat averaged internet feeds." },
      { q: "Hunting 'processes whose parent is an Office application' targets…", o: ["Normal updates", "Macro-driven execution — a leading initial-access pattern", "GPU miners only", "Database backups"], a: 1, why: "Winword/Excel spawning interpreters is the malicious-macro signature — high-signal, low-noise EDR query." },
    ],
  },
  /* ---------------- Module 14 ---------------- */
  {
    id: "advcrypto", title: "Advanced Cryptography & PKI Operations", icon: "🔑", tags: "tls handshake pki ocsp quantum e2ee hsm key rotation",
    blurb: "TLS internals, certificate operations, enterprise key management and the quantum horizon.",
    subs: [
      {
        id: "tlshandshake", title: "TLS 1.3 Handshake Internals", mins: 8,
        content: `
<p>TLS 1.3 stripped 20 years of legacy. The handshake:</p>
<ul>
<li><strong>ClientHello</strong> — carries supported ciphers + <strong>key_share</strong> (X25519/ECDHE public) + SNI. Key agreement happens <em>in the first flight</em>.</li>
<li><strong>ServerHello + EncryptedExtensions + Certificate + CertificateVerify + Finished</strong> — the server's share and proof: CertificateVerify is signed over the transcript, binding identity to the handshake.</li>
<li>Both sides derive the traffic secret via HKDF; <strong>application data can flow after 1-RTT</strong> (1.2 needed 2). Everything after ServerHello is encrypted — including the certificate (better privacy than 1.2).</li>
<li><strong>0-RTT (early data)</strong> — resumption data in the first flight: fast but <strong>replayable</strong> — servers must only accept it for idempotent operations (GETs, not payments).</li>
</ul>
<p>Security properties to state precisely in interviews: <strong>forward secrecy</strong> (ephemeral keys — recorded traffic stays safe if long-term key leaks), <strong>server authentication</strong> (CertificateVerify), <strong>downgrade protection</strong> (transcript binding), <strong>no renegotiation</strong> (removed entirely).</p>
<div class="keypoint">TLS inspection vs E2E tension: enterprise TLS-intercepting proxies re-terminate the session — meaning the 'private' channel is with the proxy, and middleboxes break certificate pinning and 0-RTT. Architect for <strong>mTLS and E2E</strong> between services; inspect selectively, not universally.</div>
<div class="warstory">TLS 1.2's renegotiation flaw (2009) allowed prefix injection — client and server saw different 'beginnings' of sessions. The fix (RFC 5746 renegotiation binding) and later 1.3's removal of renegotiation both teach the same lesson: complexity is attack surface; 1.3 deleted whole attack classes by deleting features.</div>`,
        recall: "1.3: key agreement in first flight (key_share), 1-RTT, cert encrypted, 0-RTT = fast but replayable (idempotent ops only), forward secrecy via ephemeral ECDHE, no renegotiation. Inspection proxies re-terminate — architect mTLS instead.",
        quiz: [
          { q: "0-RTT early data's main risk is…", o: ["Slower handshake", "Replay — captured early data can be re-sent and accepted", "Weaker ciphers", "Certificate exposure"], a: 1, why: "Early data lacks full handshake anti-replay guarantees; restrict to idempotent requests." },
          { q: "Forward secrecy means…", o: ["Keys never rotate", "Session keys are ephemeral — later compromise of long-term keys can't decrypt past captures", "Traffic is faster", "Certificates never expire"], a: 1, why: "Ephemeral (EC)DHE per session: the recorded-traffic archive stays safe against future private-key theft." },
          { q: "TLS 1.3 removed renegotiation because…", o: ["It was slow", "It enabled prefix-injection and complex state attacks", "Certificates demanded it", "Browsers complained"], a: 1, why: "The 2009 renegotiation vulnerability class showed the danger; 1.3 eliminates the feature rather than patching it." },
        ],
      },
      {
        id: "pkiops", title: "PKI Operations: Issuance, Revocation, Rotation", mins: 8,
        content: `
<p>Running PKI as an operator: build an <strong>offline root CA</strong> (key ceremony, HSM, air-gapped) → online <strong>intermediate CAs</strong> with constrained name constraints → leaf certs with short lifetimes. <strong>Internal PKI</strong> (step-ca, HashiCorp Vault PKI, cert-manager in K8s) beats buying certs for services — automation issues 24-hour certs, and <strong>ACME</strong> (the Let's Encrypt protocol) automates issuance/renewal everywhere.</p>
<p><strong>Revocation</strong> — the historically broken part: CRLs (full lists, stale), <strong>OCSP</strong> (per-cert query — privacy leak + latency; stapled OCSP fixes both by having the server present a signed response), and modern <strong>short-lived certs</strong> as the revocation strategy itself (fail fast instead of revoke). Browsers increasingly hard-fail or soft-fail thoughtfully — know your failure mode.</p>
<p><strong>Key management</strong> essentials: keys in <strong>HSMs/KMS</strong> (never on disk), documented <strong>key ceremonies</strong> with dual control, rotation schedules, crypto-agility inventory (what algorithms/keys/bits live where — needed the day an algorithm breaks), and certificate monitoring (expiry = outage: the Azure/Teams-class outages were expired tokens/certs).</p>
<div class="keypoint">The 2020s operational trend: <strong>shorter everything</strong>. 90-day public certs (Let's Encrypt standard), 24-hour internal certs, automated ACME renewal, and rotation measured in hours. Long-lived certs are an operational liability and a breach amplifier.</div>
<div class="warstory">Microsoft's 2020 Teams/Azure outage (hours of global impact) traced to a stalled certificate renewal automation — the lesson generalized across the industry: certificate lifecycle management is availability engineering, not a crypto problem.</div>`,
        recall: "Offline root (HSM, ceremony) → online intermediates → short-lived automated leaves (ACME, cert-manager). Revocation: OCSP stapling > CRL; short-lived certs = revocation strategy. HSM/KMS for keys. Crypto-agility inventory. Expiry = outage.",
        quiz: [
          { q: "OCSP stapling improves on plain OCSP by…", o: ["Removing certificates", "Having the server present a signed, time-bound revocation status — better privacy and latency", "Encrypting CRLs", "Replacing roots"], a: 1, why: "The CA-signed status rides with the handshake: no client-side OCSP lookup (privacy, speed), still verifiable." },
          { q: "Why keep the root CA offline?", o: ["Cost", "Compromise of the root compromises every cert it can sign — offline keys can't be stolen remotely", "Speed", "Standards mandate LAN only"], a: 1, why: "The root is the trust anchor; its key only signs intermediates occasionally — air-gapped storage minimizes exposure." },
          { q: "The modern 'revocation' strategy for internal services is…", o: ["Annual certs + CRLs", "Very short-lived automatically renewed certificates", "Trusting everything internally", "Disabling TLS internally"], a: 1, why: "24-hour certs expire fast enough that revocation lists become nearly unnecessary — failure mode is simple expiry." },
        ],
      },
      {
        id: "e2ee", title: "E2EE, Messaging & Modern Protocols", mins: 7,
        content: `
<p><strong>End-to-end encryption</strong> = only endpoints hold keys; servers relay ciphertext. <strong>Signal Protocol</strong> (Double Ratchet + X3DH/prekeys) is the reference: <strong>forward secrecy</strong> (ratcheted keys — compromised current key doesn't decrypt history) and <strong>post-compromise security</strong> (a compromised session self-heals as the ratchet advances). Variants power WhatsApp, Signal, and (with caveats) other messengers.</p>
<p><strong>E2EE vs TLS</strong>: TLS protects client↔server; the server sees plaintext. E2EE protects client↔client; the server is untrusted infrastructure. That's why <strong>MLS</strong> (Messaging Layer Security, RFC 9420) matters: standardized scalable group E2EE for team messaging, replacing proprietary group ratchets.</p>
<p>Hard problems in E2EE: <strong>key verification</strong> (safety numbers/QR scanning — trust-on-first-use vs verified), <strong>multi-device</strong> (each device = new key, revocation complexity), <strong>backups</strong> (encrypted backups vs recovery trade-offs), and <strong>metadata</strong> (E2EE hides content, not who-talks-to-whom-when — often the more valuable intelligence).</p>
<div class="keypoint">Post-compromise security is the underrated E2EE property: after an attacker steals a session key, the double ratchet's continuous mixing means their read access <em>decays</em> with every message — the protocol heals. Classical TLS sessions never do this.</div>
<div class="warstory">Metadata analysis defeats 'secure' messaging routinely: contact graphs and timing patterns identified journalists' sources without decrypting a byte. E2EE secures content; operational security must secure patterns.</div>`,
        recall: "E2EE: servers relay ciphertext only. Signal Double Ratchet: forward secrecy + post-compromise security (self-healing). MLS = standardized group E2EE. E2EE hides content, not metadata. Verify keys (safety numbers) or TOFU.",
        quiz: [
          { q: "Post-compromise security means…", o: ["Sessions never break", "A stolen session key's usefulness decays as the ratchet advances — the channel self-heals", "Backups are encrypted", "Servers can't see metadata"], a: 1, why: "Double-ratchet key mixing constantly incorporates fresh entropy, pushing old compromises out of relevance." },
          { q: "E2EE fundamentally differs from TLS because…", o: ["It's stronger encryption", "Endpoints hold keys and servers are untrusted relays — the server cannot read content", "It uses TCP", "It's slower"], a: 1, why: "TLS terminates at the server (which sees plaintext); E2EE terminates only at the communicating endpoints." },
          { q: "Metadata (who contacts whom, when) matters because…", o: ["It's encrypted too", "It's usually visible despite E2EE and reveals relationships and patterns", "It replaces keys", "It compresses messages"], a: 1, why: "Content encryption leaves traffic analysis intact — source protection requires metadata minimization (padding, cover traffic, mixnets)." },
        ],
      },
      {
        id: "quantum", title: "Post-Quantum & Crypto-Agility", mins: 7,
        content: `
<p><strong>Shor's algorithm</strong> breaks RSA/ECC given a large quantum computer; <strong>Grover's</strong> halves symmetric strength (AES-128 → ~64-bit — use AES-256). Timeline unknown; <strong>harvest-now-decrypt-later</strong> is the near-term threat: adversaries record ECDHE-protected traffic today to decrypt once quantum arrives. Anything needing >10-year confidentiality (state secrets, health, IP) is already at risk.</p>
<p><strong>NIST PQC standards</strong> (2024): <strong>ML-KEM</strong> (Kyber) for key encapsulation, <strong>ML-DSA</strong> (Dilithium) for signatures, plus SLH-DSA (SPHINCS+) as a conservative hash-based option; Falcon for compact signatures. Deployment pattern: <strong>hybrid</strong> — classical ECDHE <em>and</em> ML-KEM combined, so security holds if either survives (Chrome/Cloudflare already ship X25519+Kyber768 by default).</p>
<p><strong>Crypto-agility</strong> is the real deliverable: an inventory of every algorithm/key/protocol in the estate, the ability to swap them without rewrites, and tested migration paths. PQC migration is mostly an <em>inventory and plumbing</em> project, not a math project — most organizations can't currently answer 'where do we use RSA-2048?' at all.</p>
<div class="keypoint">Practical priority order: (1) inventory crypto estate, (2) ensure symmetric keys are ≥256-bit, (3) enable hybrid key exchange where offered, (4) plan signature migration last (cert chains are the long pole — root CAs take years to rotate).</div>
<div class="warstory">Governments' HNDL guidance made 'recorded today, decrypted in 2035' a board-level risk category — intelligence agencies openly classifying captured traffic archives as quantum futures contracts. TLS-captured archives are the canonical exposure.</div>`,
        recall: "Shor breaks RSA/ECC; Grover halves symmetric (AES-256 safe). HNDL: record now, decrypt later. NIST: ML-KEM (Kyber), ML-DSA (Dilithium); deploy as hybrid ECDHE+ML-KEM. Crypto-agility = inventory + swap-ability. Signatures migrate slowest (CA roots).",
        quiz: [
          { q: "Harvest-now-decrypt-later refers to…", o: ["Malware monetization", "Recording encrypted traffic today for quantum decryption later", "Backup strategy", "Crypto mining"], a: 1, why: "Adversaries archive ECDHE-protected sessions knowing a future quantum computer will unlock them — data with long confidentiality requirements is exposed today." },
          { q: "Hybrid key exchange (X25519+ML-KEM) exists because…", o: ["It's faster", "Combining classical and PQC keeps security if either algorithm is broken", "Standards require two keys", "It halves key size"], a: 1, why: "Kyber is new math with less scrutiny; ECDHE is battle-tested. AND-ing both means a break in one doesn't expose the session." },
          { q: "Which migration happens slowest in PQC rollout?", o: ["Symmetric key sizes", "Signature/certificate chains (root CAs)", "TLS ciphers", "Hash functions"], a: 1, why: "Root CA keys underpin years of trust hierarchies and device trust stores — rotating them is a decade-scale operation." },
        ],
      },
    ],
    challenge: [
      { q: "CertificateVerify in TLS 1.3 proves…", o: ["Cipher strength", "The server possesses the private key matching its certificate, over the handshake transcript", "Client identity", "0-RTT support"], a: 1, why: "Signature over the transcript binds the certificate's identity to this exact session — no replay, no substitution." },
      { q: "A key ceremony's purpose is…", o: ["Faster key generation", "Documented, dual-controlled, auditable generation and handling of root keys", "Key deletion", "License activation"], a: 1, why: "Root key creation under multi-party witness makes later trust claims defensible — and compromise detectable." },
      { q: "Signal's Double Ratchet provides both forward secrecy and…", o: ["Compression", "Post-compromise security — self-healing after key theft", "Metadata privacy", "Group chat scaling"], a: 1, why: "Continuous key mixing dilutes compromised state with every subsequent message." },
      { q: "AES-256 vs AES-128 under quantum threat: 256 remains preferred because…", o: ["It's faster", "Grover's algorithm squares-search, effectively halving key strength — 128→64-bit is marginal", "128 is deprecated", "Compliance only"], a: 1, why: "Grover gives quadratic speedup: 256-bit keys retain ~128-bit effective security — comfortably future-proof." },
      { q: "First practical PQC step for most organizations?", o: ["Replace all certificates tomorrow", "Inventory the crypto estate — algorithms, keys, protocols, libraries", "Buy a quantum computer", "Disable TLS 1.3"], a: 1, why: "You cannot migrate what you can't enumerate; crypto-agility starts with the inventory." },
    ],
  },
]});
