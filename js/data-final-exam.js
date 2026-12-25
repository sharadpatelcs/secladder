/* ================= CompTIA Security+ (SY0-701) Final Exam Bank =================
 * 150 unique exam-style questions (3x the 50-question assessment) mapped to the
 * official CompTIA Security+ SY0-701 domain weights:
 *   1.0 General Security Concepts                 12%  ->  6 / 50  (18 in bank)
 *   2.0 Threats, Vulnerabilities, and Mitigations 22%  -> 11 / 50  (33 in bank)
 *   3.0 Security Architecture                     18%  ->  9 / 50  (27 in bank)
 *   4.0 Security Operations                       28%  -> 14 / 50  (42 in bank)
 *   5.0 Security Program Management and Oversight 20%  -> 10 / 50  (30 in bank)
 */
var SEC_FINAL_EXAM = {
  passPct: 75,
  examSize: 50,
  timedMinutes: 50,
  domains: [
    { id: "1.0", name: "General Security Concepts", pct: 12, count: 6 },
    { id: "2.0", name: "Threats, Vulnerabilities, and Mitigations", pct: 22, count: 11 },
    { id: "3.0", name: "Security Architecture", pct: 18, count: 9 },
    { id: "4.0", name: "Security Operations", pct: 28, count: 14 },
    { id: "5.0", name: "Security Program Management and Oversight", pct: 20, count: 10 }
  ],
  questions: [
    /* ===================== DOMAIN 1.0: GENERAL SECURITY CONCEPTS (18) ===================== */
    {
      d: "1.0", obj: "1.1",
      q: "A company posts a warning banner on its login screen stating that unauthorized access is prosecuted. Which security control category and functional type does this represent?",
      o: ["Managerial and deterrent", "Technical and preventive", "Operational and corrective", "Physical and detective"],
      a: 0,
      why: "A login banner is a policy-driven (managerial) notice meant to discourage unauthorized users before they act (deterrent)."
    },
    {
      d: "1.0", obj: "1.1",
      q: "An older medical device cannot run modern endpoint antivirus software, so the hospital places it on an isolated VLAN with strict firewall rules. What type of control is the isolated VLAN?",
      o: ["Compensating", "Directive", "Detective", "Corrective"],
      a: 0,
      why: "A compensating control substitutes for a primary control (endpoint AV) that cannot be implemented on the legacy device."
    },
    {
      d: "1.0", obj: "1.1",
      q: "A security team restores a compromised web server from a verified clean backup image after an incident. Which functional control type is being performed?",
      o: ["Corrective", "Preventive", "Deterrent", "Directive"],
      a: 0,
      why: "Corrective controls restore systems to normal operation after a security event has already occurred."
    },
    {
      d: "1.0", obj: "1.2",
      q: "An attacker intercepts a wire transfer request and alters the destination bank account number without reading any other files. Which core pillar of the CIA triad was directly violated?",
      o: ["Integrity", "Confidentiality", "Availability", "Non-repudiation"],
      a: 0,
      why: "Integrity guarantees that data is not altered or tampered with without authorization."
    },
    {
      d: "1.0", obj: "1.2",
      q: "After signing a digital contract with her private key, an executive cannot later claim that she never signed it. Which security property provides this assurance?",
      o: ["Non-repudiation", "Confidentiality", "Availability", "Authorization"],
      a: 0,
      why: "Non-repudiation binds an action to a specific identity using cryptographic proof (such as a digital signature) so the sender cannot deny it."
    },
    {
      d: "1.0", obj: "1.2",
      q: "In a Zero Trust architecture, which component makes the actual allow-or-deny decision for each access request based on policy and context?",
      o: ["Policy Engine (PE)", "Policy Enforcement Point (PEP)", "Data Plane", "Network TAP"],
      a: 0,
      why: "The Policy Engine (PE) evaluates policies and trust signals to decide whether to grant access; the PEP enforces that decision."
    },
    {
      d: "1.0", obj: "1.2",
      q: "Which Zero Trust component sits directly in the data plane to enable, monitor, and terminate connections between a user and a protected resource?",
      o: ["Policy Enforcement Point (PEP)", "Policy Administrator (PA)", "Policy Engine (PE)", "Certificate Authority (CA)"],
      a: 0,
      why: "The Policy Enforcement Point (PEP) operates in the data plane and enforces the session decisions made by the control plane."
    },
    {
      d: "1.0", obj: "1.2",
      q: "A data center installs an interlock lobby where the inner door will not open until the outer door is fully closed and a badge is scanned. What physical control is this?",
      o: ["Access control vestibule", "Bollard", "Faraday cage", "Pressure sensor"],
      a: 0,
      why: "An access control vestibule (mantrap) prevents tailgating by requiring one door to close before the second door opens."
    },
    {
      d: "1.0", obj: "1.2",
      q: "A security team places a realistic but fake database credentials file on a file server and configures an alert whenever the file is opened. What deception technology is this?",
      o: ["Honeyfile", "Honeynet", "Sinkhole", "Air gap"],
      a: 0,
      why: "A honeyfile is a decoy file planted to detect unauthorized browsing or lateral movement with minimal false positives."
    },
    {
      d: "1.0", obj: "1.2",
      q: "During a security audit, a firm compares its current security controls against the NIST Cybersecurity Framework target state to find missing controls. What is this process called?",
      o: ["Gap analysis", "Threat hunting", "Red teaming", "Tabletop exercise"],
      a: 0,
      why: "A gap analysis compares current security posture against a target framework or standard to identify deficiencies."
    },
    {
      d: "1.0", obj: "1.3",
      q: "Before deploying a firewall configuration change to production, an engineer documents the steps to undo the change if traffic breaks. What is this documentation called?",
      o: ["Backout plan", "Impact analysis", "Maintenance window", "Standard operating procedure"],
      a: 0,
      why: "A backout (rollback) plan defines the exact steps to revert a change safely if something goes wrong."
    },
    {
      d: "1.0", obj: "1.3",
      q: "A developer updates a production API endpoint without going through the Change Advisory Board, causing an outage. Which change management control failed?",
      o: ["Approval process", "Version control", "Dependency mapping", "Asset inventory"],
      a: 0,
      why: "Bypassing the approval process (such as CAB review) allows untested or uncoordinated changes into production."
    },
    {
      d: "1.0", obj: "1.4",
      q: "Which cryptographic method uses a single shared secret key for both encrypting and decrypting bulk data quickly?",
      o: ["Symmetric encryption", "Asymmetric encryption", "Digital signing", "Cryptographic hashing"],
      a: 0,
      why: "Symmetric algorithms like AES use the same secret key for encryption and decryption and are fast enough for bulk data."
    },
    {
      d: "1.0", obj: "1.4",
      q: "To store user passwords safely in a database, an engineer adds a unique random value to each password before hashing it with a slow key-stretching function. What attack does the unique random value directly defeat?",
      o: ["Precomputed rainbow table attacks", "Man-in-the-middle attacks", "Replay attacks", "DNS poisoning"],
      a: 0,
      why: "A unique per-user salt ensures identical passwords produce different hashes, rendering precomputed rainbow tables useless."
    },
    {
      d: "1.0", obj: "1.4",
      q: "A web server needs to prove its identity to browsers and allow them to check in real time whether its TLS certificate has been revoked without downloading a large list. Which protocol supports this?",
      o: ["OCSP", "SCEP", "SNMP", "LDAP"],
      a: 0,
      why: "Online Certificate Status Protocol (OCSP) lets clients query a certificate's revocation status in real time, and OCSP stapling lets the server attach a signed status response."
    },
    {
      d: "1.0", obj: "1.4",
      q: "A company wants one TLS certificate to secure app.corp.local, api.corp.local, and portal.corp.local at the same time. Which certificate extension should be configured?",
      o: ["Subject Alternative Name (SAN)", "Certificate Revocation List (CRL)", "Key Escrow", "Trusted Platform Module (TPM)"],
      a: 0,
      why: "The Subject Alternative Name (SAN) extension allows a single certificate to list multiple hostnames or domains."
    },
    {
      d: "1.0", obj: "1.4",
      q: "Which hardware component is soldered onto a laptop motherboard to store BitLocker full-disk encryption keys and verify boot integrity?",
      o: ["TPM", "HSM", "CASB", "WAF"],
      a: 0,
      why: "A Trusted Platform Module (TPM) is a dedicated security chip on a device motherboard used for key storage and measured boot."
    },
    {
      d: "1.0", obj: "1.4",
      q: "What is the primary purpose of a Certificate Signing Request (CSR) in a Public Key Infrastructure (PKI)?",
      o: ["To submit an entity's public key and identity details to a CA for signing", "To publish revoked certificates to client browsers", "To distribute a shared symmetric key to all web servers", "To back up a private key in a third-party escrow vault"],
      a: 0,
      why: "A CSR contains the requester's public key and identity information (such as domain names) and is sent to a Certificate Authority to issue a signed certificate."
    },

    /* ===================== DOMAIN 2.0: THREATS, VULNERABILITIES, AND MITIGATIONS (33) ===================== */
    {
      d: "2.0", obj: "2.1",
      q: "A well-funded group conducts a months-long espionage campaign against an energy grid using custom zero-day malware. Which threat actor category best describes this group?",
      o: ["Nation-state", "Script kiddie", "Hacktivist", "Shadow IT"],
      a: 0,
      why: "Nation-state actors (APTs) have extensive funding, advanced custom tooling, and long-term strategic espionage or sabotage goals."
    },
    {
      d: "2.0", obj: "2.1",
      q: "An angry employee who was recently passed over for a promotion copies customer databases to a personal cloud drive before resigning. Which threat actor category applies?",
      o: ["Insider threat", "Organized crime", "Hacktivist", "Competitor"],
      a: 0,
      why: "An insider threat is a current or former employee, contractor, or partner who misuses legitimate authorized access."
    },
    {
      d: "2.0", obj: "2.1",
      q: "A marketing team signs up for an unapproved cloud file-sharing service and uploads sensitive client lists without informing IT. What risk category does this represent?",
      o: ["Shadow IT", "Hacktivism", "Supply chain attack", "Watering hole"],
      a: 0,
      why: "Shadow IT refers to unauthorized software, hardware, or cloud services used by employees outside IT and security oversight."
    },
    {
      d: "2.0", obj: "2.2",
      q: "An attacker compromises a popular niche forum frequented by aerospace engineers and injects malware so visitors are infected automatically. What attack technique is this?",
      o: ["Watering hole", "Vishing", "Typosquatting", "Pretexting"],
      a: 0,
      why: "A watering hole attack compromises a legitimate website known to be visited by a specific target group."
    },
    {
      d: "2.0", obj: "2.2",
      q: "A finance clerk receives a phone call from someone claiming to be the IT help desk asking for a one-time MFA code to fix an urgent payroll lockout. Which social engineering technique is this?",
      o: ["Vishing", "Smishing", "Whaling", "Pharming"],
      a: 0,
      why: "Vishing (voice phishing) uses phone calls to manipulate victims into disclosing credentials or MFA codes."
    },
    {
      d: "2.0", obj: "2.2",
      q: "An attacker sends a highly customized email exclusively to a company's Chief Financial Officer asking for an urgent wire transfer. What specific form of phishing is this?",
      o: ["Whaling", "Smishing", "Spamming", "Tailgating"],
      a: 0,
      why: "Whaling is spear phishing aimed specifically at high-profile executives such as a CEO or CFO."
    },
    {
      d: "2.0", obj: "2.2",
      q: "An attacker registers the domain paypa1-support.com hoping users who mistype or skim the address will enter their login details. What technique is this?",
      o: ["Typosquatting", "DNS amplification", "ARP spoofing", "Session hijacking"],
      a: 0,
      why: "Typosquatting registers look-alike or commonly misspelled domains to trick users into visiting malicious sites."
    },
    {
      d: "2.0", obj: "2.2",
      q: "Employees receive a text message claiming a package delivery failed and linking to a fake login page. Which attack vector is being used?",
      o: ["Smishing", "Vishing", "Dumpster diving", "Shoulder surfing"],
      a: 0,
      why: "Smishing uses SMS or text messages to lure victims into clicking malicious links or sharing sensitive information."
    },
    {
      d: "2.0", obj: "2.2",
      q: "An attacker compromises a software vendor's build pipeline so that a legitimately signed update installs a backdoor on thousands of customer networks. What type of attack is this?",
      o: ["Supply chain attack", "Buffer overflow", "Replay attack", "Credential stuffing"],
      a: 0,
      why: "A supply chain attack targets a trusted third-party vendor or software dependency to reach downstream customers."
    },
    {
      d: "2.0", obj: "2.2",
      q: "A security analyst notices that an attacker exploited a messaging app vulnerability without the victim clicking any link or opening an attachment. What is this called?",
      o: ["Zero-click exploit", "Cross-site request forgery", "Clickjacking", "Pretexting"],
      a: 0,
      why: "A zero-click exploit requires no user interaction at all; simply receiving the crafted payload triggers code execution."
    },
    {
      d: "2.0", obj: "2.3",
      q: "A web application checks whether a user is authorized to edit a file, and a split second later opens the file. An attacker swaps the file with a symbolic link to /etc/shadow in between those two steps. What vulnerability is this?",
      o: ["Race condition (TOCTOU)", "Integer overflow", "SQL injection", "Cross-site scripting"],
      a: 0,
      why: "Time-of-Check to Time-of-Use (TOCTOU) is a race condition where a resource changes between validation and actual use."
    },
    {
      d: "2.0", obj: "2.3",
      q: "A C program copies a 256-byte user input string into a 64-byte fixed stack array without checking length, overwriting the saved return address. Which vulnerability occurred?",
      o: ["Buffer overflow", "Memory leak", "Null pointer dereference", "Directory traversal"],
      a: 0,
      why: "Writing more data than a fixed-size buffer can hold causes a buffer overflow, which can overwrite adjacent memory such as return addresses."
    },
    {
      d: "2.0", obj: "2.3",
      q: "A shopping cart stores item quantity in an unsigned 16-bit counter. When an attacker submits a value that exceeds 65,535, the total wraps around to a tiny number. What vulnerability is this?",
      o: ["Integer overflow", "SQL injection", "Use-after-free", "CSRF"],
      a: 0,
      why: "An integer overflow occurs when an arithmetic operation produces a value larger than the data type can store, causing it to wrap around."
    },
    {
      d: "2.0", obj: "2.3",
      q: "An organization continues running Windows Server 2012 systems that no longer receive security updates from the vendor. Which vulnerability category does this represent?",
      o: ["End-of-life (EOL) software", "Zero-day vulnerability", "Misconfigured firewall", "Default credentials"],
      a: 0,
      why: "End-of-life (EOL) software is no longer patched by the vendor, leaving newly discovered flaws permanently exposed."
    },
    {
      d: "2.0", obj: "2.3",
      q: "An employee installs an unofficial APK from a third-party website onto a corporate Android phone, bypassing the official app store. What mobile risk is this?",
      o: ["Sideloading", "Jailbreaking", "Bluejacking", "SIM swapping"],
      a: 0,
      why: "Sideloading installs apps from outside official curated app stores, bypassing store security reviews."
    },
    {
      d: "2.0", obj: "2.3",
      q: "An attacker discovers a flaw in a widely used web framework and exploits it in the wild before the vendor knows the flaw exists or has released a patch. What is this called?",
      o: ["Zero-day vulnerability", "Legacy vulnerability", "Race condition", "Weak cipher suite"],
      a: 0,
      why: "A zero-day vulnerability is unknown to the vendor and has no available patch at the time of discovery or exploitation."
    },
    {
      d: "2.0", obj: "2.4",
      q: "A web server log shows repeated requests to /download?file=../../../../etc/passwd. What attack is being attempted?",
      o: ["Directory traversal", "Cross-site scripting", "Command injection", "Session fixation"],
      a: 0,
      why: "Using dot-dot-slash (../) sequences in a file parameter attempts directory (path) traversal to read files outside the web root."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker submits a comment containing a malicious script tag to a public forum. Every visitor who later loads that page executes the script in their browser. What attack is this?",
      o: ["Stored XSS", "Reflected XSS", "CSRF", "SQL injection"],
      a: 0,
      why: "Stored (persistent) cross-site scripting saves the malicious script on the server so it runs for every user who views the affected page."
    },
    {
      d: "2.0", obj: "2.4",
      q: "While logged into a bank site, a user visits a malicious page that silently submits a hidden POST form to transfer funds using the user's active session cookie. What attack is this?",
      o: ["Cross-Site Request Forgery (CSRF)", "Server-Side Request Forgery (SSRF)", "Clickjacking", "SQL injection"],
      a: 0,
      why: "CSRF tricks a victim's browser into sending an authenticated state-changing request to a site where the user is already logged in."
    },
    {
      d: "2.0", obj: "2.4",
      q: "A cloud web app accepts a user-supplied image URL and fetches it from the server. An attacker supplies 169.254.169.254/latest/meta-data/ to steal IAM role credentials. What attack is this?",
      o: ["Server-Side Request Forgery (SSRF)", "Cross-Site Request Forgery (CSRF)", "Directory traversal", "DNS poisoning"],
      a: 0,
      why: "SSRF tricks the server itself into making requests to internal-only addresses such as the cloud instance metadata service."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker enters ' OR '1'='1 into a login form and bypasses authentication because the backend concatenates user input directly into a database query. What is the best code-level fix?",
      o: ["Parameterized queries (prepared statements)", "Base64 encoding the password", "Hiding the login URL", "Disabling TLS 1.2"],
      a: 0,
      why: "Parameterized queries separate SQL code from user-supplied data so input can never alter the query structure."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker tries the single common password Spring2026! against 2,000 different corporate accounts to avoid triggering account lockout thresholds. What attack is this?",
      o: ["Password spraying", "Credential stuffing", "Brute-force attack", "Pass-the-hash"],
      a: 0,
      why: "Password spraying tests a few common passwords across many user accounts to stay below per-account lockout limits."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker takes username and password pairs leaked from an unrelated retail breach and runs an automated script to test them against a banking portal. What attack is this?",
      o: ["Credential stuffing", "Password spraying", "Rainbow table attack", "Dictionary attack"],
      a: 0,
      why: "Credential stuffing replays leaked username/password pairs from one breach against other websites to exploit password reuse."
    },
    {
      d: "2.0", obj: "2.4",
      q: "Malware executes PowerShell commands directly in system RAM without writing any executable file to the hard drive. What category of malware is this?",
      o: ["Fileless malware", "Boot sector virus", "Logic bomb", "Spyware"],
      a: 0,
      why: "Fileless malware lives in memory and relies on built-in system tools (living off the land) to evade disk-based antivirus scans."
    },
    {
      d: "2.0", obj: "2.4",
      q: "A disgruntled developer embeds hidden code in a payroll script that will delete database tables automatically if their employee ID is ever removed from HR. What type of malware is this?",
      o: ["Logic bomb", "Worm", "Ransomware", "Trojan"],
      a: 0,
      why: "A logic bomb remains dormant until a specific condition or date triggers its destructive payload."
    },
    {
      d: "2.0", obj: "2.4",
      q: "Malware hides its processes, files, and registry entries by modifying operating system kernel calls so standard administrative tools cannot see it. What type of malware is this?",
      o: ["Rootkit", "Adware", "Keylogger", "Worm"],
      a: 0,
      why: "A rootkit conceals its presence at the OS or kernel level to maintain stealthy, privileged persistence."
    },
    {
      d: "2.0", obj: "2.4",
      q: "On a local office LAN, an attacker sends forged replies mapping the default gateway's IP address to the attacker's MAC address so all traffic flows through them. What attack is this?",
      o: ["ARP poisoning", "DNS tunneling", "MAC flooding", "SYN flood"],
      a: 0,
      why: "ARP poisoning (spoofing) sends fake ARP replies to poison local ARP caches and intercept Layer 2 traffic on-path."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker sends thousands of TCP SYN packets with spoofed source IPs to a web server and never completes the three-way handshake, exhausting the server's connection table. What attack is this?",
      o: ["SYN flood", "DNS amplification", "Smurf attack", "VLAN hopping"],
      a: 0,
      why: "A SYN flood fills up a server's half-open TCP connection queue so legitimate users cannot establish new connections."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker sets up a rogue Wi-Fi access point using the exact same SSID as a coffee shop's guest network to capture user credentials. What wireless attack is this?",
      o: ["Evil twin", "Bluejacking", "Jamming", "WPS brute force"],
      a: 0,
      why: "An evil twin mimics a legitimate wireless network's SSID to trick clients into connecting through the attacker."
    },
    {
      d: "2.0", obj: "2.4",
      q: "An attacker sends an unauthenticated request to an open DNS resolver with a spoofed victim IP so that a much larger DNS response floods the victim. What type of DDoS attack is this?",
      o: ["Amplification and reflection", "Application-layer slowloris", "SYN flood", "MAC flooding"],
      a: 0,
      why: "Reflection bounces traffic off third-party servers using a spoofed victim IP, and amplification multiplies the response size."
    },
    {
      d: "2.0", obj: "2.5",
      q: "A security team wants to ensure that even if a workstation in the accounting VLAN is compromised, the attacker cannot directly reach the production database subnet. Which mitigation is most effective?",
      o: ["Network segmentation with ACLs", "Enabling banner grabbing", "Password complexity rules", "Full-disk encryption"],
      a: 0,
      why: "Network segmentation paired with strict access control lists restricts lateral movement between zones."
    },
    {
      d: "2.0", obj: "2.5",
      q: "A DevOps team removes unused packages, disables default guest accounts, and turns off unnecessary listening ports on a new Linux server before putting it online. What process is this?",
      o: ["System hardening", "Threat modeling", "Data masking", "Load balancing"],
      a: 0,
      why: "Hardening reduces the attack surface by disabling unneeded services, removing default accounts, and applying secure baselines."
    },
    {
      d: "2.0", obj: "2.5",
      q: "A company requires employees to use FIDO2 hardware security keys instead of SMS one-time codes for login. Which attack does this mitigation specifically stop?",
      o: ["Real-time adversary-in-the-middle phishing of MFA codes", "SQL injection on public forms", "Physical theft of unencrypted backups", "DDoS attacks on DNS servers"],
      a: 0,
      why: "FIDO2 hardware keys cryptographically bind authentication to the legitimate origin domain, making phishing proxies unable to replay them."
    },

    /* ===================== DOMAIN 3.0: SECURITY ARCHITECTURE (27) ===================== */
    {
      d: "3.0", obj: "3.1",
      q: "In a SaaS cloud model such as a hosted CRM platform, which security responsibility remains primarily with the customer?",
      o: ["Managing user access, roles, and data classification", "Patching the underlying hypervisor", "Securing physical data center doors", "Maintaining the host operating system"],
      a: 0,
      why: "In SaaS, the provider manages hardware, OS, and application infrastructure, while the customer remains responsible for user identities, permissions, and data."
    },
    {
      d: "3.0", obj: "3.1",
      q: "In an IaaS cloud model, who is responsible for patching the operating system inside a customer's virtual machine?",
      o: ["The customer", "The cloud service provider", "The internet service provider", "The Certificate Authority"],
      a: 0,
      why: "In Infrastructure as a Service (IaaS), the provider secures the physical hardware and hypervisor, while the customer patches the guest OS and apps."
    },
    {
      d: "3.0", obj: "3.1",
      q: "An engineering team deploys identical cloud VPCs, security groups, and servers across dev, staging, and production by running declarative Terraform templates stored in Git. What practice is this?",
      o: ["Infrastructure as Code (IaC)", "Serverless computing", "Microsegmentation", "Container escape"],
      a: 0,
      why: "Infrastructure as Code defines and provisions infrastructure using version-controlled configuration files for consistent, repeatable deployments."
    },
    {
      d: "3.0", obj: "3.1",
      q: "Why is idempotence a key security benefit of Infrastructure as Code (IaC) templates?",
      o: ["Running the same template repeatedly produces the exact same secure state without drift", "It encrypts all network packets automatically at Layer 2", "It removes the need for IAM permissions in the cloud", "It prevents all application-level SQL injection"],
      a: 0,
      why: "Idempotence ensures repeated runs converge on the exact intended configuration, eliminating manual configuration drift."
    },
    {
      d: "3.0", obj: "3.1",
      q: "A company wants to detect shadow cloud apps, enforce DLP policies on cloud uploads, and monitor user activity across multiple SaaS platforms. Which architecture component fits best?",
      o: ["Cloud Access Security Broker (CASB)", "Network Access Control (NAC)", "Hardware Security Module (HSM)", "Jump server"],
      a: 0,
      why: "A CASB sits between users and cloud providers to enforce visibility, compliance, DLP, and threat protection across SaaS services."
    },
    {
      d: "3.0", obj: "3.1",
      q: "A utility company runs SCADA controllers that manage physical power substations. Unlike corporate IT systems, what is typically the top security priority for this OT/ICS environment?",
      o: ["Availability and physical safety", "Frequent automatic OS reboots for patching", "Confidentiality of marketing data", "Allowing direct internet access to PLCs"],
      a: 0,
      why: "In OT/ICS environments, continuous availability and human/physical safety take precedence, and unscheduled reboots can cause physical hazards."
    },
    {
      d: "3.0", obj: "3.1",
      q: "A developer wants to run small event-driven functions in the cloud without managing virtual machines or operating system patches. Which cloud architecture model should they choose?",
      o: ["Serverless", "Bare metal", "On-premises virtualization", "Air-gapped enclave"],
      a: 0,
      why: "Serverless (Function as a Service) executes code on demand while the cloud provider manages the underlying servers and OS."
    },
    {
      d: "3.0", obj: "3.2",
      q: "A company wants to host a public-facing web server so external customers can reach it, while keeping the internal corporate network isolated if the web server is breached. Where should the web server be placed?",
      o: ["Screened subnet (DMZ)", "Management VLAN", "Air-gapped network", "Internal Active Directory subnet"],
      a: 0,
      why: "A screened subnet (DMZ) isolates public-facing services between external and internal networks to contain potential compromises."
    },
    {
      d: "3.0", obj: "3.2",
      q: "Administrators must connect to a single hardened bastion host using MFA before they are allowed to SSH into production database servers. What is this architecture component called?",
      o: ["Jump server", "Reverse proxy", "Load balancer", "Forward proxy"],
      a: 0,
      why: "A jump server (bastion host) acts as a single monitored, hardened entry point for administrative access into sensitive zones."
    },
    {
      d: "3.0", obj: "3.2",
      q: "Which network device sits in front of a pool of internal web servers, terminates TLS from external clients, hides backend server IPs, and distributes incoming requests?",
      o: ["Reverse proxy / load balancer", "Forward proxy", "Network TAP", "Layer 2 switch"],
      a: 0,
      why: "A reverse proxy (often paired with a load balancer) acts on behalf of backend servers, terminating TLS and routing external client requests."
    },
    {
      d: "3.0", obj: "3.2",
      q: "A network security engineer needs a guaranteed copy of every packet traversing a critical fiber link for an IDS without risking dropped frames under heavy switch load. What should they deploy?",
      o: ["Hardware network TAP", "Port mirroring (SPAN)", "Split-tunnel VPN", "Forward proxy"],
      a: 0,
      why: "A hardware TAP passively copies all traffic at line rate, whereas a switch SPAN port can drop mirrored packets when the switch is congested."
    },
    {
      d: "3.0", obj: "3.2",
      q: "A bank configures its main perimeter firewall so that if the appliance suffers a hardware crash, all traffic is blocked rather than allowed through uninspected. What failure mode is this?",
      o: ["Fail-closed", "Fail-open", "Active-active", "Split-horizon"],
      a: 0,
      why: "Fail-closed (fail-secure) blocks all traffic upon failure to prioritize security over availability."
    },
    {
      d: "3.0", obj: "3.2",
      q: "Remote employees connect to the corporate VPN, but their YouTube and web browsing traffic goes straight out their home internet while only internal corporate subnets go through the VPN. What VPN configuration is this?",
      o: ["Split tunnel", "Full tunnel", "Always-on VPN", "Site-to-site tunnel"],
      a: 0,
      why: "A split-tunnel VPN sends only corporate-bound traffic through the encrypted tunnel and routes general internet traffic locally."
    },
    {
      d: "3.0", obj: "3.2",
      q: "Which IPsec protocol encrypts the packet payload to provide confidentiality, in addition to integrity and authentication?",
      o: ["ESP (Encapsulating Security Payload)", "AH (Authentication Header)", "IKEv1", "GRE"],
      a: 0,
      why: "ESP provides confidentiality (encryption) plus integrity and authentication, whereas AH provides integrity and authentication only."
    },
    {
      d: "3.0", obj: "3.2",
      q: "When connecting two branch office firewalls over the public internet using IPsec, which IPsec mode encrypts the entire original IP packet including its original header?",
      o: ["Tunnel mode", "Transport mode", "Aggressive mode", "Promiscuous mode"],
      a: 0,
      why: "Tunnel mode encapsulates and encrypts the entire original IP packet inside a new IP header, making it standard for site-to-site VPNs."
    },
    {
      d: "3.0", obj: "3.2",
      q: "A company wants to protect its public e-commerce API from SQL injection, XSS, and automated bot scraping at Layer 7. Which security appliance is specifically built for this?",
      o: ["Web Application Firewall (WAF)", "Stateless packet filter", "Layer 2 switch", "Network TAP"],
      a: 0,
      why: "A WAF inspects HTTP/HTTPS traffic at Layer 7 to block web attacks like SQLi, XSS, and malicious bots."
    },
    {
      d: "3.0", obj: "3.2",
      q: "A modern security architecture combines SD-WAN networking with cloud-delivered security services such as SWG, CASB, FWaaS, and Zero Trust Network Access. What is this architecture called?",
      o: ["SASE (Secure Access Service Edge)", "NAC (Network Access Control)", "RAID (Redundant Array of Independent Disks)", "PKI (Public Key Infrastructure)"],
      a: 0,
      why: "SASE converges wide-area networking (SD-WAN) and cloud-native security services at the network edge."
    },
    {
      d: "3.0", obj: "3.3",
      q: "A payment processor replaces raw 16-digit credit card numbers in its analytics database with randomly generated non-sensitive values mapped inside a separate secure vault. What data protection technique is this?",
      o: ["Tokenization", "Hashing", "Data masking", "Obfuscation"],
      a: 0,
      why: "Tokenization substitutes sensitive data with meaningless tokens that have no mathematical relationship to the original value, using a vault for lookup."
    },
    {
      d: "3.0", obj: "3.3",
      q: "A support portal displays a customer's Social Security number as XXX-XX-4821 so agents can verify the last four digits without seeing the full number. Which technique is used?",
      o: ["Data masking", "Symmetric encryption", "Digital signing", "Tokenization"],
      a: 0,
      why: "Data masking hides part or all of a sensitive value in the UI or non-production environments while preserving its format."
    },
    {
      d: "3.0", obj: "3.3",
      q: "A European cloud customer must store all personal records of German citizens exclusively on servers located inside Germany to satisfy local law. What concept does this illustrate?",
      o: ["Data sovereignty", "Data retention", "Data minimization", "Data classification"],
      a: 0,
      why: "Data sovereignty requires that data be governed by the laws and residency rules of the country where it is collected or stored."
    },
    {
      d: "3.0", obj: "3.3",
      q: "Which state of data is protected by TLS 1.3 and IPsec VPNs?",
      o: ["Data in transit", "Data at rest", "Data in use", "Data in archive"],
      a: 0,
      why: "TLS and IPsec encrypt data in transit as it moves across networks."
    },
    {
      d: "3.0", obj: "3.4",
      q: "A company requires a disaster recovery site that already has power, cooling, racks, and up-to-date replicated data so failover takes only minutes. What type of recovery site is this?",
      o: ["Hot site", "Warm site", "Cold site", "Mobile site"],
      a: 0,
      why: "A hot site is a fully equipped duplicate environment with live or near-real-time replicated data for rapid failover."
    },
    {
      d: "3.0", obj: "3.4",
      q: "A backup strategy runs a full backup every Sunday, and on Monday through Saturday backs up only the files that changed since the previous day's backup. What backup type runs on Monday through Saturday?",
      o: ["Incremental", "Differential", "Snapshot", "Mirror"],
      a: 0,
      why: "Incremental backups capture only changes since the last backup of any type, making daily backups fast but requiring the full backup plus every incremental set to restore."
    },
    {
      d: "3.0", obj: "3.4",
      q: "A backup strategy runs a full backup on Sunday and every weekday copies all files changed since Sunday's full backup. Restoring on Thursday requires only Sunday's full backup plus Wednesday's backup. What type is this?",
      o: ["Differential", "Incremental", "Copy-on-write", "Synthetic"],
      a: 0,
      why: "Differential backups copy all changes since the last full backup, so restoration only needs the last full backup and the most recent differential."
    },
    {
      d: "3.0", obj: "3.4",
      q: "A server uses a disk array that stripes data with distributed parity across four drives and can survive the failure of any single drive without data loss. Which RAID level is configured?",
      o: ["RAID 5", "RAID 0", "RAID 1", "RAID 10"],
      a: 0,
      why: "RAID 5 stripes data and distributed parity across at least 3 disks, tolerating one single-disk failure."
    },
    {
      d: "3.0", obj: "3.4",
      q: "A data center uses an Uninterruptible Power Supply (UPS) paired with a diesel generator. What is the specific role of the UPS during a utility power outage?",
      o: ["Provide immediate battery power to bridge the gap until the generator starts", "Supply multi-day power without needing fuel", "Filter SQL injection from incoming packets", "Cool the server racks during HVAC failure"],
      a: 0,
      why: "A UPS delivers instant short-term battery power so servers stay online while backup generators spin up or during a graceful shutdown."
    },
    {
      d: "3.0", obj: "3.4",
      q: "To protect backups from ransomware that encrypts mapped network shares, a team stores one weekly copy on write-once cloud object storage with a 30-day retention lock. What backup principle is this?",
      o: ["Immutable / WORM backup", "Hot-site clustering", "RAID mirroring", "Active-active load balancing"],
      a: 0,
      why: "Immutable (Write Once, Read Many) backups cannot be altered or deleted during their retention lock, even if an attacker compromises admin credentials."
    },

    /* ===================== DOMAIN 4.0: SECURITY OPERATIONS (42) ===================== */
    {
      d: "4.0", obj: "4.1",
      q: "A security team applies CIS Benchmarks to all newly provisioned Ubuntu servers before joining them to production. What is the goal of using these benchmarks?",
      o: ["Establish a consistent, hardened security baseline", "Replace the need for network firewalls", "Generate SSL certificates automatically", "Perform dynamic application penetration testing"],
      a: 0,
      why: "CIS Benchmarks and DISA STIGs provide standardized secure configuration baselines to harden operating systems and applications."
    },
    {
      d: "4.0", obj: "4.1",
      q: "A company configures its Wi-Fi network to use WPA3-Personal. Which handshake protocol replaces WPA2's four-way PSK handshake to defeat offline dictionary attacks?",
      o: ["SAE (Simultaneous Authentication of Equals)", "TKIP", "WEP", "PAP"],
      a: 0,
      why: "WPA3 uses SAE (Dragonfly handshake), which provides forward secrecy and stops attackers from capturing a handshake to crack offline."
    },
    {
      d: "4.0", obj: "4.1",
      q: "A company enforces 802.1X NAC on office Ethernet ports. When an unpatched contractor laptop plugs in, it is automatically placed into a restricted remediation subnet instead of the corporate LAN. What feature is this?",
      o: ["Dynamic VLAN assignment / quarantine", "Port forwarding", "Split tunneling", "MAC cloning"],
      a: 0,
      why: "NAC posture assessment can dynamically assign non-compliant endpoints to a quarantine VLAN until they pass health checks."
    },
    {
      d: "4.0", obj: "4.1",
      q: "An enterprise issues company-owned smartphones to employees and allows limited personal use while retaining full MDM control over the corporate container. Which mobile deployment model is this?",
      o: ["COPE (Corporate-Owned, Personally Enabled)", "BYOD (Bring Your Own Device)", "COBO (Corporate-Owned, Business Only)", "VDI (Virtual Desktop Infrastructure)"],
      a: 0,
      why: "COPE devices are owned and managed by the company while permitting approved personal use."
    },
    {
      d: "4.0", obj: "4.1",
      q: "An employee leaves the company while using their personal phone under a BYOD policy. Which MDM action removes company email and files without deleting the employee's personal photos?",
      o: ["Selective wipe (containerization)", "Full factory wipe", "Geofencing", "Screen lock reset"],
      a: 0,
      why: "Containerization isolates corporate data so IT can execute a selective wipe of only work data without touching personal content."
    },
    {
      d: "4.0", obj: "4.1",
      q: "Which email authentication record lets a domain owner publish a policy telling receiving mail servers to reject or quarantine emails that fail SPF and DKIM checks?",
      o: ["DMARC", "MX", "PTR", "CNAME"],
      a: 0,
      why: "DMARC builds on SPF and DKIM to specify how receivers should handle unauthenticated mail (none, quarantine, or reject) and where to send reports."
    },
    {
      d: "4.0", obj: "4.1",
      q: "Which email security mechanism adds a cryptographic digital signature to outgoing email headers so receiving servers can verify the message was not altered in transit?",
      o: ["DKIM", "SPF", "STARTTLS", "IMAP"],
      a: 0,
      why: "DomainKeys Identified Mail (DKIM) signs outgoing messages with the sender domain's private key; receivers verify it using the public key in DNS."
    },
    {
      d: "4.0", obj: "4.1",
      q: "Which protocol adds cryptographic signatures to DNS records so resolvers can detect forged or poisoned DNS responses?",
      o: ["DNSSEC", "DHCP snooping", "LDAPS", "SFTP"],
      a: 0,
      why: "DNSSEC signs DNS zone records cryptographically to ensure response authenticity and integrity."
    },
    {
      d: "4.0", obj: "4.1",
      q: "An organization wants to prevent employees from downloading malware from malicious websites and block access to unapproved web categories. Which gateway control is designed for outbound web traffic?",
      o: ["Secure Web Gateway (SWG)", "Web Application Firewall (WAF)", "Honeypot", "Load balancer"],
      a: 0,
      why: "A Secure Web Gateway (SWG) filters outbound user web traffic, providing URL filtering, TLS inspection, and malware scanning."
    },
    {
      d: "4.0", obj: "4.1",
      q: "A security team configures a rule on a file server that alerts whenever the cryptographic hash of /etc/passwd or critical system binaries changes unexpectedly. What tool provides this?",
      o: ["File Integrity Monitoring (FIM)", "Data Loss Prevention (DLP)", "Network IDS", "Vulnerability scanner"],
      a: 0,
      why: "File Integrity Monitoring (FIM) tracks baseline hashes of critical files and alerts on unauthorized modifications."
    },
    {
      d: "4.0", obj: "4.2",
      q: "A company is retiring old magnetic hard drives that stored classified data and wants to erase them instantly by disrupting the magnetic field before physical destruction. Which sanitization method is this?",
      o: ["Degaussing", "Zero-fill formatting", "Cryptographic erasure", "Defragmenting"],
      a: 0,
      why: "Degaussing uses a strong magnetic field to destroy data on magnetic media (HDDs and tapes), though it does not work on SSDs."
    },
    {
      d: "4.0", obj: "4.2",
      q: "Why is degaussing ineffective for sanitizing Solid-State Drives (SSDs)?",
      o: ["SSDs store data in flash memory cells rather than magnetic platters", "SSDs are too small to fit inside a degausser", "Degaussing only erases the boot partition on SSDs", "SSDs automatically restore data from the TPM"],
      a: 0,
      why: "SSDs use NAND flash memory, not magnetic media, so magnetic fields do not erase them; use cryptographic erasure or physical shredding instead."
    },
    {
      d: "4.0", obj: "4.3",
      q: "A vulnerability scanner reports a critical flaw on a web server, but manual verification confirms the server is actually running a patched version and is not vulnerable. What is this result called?",
      o: ["False positive", "False negative", "True positive", "True negative"],
      a: 0,
      why: "A false positive occurs when a tool reports a vulnerability or threat that does not actually exist."
    },
    {
      d: "4.0", obj: "4.3",
      q: "An analyst runs a vulnerability scan without logging into the target servers and misses several missing OS patches that only show up locally. What type of scan should be run for higher accuracy?",
      o: ["Credentialed scan", "Passive scan", "Black-box port scan", "Banner grab"],
      a: 0,
      why: "A credentialed scan authenticates to target hosts to inspect installed packages, patch levels, and local configurations accurately."
    },
    {
      d: "4.0", obj: "4.3",
      q: "Two servers share the same CVSS 8.8 vulnerability. Server A is internet-facing and holds customer PII; Server B is an isolated test box with dummy data. Which factor determines that Server A must be patched first?",
      o: ["Asset criticality and exposure", "Alphabetical hostname order", "CVE publication year", "Server uptime"],
      a: 0,
      why: "Vulnerability prioritization combines technical severity (CVSS) with business context such as internet exposure and asset criticality."
    },
    {
      d: "4.0", obj: "4.3",
      q: "A development team runs an automated tool that inspects source code for insecure functions before the application is ever compiled or executed. What testing method is this?",
      o: ["SAST (Static Application Security Testing)", "DAST (Dynamic Application Security Testing)", "Fuzzing", "Penetration testing"],
      a: 0,
      why: "SAST analyzes source code at rest (white-box) without running the application, catching flaws early in the SDLC."
    },
    {
      d: "4.0", obj: "4.3",
      q: "A QA engineer feeds thousands of malformed, unexpected, and random inputs into a running API parser to see if any input triggers a crash or memory corruption. What technique is this?",
      o: ["Fuzzing", "SAST", "Code signing", "Regression testing"],
      a: 0,
      why: "Fuzzing sends randomized or malformed data into a running program to uncover crashes, hangs, and input-handling bugs."
    },
    {
      d: "4.0", obj: "4.3",
      q: "A security team wants to automatically share structured threat indicators (IPs, hashes, TTPs) with an industry ISAC using standardized formats and transport protocols. Which pair is designed for this?",
      o: ["STIX and TAXII", "SAML and OAuth", "SPF and DKIM", "SNMP and Syslog"],
      a: 0,
      why: "STIX defines the structured format for cyber threat intelligence, and TAXII is the transport protocol used to exchange STIX feeds."
    },
    {
      d: "4.0", obj: "4.4",
      q: "A SOC team collects logs from firewalls, domain controllers, endpoints, and cloud APIs into one central platform that correlates events and triggers alerts on suspicious patterns. What platform is this?",
      o: ["SIEM", "SOAR", "DLP", "PAM"],
      a: 0,
      why: "A Security Information and Event Management (SIEM) system aggregates, normalizes, and correlates logs from across the environment to detect threats."
    },
    {
      d: "4.0", obj: "4.4",
      q: "After a SIEM detects a confirmed phishing email, an automated playbook extracts the sender IP, blocks it at the firewall, purges the email from all mailboxes, and opens a ticket. What technology executes this playbook?",
      o: ["SOAR", "FIM", "NAC", "CASB"],
      a: 0,
      why: "Security Orchestration, Automation, and Response (SOAR) connects security tools and runs automated playbooks to speed up incident response."
    },
    {
      d: "4.0", obj: "4.4",
      q: "An analyst reviews NetFlow records from a core router. What information can the analyst see in NetFlow data?",
      o: ["Source/destination IPs, ports, protocol, and byte counts (metadata)", "Full decrypted HTTPS payloads", "User keystrokes on endpoints", "Local Windows registry modifications"],
      a: 0,
      why: "NetFlow captures network traffic metadata (who talked to whom, on which port, and how much data) without storing packet payloads."
    },
    {
      d: "4.0", obj: "4.4",
      q: "While reviewing web server access logs, an analyst sees thousands of requests returning HTTP status code 403 for /admin/. What does status code 403 mean?",
      o: ["Forbidden (the server understood the request but refused to authorize it)", "Not Found (the resource does not exist)", "Bad Gateway (an upstream server failed)", "OK (the request succeeded)"],
      a: 0,
      why: "HTTP 403 Forbidden indicates the server refused access to the requested resource due to insufficient permissions."
    },
    {
      d: "4.0", obj: "4.4",
      q: "A SOC deploys an endpoint agent that continuously records process trees, parent-child launches, and network connections so analysts can isolate an infected host with one click. What tool is this?",
      o: ["EDR (Endpoint Detection and Response)", "SNMP manager", "DHCP server", "Vulnerability scanner"],
      a: 0,
      why: "EDR provides deep endpoint telemetry, behavioral threat detection, and remote containment actions like host isolation."
    },
    {
      d: "4.0", obj: "4.4",
      q: "An organization deploys an analytics tool that builds a baseline of each employee's normal login hours and file access volume, then alerts when an account downloads 50 GB at 3:00 AM. What capability is this?",
      o: ["UEBA (User and Entity Behavior Analytics)", "Signature-based antivirus", "Static code analysis", "Packet filtering"],
      a: 0,
      why: "UEBA uses behavioral baselines and anomaly detection to spot compromised accounts or insider threats."
    },
    {
      d: "4.0", obj: "4.5",
      q: "A user logs in using a smart card and a 6-digit PIN. Which two authentication factor categories are being combined?",
      o: ["Something you have and something you know", "Something you are and something you know", "Somewhere you are and something you have", "Something you do and something you are"],
      a: 0,
      why: "A smart card is a possession factor (something you have) and a PIN is a knowledge factor (something you know)."
    },
    {
      d: "4.0", obj: "4.5",
      q: "When tuning a fingerprint scanner, raising the sensitivity makes it harder for impostors to get in (lower FAR) but causes more legitimate users to be rejected (higher FRR). What is the point where FAR and FRR are equal called?",
      o: ["Crossover Error Rate (CER)", "Mean Time to Repair (MTTR)", "Recovery Point Objective (RPO)", "Single Loss Expectancy (SLE)"],
      a: 0,
      why: "The Crossover Error Rate (CER), or Equal Error Rate, is where False Acceptance Rate equals False Rejection Rate; a lower CER indicates a more accurate biometric system."
    },
    {
      d: "4.0", obj: "4.5",
      q: "In a hospital, nurses automatically get access to patient charts based on their job title, while billing clerks only get access to invoicing records. Which access control model is this?",
      o: ["RBAC (Role-Based Access Control)", "MAC (Mandatory Access Control)", "DAC (Discretionary Access Control)", "Rule-based firewalling"],
      a: 0,
      why: "RBAC assigns permissions to job roles rather than individual users, simplifying administration as staff join or change roles."
    },
    {
      d: "4.0", obj: "4.5",
      q: "A cloud policy grants access to a payroll API only if the user's department is Finance, their device is managed, their location is in the US, and the time is between 8:00 AM and 6:00 PM. Which access control model is this?",
      o: ["ABAC (Attribute-Based Access Control)", "DAC (Discretionary Access Control)", "MAC (Mandatory Access Control)", "Implicit allow"],
      a: 0,
      why: "ABAC evaluates multiple dynamic attributes (user, resource, device, time, location) to make fine-grained access decisions."
    },
    {
      d: "4.0", obj: "4.5",
      q: "In a classified government network, the operating system enforces access strictly by comparing a user's clearance label against a file's classification label, and file creators cannot override it. Which model is this?",
      o: ["MAC (Mandatory Access Control)", "DAC (Discretionary Access Control)", "RBAC (Role-Based Access Control)", "SSO (Single Sign-On)"],
      a: 0,
      why: "Mandatory Access Control (MAC) enforces centrally managed security labels that individual owners cannot change."
    },
    {
      d: "4.0", obj: "4.5",
      q: "To reduce the blast radius of compromised admin accounts, a company uses a PAM vault that grants temporary elevated privileges for 2 hours only after a ticket is approved, then automatically revokes them. What concept is this?",
      o: ["Just-in-Time (JIT) access", "Implicit trust", "Shared generic accounts", "Discretionary sharing"],
      a: 0,
      why: "Just-in-Time (JIT) privileged access eliminates standing admin rights by granting time-bound elevation only when needed."
    },
    {
      d: "4.0", obj: "4.5",
      q: "Which enterprise authentication protocol uses a Key Distribution Center (KDC) and time-stamped Ticket-Granting Tickets (TGTs) for single sign-on inside Active Directory domains?",
      o: ["Kerberos", "RADIUS", "TACACS+", "LDAP"],
      a: 0,
      why: "Kerberos relies on a KDC and encrypted tickets (TGT and service tickets) to authenticate users without repeatedly sending passwords."
    },
    {
      d: "4.0", obj: "4.5",
      q: "An organization wants employees to sign in once to their corporate Identity Provider and access third-party cloud apps like Salesforce and Workday using XML-based assertions. Which protocol is standard for this?",
      o: ["SAML", "RADIUS", "SSH", "NTP"],
      a: 0,
      why: "Security Assertion Markup Language (SAML) exchanges XML-based authentication and authorization assertions between an IdP and Service Providers."
    },
    {
      d: "4.0", obj: "4.5",
      q: "A mobile fitness app asks for permission to post workout summaries to a user's social media account without ever seeing the user's social media password. Which framework enables this delegated authorization?",
      o: ["OAuth 2.0", "Kerberos", "PAP", "CHAP"],
      a: 0,
      why: "OAuth 2.0 provides scoped access tokens for delegated authorization so third-party apps never handle the user's password."
    },
    {
      d: "4.0", obj: "4.6",
      q: "During a ransomware outbreak, the incident response team disconnects infected workstations from the network to stop encryption from spreading to file shares. Which NIST incident response phase is this?",
      o: ["Containment", "Preparation", "Eradication", "Lessons learned"],
      a: 0,
      why: "Containment limits the scope and damage of an active incident, such as isolating affected hosts or disabling compromised accounts."
    },
    {
      d: "4.0", obj: "4.6",
      q: "After containing a breach, responders remove the attacker's scheduled tasks, delete malicious web shells, and patch the exploited server vulnerability. Which NIST incident response phase is this?",
      o: ["Eradication", "Detection and analysis", "Preparation", "Recovery"],
      a: 0,
      why: "Eradication removes the root cause and all attacker artifacts from the environment before bringing systems back into production."
    },
    {
      d: "4.0", obj: "4.6",
      q: "Two weeks after resolving a major outage, the security team, IT operations, and legal meet to discuss what worked, what slowed response down, and how to update playbooks. Which IR phase is this?",
      o: ["Lessons learned (Post-incident activity)", "Containment", "Eradication", "Preparation"],
      a: 0,
      why: "Lessons learned (post-incident activity) documents root causes and concrete improvements to strengthen future incident response."
    },
    {
      d: "4.0", obj: "4.6",
      q: "Executives and IR leads sit around a conference table and verbally walk through how they would respond to a hypothetical ransomware attack without touching live systems. What exercise is this?",
      o: ["Tabletop exercise", "Full-interruption test", "Red team engagement", "Fuzzing"],
      a: 0,
      why: "A tabletop exercise is a discussion-based walkthrough of an incident scenario to validate roles, communication, and decision-making."
    },
    {
      d: "4.0", obj: "4.6",
      q: "A forensic investigator arrives at a live compromised workstation and must preserve evidence following the order of volatility. Which data should be captured FIRST?",
      o: ["CPU registers, cache, and RAM", "Local hard drive contents", "Archived backup tapes", "Printed log sheets"],
      a: 0,
      why: "Order of volatility requires collecting the most volatile data first (CPU registers, cache, RAM, active network connections) before disk or archive media."
    },
    {
      d: "4.0", obj: "4.6",
      q: "When creating a forensic disk image of a suspect's hard drive, why does an investigator attach a hardware write blocker?",
      o: ["To prevent the forensic workstation from modifying timestamps or data on the original drive", "To speed up file compression during imaging", "To decrypt BitLocker volumes automatically", "To wipe free space after copying"],
      a: 0,
      why: "A write blocker ensures read-only access to the source drive so the original evidence remains completely unaltered and verifiable by hash."
    },
    {
      d: "4.0", obj: "4.6",
      q: "What document records every person who handled a piece of digital evidence, when they took custody, and where it was stored so it remains admissible in court?",
      o: ["Chain of custody", "Service Level Agreement", "Rules of Engagement", "Gap analysis"],
      a: 0,
      why: "Chain of custody logs every transfer, date, time, and custodian of evidence to prove it was not tampered with."
    },
    {
      d: "4.0", obj: "4.6",
      q: "Before an incident begins, legal counsel sends an order requiring IT to suspend automatic email deletion for specific executives involved in a pending lawsuit. What is this called?",
      o: ["Legal hold", "Right to be forgotten", "Data sanitization", "Chain of custody"],
      a: 0,
      why: "A legal hold preserves potentially relevant records and halts routine retention purges during litigation or investigations."
    },
    {
      d: "4.0", obj: "4.7",
      q: "An analyst finds an unknown binary on a workstation and executes it inside an isolated virtual environment to observe its registry changes and network callbacks safely. What is this environment called?",
      o: ["Sandbox", "DMZ", "Production cluster", "Jump box"],
      a: 0,
      why: "A sandbox safely executes suspicious files in an isolated environment to observe malicious behavior without risking production hosts."
    },

    /* ===================== DOMAIN 5.0: SECURITY PROGRAM MANAGEMENT AND OVERSIGHT (30) ===================== */
    {
      d: "5.0", obj: "5.1",
      q: "In a governance documentation hierarchy, which document provides step-by-step instructions that technicians follow to complete a specific task like onboarding a new user?",
      o: ["Procedure (SOP)", "Policy", "Guideline", "Regulation"],
      a: 0,
      why: "Procedures (SOPs) give detailed step-by-step instructions, policies state high-level management intent, standards set mandatory requirements, and guidelines are recommendations."
    },
    {
      d: "5.0", obj: "5.1",
      q: "Which governance document sets mandatory, measurable technical requirements (such as requiring AES-256 encryption and 14-character passwords) to support a high-level security policy?",
      o: ["Standard", "Guideline", "Playbook", "MOU"],
      a: 0,
      why: "Standards define specific, mandatory rules and technical controls needed to enforce a broader policy."
    },
    {
      d: "5.0", obj: "5.1",
      q: "An organization defines optional best-practice advice for developers writing secure code, allowing flexibility when justified. Which governance document type is this?",
      o: ["Guideline", "Policy", "Standard", "Statute"],
      a: 0,
      why: "Guidelines offer recommended best practices rather than mandatory rules."
    },
    {
      d: "5.0", obj: "5.1",
      q: "A company requires employees to sign a document explaining what they are and are not allowed to do on corporate laptops and networks. What policy is this?",
      o: ["Acceptable Use Policy (AUP)", "Change Management Policy", "Data Retention Policy", "Disaster Recovery Policy"],
      a: 0,
      why: "An Acceptable Use Policy (AUP) clearly defines permitted and prohibited use of company IT assets."
    },
    {
      d: "5.0", obj: "5.1",
      q: "In data governance, which role is typically a senior business leader who decides the classification level of a dataset and who is authorized to access it?",
      o: ["Data owner", "Data custodian", "Data processor", "SOC analyst"],
      a: 0,
      why: "The data owner holds business accountability for classifying data and approving access; the custodian implements the technical controls."
    },
    {
      d: "5.0", obj: "5.1",
      q: "Which data governance role is responsible for the day-to-day technical tasks of backing up databases, patching servers, and applying access permissions approved by the business?",
      o: ["Data custodian", "Data owner", "Data controller", "Chief Privacy Officer"],
      a: 0,
      why: "The data custodian (typically IT or security operations) handles daily technical storage, backups, and security enforcement."
    },
    {
      d: "5.0", obj: "5.1",
      q: "Under GDPR, a hospital decides why and how patient personal data is collected, while a third-party cloud payroll vendor only processes data on the hospital's instructions. What is the third-party vendor's role?",
      o: ["Data processor", "Data controller", "Data owner", "Data subject"],
      a: 0,
      why: "Under GDPR, the data controller determines the purposes and means of processing, while the data processor handles data on the controller's behalf."
    },
    {
      d: "5.0", obj: "5.2",
      q: "A server is valued at $200,000. A flood would destroy 40% of its value, and floods are expected to happen once every 4 years (ARO = 0.25). What is the Annualized Loss Expectancy (ALE)?",
      o: ["$20,000", "$80,000", "$50,000", "$200,000"],
      a: 0,
      why: "SLE = AV x EF = $200,000 x 0.40 = $80,000. ALE = SLE x ARO = $80,000 x 0.25 = $20,000."
    },
    {
      d: "5.0", obj: "5.2",
      q: "An e-commerce company buys a $5 million cybersecurity insurance policy to help cover breach notification and legal costs if a ransomware attack occurs. Which risk response strategy is this?",
      o: ["Risk transference", "Risk avoidance", "Risk mitigation", "Risk acceptance"],
      a: 0,
      why: "Cyber insurance shifts part of the financial impact of a risk to a third party (risk transference)."
    },
    {
      d: "5.0", obj: "5.2",
      q: "After reviewing a risk assessment, leadership decides to shut down an outdated legacy portal completely rather than spend money trying to secure it. Which risk response strategy is this?",
      o: ["Risk avoidance", "Risk transference", "Risk acceptance", "Risk mitigation"],
      a: 0,
      why: "Risk avoidance eliminates the risk entirely by stopping the risky activity or decommissioning the system."
    },
    {
      d: "5.0", obj: "5.2",
      q: "A small company determines that the cost of mitigating a very low-impact risk exceeds the potential loss, so leadership formally documents and signs off on living with the risk. Which strategy is this?",
      o: ["Risk acceptance", "Risk avoidance", "Risk transference", "Risk mitigation"],
      a: 0,
      why: "Risk acceptance acknowledges a risk and chooses not to spend additional resources reducing it when the cost outweighs the benefit."
    },
    {
      d: "5.0", obj: "5.2",
      q: "What is the name of the risk that remains even after security controls have been implemented?",
      o: ["Residual risk", "Inherent risk", "Risk appetite", "Control risk"],
      a: 0,
      why: "Inherent risk exists before controls; residual risk is what remains after controls are applied."
    },
    {
      d: "5.0", obj: "5.2",
      q: "During a Business Impact Analysis (BIA), leadership states that the billing system can afford to lose at most 15 minutes of transaction data during an outage. Which metric is this?",
      o: ["RPO (Recovery Point Objective)", "RTO (Recovery Time Objective)", "MTTR (Mean Time to Repair)", "MTBF (Mean Time Between Failures)"],
      a: 0,
      why: "Recovery Point Objective (RPO) defines the maximum tolerable amount of data loss measured in time, which drives backup and replication frequency."
    },
    {
      d: "5.0", obj: "5.2",
      q: "A Business Impact Analysis specifies that a customer-facing order portal must be restored and operational within 4 hours of a major outage. Which metric does this describe?",
      o: ["RTO (Recovery Time Objective)", "RPO (Recovery Point Objective)", "MTTF (Mean Time to Failure)", "ALE (Annualized Loss Expectancy)"],
      a: 0,
      why: "Recovery Time Objective (RTO) is the target maximum time allowed to restore a system or service after a disruption."
    },
    {
      d: "5.0", obj: "5.2",
      q: "Which BIA metric represents the average time a repairable hardware component operates reliably before breaking down again?",
      o: ["MTBF (Mean Time Between Failures)", "MTTR (Mean Time to Repair)", "RPO (Recovery Point Objective)", "MTTF (Mean Time to Failure)"],
      a: 0,
      why: "MTBF measures average operating time between failures for repairable systems; MTTF is used for non-repairable components."
    },
    {
      d: "5.0", obj: "5.2",
      q: "A security team maintains a central log tracking every identified risk, its likelihood, impact, assigned owner, and mitigation status. What is this document called?",
      o: ["Risk register", "Asset inventory", "Runbook", "Statement of Work"],
      a: 0,
      why: "A risk register documents all identified risks, their ratings, owners, and treatment plans in one living record."
    },
    {
      d: "5.0", obj: "5.3",
      q: "Before signing a contract with a cloud payroll vendor, a company asks the vendor to complete a security questionnaire and provide a recent independent audit report. Which activity is this?",
      o: ["Vendor due diligence / risk assessment", "Penetration testing", "Tabletop exercise", "Chain of custody"],
      a: 0,
      why: "Vendor due diligence evaluates a third party's security posture and controls before granting them access to corporate data."
    },
    {
      d: "5.0", obj: "5.3",
      q: "A cloud provider guarantees 99.95% monthly uptime and commits to responding to severity-1 incidents within 15 minutes, with financial credits if missed. Which agreement defines these measurable targets?",
      o: ["SLA (Service Level Agreement)", "NDA (Non-Disclosure Agreement)", "MOU (Memorandum of Understanding)", "BPA (Business Partnership Agreement)"],
      a: 0,
      why: "A Service Level Agreement (SLA) specifies binding, measurable performance and availability metrics along with remedies."
    },
    {
      d: "5.0", obj: "5.3",
      q: "Two partner companies are connecting their networks for a joint project and sign a document defining the exact technical security requirements, ports, and responsibilities for the shared link. Which agreement is this?",
      o: ["ISA (Interconnection Security Agreement)", "NDA (Non-Disclosure Agreement)", "AUP (Acceptable Use Policy)", "EULA (End-User License Agreement)"],
      a: 0,
      why: "An Interconnection Security Agreement (ISA) details the technical and security controls required when two organizations connect their IT systems."
    },
    {
      d: "5.0", obj: "5.3",
      q: "Before hiring a third-party firm to perform a penetration test, both sides sign a document specifying in-scope IP ranges, allowed testing hours, and emergency contacts. What is this document?",
      o: ["Rules of Engagement (RoE)", "Service Level Agreement (SLA)", "Memorandum of Understanding (MOU)", "Business Impact Analysis (BIA)"],
      a: 0,
      why: "Rules of Engagement (RoE) define the authorized scope, methods, timing, and boundaries for a security assessment."
    },
    {
      d: "5.0", obj: "5.3",
      q: "A vendor asks a client to sign an agreement ensuring that proprietary architecture diagrams shared during a bid cannot be disclosed to competitors. Which agreement applies?",
      o: ["NDA (Non-Disclosure Agreement)", "SLA (Service Level Agreement)", "ISA (Interconnection Security Agreement)", "SOW (Statement of Work)"],
      a: 0,
      why: "A Non-Disclosure Agreement (NDA) legally protects confidential information shared between parties."
    },
    {
      d: "5.0", obj: "5.4",
      q: "A company operating in the European Union discovers a personal data breach affecting customer records. Under GDPR, within what timeframe must the company notify the supervisory authority?",
      o: ["72 hours", "30 days", "14 days", "24 hours"],
      a: 0,
      why: "GDPR requires organizations to notify the relevant supervisory authority within 72 hours of becoming aware of a personal data breach."
    },
    {
      d: "5.0", obj: "5.4",
      q: "A retail store accepts, processes, and transmits customer credit card numbers. Which industry compliance standard must it follow?",
      o: ["PCI DSS", "HIPAA", "FERPA", "FISMA"],
      a: 0,
      why: "Payment Card Industry Data Security Standard (PCI DSS) governs organizations that store, process, or transmit cardholder data."
    },
    {
      d: "5.0", obj: "5.4",
      q: "A US healthcare clinic stores electronic medical records and shares patient billing details with insurers. Which federal law mandates safeguards for this Protected Health Information (PHI)?",
      o: ["HIPAA", "GLBA", "SOX", "COPPA"],
      a: 0,
      why: "HIPAA sets privacy and security requirements for protecting Protected Health Information (PHI) in the United States."
    },
    {
      d: "5.0", obj: "5.4",
      q: "A prospective enterprise customer wants proof that a SaaS vendor's security controls operated effectively over the past 12 months, not just at a single point in time. Which audit report should they request?",
      o: ["SOC 2 Type II", "SOC 2 Type I", "SOC 3", "Internal self-assessment"],
      a: 0,
      why: "SOC 2 Type II evaluates the operating effectiveness of controls over a period of time (such as 6 to 12 months), whereas Type I only checks design at a single point in time."
    },
    {
      d: "5.0", obj: "5.4",
      q: "A company wants to publish a high-level summary of its Trust Services Criteria audit on its public website without exposing sensitive internal control details. Which report is meant for public sharing?",
      o: ["SOC 3", "SOC 2 Type II", "SOC 1 Type I", "Full penetration test report"],
      a: 0,
      why: "SOC 3 is a general-use summary report intended for public distribution, whereas SOC 2 reports are restricted under NDA."
    },
    {
      d: "5.0", obj: "5.4",
      q: "Which international standard provides requirements for establishing, implementing, maintaining, and continually improving an Information Security Management System (ISMS)?",
      o: ["ISO/IEC 27001", "PCI DSS", "COBIT", "GDPR"],
      a: 0,
      why: "ISO/IEC 27001 is the international standard for building and certifying an Information Security Management System (ISMS)."
    },
    {
      d: "5.0", obj: "5.5",
      q: "A security team hires an external penetration tester who is given zero internal network diagrams, credentials, or source code to simulate an outside attacker. What testing scope is this?",
      o: ["Unknown environment (black-box)", "Known environment (white-box)", "Partially known environment (gray-box)", "Passive compliance audit"],
      a: 0,
      why: "An unknown-environment (black-box) test gives the tester no prior internal knowledge, mimicking an external threat actor."
    },
    {
      d: "5.0", obj: "5.6",
      q: "A company runs monthly simulated phishing campaigns and automatically enrolls employees who click simulated links into a short refresher module. What is the main metric used to track program improvement?",
      o: ["Phishing click rate and reporting rate over time", "Number of firewall rules deleted", "Server CPU utilization", "Average password hash length"],
      a: 0,
      why: "Tracking both declining click rates and rising phishing-report rates directly measures whether security awareness training is changing behavior."
    },
    {
      d: "5.0", obj: "5.6",
      q: "A company posts signs reminding staff to lock their screens when stepping away and clear sensitive papers off desks before leaving for the day. What policy does this reinforce?",
      o: ["Clean desk policy", "Acceptable use policy", "BYOD policy", "Data retention policy"],
      a: 0,
      why: "A clean desk policy prevents casual visual exposure or theft of printed documents, sticky notes, and unlocked workstations."
    }
  ]
};
