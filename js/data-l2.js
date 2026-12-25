/* ===== Level 2 · Core Security ===== */
"use strict";
SEC_LEVELS.push({
  id: "l2", num: 2, name: "Level 2 · Core Security", tag: "Intermediate", color: "#a78bfa",
  blurb: "The working knowledge of a security analyst: defending networks, hardening web apps, managing identity, knowing the enemy, and running a SOC.",
  modules: [
  /* ---------------- Module 5 ---------------- */
  {
    id: "netsec", title: "Network Defense", icon: "🧱", tags: "firewall ids ips vpn segmentation vlan wireless wpa3",
    blurb: "Firewalls, IDS/IPS, VPNs, segmentation and wireless — building the walls.",
    subs: [
      {
        id: "firewalls", title: "Firewalls & Packet Filtering", mins: 7,
        content: `
<p>A firewall enforces rules about which traffic may pass. Generations matter:</p>
<ul>
<li><strong>Packet filter</strong> (L3/L4): allow/deny by IP, port, protocol. Fast, blind to content. <code>iptables</code>/nftables, AWS Security Groups.</li>
<li><strong>Stateful</strong>: tracks connection state — allows reply traffic for sessions it saw begin, blocks unsolicited inbound.</li>
<li><strong>NGFW</strong> (Next-Gen): application awareness (L7), user identity, IPS built in, TLS inspection.</li>
<li><strong>WAF</strong>: a firewall for HTTP — inspects requests for SQLi/XSS patterns before they hit the app.</li>
</ul>
<p>Default posture: <strong>deny by default, allow by exception</strong>. Egress filtering (controlling outbound traffic) is underrated — it bottlenecks malware command-and-control and exfiltration.</p>
<div class="keypoint">Order matters in rulesets: first match wins. A broad allow above a specific deny silently defeats the deny. Audit rulesets top-down; shadowed rules are a classic audit finding.</div>
<div class="warstory">Equifax's 2017 breach hinged on an expired certificate that let encrypted traffic flow uninspected for months while attackers exfiltrated 147M records — the inspection appliance was blind, proving 'we have a firewall' and 'we can see what crosses it' are different claims.</div>`,
        recall: "Packet filter = L3/4 stateless. Stateful = tracks sessions. NGFW = app+user aware. WAF = HTTP firewall. Deny by default; filter egress too; first match wins.",
        quiz: [
          { q: "What distinguishes a stateful firewall from a simple packet filter?", o: ["It works at Layer 7", "It tracks connection state, allowing replies to sessions it observed", "It inspects TLS certificates", "It's always cloud-based"], a: 1, why: "Stateful inspection maintains a session table — return traffic for established flows passes automatically; pure packet filters judge each packet alone." },
          { q: "A WAF differs from a network firewall mainly because it…", o: ["Operates at Layer 2", "Understands HTTP semantics and application-layer attack patterns", "Replaces antivirus", "Filters only outbound traffic"], a: 1, why: "A WAF parses HTTP — parameters, headers, payloads — catching SQLi/XSS that port-based rules can't see." },
          { q: "Why is egress filtering important?", o: ["It speeds inbound traffic", "It restricts outbound connections, limiting malware C2 and data exfiltration", "It blocks phishing emails", "It replaces NAT"], a: 1, why: "Malware inside your network must talk out; controlling egress breaks C2 beacons and bulk exfil even when a host is compromised." },
        ],
      },
      {
        id: "ids", title: "IDS vs IPS", mins: 6,
        content: `
<p>Both look for malicious patterns in traffic:</p>
<ul>
<li><strong>IDS</strong> (Intrusion <em>Detection</em> System): passive — a copy of traffic (SPAN/TAP port), raises alerts. Zero risk of breaking traffic; relies on humans to act.</li>
<li><strong>IPS</strong> (Intrusion <em>Prevention</em> System): inline — sits in the traffic path and can drop/block in real time. Can also accidentally block legitimate business traffic.</li>
</ul>
<p>Detection styles: <strong>signature-based</strong> (known patterns — Snort/Suricata rules like <code>alert tcp any any -> $HOME 445 (content:"...";)</code>) misses novel attacks; <strong>anomaly/heuristic-based</strong> (deviations from baseline) catches novel but generates false positives. Practical deployments use both, tuned aggressively.</p>
<div class="keypoint">Signature tuning is the daily grind: every new rule fires on legit traffic until you whitelist the false positives. An IDS with 500 alerts/day that nobody reads is worth less than a tuned one with 5 alerts/day that everyone reads.</div>
<div class="warstory">Your own homelab pattern: Suricata in IDS mode on the router, EVE JSON logs into Wazuh — detect first, then selectively enable prevention rules once you trust the tuning. That's exactly how mature SOCs phase in IPS.</div>`,
        recall: "IDS = passive, alerts (SPAN/TAP). IPS = inline, blocks (risk of breaking business traffic). Signatures = known bad, anomalies = novel but noisy. Tune or drown.",
        quiz: [
          { q: "An organization can't tolerate any chance of traffic disruption but wants visibility of attacks. Best choice?", o: ["IPS inline", "IDS passive", "Disable the firewall", "Honeypot"], a: 1, why: "IDS monitors a copy of traffic — zero disruption risk, alerts only. IPS sits inline and can break flows." },
          { q: "A signature-based IDS struggles most with…", o: ["Known malware patterns", "Zero-day / novel attacks with no signature yet", "Encrypted traffic metadata", "Port scans"], a: 1, why: "Signatures match known patterns; something never seen before has no rule. Anomaly detection complements it for novelty." },
          { q: "An IPS that keeps blocking a legitimate backup job is exhibiting…", o: ["False positive", "False negative", "True positive", "Honeypot behavior"], a: 0, why: "Flagging benign activity as malicious = false positive. Over-blocking business traffic is the core IPS tuning risk." },
        ],
      },
      {
        id: "vpn", title: "VPNs & Tunnels", mins: 6,
        content: `
<p>A VPN builds an encrypted tunnel across an untrusted network. Two jobs: <strong>remote-access</strong> (laptop → corporate network) and <strong>site-to-site</strong> (office ↔ office, routers to routers).</p>
<ul>
<li><strong>IPsec</strong> — the workhorse: AH (authenticity, no encryption), ESP (encryption+auth), with <em>transport mode</em> (payload only) vs <em>tunnel mode</em> (whole packet — used for site-to-site). IKE handles key exchange.</li>
<li><strong>TLS VPNs</strong> — browser/client based (OpenVPN, SSL-VPN portals) traverse NAT and firewalls easily.</li>
<li><strong>WireGuard</strong> — modern, tiny codebase (~4k lines vs OpenVPN's 100k+), fast, modern crypto by default. Great fit for personal/homelab meshes.</li>
</ul>
<p><strong>Split tunnel</strong> = only corporate traffic goes through the VPN (fast, but the endpoint's other traffic is exposed); <strong>full tunnel</strong> = everything (safer, slower).</p>
<div class="keypoint">Modern direction: <strong>ZTNA</strong> (Zero Trust Network Access) replaces 'VPN = access to the whole flat network' with per-application access. A VPN landing you inside the network made one stolen credential catastrophic; ZTNA grants app-by-app.</div>
<div class="warstory">Hypervisors at a retailer were exposed via a forgotten VPN profile with weak pre-shared keys — attackers went laptop → VPN → flat internal network → payment systems in under 48 hours. Segmentation behind the VPN is as important as the tunnel itself.</div>`,
        recall: "Remote-access vs site-to-site. IPsec: ESP encrypts, tunnel mode wraps whole packets. WireGuard = modern, small, fast. Split vs full tunnel. ZTNA: per-app instead of flat network.",
        quiz: [
          { q: "Which IPsec mode encapsulates the entire original packet (used for site-to-site)?", o: ["Transport mode", "Tunnel mode", "AH mode", "Aggressive mode"], a: 1, why: "Tunnel mode wraps the whole IP packet in a new IP header — standard for gateway-to-gateway links." },
          { q: "A key security weakness of classic full-network VPN access is…", o: ["Weak encryption standards", "Granting the endpoint broad network access from one credential — flat-network lateral movement", "Slow DNS", "IPv6 only"], a: 1, why: "One phished credential on a flat VPN = the whole internal network. ZTNA restricts to specific applications." },
          { q: "WireGuard's security advantages over older VPNs include…", o: ["Larger codebase for review", "Minimal codebase and modern mandatory cryptography — smaller attack surface", "Support for WEP", "No key management"], a: 1, why: "~4,000 lines of code and fixed modern cipher choices mean fewer bugs and no weak-algorithm negotiation." },
        ],
      },
      {
        id: "segmentation", title: "Segmentation, VLANs & Zero Trust Basics", mins: 7,
        content: `
<p>Flat networks are attacker heaven: compromise one host, reach everything. <strong>Segmentation</strong> carves the network into zones with controlled crossings:</p>
<ul>
<li><strong>VLANs</strong> (L2 separation on switches) + <strong>ACLs / firewall rules</strong> (L3 policy) between them.</li>
<li><strong>DMZ</strong>: internet-facing servers live in their own zone; internal network never directly touches the internet.</li>
<li><strong>Microsegmentation</strong>: policies down to individual workload pairs (East-West traffic), typically enforced in the hypervisor or by a service mesh.</li>
</ul>
<p>Classic rules: servers reach databases, but users don't; IoT cameras talk to their NVR, nothing else; guest Wi-Fi can reach the internet only. <strong>East-West traffic</strong> (lateral, internal) historically got almost no inspection — attackers live there. That gap is exactly what the <strong>Zero Trust</strong> model attacks: <em>never trust, always verify</em> — every request authenticated and authorized regardless of network location.</p>
<div class="keypoint">Zero Trust pillars: strong identity (MFA everywhere), least-privilege authorization per request, assume breach, verify explicitly (device health, location, risk). It's an architecture and mindset, not a product you buy.</div>
<div class="warstory">The 2013 Target breach: attackers entered via an HVAC vendor's remote-access account, then pivoted across a flat network to point-of-sale systems. Segmented POS VLANs with strict East-West rules would have quarantined the pivot.</div>`,
        recall: "Flat = attacker heaven. VLAN+ACL zones, DMZ for internet-facing, microsegment East-West. Zero trust: never trust always verify, MFA, least privilege, assume breach.",
        quiz: [
          { q: "Web servers that must be reachable from the internet should live…", o: ["On the internal LAN", "In a DMZ segment", "On the domain controller", "In the management VLAN"], a: 1, why: "The DMZ isolates internet-exposed systems so a compromise there doesn't directly touch internal resources." },
          { q: "'East-West' traffic refers to…", o: ["Internet-bound traffic", "Traffic between systems inside the network (lateral movement)", "VPN traffic", "DNS queries"], a: 1, why: "North-South = in/out of the datacenter; East-West = lateral internal flows — the path of post-exploitation." },
          { q: "Which best captures the Zero Trust principle?", o: ["Trust the internal network, verify the internet", "Never trust, always verify — authenticate and authorize every request regardless of origin", "Use only hardware firewalls", "Encrypt all databases"], a: 1, why: "Location grants nothing; identity, device health and context do, on every single request." },
        ],
      },
      {
        id: "wireless", title: "Wireless Security", mins: 6,
        content: `
<p>Wi-Fi security generations:</p>
<ul>
<li><strong>WEP</strong> — dead. Broken IV reuse; crackable in minutes.</li>
<li><strong>WPA</strong> — stopgap (TKIP), also deprecated.</li>
<li><strong>WPA2</strong> — AES-CCMP, the decade standard. Its weakness: the <strong>4-way handshake</strong> can be captured and cracked offline if the PSK is weak — and KRACK (2017) exploited handshake reinstallation.</li>
<li><strong>WPA3</strong> — current standard: <strong>SAE</strong> (Dragonfly) replaces the PSK handshake, giving <em>forward secrecy</em> and resistance to offline dictionary attacks; <strong>192-bit mode</strong> for enterprise; protected management frames.</li>
</ul>
<p>Enterprise vs personal: <strong>WPA2/WPA3-Personal (PSK)</strong> — everyone shares one password; leave the company, reset the network. <strong>WPA2/WPA3-Enterprise (802.1X)</strong> — each user authenticates individually via a RADIUS server with EAP; per-user revocation, per-user logging. 802.1X also does wired NAC (Network Access Control).</p>
<div class="keypoint">Other wireless domains: Bluetooth (pairing attacks, BlueBorne), RFID/NFC badge cloning, and rogue/evil-twin APs. Defense basics: WPA3-Enterprise, hidden ≠ secure, certificate validation on clients (protects against evil twins), and monitoring for rogue APs.</div>
<div class="warstory">Evil-twin attacks at airports: a hotspot named 'Airport_Free_WiFi' harvests credentials from captive portals. Devices with 802.1X certificate validation refuse the impostor — that's why enterprise Wi-Fi beats PSK beyond password sharing.</div>`,
        recall: "WEP dead → WPA2 (AES-CCMP, crackable PSK offline) → WPA3 (SAE, forward secrecy, offline-attack resistant). Enterprise = 802.1X + RADIUS, per-user auth. Validate certs vs evil twins.",
        quiz: [
          { q: "WPA3's key improvement over WPA2-Personal is…", o: ["Faster speeds", "SAE handshake resisting offline password guessing with forward secrecy", "Longer passwords allowed", "5 GHz only"], a: 1, why: "WPA2's 4-way handshake permits offline dictionary attacks on captured traffic; WPA3-SAE requires interaction per guess." },
          { q: "WPA2-Enterprise differs from Personal primarily by…", o: ["Using WEP", "Authenticating each user via 802.1X against a RADIUS server", "Disabling encryption", "Only working on wired networks"], a: 1, why: "802.1X/EAP + RADIUS gives per-user credentials, revocation and audit — instead of one shared PSK." },
          { q: "An 'evil twin' attack works by…", o: ["Cloning a user's MAC", "Deploying a rogue AP imitating a legitimate SSID to capture traffic/logins", "Cracking WPA3", "Flooding DHCP"], a: 1, why: "Clients auto-join the stronger imitated SSID; certificate-validating enterprise setups detect the impostor." },
        ],
      },
    ],
    challenge: [
      { q: "Best default posture for a firewall ruleset?", o: ["Allow all, deny exceptions", "Deny all, allow by exception", "Allow LAN, deny WAN", "Stateless rules only"], a: 1, why: "Default-deny minimizes attack surface; every allowed flow is a documented decision." },
      { q: "SPAN port monitoring is associated with deploying a(n)…", o: ["IPS", "IDS", "WAF", "Honeypot"], a: 1, why: "IDS needs a traffic copy — SPAN/TAP provides it without inline placement." },
      { q: "The Target 2013 breach pivoted successfully because of…", o: ["Weak TLS ciphers", "A flat network allowing HVAC-vendor access to reach POS systems", "Broken DNS", "Unpatched browsers"], a: 1, why: "Vendor VPN + flat internal network = lateral movement to payment systems. Segmentation was the missing control." },
      { q: "Which wireless standard resists offline dictionary attacks?", o: ["WEP", "WPA-TKIP", "WPA2-PSK", "WPA3-SAE"], a: 3, why: "SAE requires interaction per password guess — captures can't be cracked offline like WPA2 handshakes." },
      { q: "Zero Trust primarily replaces the assumption that…", o: ["Encryption is strong", "Internal network traffic is trustworthy", "Users have laptops", "Firewalls are expensive"], a: 1, why: "Perimeter trust ('inside = safe') is the model Zero Trust kills — verify every request, inside or out." },
    ],
  },
  /* ---------------- Module 6 ---------------- */
  {
    id: "webapp", title: "Web & Application Security", icon: "🕸️", tags: "owasp xss sqli csrf ssrf auth sessions headers",
    blurb: "OWASP Top 10, injection, XSS, session attacks and secure coding — how apps get popped and how to stop it.",
    subs: [
      {
        id: "injection", title: "OWASP & Injection Attacks", mins: 8, tag: "Top 10 #1-3",
        content: `
<p>The <strong>OWASP Top 10</strong> is the industry's consensus list of most critical web app risks. Recent editions lead with <strong>Broken Access Control</strong>, <strong>Cryptographic Failures</strong>, and <strong>Injection</strong>.</p>
<p><strong>SQL injection</strong> — user input becomes SQL code. Classic: login form where the query is <code>SELECT * FROM users WHERE user='$u' AND pass='$p'</code>; input <code>' OR '1'='1</code> turns it into a tautology. Escalations: <code>UNION SELECT</code> to read other tables, error-based enumeration, blind/time-based (<code>'; WAITFOR DELAY '5'--</code>) exfiltration, and <code>xp_cmdshell</code> for full server takeover.</p>
<p>The fix is <strong>parameterized queries / prepared statements</strong> — data never parsed as code. <strong>ORMs</strong> help but raw string concatenation in them reintroduces the hole. Second: <strong>input validation + least-privilege DB accounts</strong> (the app's DB user shouldn't own <code>DROP TABLE</code> rights).</p>
<p>Siblings: <strong>command injection</strong> (<code>; cat /etc/passwd</code> in a field passed to <code>system()</code> — fix: avoid shells, use argument arrays), <strong>LDAP/XPath injection</strong>, <strong>template injection (SSTI)</strong>, <strong>SSRF</strong> (tricking the server into fetching attacker-chosen URLs — the pivot to cloud metadata credentials, as in Capital One 2019).</p>
<div class="keypoint">Detection exercise you can run today: put a single quote in every search box and watch for SQL errors in responses — a five-minute triage that finds real bugs. Then check: every query parameterized? Every shell call an argument array?</div>
<div class="warstory">Heartland Payment Systems (2008, 130M cards) started with SQL injection. It remains in the top causes of mega-breaches two decades after it was first documented — because it's cheap to fix and easy to forget.</div>`,
        recall: "OWASP top 3: broken access control, crypto failures, injection. SQLi fix = parameterized queries (never string concat). Command injection fix = argument arrays, no shell. SSRF → metadata → cloud creds.",
        quiz: [
          { q: "The single most effective defense against SQL injection is…", o: ["Input length limits", "Parameterized queries (prepared statements)", "Hiding error messages", "WAF only"], a: 1, why: "Prepared statements separate code from data at the driver level — the input can never execute. WAFs and error-hiding are supplementary." },
          { q: "Input like '; WAITFOR DELAY '5'-- in a parameter is characteristic of…", o: ["XSS", "Time-based blind SQL injection", "CSRF", "Directory traversal"], a: 1, why: "Delay payloads let attackers infer query results from response timing when no output or error is visible." },
          { q: "SSRF becomes devastating in cloud environments because it can reach…", o: ["The developer's laptop", "Instance metadata endpoints that hand out IAM credentials", "The CDN", "The CI server only"], a: 1, why: "Metadata services (169.254.169.254) return role credentials to any code on the instance — SSRF turns into cloud account takeover." },
        ],
      },
      {
        id: "xss", title: "Cross-Site Scripting (XSS)", mins: 7,
        content: `
<p>XSS = attacker's JavaScript running in <em>victims'</em> browsers under your site's origin. Three flavors:</p>
<ul>
<li><strong>Reflected</strong> — payload rides in the request (e.g., <code>?q=&lt;script&gt;...&lt;/script&gt;</code>) and is echoed back. Needs a crafted link; phishing delivers it.</li>
<li><strong>Stored</strong> — payload persists (comment, profile bio) and fires for every viewer. The worst kind.</li>
<li><strong>DOM-based</strong> — client-side JS writes untrusted data into the DOM (<code>innerHTML</code>, <code>document.write</code>); never touches the server.</li>
</ul>
<p>Why it matters: session cookie theft, keystroke logging, phishing overlays, key CSRF — XSS under your origin <em>is</em> you as far as the browser is concerned.</p>
<p>Defense in order of importance: <strong>contextual output encoding</strong> (HTML-escape in HTML context, JS-escape in JS context, URL-encode in URLs), <strong>HTML sanitization</strong> for rich input (DOMPurify), <strong>Content-Security-Policy</strong> header to limit script sources, <strong>HttpOnly</strong> cookies so stolen cookies can't be read by JS, and prefer <code>textContent</code> over <code>innerHTML</code>.</p>
<div class="keypoint">XSS vs CSRF, one line each: XSS makes the <em>browser</em> act (code runs in your origin); CSRF makes the <em>user</em> act (a forged request rides their session). XSS defeats CSRF tokens (it can read them); the reverse is not true.</div>
<div class="warstory">The Samy MySpace worm (2005) was stored XSS: a profile payload that copied itself to every viewer's profile — one million friends in 20 hours, MySpace offline for cleanup. Every modern social platform bug class since is a variation.</div>`,
        recall: "Reflected = in the request. Stored = persists (worst). DOM = client-side innerHTML. Fix: contextual encoding + sanitize + CSP + HttpOnly. XSS ≠ CSRF: code-in-browser vs forged-request.",
        quiz: [
          { q: "A malicious script saved in a comment field that fires for every reader is…", o: ["Reflected XSS", "Stored XSS", "DOM-based XSS", "CSRF"], a: 1, why: "It persists server-side and executes for all viewers — stored XSS, the most impactful variant." },
          { q: "Why does HttpOnly help after an XSS bug exists?", o: ["It prevents the XSS", "It stops JavaScript from reading the session cookie, limiting theft", "It encrypts the page", "It blocks all scripts"], a: 1, why: "The XSS may still run, but exfiltrating the session cookie gets harder — damage containment, not prevention." },
          { q: "Which CSP directive most directly reduces stored-XSS impact?", o: ["X-Frame-Options", "script-src restricting executable origins", "Referrer-Policy", "Cache-Control"], a: 1, why: "script-src limits which scripts may run, so injected inline/external payloads fail to execute — CSP as XSS seatbelt." },
        ],
      },
      {
        id: "authz", title: "Broken Access Control & Session Attacks", mins: 7,
        content: `
<p><strong>Broken access control</strong> is OWASP's #1 — and the most misunderstood. Authentication says who you are; authorization decides what you may touch. The bugs live in the gap:</p>
<ul>
<li><strong>IDOR</strong> (Insecure Direct Object Reference): <code>GET /invoice/1042</code> — change to 1041 and read someone else's invoice because the server never checked ownership.</li>
<li><strong>Missing function-level checks</strong>: the admin button is hidden in the UI, but <code>/api/admin/deleteUser</code> works for anyone who calls it directly.</li>
<li><strong>Privilege escalation</strong> via parameter tampering: <code>role=user</code> → <code>role=admin</code> in a client-trusted field.</li>
</ul>
<p>Fixes: enforce authorization <em>server-side per object</em> (does user X own object Y?), deny by default, use indirect references (UUIDs help, but are <em>not</em> the control — the check is), and test with two accounts.</p>
<p><strong>Session attacks</strong>: <strong>session fixation</strong> (set the victim's session ID before login), <strong>session hijacking</strong> (steal the cookie — XSS, network, logs), weak session IDs (predictable). Countermeasures: regenerate the session ID at login, <code>Secure</code> + <code>HttpOnly</code> + <code>SameSite</code> cookies, short timeouts, and server-side session revocation on logout.</p>
<div class="keypoint">The two-account test finds most access-control bugs: create user A and user B, log in as A, and request every B-owned object ID you can find. Any 200 response is a finding. This is exactly what bug-bounty hunters automate.</div>
<div class="warstory">IDOR bug bounties routinely pay four figures for a one-parameter change — <code>/api/v1/statements?account=12345</code> returning other customers' data because only authentication, never per-object authorization, was implemented.</div>`,
        recall: "AuthN = who. AuthZ = what, enforced server-side per object. IDOR = missing ownership check. Fix: deny by default, test with 2 accounts. Sessions: rotate ID at login, Secure+HttpOnly+SameSite, revoke on logout.",
        quiz: [
          { q: "GET /orders/8821 returns another user's order. What's missing?", o: ["Input validation", "Per-object server-side authorization (ownership check)", "TLS", "Rate limiting"], a: 1, why: "Authentication succeeded; the server never verified the requester owns that object — the definition of IDOR." },
          { q: "Why must session IDs regenerate at login?", o: ["Faster login", "To prevent session fixation — pre-set IDs becoming authenticated", "Cookie size", "DNS caching"], a: 1, why: "If an attacker plants a known session ID and the victim logs in with it, the attacker inherits the session — rotation kills the trick." },
          { q: "Hiding admin links in the UI but leaving /api/admin unprotected is…", o: ["Secure by obscurity that works", "Missing function-level authorization", "A CSRF issue", "A logging gap"], a: 1, why: "Attackers call endpoints directly; every privileged function needs its own server-side check." },
        ],
      },
      {
        id: "hardening", title: "Secure Headers, CSRF & Secure Coding", mins: 7,
        content: `
<p><strong>CSRF</strong>: a forged cross-site request rides the victim's ambient cookie session — e.g., an <code>&lt;img src="https://bank.com/transfer?to=attacker&amt=500"&gt;</code> on a third-party page. Defenses: <strong>per-session CSRF token</strong> in forms (server validates), <strong>SameSite=Lax/Strict cookies</strong> (modern default that kills most of it), checking <code>Origin</code>/<code>Referer</code>, and requiring re-authentication for sensitive actions.</p>
<p>Security headers, the cheap win of the trade:</p>
<ul>
<li><code>Content-Security-Policy</code> — restricts script/style/img sources (XSS seatbelt).</li>
<li><code>Strict-Transport-Security</code> — forces HTTPS (anti-downgrade).</li>
<li><code>X-Content-Type-Options: nosniff</code> — stops MIME confusion.</li>
<li><code>X-Frame-Options</code> / <code>frame-ancestors</code> — anti-clickjacking.</li>
<li><code>Referrer-Policy</code> — limits token/URL leakage.</li>
</ul>
<p><strong>Secure SDLC</strong> bakes this in early: threat modeling at design, SAST (static analysis) in the pipeline, SCA (Software Composition Analysis) for dependency CVEs, DAST against the running app, code review, and secrets scanning. Shifting left costs 10× less than fixing in production.</p>
<div class="keypoint">Dependency risk is app risk: <code>npm audit</code>/<code>pip-audit</code> weekly, pin versions, and watch for typosquatting packages. Most modern applications are ~90% third-party code — the Log4Shell class of incident starts in a dependency tree, not your git repo.</div>
<div class="warstory">Clickjacking: an invisible iframe stacks a 'Delete my account' button under a 'Win a prize' click. One <code>X-Frame-Options: DENY</code> header — a one-line change — closed a whole attack class that real sites shipped vulnerable for years.</div>`,
        recall: "CSRF fix: tokens + SameSite cookies + Origin check. Headers: CSP, HSTS, nosniff, X-Frame-Options, Referrer-Policy. Shift left: threat model → SAST → SCA → DAST. Dependencies = your code.",
        quiz: [
          { q: "SameSite=Lax cookie attribute primarily mitigates…", o: ["XSS", "CSRF from cross-site POSTs", "SQL injection", "Clickjacking"], a: 1, why: "Lax blocks cookies on cross-site POST requests — most CSRF. (GET navigations still send them, hence tokens for state changes.)" },
          { q: "Which header prevents your page being framed for clickjacking?", o: ["CSP nonce", "X-Frame-Options: DENY (or CSP frame-ancestors)", "Strict-Transport-Security", "X-Content-Type-Options"], a: 1, why: "Framing controls decide who may embed your page — clickjacking needs an iframe." },
          { q: "SCA tools in a CI pipeline check for…", o: ["Code style", "Known CVEs in third-party dependencies", "Test coverage", "Load performance"], a: 1, why: "Software Composition Analysis maps your dependency tree against vulnerability databases — the Log4Shell detector." },
        ],
      },
    ],
    challenge: [
      { q: "Which input is most dangerous echoed unescaped into HTML?", o: ["A number from the database", "User-supplied comment text", "A server constant", "An HTTPS URL from config"], a: 1, why: "Untrusted user input in HTML without encoding = XSS. All others are trusted values." },
      { q: "Parameterized queries prevent SQLi because…", o: ["They validate input types", "Data is bound separately from the SQL structure and never parsed as code", "They escape quotes manually", "They use stored procedures"], a: 1, why: "The driver sends the query skeleton and parameters separately — input can't change the query's structure." },
      { q: "Changing ?account=1042 to 1041 and seeing another customer's data is…", o: ["Reflected XSS", "IDOR / broken access control", "Session fixation", "DNS rebinding"], a: 1, why: "Direct object reference without an ownership check — OWASP #1." },
      { q: "The cookie flags combination for a session cookie should include…", o: ["Secure; HttpOnly; SameSite", "Public; Shared", "Cache-Control: no-store only", "Domain=*"], a: 0, why: "Secure (HTTPS only), HttpOnly (no JS read), SameSite (CSRF mitigation) — the standard triple." },
      { q: "'Shift left' in secure SDLC means…", o: ["Deploying more firewalls", "Integrating security earlier — design reviews, SAST in the pipeline", "Moving servers left in the rack", "Testing only after release"], a: 1, why: "Finding issues at design/code time costs far less than production incidents — security as a pipeline stage, not a launch gate." },
    ],
  },
  /* ---------------- Module 7 ---------------- */
  {
    id: "iam", title: "Identity & Access Management", icon: "🪪", tags: "mfa sso oauth oidc saml rbac least privilege lifecycle",
    blurb: "Identity is the new perimeter: MFA, federation, OAuth/OIDC/SAML, least privilege and the account lifecycle.",
    subs: [
      {
        id: "mfa", title: "Passwords, MFA & Phishing Resistance", mins: 7,
        content: `
<p>Passwords fail three ways: reused (credential stuffing), weak (brute/dictionary), phished. NIST 800-63B guidance: length over complexity, no forced periodic rotation without evidence of compromise, check against breach lists, allow password managers.</p>
<p><strong>MFA</strong> strength ladder:</p>
<ul>
<li><strong>OTP via SMS</strong> — better than nothing; vulnerable to SIM-swap and SS7 attacks.</li>
<li><strong>Authenticator app TOTP</strong> (Google Authenticator style) — offline, phishing-resistant-ish (codes work on any fake site the user pastes them into).</li>
<li><strong>Push approval</strong> — convenient, but subject to <em>push bombing</em> (spam until the user accepts).</li>
<li><strong>FIDO2 / WebAuthn / passkeys</strong> — the gold standard: public-key challenge bound to the real origin. A fake site on a different domain simply cannot complete the ceremony — <strong>phishing-resistant by design</strong>.</li>
</ul>
<div class="keypoint">SIM-swaps defeat SMS MFA: attackers port your number via social engineering at the carrier, then receive your codes. High-value accounts (email first — it resets everything else) should be on passkeys or app-based TOTP, never SMS.</div>
<div class="warstory">The 2022 Uber breach: a contractor's credentials were bought on the dark web; SMS MFA was defeated by push fatigue; then the attacker used MFA-fatigue plus social engineering of an IT help desk. Password + SMS = an afternoon's work for a motivated crew.</div>`,
        recall: "Length > complexity; no blind rotation. Ladder: SMS < TOTP < push < FIDO2/passkeys (phishing-resistant: origin-bound public keys). SIM-swap kills SMS. Protect email first.",
        quiz: [
          { q: "Why are FIDO2 passkeys considered phishing-resistant?", o: ["They're longer than passwords", "The cryptographic challenge is bound to the legitimate site's origin — fake sites can't complete it", "They expire daily", "They use SMS fallback"], a: 1, why: "WebAuthn signs an origin-bound challenge; a lookalike domain gets a signature useless to it. The attack fails structurally, not behaviorally." },
          { q: "SIM-swap attacks primarily defeat which MFA method?", o: ["Hardware security keys", "Authenticator apps", "SMS one-time codes", "Biometrics"], a: 2, why: "Porting the victim's phone number redirects SMS codes to the attacker." },
          { q: "Modern NIST guidance on password rotation is…", o: ["Change every 30 days always", "Don't force periodic rotation without evidence of compromise; prioritize length and breach screening", "Use four random words minimum daily", "Rotate only admin accounts"], a: 1, why: "Forced rotation drives weak incremental patterns (Winter2023!) without improving security; screening against breach corpora matters more." },
        ],
      },
      {
        id: "federation", title: "SSO & Federation: SAML, OAuth, OIDC", mins: 8, tag: "Interview heavy",
        content: `
<p><strong>SSO</strong> = authenticate once, access many apps. <strong>Federation</strong> = trust between an <strong>IdP</strong> (Identity Provider — Okta, Entra ID) and <strong>SPs/RPs</strong> (apps).</p>
<ul>
<li><strong>SAML 2.0</strong> — XML assertions, browser-redirect flows, enterprise web apps. The IdP signs an assertion; the SP trusts it.</li>
<li><strong>OAuth 2.0</strong> — <em>authorization</em> framework: delegate access without sharing passwords ('Sign in with X' letting an app read your photos). Flows: the modern one is <strong>Authorization Code + PKCE</strong>; the <em>implicit flow is deprecated</em> (tokens in URL fragments).</li>
<li><strong>OIDC</strong> (OpenID Connect) — an identity layer on OAuth: adds <code>id_token</code> (a signed JWT) so apps know <em>who</em> logged in, not just what they may access.</li>
</ul>
<p>Mnemonic: OAuth = <em>what may this app do</em> (authorization). OIDC = <em>who is this user</em> (authentication). SAML = the XML enterprise elder doing both for web SSO.</p>
<p>Attack surface: <strong>token theft</strong> (localStorage XSS stealing JWTs), <strong>redirect_uri manipulation</strong> (codes sent to attacker domains), <strong>JWT pitfalls</strong> (accepting <code>alg:none</code>, not validating signature/expiry), <strong>OAuth confusion attacks</strong>, and the catastrophic blast radius of <strong>IdP compromise</strong> — one Okta admin account = every downstream app.</p>
<div class="keypoint">JWT anatomy: header.payload.signature, base64url — the payload is <em>readable, not encrypted</em>. Never put secrets in a JWT. Always validate signature, <code>exp</code>, <code>iss</code>, <code>aud</code>; the <code>alg:none</code> acceptance bug still ships in 2026.</div>
<div class="warstory">Scattererd Okta-style supply-chain compromises show the pattern: compromise one IdP, pivot to every federated SaaS via forged/trusted assertions. MFA at the IdP and phishing-resistant admin auth are the controls that matter most.</div>`,
        recall: "OAuth = authorization (code+PKCE; implicit dead). OIDC = authentication (id_token JWT on top of OAuth). SAML = XML enterprise SSO. JWT payload = readable, validate sig/exp/iss/aud. IdP = single crown jewel.",
        quiz: [
          { q: "An app wants to verify WHO logged in. Which protocol adds that to OAuth 2.0?", o: ["SAML", "OpenID Connect", "SCIM", "Kerberos"], a: 1, why: "OIDC layers authentication (id_token) onto OAuth's authorization. OAuth alone answers 'what can the app access', not 'who is the user'." },
          { q: "The recommended OAuth flow for public/mobile clients today is…", o: ["Implicit flow", "Resource owner password flow", "Authorization Code with PKCE", "Client credentials for users"], a: 2, why: "PKCE protects the code exchange for clients that can't hold secrets; implicit leaks tokens in URL fragments and is deprecated." },
          { q: "The JWT payload section is…", o: ["Encrypted and secret", "Base64url-encoded and readable by anyone holding the token", "A password hash", "Always opaque"], a: 1, why: "JWS tokens are signed, not encrypted — anyone with the token can read claims. Confidentiality needs JWE or minimizing claims." },
        ],
      },
      {
        id: "leastpriv", title: "RBAC, Least Privilege & Access Reviews", mins: 6,
        content: `
<p><strong>Least privilege</strong>: every identity gets the minimum access for its current task — no more. <strong>Need to know</strong> narrows it further by data sensitivity.</p>
<p><strong>RBAC</strong> maps permissions → roles → users. Scales far better than per-user ACLs. Its disease is <strong>role explosion</strong> (hundreds of near-duplicate roles) and <strong>privilege creep</strong> — access accumulating across job changes. <strong>ABAC</strong> (attribute-based: department, device posture, time, location) and modern <strong>policy engines</strong> (OPA, Cedar) handle dynamism RBAC can't.</p>
<p><strong>Dual control / separation of duties</strong>: sensitive actions (payments, prod deploys, key ceremonies) need two people or two roles. <strong>Just-in-time (JIT) access</strong>: standing admin rights become temporary, approved, auto-expiring elevation — 'zero standing privileges' is where mature orgs are heading.</p>
<div class="keypoint"><strong>Access reviews</strong> (recertification) are the control auditors always ask for: every quarter, managers confirm or revoke each report's access. Without them, creep compounds until 'everyone has everything' — and your RBAC model is fiction.</div>
<div class="warstory">A departing engineer retained production database access for 14 months post-transfer. No breach occurred — but the audit finding wrote itself: no access review process, no lifecycle tie between HR events and IAM. Least privilege is a process, not a setup task.</div>`,
        recall: "Least privilege = minimum access, need-to-know. RBAC: roles scale, beware creep & role explosion. ABAC = attributes. JIT elevation > standing admin. Quarterly access reviews or creep wins.",
        quiz: [
          { q: "Privilege creep is best countered by…", o: ["Stronger passwords", "Periodic access reviews and lifecycle-triggered revocation", "More MFA", "Longer session timeouts"], a: 1, why: "Creep is accumulation over time; only scheduled recertification and HR-event-driven deprovisioning reverse it." },
          { q: "Just-in-time access means…", o: ["Logging in faster", "Time-bound, approved elevation replacing standing privileged accounts", "SSO everywhere", "Rotating passwords hourly"], a: 1, why: "JIT grants admin for a task window then auto-expires — shrinking the window an attacker can abuse standing rights." },
          { q: "Separation of duties requires that…", o: ["All admins share one account", "No single individual controls all stages of a sensitive process", "Access is revoked daily", "Roles never change"], a: 1, why: "Splitting request/approve or develop/deploy across people prevents unilateral fraud or sabotage." },
        ],
      },
      {
        id: "lifecycle", title: "Account Lifecycle & Provisioning", mins: 6,
        content: `
<p>Identity has a life: <strong>joiner → mover → leaver</strong>. Most incidents in IAM are lifecycle bugs, not crypto bugs:</p>
<ul>
<li><strong>Joiner</strong>: provisioning from HR source-of-truth (SCIM automates it to SaaS apps), default least-privilege entitlements, no shared accounts.</li>
<li><strong>Mover</strong>: role change must <em>revoke</em> old access, not just add new — the step every org forgets.</li>
<li><strong>Leaver</strong>: same-day deprovisioning, token/refresh-token invalidation, session revocation, device wipe, mailbox delegation audit.</li>
</ul>
<p><strong>Orphaned accounts</strong> (owner gone, account alive) are a standing backdoor and a top audit finding. <strong>Service accounts and API keys</strong> are the worst offenders: no owner, no expiry, in a git repo somewhere. Fix: named owners, rotation schedules, short-lived credentials where possible (cloud IAM roles instead of static keys), and vaults (HashiCorp Vault, cloud secret managers) instead of .env files.</p>
<div class="keypoint">The single highest-value habit: tie every identity action to an HR event. Contract ends → ticket fires → access dies. Manual deprovisioning 'when someone remembers' is how former employees keep VPN access for a year.</div>
<div class="warstory">Breach forensics repeatedly find forgotten test accounts — 'testadmin/Summer2020!' — created during an old project and never decommissioned. attackers' credential-stuffing lists include them because leaked-password compilations get harvested from exactly such repos.</div>`,
        recall: "Joiner/Mover/Leaver: provisioning, revoke-old-on-move, same-day leaver cutoff. Orphaned & service accounts = top findings. Owners + rotation + vaults. Tie identity to HR events.",
        quiz: [
          { q: "The most commonly forgotten lifecycle step on role change is…", o: ["Granting new access", "Revoking access that no longer applies", "Creating the account", "Enabling MFA"], a: 1, why: "Movers accumulate: new role rights get added while old ones linger — compounding least-privilege violations." },
          { q: "Best practice for service account credentials is…", o: ["One shared admin password", "Named owner, scheduled rotation, or short-lived cloud IAM roles instead of static keys", "They never expire", "Store in a team chat"], a: 1, why: "Static, ownerless keys are how breaches persist; short-lived federated credentials remove the crown jewels from repos." },
          { q: "An orphaned account is…", o: ["A disabled account", "An active account whose owner has left or no longer needs it", "A service account", "A guest account"], a: 1, why: "Owner gone, account alive — invisible to reviews, unmonitored for logins, ideal for attackers." },
        ],
      },
    ],
    challenge: [
      { q: "Which factor pair is phishing-resistant MFA?", o: ["Password + SMS code", "Password + security questions", "Passkey + device PIN (FIDO2)", "Password + email code"], a: 2, why: "FIDO2 ceremonies are origin-bound; phishing domains can't obtain valid assertions. SMS and email codes relay fine to phishers." },
      { q: "OAuth 2.0 fundamentally provides…", o: ["Authentication", "Authorization delegation without credential sharing", "Encryption", "Auditing"], a: 1, why: "OAuth lets a app act on a resource with the user's consent — authorization. OIDC layers identity on top." },
      { q: "Accepting JWTs with alg:none indicates…", o: ["Modern best practice", "Missing signature validation — a real authentication bypass", "Strong crypto", "OIDC compliance"], a: 1, why: "The alg:none trick lets attackers forge tokens with no signature at all. Validate algorithm + signature + exp + iss + aud." },
      { q: "Zero standing privileges means…", o: ["No admin accounts exist", "Privileged access is granted just-in-time and expires automatically", "Admins type passwords manually", "Only SSO is used"], a: 1, why: "JIT elevation shrinks the attack window that standing admin accounts leave open." },
      { q: "On an employee's last day, which matters MOST?", o: ["Deleting their email signature", "Same-day deprovisioning incl. sessions, tokens, VPN and MFA enrollment", "Updating the org chart", "Archiving their laptop"], a: 1, why: "Live credentials after departure are a top incident vector; termination workflows must kill tokens and sessions, not just disable the badge." },
    ],
  },
  /* ---------------- Module 8 ---------------- */
  {
    id: "threats", title: "Threats, Malware & Social Engineering", icon: "😈", tags: "malware ransomware phishing ddos apt botnet social engineering",
    blurb: "Know the enemy: malware taxonomy, ransomware economics, phishing craft, DDoS and APTs.",
    subs: [
      {
        id: "malware", title: "Malware Taxonomy", mins: 7,
        content: `
<p>Know the species on sight:</p>
<ul>
<li><strong>Virus</strong> — attaches to files, needs a host action. <strong>Worm</strong> — self-propagates over networks ( WannaCry, Blaster).</li>
<li><strong>Trojan</strong> — masquerades as legit software. <strong>RAT</strong> — remote access trojan: full interactive control.</li>
<li><strong>Ransomware</strong> — encrypts + extorts (double extortion: encrypt AND leak). <strong>Infostealer</strong> — harvests credentials, cookies, crypto wallets (RedLine, Lumma) — the feeder service for most intrusions.</li>
<li><strong>Rootkit</strong> — hides below the OS. <strong>Bootkit</strong> — infects boot chain. <strong>Fileless</strong> — lives in memory/scripts (PowerShell, WMI), leaves few artifacts.</li>
<li><strong>Botnet</strong> — enslaved device army for DDoS/spam. <strong>Cryptominer</strong> — steals your CPU (cryptojacking). <strong>Spyware/Adware</strong> — surveillance/ad fraud.</li>
</ul>
<p>Anatomy of an APT intrusion: initial access (phishing, VPN, supply chain) → <strong>C2 beacon</strong> (check-in traffic) → lateral movement → privilege escalation → objective (exfil, ransom, sabotage). Each stage leaves artifacts — that's what detection hunts.</p>
<div class="keypoint">Modern malware avoids on-disk signatures: fileless PowerShell, LOLBins (living-off-the-land — abusing legit tools like <code>certutil</code>, <code>bitsadmin</code>, <code>mshta</code>), and encrypted C2. Detection shifts to <em>behavior</em>: process ancestry, anomalous parent-child chains, beaconing periodicity.</div>
<div class="warstory">Emotet began as a banking trojan, evolved into a malware-as-a-service botnet renting access to other gangs, and took an international law-enforcement operation (2021) to disrupt — proof that the malware ecosystem is a criminal economy with supply chains of its own.</div>`,
        recall: "Worm = self-spreading. RAT = remote control. Ransomware = encrypt+extort (double extortion adds leaks). Infostealer feeds intrusions. Fileless/LOLBins dodge signatures → detect behavior, not files.",
        quiz: [
          { q: "Which malware type self-replicates across networks without user action?", o: ["Virus", "Worm", "Trojan", "Adware"], a: 1, why: "Worms exploit network services to propagate autonomously — WannaCry via SMB, SQL Slammer via UDP 1434." },
          { q: "Double-extortion ransomware means the gang…", o: ["Charges twice", "Also exfiltrates data and threatens publication", "Encrypts twice", "Targets two companies"], a: 1, why: "Backups neutralize encryption, so modern gangs steal data first and threaten to leak it — pressure beyond restore." },
          { q: "Fileless malware evades AV primarily by…", o: ["Encrypting its binary", "Executing in memory via trusted tools like PowerShell, leaving few disk artifacts", "Using UDP", "Deleting registry keys"], a: 1, why: "No file to scan; the payload runs through whitelisted system binaries — behavioral analytics catch what scanners can't." },
        ],
      },
      {
        id: "phishing", title: "Phishing & Social Engineering", mins: 7,
        content: `
<p>Social engineering hacks <em>humans</em> — the cheapest exploit is trust. Taxonomy:</p>
<ul>
<li><strong>Phishing</strong> — mass email. <strong>Spear phishing</strong> — researched, targeted. <strong>Whaling</strong> — executives.</li>
<li><strong>BEC</strong> (Business Email Compromise) — no malware at all: compromised or lookalike mailbox instructs a fraudulent payment. Billions lost yearly; the highest-value cybercrime by pure text.</li>
<li><strong>Vishing</strong> — voice (help-desk MFA resets). <strong>Smishing</strong> — SMS. <strong>QR phishing (quishing)</strong> — codes bypass email link scanning.</li>
<li><strong>MFA fatigue/push bombing</strong>, <strong>tailgating</strong> (walking in behind someone), <strong>pretexting</strong> (invented authority), <strong>baiting</strong> (USB drops), <strong>watering hole</strong> (compromising sites the target group visits).</li>
</ul>
<p>Defenses layer: email authentication (<strong>SPF, DKIM, DMARC</strong> — publish DMARC <code>p=reject</code> for your domain), link/button scanning, FIDO2 (phishing-resistant), user training with <em>simulated phishing</em>, payment verification via second channel, and a no-blame reporting culture (the fastest reporter should be celebrated, not scolded).</p>
<div class="keypoint">DMARC in one line: it tells receivers what to do when mail claiming your domain fails SPF/DKIM alignment — <code>p=none</code> (monitor), <code>p=quarantine</code>, <code>p=reject</code>. Publishing DMARC stops most direct domain spoofing of your email.</div>
<div class="warstory">Ubisoft, Twilio and Okta all saw 2022-23 breaches start at employee credential phishing with real-time reverse proxies (Evilginx-class) that relay MFA codes live — defeating OTP MFA but not FIDO2 passkeys. The industry's answer is migrating to passkeys.</div>`,
        recall: "BEC = pure-text fraud, billions. Spear = targeted, whaling = execs, quishing = QR. SPF+DKIM+DMARC(p=reject) stops spoofing. Real-time MFA relay proxies beat OTP; passkeys don't. Report fast, no blame.",
        quiz: [
          { q: "A CFO receives a convincing email from 'the CEO' requesting an urgent wire. No malware involved. This is…", o: ["Ransomware", "BEC (business email compromise)", "DDoS", "Cryptojacking"], a: 1, why: "BEC is pure social engineering over email — lookalike/compromised accounts and urgency; consistently the costliest attack class." },
          { q: "What does DMARC p=reject accomplish?", o: ["Blocks all inbound mail", "Instructs receivers to discard mail failing your domain's SPF/DKIM alignment", "Encrypts email content", "Validates attachments"], a: 1, why: "DMARC is an enforcement policy for your outbound identity — receivers reject unaligned spoofed 'from: you' mail." },
          { q: "Real-time reverse-proxy phishing kits (Evilginx-class) defeat OTP MFA because…", o: ["They crack the codes", "They proxy the login live, capturing the session cookie after the OTP is entered", "They SIM-swap", "They guess passwords"], a: 1, why: "The victim logs in through the attacker's transparent proxy; the attacker harvests the authenticated session cookie — code included. Origin-bound passkeys break this pattern." },
        ],
      },
      {
        id: "ransomware", title: "Ransomware & Extortion Economics", mins: 7,
        content: `
<p>Modern ransomware is an <strong>industry</strong>: Initial Access Brokers sell footholds, affiliates rent <strong>RaaS</strong> (Ransomware-as-a-Service) kits, negotiators, leak sites and laundering exist. You're not fighting a lone hacker — you're fighting a supply chain.</p>
<p>Typical kill chain: infostealer/VPN creds → network recon (often via commercial tools like AnyDesk/AD explorer) → escalate to domain admin → <strong>delete backups</strong> → mass encrypt on a weekend/holiday → double extortion (leak site) → sometimes DDoS as tertiary pressure (triple).</p>
<p>Defense framework (the practical checklist):</p>
<ul>
<li><strong>3-2-1-1-0 backups</strong>: 3 copies, 2 media, 1 offsite, 1 <em>immutable/offline</em>, 0 restore-test errors.</li>
<li><strong>EDR</strong> + block macro/script abuse, disable unused RDP, patch the classics (VPN appliances, Exchange, SMB).</li>
<li><strong>MFA everywhere</strong>, network segmentation (see Level 2 netsec), least-priv service accounts.</li>
<li><strong>Tested IR plan</strong>: who pays decisions, legal, cyber insurance, law enforcement, comms.</li>
</ul>
<div class="keypoint">Backups only count if they're <strong>immutable or offline and restore-tested</strong>. Gangs' first move is enumerating and deleting backup infrastructure — Veeam/NAS credentials, cloud snapshots. An untested backup is a hope, not a control.</div>
<div class="warstory">Colonial Pipeline (2021): one leaked VPN password (no MFA), 100GB exfiltrated, pipeline shut for days, regional fuel emergency. The ransom was paid; the recovery cost far exceeded it. One credential, national impact.</div>`,
        recall: "RaaS = criminal supply chain. Kill chain: creds → recon → domain admin → kill backups → encrypt weekends → leak site. 3-2-1-1-0 immutable tested backups. EDR + MFA + segmentation + tested IR.",
        quiz: [
          { q: "Why do modern gangs exfiltrate data before encrypting?", o: ["To sell it for profit", "To pressure payment even if backups make decryption unnecessary", "It speeds encryption", "To report to regulators"], a: 1, why: "Double extortion keeps leverage when victims can restore — publish-or-pay pressure replaces lost encryption leverage." },
          { q: "In '3-2-1-1-0', the second '1' requires…", o: ["1 encryption pass", "1 immutable or offline backup copy ransomware cannot touch", "1 weekly test", "1 cloud provider"], a: 1, why: "Online backups share the network's fate; immutability (object lock) or air-gapping survives domain-admin compromise." },
          { q: "The initial access in Colonial Pipeline was…", o: ["Zero-day exploit", "A leaked VPN credential without MFA", "USB drop", "Insider threat"], a: 1, why: "One reused credential on a legacy VPN portal — MFA and credential hygiene would likely have stopped the entire chain." },
        ],
      },
      {
        id: "ddos", title: "DoS, DDoS & Availability Attacks", mins: 6,
        content: `
<p><strong>DoS</strong> = one source exhausts a service. <strong>DDoS</strong> = distributed army (botnets, booter services) — volume measured in Tbps now.</p>
<p>Vector families:</p>
<ul>
<li><strong>Volumetric</strong> — saturate bandwidth: UDP floods, <strong>DNS amplification</strong> (spoofed queries to open resolvers, 50× amplification), NTP/memcached reflection.</li>
<li><strong>Protocol</strong> — exhaust connection state: <strong>SYN floods</strong>, Ping of Death, smurf.</li>
<li><strong>Application (L7)</strong> — cheap requests, expensive answers: search floods, login storms, slowloris (hold connections open). Hardest to distinguish from real users.</li>
</ul>
<p>Defense: anycast/CDN absorption (Cloudflare/Akamai class), rate limiting, SYN cookies, autoscaling, WAF L7 rules, and — critically — a <strong>runbook and ISP/CDN escalation contacts prepared in advance</strong>. Also know <strong>DoS as a side effect</strong>: the 2022 Microsoft/Azure 'http/2 rapid reset' class (CVE-2023-44487) showed protocol-level L7 floods hitting even hyperscalers.</p>
<div class="keypoint">Amplification math: a 60-byte spoofed DNS query can trigger a 4000-byte answer to the victim — that 60× multiplier is why open resolvers matter. Run <code>dig +short @yourresolver</code> tests and disable recursion externally.</div>
<div class="warstory">The 2016 Mirai DDoS on DNS provider Dyn (built from IoT cameras with default passwords) knocked Twitter, Netflix and Reddit offline — an availability attack on infrastructure upstream of the actual victims. Your attack surface includes your providers' attack surface.</div>`,
        recall: "Volumetric = bandwidth (DNS amplification ~60×). Protocol = state (SYN flood → SYN cookies). L7 = expensive requests (slowloris, search floods). Defend: anycast/CDN, rate limits, runbook ready.",
        quiz: [
          { q: "DNS amplification works by…", o: ["Encrypting DNS", "Spoofing the victim's IP in queries to open resolvers that return large answers", "Flooding port 53 directly", "Registering lookalike domains"], a: 1, why: "Small spoofed query, large response to the victim — reflection plus amplification, multiplied by every open resolver on the internet." },
          { q: "A SYN flood exhausts…", o: ["Disk space", "The target's connection-state table by never completing handshakes", "CPU via hashing", "DNS cache"], a: 1, why: "Half-open connections pile up in memory; SYN cookies let servers allocate state only on completed ACKs." },
          { q: "Why are L7 application floods hardest to mitigate?", o: ["They use the most bandwidth", "They mimic legitimate user behavior with valid requests", "They only target UDP", "They require botnets"], a: 1, why: "Each request is valid; defense means behavioral/rate analysis per session, not simple packet filtering." },
        ],
      },
    ],
    challenge: [
      { q: "LOLBins (living-off-the-land binaries) complicate detection because…", o: ["They're encrypted", "They are legitimate admin tools abused by attackers, so 'blocked' lists break operations", "They run on mobile", "They avoid networks"], a: 1, why: "certutil/PowerShell/mshta are needed by admins; abuse looks like normal use — detection must model behavior and context." },
      { q: "An Initial Access Broker sells…", o: ["Malware kits", "Already-established network footholds to ransomware affiliates", "Stolen GPUs", "Phishing templates"], a: 1, why: "IABs monetize entry (VPN creds, web shells); RaaS affiliates buy the foothold and run the extortion — a criminal supply chain." },
      { q: "Push bombing (MFA fatigue) succeeds by…", o: ["Cracking TOTP seeds", "Spamming approvals until a user accepts one", "SIM-swapping", "Stealing cookies"], a: 1, why: "Human tolerance, not math, is the vulnerability — number-matching and rate limits counter it." },
      { q: "Slowloris is which DDoS vector class?", o: ["Volumetric", "Protocol/application — holding connections open with partial headers", "DNS amplification", "Reflection"], a: 1, why: "It starves server connection slots with minimal bandwidth — an L7 resource-exhaustion attack." },
      { q: "Which backup attribute best survives a domain-admin-compromise ransomware event?", o: ["Nightly full to a NAS", "Immutable object-locked copy", "Same-disk second partition", "Cloud sync folder"], a: 1, why: "Immutability/air-gap denies attackers the ability to delete backups even with full admin credentials." },
    ],
  },
  /* ---------------- Module 9 ---------------- */
  {
    id: "secops", title: "Security Operations & Incident Response", icon: "📡", tags: "soc siem soar incident response nist playbooks triage logging",
    blurb: "Life inside the SOC: logs → SIEM → detection → triage → IR lifecycle. The analyst's daily loop.",
    subs: [
      {
        id: "siem", title: "Logging & SIEM Fundamentals", mins: 7,
        content: `
<p>A <strong>SIEM</strong> (Security Information and Event Management — Splunk, Elastic, Sentinel, Wazuh) aggregates logs from everywhere and makes them queryable and alertable. Pipeline: <strong>collect</strong> (agents, syslog, APIs) → <strong>normalize</strong> (everything to a schema — ECS, OCSF) → <strong>correlate</strong> (rules across sources) → <strong>alert</strong> → <strong>retain</strong> (compliance-driven retention).</p>
<p>What to log first — the analyst's priority list: authentication (all hosts + VPN + cloud), EDR telemetry, DNS, firewall/proxy, cloud audit trails (AWS CloudTrail, Entra sign-ins), email gateway, and privileged activity. A SIEM starved of auth logs is a firewall dashboard.</p>
<div class="keypoint">Two disciplines make or break a SIEM: <strong>time sync</strong> (NTP everywhere — timelines fall apart at ±minutes drift) and <strong>normalization</strong> (the same login event named five ways across sources). Correlation is impossible without both.</div>
<p>Detection content lives as rules: threshold (5 failed logins → alert), correlation (impossible travel: NY login then Singapore 10 min later), behavioral baselines (UEBA). False positive tuning is the permanent job — measure every rule's precision like code quality.</p>
<div class="warstory">After a compromise, the first forensic question is 'what's our retention?' — 30-day defaults regularly mean the evidence predates the logs. Compliance frameworks (PCI: 12 months) exist because investigators kept arriving too late.</div>`,
        recall: "SIEM: collect → normalize → correlate → alert → retain. Log auth, EDR, DNS, cloud audit first. NTP + schema = usable timelines. Rules: threshold, correlation, UEBA. Tune precision constantly.",
        quiz: [
          { q: "Why does NTP synchronization matter for a SIEM?", o: ["Faster queries", "Accurate cross-source event timelines — correlation breaks with clock drift", "Log compression", "License compliance"], a: 1, why: "Attack chains span many hosts; reconstructing sequence requires consistent timestamps or 'impossible travel' logic produces garbage." },
          { q: "Which log source usually gives the highest detection value per gigabyte?", o: ["Printer logs", "Authentication logs (hosts, VPN, cloud IdP)", "Weather API logs", "Screensaver events"], a: 1, why: "Nearly every intrusion requires authentication at some stage — auth logs catch credential use, brute force, anomalous sources." },
          { q: "UEBA-style detections primarily use…", o: ["Signature matching", "Behavioral baselines and anomaly scoring per user/entity", "Port scanning", "Antivirus hashes"], a: 1, why: "User/Entity Behavior Analytics models what's normal per identity and flags deviation — catching novel attacker behavior without signatures." },
        ],
      },
      {
        id: "triage", title: "Detection, Triage & the SOC Model", mins: 7,
        content: `
<p>SOC tiers: <strong>Tier 1</strong> triages alerts (true/false positive, initial severity), <strong>Tier 2</strong> investigates (scope, contain), <strong>Tier 3</strong> hunts and engineers detections. <strong>Threat intel</strong> feeds and <strong>CSIRT</strong> handling overlap. Metrics that matter: <strong>MTTD</strong> (mean time to detect) and <strong>MTTR</strong> (mean time to respond) — the industry admits to weeks-months; attackers need hours.</p>
<p>Triage loop per alert: <strong>validate</strong> (is the data real?), <strong>enrich</strong> (who owns the host? IP reputation? process tree? user context?), <strong>decide</strong> (true positive severity, escalate or close), <strong>document</strong> (every action — the case file is legal evidence).</p>
<div class="keypoint">The pyramid of pain (David Bianco): blocking a <em>hash</em> pains an attacker for minutes (they recompile); <em>domains/IPs</em> for days; <em>tools</em> for weeks; <strong>TTPs</strong> (behaviors — 'they use scheduled tasks for lateral movement') for months. Build detections on TTPs, not hashes.</div>
<p><strong>Threat hunting</strong> = proactive search without an alert: hypothesis-driven ('if I were in this network, I'd…'), data-driven (anomaly clustering), or intel-driven (a new TTP report). Hunt findings become detection rules — the loop that makes a SOC improve.</p>
<div class="warstory">FireEye's 2020 discovery of SolarWinds started as an anomaly hunt — a suspicious MFA registration for a test account. No alert existed for that pattern; a curious analyst's follow-up unraveled the largest supply-chain espionage operation to date.</div>`,
        recall: "T1 triage, T2 investigate, T3 hunt/engineer. MTTD/MTTR = the metrics. Triage: validate → enrich → decide → document. Pyramid of pain: hunt TTPs, not hashes. Hunting feeds detections.",
        quiz: [
          { q: "Blocking a file hash sits at what point of the Pyramid of Pain?", o: ["The top — most painful to attacker", "The bottom — trivially evaded by recompiling", "The middle", "Not on the pyramid"], a: 1, why: "Hashes change with any byte of modification — the cheapest indicator for an attacker to rotate. TTPs sit at the painful top." },
          { q: "Tier 1 SOC analysts primarily…", o: ["Write exploit code", "Triage alerts: validate, enrich, escalate or close", "Design zero-trust architecture", "Negotiate ransoms"], a: 1, why: "T1 is the alert floor — deciding what's real and documenting it. T2/T3 handle deeper investigation and hunting." },
          { q: "MTTD improvement is best achieved by…", o: ["More firewall rules", "Better detection coverage and correlation on high-signal telemetry", "Longer log retention alone", "Faster patching only"], a: 1, why: "You can't respond to what you don't see; detection engineering (coverage of TTPs, quality correlation) drives time-to-detect." },
        ],
      },
      {
        id: "ir", title: "Incident Response Lifecycle (NIST 800-61)", mins: 8, tag: "Core framework",
        content: `
<p>The canonical cycle — memorize the order, interviewers ask:</p>
<ul>
<li><strong>1. Preparation</strong> — playbooks, contacts, tooling, retainers, practice (tabletop exercises). Where 90% of IR success is decided.</li>
<li><strong>2. Detection & Analysis</strong> — is it an incident? Scope it: what, when, who, how wide. Establish timeline, classify severity.</li>
<li><strong>3. Containment</strong> — stop the bleeding: isolate hosts, disable accounts, block C2. Short-term vs system-wide; preserve evidence <em>while</em> containing.</li>
<li><strong>4. Eradication</strong> — remove the cause: patch, delete persistence, rotate credentials (ALL of them —assume the intruder saw everything).</li>
<li><strong>5. Recovery</strong> — restore from known-good, monitor intensively, staged return to production.</li>
<li><strong>6. Post-Incident / Lessons Learned</strong> — blameless review within 2 weeks; every finding becomes a control, a detection, or a playbook change.</li>
</ul>
<div class="keypoint">Containment ordering under time pressure: isolate first, investigate second. A disk image can wait an hour; an active attacker enumerating your domain cannot. And rotate credentials last-to-first: credentials stolen earliest are rotated last in most panics — invert that.</div>
<p>Related frameworks: <strong>SANS 6-step</strong> (adds Identification separately), <strong>MITRE ATT&CK</strong> for mapping behavior (see Level 3). Evidence handling basics: capture volatile data (memory!) before powering off, hash images, maintain chain of custody — full depth in the forensics module.</p>
<div class="warstory">The organizations that emerged strongest from 2021's ransomware wave shared one trait: they'd run tabletop exercises. The first time you practice 'the domain controller is down, who has the break-glass creds?' must never be during the real outage.</div>`,
        recall: "Preparation → Detection/Analysis → Containment → Eradication → Recovery → Lessons Learned. Isolate before investigating. Rotate ALL credentials at eradication. Blameless post-mortem ≤2 weeks. Tabletop = preparation.",
        quiz: [
          { q: "Correct NIST IR lifecycle order?", o: ["Detect, Prepare, Contain, Recover, Eradicate, Lessons", "Preparation, Detection & Analysis, Containment, Eradication, Recovery, Post-Incident", "Contain, Detect, Prepare, Lessons, Recover, Eradicate", "Prepare, Contain, Detect, Recover, Eradicate, Lessons"], a: 1, why: "NIST 800-61: Preparation → D&A → Containment → Eradication → Recovery → Lessons Learned — the exam and interview standard." },
          { q: "During active ransomware encryption, the correct first move is…", o: ["Power off everything", "Isolate affected systems from the network while preserving volatile evidence", "Pay the ransom", "Reimage immediately"], a: 1, why: "Network isolation stops spread and preserves memory/process state for forensics; immediate power-off destroys volatile evidence." },
          { q: "Why rotate all credentials at eradication, not just compromised ones?", o: ["Compliance paperwork", "You must assume the intruder observed more credentials than you know about", "It's faster", "Only admins need it"], a: 1, why: "Attackers harvest broadly (memory, tickets, shares). The credential you didn't know they saw is the one that re-enters you." },
        ],
      },
      {
        id: "soar", title: "Playbooks, SOAR & Metrics", mins: 6,
        content: `
<p><strong>SOAR</strong> (Security Orchestration, Automation and Response) executes playbooks across tools automatically: alert → enrich (VirusTotal, whois, CMDB lookup) → auto-contain (isolate host, disable account) → ticket → notify. The goal: humans handle judgment; machines handle repetition.</p>
<p>Automate the top alert types first — phishing email triage, impossible-travel verification, known-bad hash host isolation. Automating poorly-understood alerts just produces faster wrong decisions; document the playbook <em>before</em> automating it. Always design a <strong>kill switch</strong> — an automated isolation rule that disables an CFO's account during a board demo is a career lesson in circuit breakers.</p>
<p>SOC metrics beyond MTTD/MTTR: alert volume vs analyst capacity (burnout predictor), false-positive rate per rule, coverage mapped to MITRE ATT&CK (which techniques have NO detection?), and dwell time. Present these to leadership in risk terms, not tool terms.</p>
<div class="keypoint">The ATT&CK coverage heat map is the most honest SOC metric: rows = techniques, columns = detections. Empty rows aren't failures — they're next quarter's roadmap, and they turn 'we need budget' into a picture leadership understands.</div>
<div class="warstory">Teams that automated containment before playbooks repeatedly isolated database servers mid-transaction because a rule matched 'anomalous query volume' — a nightly ETL job. Order matters: playbook → validate against reality → automate → monitor the automation.</div>`,
        recall: "SOAR = playbooks executed across tools. Automate repetition, not judgment. Kill switch on every automation. Metrics: MTTD/MTTR, FP rate, ATT&CK coverage map, burnout indicators.",
        quiz: [
          { q: "The best first candidates for SOAR automation are alerts that are…", o: ["Rare and complex", "High-volume, well-understood, with clear response actions", "Politically sensitive", "Newly discovered"], a: 1, why: "Automation pays off on repetition and clarity — phishing triage and hash isolation — while judgment-heavy rare cases stay human." },
          { q: "An ATT&CK coverage heat map primarily shows…", o: ["Analyst shift schedules", "Which attacker techniques your detections cover — and the gaps", "License utilization", "Network topology"], a: 1, why: "Mapping detections to ATT&CK techniques exposes uncovered TTPs — the roadmap for detection engineering." },
          { q: "Why must every automated containment action have a kill switch?", o: ["Compliance requires it", "Automation will eventually act wrongly on legitimate business activity — you need instant human override", "It reduces CPU", "Vendors demand it"], a: 1, why: "False positives at machine speed can halt business processes in seconds; the override path is part of the design, not an afterthought." },
        ],
      },
    ],
    challenge: [
      { q: "Correct containment principle during an active intrusion?", o: ["Investigate fully before touching anything", "Isolate affected systems first, preserve evidence while containing", "Reimage immediately", "Wait for malware signatures"], a: 1, why: "Active attackers scale damage by the minute; isolation halts spread, and volatile data can still be captured from the isolated host." },
      { q: "A SIEM correlation rule flags a NY login followed by a Singapore login 20 minutes later. This is…", o: ["Signature-based detection", "Impossible-travel correlation", "A honeypot", "UEBA retention"], a: 1, why: "Cross-source correlation on time+geography — the classic impossible-travel detection pattern." },
      { q: "Which IR phase produces the control and detection changes that prevent recurrence?", o: ["Containment", "Post-incident lessons learned", "Recovery", "Preparation"], a: 1, why: "The blameless review converts findings into roadmap items — the phase that compounds your security maturity." },
      { q: "The Pyramid of Pain says the hardest indicator class for attackers to change is…", o: ["File hashes", "IP addresses", "Domain names", "TTPs (behaviors)"], a: 3, why: "Behavioral tradecraft is embedded in how the group operates — changing it costs real time and skill. Detections should target it." },
      { q: "First step when a SOAR playbook isolates a production database by mistake?", o: ["Delete the playbook", "Trigger the kill switch/override, restore the host, then tune the rule", "Disable the SIEM", "Blame the analyst"], a: 1, why: "Kill switch exists for exactly this; then the false-positive condition gets tuned — automation is code and needs incident handling too." },
    ],
  },
]});
