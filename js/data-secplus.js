/* ===== Security+ (SY0-701) ===== */
"use strict";
SEC_LEVELS.push({
  "id": "secplus",
  "num": 4,
  "name": "Security+",
  "tag": "SY0-701",
  "modules": [
    {
      "id": "sec-concepts",
      "title": "Security Concepts",
      "code": "SC1",
      "skill": "Master Security+ fundamentals: CIA vs DAD, gap analysis, control types, and security team roles.",
      "blurb": "CompTIA Security+ (SY0-701) Domain 1: security concepts, control categories, and governance roles.",
      "tags": "cia dad nist csf gap analysis controls defense in depth roles soc devsecops",
      "subs": [
        {
          "id": "sc-cia",
          "title": "CIA, DAD & the NIST CSF",
          "mins": 15,
          "tag": "SY0-701 1.1-1.2",
          "intro": "<p>Security+ starts with two mirror triads: <strong>CIA</strong> is what defenders protect (Confidentiality, Integrity, Availability), and <strong>DAD</strong> is what attackers cause (Disclosure, Alteration, Destruction). The <strong>NIST Cybersecurity Framework (CSF)</strong> organizes all security work into six clear functions: Govern, Identify, Protect, Detect, Respond, and Recover.</p>",
          "explain": "<div class=\"explain\"><h4>CIA vs. DAD</h4><ul><li><strong>Confidentiality vs. Disclosure</strong>: keep secrets private (encryption, access controls) vs. unauthorized leaks.</li><li><strong>Integrity vs. Alteration</strong>: keep data accurate (hashes, digital signatures) vs. tampering or corruption.</li><li><strong>Availability vs. Destruction</strong>: keep systems reachable (backups, redundancy, DDoS defense) vs. outages.</li></ul><h4>NIST CSF 2.0 core functions</h4><p>NIST CSF gives organizations a shared roadmap: <strong>Govern</strong> (strategy and policy), <strong>Identify</strong> (know your assets and risks), <strong>Protect</strong> (safeguards like MFA and patching), <strong>Detect</strong> (monitoring and alerts), <strong>Respond</strong> (contain incidents), and <strong>Recover</strong> (restore normal operations).</p><h4>Exam tips</h4><ul><li><strong>Non-repudiation</strong> proves who performed an action (using digital signatures and audit logs) so they cannot deny it later.</li><li>Always pair CIA goals with concrete controls: encryption -> C, hashing -> I, redundancy -> A.</li></ul><h4>Zero Trust architecture planes</h4><ul><li><strong>Control Plane</strong>: includes the <strong>Policy Engine (PE)</strong> (decides allow or deny using policy and trust signals) and <strong>Policy Administrator (PA)</strong> (establishes or shuts down the session).</li><li><strong>Data Plane</strong>: the <strong>Policy Enforcement Point (PEP)</strong> sits in the traffic path to enforce the allow/deny decision for every request.</li></ul></div>",
          "simple": {
            "title": "CIA triad",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">confidentiality</text><rect x=\"270\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">integrity</text><rect x=\"500\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">availability</text></svg>"
          },
          "artifact": {
            "caption": "Control mapping: CIA goals vs DAD attack outcomes",
            "type": "table",
            "body": "GOAL          ACHIEVED WITH                  ATTACKER AIM     DELIVERED BY\n------------- ------------------------------ ---------------- ---------------------------\nConfident.    encryption, 2FA, biometrics     Disclosure       trojans, brute force, theft\nIntegrity     hashing, checksums, signatures  Alteration       malware, SQL injection\nAvailability  redundancy, DoS protection      Denial           DoS/DDoS, ransomware\n<span class=\"hl\">Non-repud.    digital signature (hash+key)    Repudiation      forged or unsigned actions</span>\n\nSCENARIO SNAPSHOT\nimpact of event      -> integrity + availability\n<span class=\"err\">ransom note on share -> availability (DAD: denial)</span>\n<span class=\"err\">leaked employee PII  -> confidentiality (DAD: disclosure)</span>",
            "notes": "<p><span class=\"an\">Read</span>Each CIA goal pairs with one DAD outcome and a distinct toolset: hashing answers alteration, encryption answers disclosure, redundancy answers denial. The scenario snapshots show how exam sentences translate directly into triad elements.</p>"
          },
          "diagram": {
            "title": "CIA defended, DAD attacked",
            "svg": "<svg viewBox=\"0 0 720 170\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"20\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"130\" y=\"48\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">defender: CIA</text><rect x=\"490\" y=\"20\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"590\" y=\"48\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">attacker: DAD</text><line x1=\"230\" y1=\"43\" x2=\"480\" y2=\"43\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"486,43 476,38 476,48\" fill=\"hsl(217 28% 55%)\"/><line x1=\"480\" y1=\"60\" x2=\"230\" y2=\"60\" stroke=\"hsl(142 76% 36%)\"/><polygon points=\"236,60 226,55 226,65\" fill=\"hsl(142 76% 36%)\"/><rect x=\"30\" y=\"100\" width=\"660\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"128\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">controls: encrypt | hash | replicate | sign</text></svg>"
          },
          "recall": "CIA (Confidentiality, Integrity, Availability) is the defender goal; DAD (Disclosure, Alteration, Destruction) is the attack outcome. NIST CSF organizes work into Govern, Identify, Protect, Detect, Respond, Recover.",
          "quiz": [
            {
              "q": "Ransomware encrypts a department file share and a note demands payment. Which elements of the CIA triad are MOST directly affected?",
              "o": [
                "Confidentiality and integrity, because files were read and modified",
                "Availability primarily, with confidentiality at risk if data was exfiltrated first",
                "Integrity only, because the files were altered by encryption",
                "Availability only, because ransomware never involves data theft"
              ],
              "a": 1,
              "why": "Ransomware denies access to data, hitting availability; modern campaigns usually exfiltrate first, putting confidentiality at risk too.",
              "d": {
                "0": "The stem never shows files being read or modified before the note; assuming exfiltration and alteration without timeline evidence is the trap, which is exactly why option B hedges with at-risk rather than confirmed.",
                "2": "Encryption-by-ransomware is not the tampering the integrity element targets; the exam wants the business impact, not the byte-level change a malicious process made.",
                "3": "Never involves data theft is an absolute the exam punishes; double-extortion campaigns exfiltrate first routinely, and the hedged answer survives precisely because of that."
              }
            },
            {
              "q": "In the artifact's scenario snapshot, a leaked employee PII file maps to which DAD outcome?",
              "o": [
                "Denial, because users lost access to the record",
                "Alteration, because the file changed hands",
                "Disclosure, because unauthorized parties accessed confidential data",
                "Destruction, because the original was deleted"
              ],
              "a": 2,
              "why": "The artifact maps leaked PII to confidentiality under DAD disclosure: data reached parties without the right permit.",
              "d": {
                "0": "Denial is the DAD mirror of availability: you losing access to the record is a different event than unauthorized parties reading it.",
                "1": "Changed hands is not alteration. Alteration means content was modified, and the scenario says only that the file leaked.",
                "3": "Destruction is not a DAD member; the triad is disclosure, alteration and denial, and inventing a fourth member is the giveaway."
              }
            },
            {
              "q": "A manager wants proof that a supplier cannot deny sending a purchase order. Which capability satisfies this?",
              "o": [
                "AES-256 encryption of the message body",
                "A digital signature created with the sender's private key and verified with the public key",
                "A SHA-256 checksum published on the supplier's website",
                "Transport encryption using TLS 1.3"
              ],
              "a": 1,
              "why": "Only a private-key signature gives non-repudiation; encryption protects confidentiality and a bare checksum proves integrity but not origin.",
              "d": {
                "0": "AES protects confidentiality; anyone holding the key, including the supplier, could have produced the ciphertext, so it proves nothing about origin.",
                "2": "A published checksum proves the file matches the hash, but anyone can compute a hash; it binds content, not signer.",
                "3": "TLS authenticates the transport session and evaporates when the connection closes; it leaves no artifact the supplier cannot later deny."
              }
            },
            {
              "q": "An encrypted laptop is stolen from a salesperson's car. The drive was encrypted with a key sealed in the laptop's TPM, and the data last replicated to the cloud six hours earlier. Beyond confidentiality, which distinction from the earlier foundations material settles the availability question?",
              "o": [
                "Availability was fully protected because cloud replication existed",
                "Availability was partially protected: the six-hour-old replica bounds the loss but the laptop's current state was gone, so recovery-objective thinking, not encryption, answers the question",
                "Integrity was protected because encryption detects tampering",
                "Availability is irrelevant whenever encryption is present"
              ],
              "a": 1,
              "why": "Encryption answers confidentiality only. Whether availability survived depends on the recoverable copy and its age: the replica caps the loss the way a recovery point objective does, while encryption says nothing about freshness. The Parkerian point underneath: possession of the device was lost even though confidentiality held.",
              "d": {
                "0": "Replication existing is not the same as replication being current; a six-hour-old copy still loses everything written since, so full protection is the overclaim.",
                "2": "Encryption with an authenticated mode can detect tampering, but the scenario never suggests alteration, and theft exercises possession and confidentiality, not integrity.",
                "3": "Availability is never dismissed by encryption; a stolen encrypted laptop is precisely an availability event for its user, which is why the recovery objective answers it."
              }
            }
          ],
          "puzzle": {
            "q": "After a ransomware attack, an executive says only Availability was hit because files were just encrypted. The forensic lead points to 4.7 GB uploaded to an unknown IP hours earlier. Which second CIA pillar was breached?",
            "hint": "Modern ransomware steals data before locking it.",
            "answer": "Confidentiality (DAD: Disclosure). The 4.7 GB egress proves data exfiltration happened before encryption hit Availability. Always check outbound traffic during ransomware triage."
          },
          "analogy": {
            "model": "The CIA triad is a museum's protection plan: confidentiality is who holds a vault key, integrity is the wax seal proving nothing was swapped overnight, and availability is the doors being open during posted hours.",
            "breaks": "A museum can close the vault and still be a museum; a business cannot, which is why availability controls like backups and redundancy sit inside the triad rather than beside it. And unlike a wax seal, an integrity check must itself be verified by someone trusted, or a forged seal plus a forged verifier passes both."
          },
          "practice": {
            "worked": "Take the alert: file server unreachable, ransom note on the desktop, 4 GB sent to an unknown IP the day before. Interrogate it: data unreachable now, so availability is hit (denial). Bytes sent out yesterday, so confidentiality is hit (disclosure). Nothing indicates contents were changed, so integrity is untouched. Verdict: availability primary, confidentiality secondary. Narrate the same three questions for every triad scenario.",
            "step2": "Now: an intern edits the price column in the reporting database, but the nightly hash comparison passes. Which element failed, and why did the control miss it?",
            "step2sol": "Integrity: unauthorized alteration happened. The control missed it because the hash baseline was recomputed after the edit committed through a legitimate write path, or the comparison ran before the change landed. The signal: a passing integrity check is only as good as its baseline and timing, which is why the exam pairs hashes with digital signatures when origin matters.",
            "step3": "Half done: the same server now also sits down for two hours while users wait, and the SOC had been watching egress flows all week. Assign each of the three events (egress, price edit, outage) to one of the five NIST CSF functions and justify the two hardest calls.",
            "step3sol": "Egress caught by monitoring is Detect; the outage restoration is Recover; blocking the encryption attempt would have been Protect. The hard calls: the price edit is Identify if surfaced during a risk review, Respond if handled as a live incident. CSF mapping follows what the people were doing at the time, never the artifact type.",
            "blank": "Blank slate: you are handed a one-page incident summary with five timestamped events. Produce a two-column table mapping each event to its primary CIA element and its NIST CSF function, then write one sentence naming the single missing control that would have prevented the most events."
          },
          "critique": {
            "brief": "A junior analyst wrote this incident-classification memo that will be attached to the ticket going to the audit committee. One classification is subtly wrong.",
            "code": "INCIDENT 2026-0447 - INITIAL CLASSIFICATION\n\nEvent: attacker modified wire-template records in the\npayments database, then demanded payment to review them.\n\nTriad impact:\n  integrity       - YES (records altered)\n  availability    - YES (records unusable until the\n                    demand was met)\n  confidentiality - no (nothing was copied out)\n\nNon-repudiation: not applicable, no signatures in scope.\nControl verdict: hashing satisfied our integrity duty.",
            "fix": "The wrong verdict is the last line: bare hashing detects change but cannot attribute it, so hashing did not satisfy the integrity duty of proving WHO altered the records or that the change was unauthorized rather than a mistake. The memo's own dismissal of non-repudiation is the clue: origin attribution would have required digital signatures or audit trails. Fix: restate the control verdict as integrity detection via hashing with an acknowledged attribution gap."
          }
        },
        {
          "id": "sc-gap",
          "title": "Gap Analysis & Control Objectives",
          "mins": 15,
          "tag": "SY0-701 1.3-1.4",
          "intro": "<p>A <strong>gap analysis</strong> compares your current security posture against a target framework (like NIST CSF or ISO 27001) to find what is missing or misconfigured. <strong>Control objectives</strong> translate high-level business goals into measurable security targets you can actually test.</p>",
          "explain": "<div class=\"explain\"><h4>How a gap analysis works</h4><ol><li><strong>Pick a baseline</strong>: choose a standard (NIST CSF, CIS Controls, PCI DSS, or ISO 27001).</li><li><strong>Measure current state</strong>: inspect real configs, logs, and policies rather than taking someone's word for it.</li><li><strong>Score the gaps</strong>: list missing, partial, or misconfigured controls and rank them by risk so engineering fixes the highest-impact gaps first.</li></ol><h4>Control objectives vs. controls</h4><p>A <strong>control objective</strong> states the desired outcome (for example, 'only authorized staff can access customer payroll'). A <strong>control</strong> is the specific mechanism that achieves it (for example, RBAC + phishing-resistant MFA + quarterly access reviews).</p><h4>Exam tips</h4><ul><li>Gap analysis produces a prioritized remediation roadmap; it does not fix anything by itself until action items are owned and tracked.</li></ul></div>",
          "simple": {
            "title": "From framework to tuned controls",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">framework</text><rect x=\"230\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"305\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">gap analysis</text><rect x=\"430\" y=\"46\" width=\"130\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"495\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">baseline</text><rect x=\"610\" y=\"46\" width=\"90\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"655\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">tuned</text></svg>"
          },
          "artifact": {
            "caption": "Gap Analysis.txt; reference artifact excerpt",
            "type": "policy",
            "body": "GAP ANALYSIS (course reference artifact, excerpt)\n\n\"Gap analysis is a process that identifies how an organization's security\n<span class=\"hl\">systems deviate from those required or recommended by a framework. This</span>\nwill be performed when first adopting a framework or when meeting a new\nindustry or legal compliance requirement.\"\n\n\"For each section of the framework, a gap analysis report will provide\n<span class=\"hl\">an overall score, a detailed list of missing or poorly configured controls</span>\nassociated with that section, and recommendations for remediation.\"\n\n<span class=\"hl\">\"...a gap analysis is likely to involve third-party consultants... Advice</span>\nand feedback from an external party can alert the internal security team\nto oversights and to new trends and changes in best practice.\"",
            "notes": "<p><span class=\"an\">Read</span>The artifact gives the exact exam-ready definition and the three report components: an overall score per framework section, a list of missing or misconfigured controls, and remediation recommendations. It also explains why external consultants are typical: complexity plus a fresh pair of eyes.</p>"
          },
          "recall": "Gap analysis compares current state against a target framework to produce a prioritized fix list. Control objectives state the goal; controls implement it.",
          "quiz": [
            {
              "q": "An organization adopts ISO 27001 for the first time and hires a consultant to compare current controls against the standard, producing a scored report with remediation advice. What is this process called?",
              "o": [
                "A quantitative risk assessment producing SLE and ALE figures",
                "A business impact analysis identifying mission essential functions",
                "A gap analysis against the adopted framework",
                "A penetration test with an attestation report"
              ],
              "a": 2,
              "why": "Scoring systems against a framework section by section and recommending remediation is exactly a gap analysis, per the artifact.",
              "d": {
                "0": "SLE and ALE figures quantify expected loss in dollars; they never compare your systems to a framework section by section.",
                "1": "A BIA identifies mission-essential functions and downtime tolerance; it does not score controls against a standard.",
                "3": "A penetration test proves an attacker can compromise you and produces exploits and evidence, not per-section framework scores."
              }
            },
            {
              "q": "A baseline requires full-disk encryption, but a legacy POS terminal cannot support it. The team instead physically isolates the terminal on a restricted VLAN. Which fine-tuning term applies?",
              "o": [
                "Scoping, because the control was removed from the baseline",
                "Supplementing, because an extra control was added",
                "Tailoring, because the objective was rewritten",
                "Compensating, because a different control provides equivalent protection"
              ],
              "a": 3,
              "why": "Compensating controls substitute a different methodology or technology that affords the same or better protection when the baseline control cannot be applied.",
              "d": {
                "0": "Scoping eliminates recommendations that are not applicable to the organization at all; encryption is clearly applicable to POS cardholder data, just technically unachievable, which is the compensating trigger.",
                "1": "Supplementing adds controls beyond the baseline; here the baseline control itself was substituted, not augmented.",
                "2": "Tailoring customizes how an achievable control is implemented; it never substitutes a different technology for an impossible one."
              }
            },
            {
              "q": "Which statement best describes a control objective?",
              "o": [
                "The minimum standards for controls in a given environment",
                "A statement of the desired result a control or set of controls should achieve",
                "The measured confidence that controls work as intended",
                "The list of missing controls found during an assessment"
              ],
              "a": 1,
              "why": "A control objective expresses the target outcome, such as all remote access being authenticated; baselines, assurance and gap findings are different concepts.",
              "d": {
                "0": "Minimum standards for a given environment describe the baseline, not the objective statement.",
                "2": "Measured confidence that controls work as intended is assurance, one of the four control measures.",
                "3": "The list of missing controls is the gap finding; the objective is the target state those findings should reach."
              }
            },
            {
              "q": "A gap analysis lists forty missing controls. Leadership funds twelve this year, picked by which gap scared us most. Which artifact from the earlier risk-management material would make the same selection defensible, and what must it contain for the choice to survive an audit?",
              "o": [
                "A penetration test report, because exploited gaps outrank theoretical ones",
                "A risk register with likelihood, impact, owner and treatment recorded per gap, so selection follows measured risk rather than fear",
                "A CVSS severity list, because higher scores fund first",
                "A SOC 2 Type 2 report evidencing which controls already work"
              ],
              "a": 1,
              "why": "Choosing treatments from a scored, owned risk register is the risk-based prioritization the earlier material built; an audit survives on documented likelihood, impact and owner per decision, not on ordering by exploit drama or by CVSS alone.",
              "d": {
                "0": "A penetration test proves exploitability for a handful of items and records none of the likelihood, impact and ownership that make funding decisions auditable across forty gaps.",
                "2": "CVSS scores a vulnerability's severity in isolation; the earlier material's core lesson was that severity is not risk, so a critical on an isolated host can rank below a medium on the internet edge.",
                "3": "A SOC 2 report is a third-party attestation about controls that exist; it cannot rank or prioritize the controls that do not."
              }
            }
          ],
          "puzzle": {
            "q": "A company scores 92/100 on a framework gap analysis, yet gets breached the very next week through a missing control listed in the report. How did a 92% score fail to stop the breach?",
            "hint": "Does measuring a gap automatically fix it?",
            "answer": "A gap analysis only measures where you stand on one day; it fixes nothing until remediation items get owners and deadlines. A single unclosed critical gap is all an attacker needs."
          },
          "analogy": {
            "model": "A gap analysis is a pre-purchase home inspection: the inspector walks every room, scores the property against the checklist, and hands you a defect list that runs from cracked foundation to dripping faucet.",
            "breaks": "The inspection report does not fix the foundation, and paying for the report is not the same as scheduling the repair. Worse, houses do not rot on the inspector's schedule: a clean score from three years ago says little about today, which is why the guide stresses repeating the analysis when frameworks or legal obligations change."
          },
          "practice": {
            "worked": "Classify this artifact line: gap report, ISO 27001 A.9 scores 70, finding no access reviews performed, recommendation quarterly reviews signed by data owners. Reason it out: the finding names a control that does not exist, so it is a gap; the recommendation is a control objective in embryo; the owner of closing it is the internal domain manager, never the consultant. Every gap line must become owner plus action plus date or it is decoration.",
            "step2": "Now: the baseline requires quarterly access reviews, and the organization performs them annually because quarterly would cost two full-time staff. Which baseline fine-tuning verb applies, and which two does it get confused with?",
            "step2sol": "Tailoring: customizing the remaining applicable recommendations to organizational reality, backed by a documented risk decision. It is not scoping, because nothing was ruled inapplicable, and not compensating, because annual reviews are the same control less often rather than a different methodology with equivalent protection.",
            "step3": "Half done: an unpatchable legacy OT controller cannot meet the baseline requirement of a vendor-supported patched OS. You know the verb is compensating. Finish the entry: state what is substituted and the two questions an auditor asks before accepting it.",
            "step3sol": "Entry: baseline control of a supported patched OS is unachievable, so the controller is isolated in its own zone with allow-list-only conduit monitoring and firmware change control. The auditor asks: does the substitute reduce the same risk to an acceptable level, and is it documented as compensating with justification, owner and review date? Miss either and it is a wish, not a control.",
            "blank": "Blank slate: given a twelve-line gap report excerpt and the baseline document, produce a remediation tracker. For each finding record the gap, the applicable verb (scoping, tailoring, compensating, supplementing, or direct implementation), the owner role, and the one piece of evidence that proves closure."
          },
          "critique": {
            "brief": "A project manager logged this response to a gap finding. It passes a skim and fails an audit, because one field quietly misuses a framework term.",
            "code": "FINDING (gap analysis, ISO 27001 A.12.4)\nCurrent:  no centralized log review performed\nBaseline: log review at least weekly\n\nTreatment: SCOPE - log review removed from our\nbaseline because we are a small organization\nOwner:     external consultant (per engagement)\nReview:    next gap analysis in 3 years",
            "fix": "The misused term is scoping: scoping removes recommendations that are not applicable at all, like wireless controls where no wireless exists. Being small makes review harder, not inapplicable, so this is a tailoring decision that needs a documented risk justification, or a compensating automation. Two more findings hide in plain sight: the external consultant owns the report, not the remediation, so the owner must be an internal accountable role, and a three-year review window for an accepted deviation is an unowned risk wearing a framework label."
          }
        },
        {
          "id": "sc-controls",
          "title": "Control Categories & Functional Types",
          "mins": 17,
          "tag": "SY0-701 1.5-1.6",
          "intro": "<p>Security+ classifies every control along two axes: its <strong>category</strong> (Technical, Operational, Managerial, Physical) and its <strong>functional type</strong> (Preventive, Detective, Corrective, Deterrent, Compensating, Directive). Knowing both axes lets you read any exam scenario cleanly.</p>",
          "explain": "<div class=\"explain\"><h4>Control categories (how it is built)</h4><ul><li><strong>Technical</strong>: software/hardware tools (firewalls, encryption, EDR, MFA).</li><li><strong>Managerial (Administrative)</strong>: policies, risk assessments, governance, and budgets.</li><li><strong>Operational</strong>: day-to-day human processes (security awareness training, guards, patch routines).</li><li><strong>Physical</strong>: tangible barriers (fences, bollards, badge doors, locks).</li></ul><h4>Functional types (what it does)</h4><ul><li><strong>Preventive</strong>: blocks an attack (firewall, MFA, deadbolt).</li><li><strong>Deterrent</strong>: discourages attackers (warning signs, visible cameras).</li><li><strong>Detective</strong>: spots an incident (IDS, SIEM alerts, motion sensors).</li><li><strong>Corrective</strong>: fixes damage afterward (restoring backups, patching, quarantining malware).</li><li><strong>Compensating</strong>: an alternative control when the primary one is impossible (isolating a legacy machine that cannot be patched).</li><li><strong>Directive</strong>: tells people what to do ('Authorized Personnel Only' signs, written policies).</li></ul><h4>Physical, deception, and change management controls</h4><ul><li><strong>Physical controls</strong>: an <strong>access control vestibule</strong> (mantrap) forces one door to close before the inner door opens to prevent tailgating; <strong>bollards</strong> stop vehicles; a <strong>Faraday cage</strong> blocks wireless radio signals.</li><li><strong>Deception technology</strong>: a <strong>honeypot</strong> (decoy server) or <strong>honeyfile</strong> (decoy credentials file) triggers high-confidence alerts the moment an intruder touches it.</li><li><strong>Change management</strong>: production changes go through a <strong>CAB</strong> (Change Advisory Board) approval process with impact analysis, a maintenance window, and a documented <strong>backout plan</strong> (rollback steps) in case the change breaks service.</li></ul></div>",
          "simple": {
            "title": "Control labels",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"300\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">category: technical | operational</text><rect x=\"380\" y=\"20\" width=\"300\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"530\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">managerial</text><rect x=\"40\" y=\"80\" width=\"640\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">function: prevent | detect | correct | deter | compensate</text></svg>"
          },
          "artifact": {
            "caption": "Control-type classification matrix",
            "type": "table",
            "body": "CONTROL                    CATEGORY     FUNCTION\n-------------------------- ------------ -----------\nFirewall ACL               technical    preventive\nAnti-malware               technical    preventive\nSIEM alert on 3 logons     technical    detective\nBackup restore             technical    corrective\n<span class=\"hl\">Security guard             operational  deterrent/detective</span>\nAwareness training         operational  preventive\nRisk policy document       managerial   directive\nInternal audit             managerial   detective\nWarning sign (penalties)   physical     deterrent\n<span class=\"hl\">Mantrap at data center     physical     preventive</span>\n\nDRILL: label before you look.\nbadge reader  -> technical\nCCTV feed     -> physical, detective\n<span class=\"hl\">patch tuesday -> corrective (post-event impact reduction)</span>",
            "notes": "<p><span class=\"an\">Read</span>Every row carries both labels, which is exactly what the exam demands. Note the guard is deterrent when seen and detective when verifying identity, and patching counts as corrective because it reduces the impact of an intrusion that already happened.</p>"
          },
          "diagram": {
            "title": "Defense in depth: one attack, six controls",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"20\" y=\"77\" width=\"120\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"80\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">attack</text><rect x=\"170\" y=\"77\" width=\"110\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"225\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">firewall</text><rect x=\"310\" y=\"77\" width=\"110\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"365\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IPS alert</text><rect x=\"450\" y=\"77\" width=\"110\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"505\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">patch/fix</text><rect x=\"590\" y=\"77\" width=\"110\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"645\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">backup</text><line x1=\"140\" y1=\"100\" x2=\"164\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"170,100 160,95 160,105\" fill=\"hsl(217 28% 55%)\"/><line x1=\"280\" y1=\"100\" x2=\"304\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"310,100 300,95 300,105\" fill=\"hsl(217 28% 55%)\"/><line x1=\"420\" y1=\"100\" x2=\"444\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"450,100 440,95 440,105\" fill=\"hsl(217 28% 55%)\"/><line x1=\"560\" y1=\"100\" x2=\"584\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"590,100 580,95 580,105\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">preventive then detective</text><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">then corrective, layered and independent</text></svg>"
          },
          "recall": "Categories: Technical, Managerial, Operational, Physical. Types: Preventive (block), Deterrent (discourage), Detective (spot), Corrective (fix), Compensating (workaround), Directive (instruct).",
          "quiz": [
            {
              "q": "A company cannot patch an unsupported legacy application, so it isolates the system on a segmented network with restricted access. Which type of control is the isolation?",
              "o": [
                "Directive, because a standard operating procedure mandates it",
                "Compensating, because it substitutes equivalent protection for an unachievable control",
                "Corrective, because it repairs the vulnerability",
                "Deterrent, because it discourages attackers from targeting the system"
              ],
              "a": 1,
              "why": "Isolation stands in for patching with a different technology while providing the same or better protection: the textbook compensating control.",
              "d": {
                "0": "A mandated SOP does make things directive, but the isolation substitutes a different technology for an unachievable control, the defining compensating signature; directive describes orders, not substitutions.",
                "2": "Nothing was repaired and no event had occurred, so corrective does not apply; corrective controls act after an event to reduce impact.",
                "3": "Isolation removes reachability rather than psychologically discouraging attackers; deterrence is the domain of signage and visible security."
              }
            },
            {
              "q": "In the artifact's matrix, what labels apply to a risk policy document?",
              "o": [
                "Technical and preventive",
                "Managerial and directive",
                "Operational and detective",
                "Physical and deterrent"
              ],
              "a": 1,
              "why": "The artifact classifies a policy as managerial in category and directive in function, the administrative form of prevention.",
              "d": {
                "0": "Technical means implemented as systems; a policy document is managerial oversight, which is the entire point of that category.",
                "2": "Operational controls are implemented primarily by people performing security work, not by documents that direct it.",
                "3": "Physical controls deter or detect physical access to premises; a policy governs behavior at every layer and is managerial."
              }
            },
            {
              "q": "Which pair correctly matches category and functional type?",
              "o": [
                "Security guard: technical, corrective",
                "SIEM alert on repeated logon failures: technical, detective",
                "Awareness training: managerial, compensating",
                "Backup restore: operational, preventive"
              ],
              "a": 1,
              "why": "A SIEM is a system, making it technical, and alerting on intrusion evidence is detective; the other pairs mislabel category or function.",
              "d": {
                "0": "A guard is a person performing security work, which is operational, not a system; and guards deter or detect, they do not correct events.",
                "2": "Training is operational in category and preventive in function, building the human layer before attack; nothing was substituted for an unachievable requirement, so compensating is wrong.",
                "3": "A backup restore acts after the event to reduce impact, which is corrective; calling it preventive misreads when the control acts."
              }
            },
            {
              "q": "An auditor accepts a company's VLAN segmentation of cardholder systems as technical-preventive, then reads one rule on the segment boundary: permit ip guest-vlan to corporate, any any. Which fact from the earlier segmentation material makes the classification fail at that boundary, and what is the minimal fix?",
              "o": [
                "Segmentation is operational rather than technical, so the category itself is wrong",
                "A single unscoped any-any permit from an untrusted VLAN into the protected segment defeats the preventive function at that boundary; scope the ACL to required hosts and required ports only",
                "The fix is moving the rule to a stateful firewall, which changes the control category",
                "VLANs cannot carry ACLs, so the design is invalid from the start"
              ],
              "a": 1,
              "why": "A control's function is judged by what the deployed configuration actually does: one unscoped permit reopens the boundary the segmentation exists to close. The earlier networking fix is scoping the rule to required destinations and ports; swapping appliance classes leaves the any-any permit in place.",
              "d": {
                "0": "VLANs and ACLs are implemented by systems, which is technical by definition; who operates them never changes the category.",
                "2": "A stateful firewall is still technical-preventive; the flaw is the rule's scope, not the appliance class, and swapping devices leaves the any-any permit open.",
                "3": "VLAN ACLs are standard practice on segment boundaries; the configuration error, not the technology, is what the auditor flagged."
              }
            }
          ],
          "puzzle": {
            "q": "A data center installs a mantrap to stop tailgating. It blocks 80% of attempts physically, and its entry logs catch the other 20% later. Which two functional control types is it performing?",
            "hint": "One stops the act in real time; the other records it for review.",
            "answer": "Physical-Preventive (blocking entry) and Physical-Detective (logging attempts for review). On Security+, many controls wear two hats depending on how they are used."
          },
          "analogy": {
            "model": "Control labels are kitchen safety. The category is who or what acts: a machine guard is technical, the chef's habit of turning pan handles inward is operational, the written kitchen rules are managerial. The function is when it acts: the guard prevents, the smoke detector detects, the fire extinguisher corrects, the health-inspection rating in the window deters.",
            "breaks": "In a kitchen the roles stay in their lanes; on the exam one artifact wears several function labels at once, since a camera both detects and deters and training both prevents and directs. The category axis blurs too: the guard is operational but the badge reader he operates is technical, so a single doorway hosts two categories on two different objects."
          },
          "practice": {
            "worked": "Label this control: quarterly access recertification signed by data owners. Kind: it is a recurring governance process performed by people following policy, so managerial. Function: it runs on a schedule to find and remove stale access before exploitation, so preventive with a detective side effect. Full label: managerial, preventive. Narrate the two-axis interrogation: category asks implemented by whom or what, function asks when it acts.",
            "step2": "Now the kind axis is given as technical. Place the function: a firewall sends the SOC a daily summary of blocked connection attempts.",
            "step2sol": "Detective. The blocks themselves were preventive at packet time, but the artifact under review is the summary, and reviewing evidence of attempted intrusion is identification and recording, the detective definition. The trap is inheriting preventive from the firewall's other job.",
            "step3": "Half done: an unpatchable file-transfer server cannot host the mandated EDR agent, so the team moves it to an isolated VLAN with allow-list egress and a weekly log review. You know the VLAN isolation is compensating. Complete the labels for the other two controls and state which one supplies the compensating evidence.",
            "step3sol": "Allow-list egress is technical-preventive, serving as the compensating substitute for the unavailable EDR. The weekly log review is technical-operational detective, and it is the evidence that the compensating control actually works. An auditor accepts the pair only because the review demonstrates effectiveness; a compensating control without monitoring evidence is asserted, not proven.",
            "blank": "Blank slate: take the ten-control audit matrix in the artifact. Produce the category-by-function grid for all ten, then write one paragraph disputing the classification of the single most commonly mislabeled control, naming the assumption that produces the wrong label and the signal that corrects it."
          },
          "critique": {
            "brief": "This risk-register entry classifies a new control. It reads plausibly and gets one label wrong in a way auditors always catch.",
            "code": "CONTROL:       CCTV camera over server room entrance\nCategory:      technical (it runs on the network)\nFunction:      preventive (it stops break-ins)\nJustification: after installation, break-ins\n               dropped to zero\nOwner:         facilities",
            "fix": "Two labels misapplied. Category: a camera is a physical control, deterring or detecting physical access to premises; running on the network does not make it technical, because that axis means implemented as a logical system. Function: cameras record, they do not stop entry, so the function is detective with a deterrent side effect, and the post-hoc drop in break-ins cannot convert detection into prevention. Fix: physical-detective with deterrent secondary; if prevention is the goal, the mantrap or the lock is the control that carries that label."
          }
        },
        {
          "id": "sc-roles",
          "title": "Security Roles & Responsibilities",
          "mins": 13,
          "tag": "SY0-701 1.7",
          "intro": "<p>Clear ownership stops security tasks from falling through the cracks. The <strong>CISO</strong> owns strategy, security managers run domains, the <strong>SOC</strong> monitors alerts 24/7, and the <strong>CSIRT/CIRT</strong> leads incident response. Separating duties prevents any single person from hiding fraud or mistakes.</p>",
          "explain": "<div class=\"explain\"><h4>Key security roles</h4><ul><li><strong>CISO (Chief Information Security Officer)</strong>: executive leader who aligns security strategy, budget, and risk appetite with the board.</li><li><strong>Security Managers / Architects</strong>: design controls, manage teams, and translate policies into technical standards.</li><li><strong>SOC (Security Operations Center)</strong>: monitors logs, triages alerts, and detects intrusions continuously.</li><li><strong>CSIRT / CIRT (Incident Response Team)</strong>: investigates confirmed breaches, contains threats, and coordinates recovery.</li><li><strong>Data Owner vs. Data Custodian</strong>: the <strong>Owner</strong> (business leader) classifies data and approves access; the <strong>Custodian</strong> (IT/sysadmin) implements backups, permissions, and encryption.</li></ul><h4>Separation of duties &amp; job rotation</h4><p><strong>Separation of duties</strong> splits high-risk tasks (like writing code vs. approving production deploy) across two people. <strong>Job rotation</strong> and mandatory vacations help uncover hidden fraud or single points of failure.</p></div>",
          "simple": {
            "title": "Who owns what",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CISO: program</text><rect x=\"270\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SOC: monitor</text><rect x=\"500\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"590\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CIRT: respond</text><rect x=\"40\" y=\"80\" width=\"640\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">policy + training + risk assessments</text></svg>"
          },
          "artifact": {
            "caption": "Duty roster: security function responsibilities",
            "type": "table",
            "body": "ROLE / FUNCTION              OWNS\n---------------------------- ----------------------------------------------\nCISO / CSO / director        security program, policy, overall accountability\nDomain managers              security within building/ICT/accounting scope\nSOC analysts                 monitor critical assets across business units\nDevSecOps engineers          security embedded in every dev stage (shift left)\n<span class=\"hl\">CIRT / CSIRT / CERT          single point of contact for incident notification</span>\nAll staff                    training participation, policy compliance\n\nFIRST-REPORT ROUTING\n<span class=\"err\">breach detected -> CIRT/CSIRT inbox (single point of contact)</span>\n<span class=\"hl\">major incident  -> + legal, HR, marketing inputs</span>",
            "notes": "<p><span class=\"an\">Read</span>The routing block shows the exam pattern: first notification goes to the CIRT or CSIRT as the single point of contact, and only major incidents pull in legal, HR and marketing. Note the three interchangeable team names.</p>"
          },
          "recall": "CISO owns strategy, SOC monitors 24/7, CSIRT leads incidents, Data Owners decide access/classification, and Custodians run the technical controls.",
          "quiz": [
            {
              "q": "A mid-size company wants one designated recipient for all security incident reports, regardless of severity. Which structure fulfills this?",
              "o": [
                "A security operations center staffed around the clock",
                "A dedicated CIRT or CSIRT acting as single point of contact",
                "A change advisory board with security representation",
                "An annual third-party gap analysis engagement"
              ],
              "a": 1,
              "why": "The guide defines the CIRT/CSIRT/CERT as the single point-of-contact for the notification of security incidents; a SOC monitors but is not the notification funnel.",
              "d": {
                "0": "A SOC watches and alerts but is not the notification funnel; staffing it around the clock does not create the designated recipient the scenario asks for.",
                "2": "A change advisory board reviews changes; it carries no incident-notification duty at all.",
                "3": "A gap analysis is an assessment against a framework, not a contact structure for incoming incident reports."
              }
            },
            {
              "q": "In the artifact's first-report routing block, which functions join the response during a MAJOR incident?",
              "o": [
                "Procurement and facilities management",
                "Legal, HR and marketing inputs",
                "External penetration testers only",
                "No additional functions join the CIRT"
              ],
              "a": 1,
              "why": "The artifact lists legal, HR and marketing as the added inputs for major incidents, matching the guide's cross-functional escalation guidance.",
              "d": {
                "0": "Procurement and facilities handle logistics; the artifact names legal, HR and marketing as the major-incident escalation set.",
                "2": "External testers support exercises and assessments; they are not standing members of the major-incident escalation.",
                "3": "The artifact lists exactly three additional functions for major incidents, so none contradicts the escalation model outright."
              }
            },
            {
              "q": "A development organization adopts a culture where security specialists join the development and operations collaboration and testing happens inside each sprint. Which term describes this?",
              "o": [
                "Waterfall governance with stage-gate reviews",
                "DevSecOps implementing the shift-left principle",
                "ITIL configuration management",
                "Zero trust segmentation of build servers"
              ],
              "a": 1,
              "why": "DevSecOps extends DevOps to security specialists, embedding security at every development stage, which the guide calls shift left.",
              "d": {
                "0": "Waterfall stage-gate review is the opposite of embedding security continuously inside sprints.",
                "2": "ITIL configuration management tracks configuration items; it says nothing about where security testing happens in the lifecycle.",
                "3": "Zero trust segmentation is a network architecture principle, unrelated to the culture of joining development."
              }
            },
            {
              "q": "Three hours after a confirmed intrusion, the CISO orders the compromised laptop wiped and reissued so the salesperson stays productive. Which principle from the earlier forensics material did the order violate, and what should have happened first?",
              "o": [
                "Least functionality, because the laptop ran too many services",
                "Order of volatility plus chain of custody: RAM and live state were destroyed and no custody record exists, so at minimum a memory capture should have preceded reimaging",
                "Due care, because the CISO personally must image every device",
                "Data minimization, because too much data was retained on the laptop"
              ],
              "a": 1,
              "why": "Forensic acquisition runs most-volatile-first and every step is documented for custody; reimaging destroys RAM, connection state and registry artifacts in one act. The productivity concern is solved by issuing replacement hardware, not by destroying evidence.",
              "d": {
                "0": "Least functionality is a hardening principle governing what runs on a system; it says nothing about preserving evidence before a rebuild.",
                "2": "Due care is the accountability standard, not a hands-on imaging duty assigned to one executive; the violation here is procedural, not personal.",
                "3": "Data minimization limits what is collected in the first place; the laptop's problem is evidence destroyed, not data over-collected."
              }
            }
          ],
          "puzzle": {
            "q": "At 2 a.m., a tier-1 analyst spots active malware and emails the CISO, helpdesk, and marketing. Two hours later, the infected host is still spreading. Which single team should have received the first call?",
            "hint": "Who is the single point of contact for incident response?",
            "answer": "The CIRT / CSIRT (Incident Response Team). The SOC monitors and alerts, while CIRT/CSIRT coordinates containment first and pulls in legal, HR, or PR only for major incidents."
          },
          "analogy": {
            "model": "A security organization mirrors a hospital: the CISO is the chief of medicine accountable for outcomes, domain managers are department heads, the SOC is the monitoring ward where screens watch vitals, and the CIRT is the trauma team that receives every emergency call.",
            "breaks": "A trauma team treats whoever arrives; a CIRT only coordinates and must be fed by the SOC's monitoring, so the watching and responding functions stay distinct on the exam. And unlike medicine, accountability is contractual: the CISO answers for the program's failure even when a specific team missed the alert."
          },
          "practice": {
            "worked": "Route this report: an analyst suspects data exfiltration from the finance file share. It is a suspected incident, so it goes to the CIRT or CSIRT as the single point of contact; the SOC that raised the alert stays on monitoring, and the CISO is informed per the severity policy rather than asked to triage. Narrate the pattern: match the action, whether triage, watching or governing, to the role that owns it.",
            "step2": "Now the incident is confirmed and major: personal data of forty thousand customers. Which three functions join the response, and whose input is attached to a regulatory clock?",
            "step2sol": "Legal, for compliance review and breach-notification duties; HR, for employment matters if insiders are involved; and marketing or PR, for public communications. The regulatory clock, such as GDPR's 72 hours, belongs to legal, and no public statement precedes its review of what may be said.",
            "step3": "Half done: a development organization wants security testing inside every sprint. You know the culture term is DevSecOps with shift-left. Finish the routing: who owns the resulting secure-coding standard, who owns enforcing it in the pipeline, and why does the exam treat these as different roles?",
            "step3sol": "The standard is a policy artifact owned by the security program, the CISO's office, which is managerial. Enforcing it in CI is technical and operational work done by DevSecOps engineers. The exam separates them because an unenforced standard and an unapproved gate are opposite audit findings: writing the rule and running the gate fail differently.",
            "blank": "Blank slate: given the duty roster and eight incoming reports of mixed severity, produce a routing table giving the recipient role per report, the escalation trigger that would change it, and the one report that must bypass the SOC entirely."
          },
          "critique": {
            "brief": "This policy draft assigns incident roles. It will pass a manager's read and fail the auditor's, because one assignment crosses a boundary the exam tests.",
            "code": "POLICY DRAFT - INCIDENT HANDLING ROLES\n\nAll security alerts shall be sent to the CISO, who\nis the single point of contact for incident\nnotification. The SOC shall respond to and contain\nconfirmed incidents. Junior staff shall not contact\nthe incident response team directly.",
            "fix": "The crossed boundary: the single point of contact for incident notification is the CIRT, CSIRT or CERT, not the CISO, who owns the program and answers for it but cannot be the funnel for every alert. Second swap: the SOC watches and alerts; response and containment belong to the incident response team. Fix: alerts route to the CIRT, the SOC escalates confirmed incidents to it, and the CISO is informed per severity rather than made the recipient."
          }
        }
      ],
      "challenge": [
        {
          "q": "A security architect is asked to state the intended outcome of deploying MFA on all remote access, before any product is chosen. What artifact is this?",
          "o": [
            "A gap analysis report with scored findings",
            "A control objective statement",
            "A compensating control waiver",
            "A quantitative risk register entry"
          ],
          "a": 1,
          "why": "A control objective is a statement of the desired result that implementing a control or set of controls should achieve.",
          "d": {
            "0": "A gap analysis report scores current systems against a framework and lists findings; it is written after deployment and states deviations, not the intended outcome that justified choosing a control in the first place.",
            "2": "A compensating-control waiver documents a substitute for a required control that cannot be met; it presumes a control already chosen, which is one step later than the scenario.",
            "3": "A quantitative risk register entry records likelihood, impact and treatment figures for a risk; the architect was asked for a target outcome, not a loss estimate."
          }
        },
        {
          "q": "An auditor finds that a required DLP product cannot run on mainframe hosts, so the team deploys strict egress filtering and logging instead, documented as equivalent protection. This is best classified as:",
          "o": [
            "A supplemental technical preventive control",
            "A compensating control with equivalent protection",
            "A directive managerial control",
            "A corrective control applied after an incident"
          ],
          "a": 1,
          "why": "Substituting a different methodology that affords the same or better protection than the mandated control defines compensating.",
          "d": {
            "0": "Supplemental describes controls added BEYOND a baseline where risk demands more; here a required control could not be applied at all, which is the compensating trigger, not an enhancement.",
            "2": "A directive control is an order or standard operating procedure telling people what to do; egress filtering and logging are implemented systems, and nothing was substituted-with-equivalence framing either.",
            "3": "Corrective controls act after an event to reduce impact; nothing had happened yet, so the timing label fails before the substitution argument even starts."
          }
        },
        {
          "q": "Ransomware denies users access to a database while the attackers also publish samples of the stolen records online. Which DAD outcomes occurred?",
          "o": [
            "Alteration and disclosure only",
            "Denial and disclosure",
            "Disclosure and destruction only",
            "Denial and alteration only"
          ],
          "a": 1,
          "why": "Locked-out users demonstrate denial of availability; publishing stolen records is disclosure of confidentiality.",
          "d": {
            "0": "Alteration means content was tampered with or modified; locked-out users and published records involve no editing of the data, so alteration is the element that never fired.",
            "2": "Destruction is not a DAD triad member; the triad is disclosure, alteration and denial, and pairing it with disclosure invents a category.",
            "3": "Denial is correct for the locked-out users, but alteration fails for the same reason as option A: no modification of contents occurred, only denial and disclosure."
          }
        },
        {
          "q": "A camera records a server room and a sign next to it warns that trespassers will be prosecuted. Which functional types are in play?",
          "o": [
            "Preventive and corrective",
            "Detective and deterrent",
            "Compensating and directive",
            "Detective and preventive"
          ],
          "a": 1,
          "why": "The camera records evidence of intrusion, making it detective, and the warning sign psychologically discourages attempts, making it deterrent.",
          "d": {
            "0": "Preventive and corrective would require the camera to stop entries and then repair damage; it does neither, it records, and the corrective label has no post-event repair role here at all.",
            "2": "Compensating requires substituting for an unachievable required control, and directive is an order in a document; a camera with a sign is neither substitution nor instruction.",
            "3": "Detective is right for the camera, but preventive claims it stops entry, which it does not; the sign is what does the discouraging, and that function is deterrent."
          }
        },
        {
          "q": "During framework adoption, an organization scores each ISO 27001 section, lists controls that are missing or poorly configured, and receives remediation recommendations from an external consultant. What was performed?",
          "o": [
            "An internal audit rendering an unqualified opinion",
            "A qualitative risk assessment with a heat map",
            "A gap analysis with third-party involvement",
            "A business impact analysis of critical workflows"
          ],
          "a": 2,
          "why": "The per-section score, missing-control list and recommendations define gap analysis, and the guide notes external consultants are commonly involved.",
          "d": {
            "0": "An unqualified opinion is an audit's clean result; the scenario scored sections and produced recommendations, which is assessment work, not an attestation opinion.",
            "1": "A qualitative risk assessment ranks assets and probabilities on high-medium-low scales; it never scores against an external framework's sections.",
            "3": "A BIA identifies mission-essential functions and downtime tolerance; no framework sections were scored and no MEFs were named."
          }
        }
      ]
    },
    {
      "id": "threats-vulns",
      "title": "Threats, Vulnerabilities & Mitigations",
      "code": "TV2",
      "skill": "Identify threat actors, attack surfaces, social engineering tricks, and how to prioritize vulnerabilities.",
      "blurb": "CompTIA Security+ (SY0-701) Domain 2: threat actors, attack vectors, vulnerability triage, and social engineering.",
      "tags": "threat actors apt hacktivist attack surface vectors zero-day cve cvss patching phishing social engineering",
      "subs": [
        {
          "id": "tv-actors",
          "title": "Threat Actors & Motivations",
          "mins": 17,
          "tag": "SY0-701 2.1-2.3",
          "intro": "<p>A <strong>threat actor</strong> is the person or group behind an attack, defined by their resources, skill, and motivation. Security+ tests the main profiles: <strong>Nation-states (APTs)</strong>, <strong>Organized crime</strong>, <strong>Hacktivists</strong>, <strong>Insider threats</strong>, and <strong>Unskilled attackers (script kiddies)</strong>.</p>",
          "explain": "<div class=\"explain\"><h4>Threat actor profiles</h4><ul><li><strong>Nation-State / APT (Advanced Persistent Threat)</strong>: huge funding, custom zero-days, long-term stealth; motivated by espionage or geopolitical disruption.</li><li><strong>Organized Crime</strong>: well-funded groups running ransomware, banking trojans, and data extortion strictly for <strong>financial gain</strong>.</li><li><strong>Hacktivists</strong>: motivated by political or social causes (website defacements, DDoS, public data leaks).</li><li><strong>Insider Threats</strong>: employees, contractors, or partners who already have authorized access; can be malicious (revenge/bribery) or unintentional (mistakes).</li><li><strong>Unskilled / Script Kiddies</strong>: use off-the-shelf tools with limited expertise, driven by curiosity or bragging rights.</li><li><strong>Shadow IT</strong>: internal teams deploying unapproved SaaS apps or servers without security review.</li></ul><h4>Exam tips</h4><ul><li>Match the motivation clue in the question: money -> organized crime; espionage/stealth -> nation-state; political statement -> hacktivist.</li></ul></div>",
          "simple": {
            "title": "Actor spectrum",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"110\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">script kiddie</text><rect x=\"230\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"310\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">hacktivist</text><rect x=\"430\" y=\"46\" width=\"120\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"490\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">syndicate</text><rect x=\"590\" y=\"46\" width=\"100\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"640\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">APT</text></svg>"
          },
          "artifact": {
            "caption": "Threat actor profiling sheet",
            "type": "table",
            "body": "ACTOR             MOTIVE            CAPABILITY   SIGNATURE BEHAVIOR\n----------------- ----------------- ------------ ------------------------------\nScript kiddie     curiosity         low          rented tools, noisy scans\nHacktivist        grievance / cause medium       defacement, data dumps\nCriminal gang     greed (money)     med-high     ransomware, card fraud\nState / APT       strategic         high         custom tools, long dwell time\nInsider           varies            sanctioned   valid creds, knowledge of limits\n\nCASE CLUES\n<span class=\"err\">quiet exfil over 8 months, zero detections -> APT</span>\n<span class=\"hl\">webpage replaced with protest banner       -> hacktivist</span>\n<span class=\"err\">sales ledger exfiltrated, ransom demand    -> criminal syndicate</span>",
            "notes": "<p><span class=\"an\">Read</span>Profiling runs on motive plus capability plus behavior. The case clues map the two most-tested patterns: long quiet dwell time indicates an APT, and a public protest banner indicates a hacktivist, while ransom demands indicate criminal syndicates.</p>"
          },
          "diagram": {
            "title": "Threat, vulnerability, risk",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"30\" width=\"180\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"130\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">threat: intent</text><rect x=\"270\" y=\"30\" width=\"180\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">vulnerability: weakness</text><rect x=\"500\" y=\"30\" width=\"180\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"590\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">risk = likelihood x impact</text><line x1=\"220\" y1=\"55\" x2=\"262\" y2=\"55\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"270,55 260,50 260,60\" fill=\"hsl(217 28% 55%)\"/><line x1=\"450\" y1=\"55\" x2=\"492\" y2=\"55\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"500,55 490,50 490,60\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"130\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">risk is event-focused; threat is intention-focused</text><text x=\"360\" y=\"155\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">threat assessment = intent + capability</text></svg>"
          },
          "recall": "Match actor to motivation and resources: Nation-state = espionage/stealth, Organized crime = money, Hacktivist = ideology, Insider = existing trusted access.",
          "quiz": [
            {
              "q": "A nation's intelligence service maintains quiet access to a utility's network for eight months using custom malware, exfiltrating engineering drawings. Which actor profile fits?",
              "o": [
                "Script kiddies running rented DDoS tooling opportunistically",
                "A hacktivist collective defacing the public website",
                "A state actor or APT demonstrating persistence and high capability",
                "A gray hat conducting an unauthorized but well-intentioned audit"
              ],
              "a": 2,
              "why": "Long dwell time, custom tooling and strategic targets are the APT signature; the guide defines APT by the ongoing ability to compromise and maintain access.",
              "d": {
                "0": "Rented tooling and noise are the script-kiddie signature, the opposite of eight quiet months undetected.",
                "1": "Hacktivists want the world to watch; zero detections for eight months is the anti-defacement profile.",
                "3": "Gray hats use black-hat tactics for white-hat objectives like improving security; they do not quietly exfiltrate engineering drawings for eight months."
              }
            },
            {
              "q": "In the artifact's case clues, a sales ledger exfiltrated alongside a ransom demand profiles as which actor?",
              "o": [
                "Script kiddie seeking curiosity-driven notoriety",
                "Criminal syndicate motivated by greed",
                "State actor pursuing strategic advantage",
                "Disgruntled insider with a grievance"
              ],
              "a": 1,
              "why": "The artifact pairs data theft with a ransom demand, the greed-driven signature of criminal syndicates.",
              "d": {
                "0": "Curiosity-driven notoriety fits script kiddies defacing for fun; a ledger theft paired with a ransom demand is monetized crime.",
                "2": "State actors pursue strategic advantage and avoid ransom notes that draw attention to their access.",
                "3": "A grievance-motivated insider would not pair the theft with a payment demand; monetization is the external-crime signature."
              }
            },
            {
              "q": "Which statement about threat, vulnerability and risk is correct per the guide?",
              "o": [
                "Risks can exist without any associated threat",
                "Threats can exist even when no vulnerability is present",
                "Vulnerabilities are intention-focused while threats are event-focused",
                "Risk equals threat multiplied by vulnerability count"
              ],
              "a": 1,
              "why": "The guide states threats can exist without vulnerabilities, but a risk needs an associated threat; risk is event-focused and measured by likelihood and impact.",
              "d": {
                "0": "The guide states a risk needs an associated threat to exist, so risks without threats inverts the actual rule.",
                "2": "The guide's split is the reverse of this option: threats are intention-focused and vulnerabilities describe the weakness that makes events possible.",
                "3": "Risk is likelihood times impact; threat times vulnerability count is invented arithmetic with no basis in the guide."
              }
            },
            {
              "q": "Your team maps the APT's observed behaviors, scheduled-task persistence, custom C2 over HTTPS and credential dumping, into structured records shared with an industry consortium. Which pairing from the earlier threat-intelligence material describes the format and the transport, and why do IoCs alone undersell what was shared?",
              "o": [
                "STIX structures the TTP records and TAXII transports them; IoCs are residual artifacts of success, while TTPs describe how the adversary operates and stay useful after infrastructure changes",
                "CVE catalogs the records and NVD transports them; IoCs simply expire faster",
                "CVSS structures the records and TAXII transports them; IoC sharing is always preferred",
                "STIX transports and TAXII structures; the two are interchangeable"
              ],
              "a": 0,
              "why": "STIX is the structured representation for threat data including TTPs, TAXII is the transport. Sharing behaviors outlives the specific IPs and domains in an IoC list because infrastructure rotates while tradecraft persists, which is exactly why threat research ships both.",
              "d": {
                "1": "CVE catalogs vulnerabilities and NVD scores them; neither moves structured threat data between organizations, and IoC expiry is the reason TTP sharing matters rather than a count against it.",
                "2": "CVSS scores the severity of a vulnerability; it has no record structure for adversary behavior at all.",
                "3": "The pairing is reversed: STIX is the structured representation and TAXII is the transport, and they are not interchangeable."
              }
            }
          ],
          "puzzle": {
            "q": "Logs show night-only logins, a quiet scheduled task, five weeks of silence, and then 60 GB exfiltrated in one hour. Why does this scream APT rather than a script kiddie?",
            "hint": "Look at patience, stealth, and custom staging.",
            "answer": "Long dwell time, low-and-slow staging, and stealthy persistence are classic APT (state-sponsored or advanced organized) signatures. Script kiddies run noisy, off-the-shelf tools for quick results."
          },
          "analogy": {
            "model": "Profiling threat actors is guessing who took the picnic cake: a toddler, the script kiddie, leaves crumbs everywhere; a rival family, the hacktivist, leaves a note with a slogan; a professional caterer, the criminal syndicate, takes the cake and sells slices; a state visitor, the APT, photographs the recipe and puts the cake back, for now.",
            "breaks": "Picnic thieves strike once; an APT is defined by ongoing access and may sit in your network for months with no cake missing at all. And motivations overlap in practice, since a syndicate works for greed but may pose as a hacktivist for cover, so profile by capability and behavior first and motive second."
          },
          "practice": {
            "worked": "Profile from the artifact clue: quiet exfiltration over eight months with zero detections. Internal credentials used, so an insider or an external actor with stolen credentials. Intent: exfiltrate engineering drawings. Motivation: strategic value, pointing at state or APT. Capability: eight months undetected is high. Verdict: state actor or APT. Narrate the four-attribute interrogation: internal or external, intent, motivation, capability.",
            "step2": "Now: a homepage is defaced with a political slogan and a two-gigabyte customer dump is posted publicly. Place the actor and name the one attribute that rules out an APT.",
            "step2sol": "Hacktivist: grievance-driven motivation with public display for maximum attention. The ruling-out attribute is persistence; hacktivists want visibility and leave, while an APT maintains quiet ongoing access. A defacement is a fingerprint on the front door, and APTs avoid fingerprints.",
            "step3": "Half done: a disgruntled ex-contractor's disabled account created a new admin account the day after the dismissal letter. You know the actor. Complete the threat-assessment half by stating the intention and capability components, then name the one control that catches this regardless of actor.",
            "step3sol": "Intention: revenge against a specific employer. Capability: insider knowledge of naming conventions and weak offboarding, near-sanctioned access. The catch-all control: account-lifecycle and usage monitoring, because a disabled principal performing privileged actions is an anomaly no matter who is behind it, which is why usage audits detect compromised or misused accounts.",
            "blank": "Blank slate: given five anonymized incident summaries, produce a profiling sheet per incident with the four attributes, an actor verdict, and the single clue line you weighted most heavily. Flag any summary where two actors fit and state the tiebreaker."
          },
          "critique": {
            "brief": "This threat-profile entry for a risk assessment will be reviewed by the CISO. It mixes up two guide terms in one line.",
            "code": "THREAT PROFILE - CUSTOMER DATABASE\nThreat:        SQL injection by hackers\nVulnerability: unvalidated search field\nRisk:          HIGH - the database server going down\nAssessment:    threat assessment complete; intention:\n               financial gain, capability: medium",
            "fix": "The mixed line is the whole stack: the guide's split is event-focused risk versus intention-focused threat, so risk should not be a downtime event glued to a technique-labeled threat, and the vulnerability belongs on its own line as the weakness. Fix: threat is an external actor seeking financial data, described by intention plus capability; vulnerability is the unvalidated search input; risk is likelihood times impact of database compromise, and the asset line the entry is missing should name the customer database itself."
          }
        },
        {
          "id": "tv-vectors",
          "title": "Attack Surfaces & Vectors",
          "mins": 15,
          "tag": "SY0-701 2.4-2.6",
          "intro": "<p>Your <strong>attack surface</strong> is every exposed entry point an attacker could reach (open ports, web apps, APIs, email, USB ports, cloud buckets). An <strong>attack vector</strong> is the specific path they take to get in. Reducing your attack surface means closing everything you do not actively need.</p>",
          "explain": "<div class=\"explain\"><h4>Common attack vectors</h4><ul><li><strong>Direct / Network access</strong>: exposed RDP, SSH, VPN gateways, unpatched web servers, and misconfigured cloud storage.</li><li><strong>Messaging &amp; email</strong>: phishing links, malicious attachments, SMS (smishing), and chat lures.</li><li><strong>Removable media &amp; supply chain</strong>: infected USB drives, compromised vendor updates, and poisoned open-source packages.</li><li><strong>Wireless &amp; physical</strong>: rogue Wi-Fi access points, evil twins, tailgating, and stolen laptops.</li><li><strong>Unsupported / legacy systems</strong>: end-of-life OSes or apps that no longer receive security patches.</li></ul><h4>Shrinking the attack surface</h4><p>Disable unused services and ports, remove default accounts, segment legacy devices onto isolated VLANs, and keep an accurate asset inventory so forgotten servers do not stay exposed.</p><h4>Web, credential, and network attacks to know</h4><ul><li><strong>Zero-click exploits</strong>: trigger code execution on a device without the victim clicking any link or opening an attachment.</li><li><strong>Web application attacks</strong>: <strong>directory traversal</strong> (<code>../../etc/passwd</code>) escapes the web root; <strong>CSRF</strong> tricks a logged-in browser into submitting forged requests; <strong>SSRF</strong> tricks the server into calling internal metadata endpoints; <strong>clickjacking</strong> hides buttons under transparent frames.</li><li><strong>Credential attacks</strong>: <strong>password spraying</strong> tries one common password across many accounts to dodge lockouts; <strong>credential stuffing</strong> replays leaked username/password pairs from another breach.</li><li><strong>Network attacks</strong>: <strong>ARP poisoning</strong> redirects local LAN traffic on-path; a <strong>SYN flood</strong> exhausts half-open TCP slots; <strong>amplification and reflection</strong> DDoS bounces spoofed requests off open resolvers to flood a victim.</li></ul></div>",
          "simple": {
            "title": "Vector catalog",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"35\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">email / SMS / IM</text><rect x=\"275\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"375\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">removable media</text><rect x=\"515\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">supply chain</text><rect x=\"120\" y=\"80\" width=\"480\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">direct access | wireless | cloud | default creds</text></svg>"
          },
          "artifact": {
            "caption": "Attack Surface.txt; reference artifact excerpt",
            "type": "policy",
            "body": "ATTACK SURFACE (course reference artifact, excerpt)\n\n\"The network attack surface refer to all the points at which a threat actor\ncould gain access to hosts and services. Using the OSI model we can analyze\nthe potential attack surface:\n\n<span class=\"hl\">Layer 1/2 - allows the attacker to connect to wall ports or wireless networks</span>\n            and communicate with hosts within the same broadcast domain\n<span class=\"hl\">Layer 3   - allows the attacker to obtain a valid network address possibly by</span>\n            spoofing and communicate with hosts in other zones\n<span class=\"hl\">Layer 4/7 - allows the attacker to establish connections to TCP or UDP ports</span>\n            and communicate with application layer protocols and services.\n\n...Provisioning multiple control categories and functions to enforce multiple\nlayers of protection is referred to as defense in depth.\n\nTypical weaknesses in a network include:\n<span class=\"err\">Single points of failure / Complex dependencies / Availability over</span>\nconfidentiality and integrity / Lack of documentation / Over dependence\non perimeter security\"",
            "notes": "<p><span class=\"an\">Read</span>The artifact slices attack surface by OSI layer: wall ports and wireless at layers 1-2, spoofed addressing at layer 3, open TCP and UDP services at layers 4-7. The weaknesses list also feeds scenario questions about over-reliance on perimeter security.</p>"
          },
          "recall": "Attack surface = all exposed entry points; attack vector = the path used to enter. Shrink the surface by closing unused ports, services, and legacy exposure.",
          "quiz": [
            {
              "q": "A user's phone is compromised when a crafted image is displayed in a message preview, with no tap or click. What kind of vector is this?",
              "o": [
                "A lure-based vector requiring user execution of a file",
                "A zero-click exploit triggered by receiving or viewing content",
                "A supply chain attack on the messaging app vendor",
                "A direct-access attack on an unlocked workstation"
              ],
              "a": 1,
              "why": "Zero-click means receiving the attachment or viewing the image alone triggers the exploit; no interaction is needed.",
              "d": {
                "0": "Requiring the user to run a file is the opposite of zero-click; the exploit fired on display alone, which is what makes the class exam-favorite.",
                "2": "The messaging app vendor was not compromised; the exploit targeted the handset through the image, so this is not a supply-chain attack.",
                "3": "Direct access means an attacker at an unlocked workstation or live session; a phone rendering a received image is remote, message-based delivery."
              }
            },
            {
              "q": "In the artifact's OSI-layer breakdown, which layer exposes an attacker to wall ports and same-broadcast-domain hosts?",
              "o": [
                "Layer 3, by obtaining a spoofed network address",
                "Layers 1/2, by physical connection and broadcast-domain access",
                "Layer 4/7, by connecting to TCP and UDP services",
                "Layer 7, by application protocol abuse"
              ],
              "a": 1,
              "why": "The artifact assigns wall-port and wireless connectivity plus broadcast-domain communication to layers 1 and 2.",
              "d": {
                "0": "Layer 3 is where the artifact puts address spoofing and cross-zone reach; wall ports and broadcast-domain communication are layer 1/2.",
                "2": "Layer 4/7 is TCP, UDP and application service reach; the physical connection layer sits below it.",
                "3": "Layer 7 application abuse is a subset of the layer 4/7 services row, and neither covers physical connectivity."
              }
            },
            {
              "q": "An unpatchable legacy inventory server is removed from general network reach and placed on an isolated segment with strict firewall rules. This mitigation is best described as:",
              "o": [
                "A detective control compensating for missing monitoring",
                "A compensating control substituting isolation for patching",
                "A directive control documented in a standard",
                "A preventive physical control at the perimeter"
              ],
              "a": 1,
              "why": "Isolation stands in for the impossible patching requirement with an equivalent-protective different method: a compensating control.",
              "d": {
                "0": "Detection was not the missing piece; the isolation substitutes for patching, and calling it detective misses the substitution entirely.",
                "2": "A directive is an order in a document; the server was physically moved and firewalled, which is enforcement rather than instruction.",
                "3": "The control acts on network reachability, not premises access, so the physical category is the wrong axis entirely."
              }
            },
            {
              "q": "The earlier networking material showed that a layer-2 foothold, plugging into a wall port, puts an attacker inside the segment's broadcast domain. Which earlier-networking control limits what that foothold reaches, and which later-stage activity does it fail to stop?",
              "o": [
                "Port security, DHCP snooping and 802.1X constrain the layer-2 entry; they do not stop an attacker who later holds valid layer-3 credentials and moves east-west",
                "VLAN tagging alone stops all east-west movement",
                "A stateful firewall at the internet edge stops same-broadcast-domain attacks",
                "802.1X prevents all physical-port attacks, including those by compromised insiders"
              ],
              "a": 0,
              "why": "Port security, DHCP snooping and 802.1X constrain exactly the layer-1/2 entry the surface breakdown describes; once an attacker holds a valid identity and address, east-west movement is an authorization problem those controls never see.",
              "d": {
                "1": "VLANs segment broadcast domains, but a foothold inside the VLAN still moves freely within it; tagging alone is not movement control.",
                "2": "The perimeter firewall never sees same-broadcast-domain traffic; it governs traffic crossing the edge, which is north-south.",
                "3": "802.1X authenticates the port, which helps nothing once an authenticated-but-compromised device or insider is already on the network."
              }
            }
          ],
          "puzzle": {
            "q": "New company laptops ship with Telnet enabled and the default admin password printed on a laminated card beside every desk. No zero-day is involved. What vulnerability class is this?",
            "hint": "Nothing is broken in the code; what is broken in the setup?",
            "answer": "Weak configuration and default credentials. Hardening (changing default passwords and disabling unused services like Telnet) closes the easiest attack surface before you buy any fancy tools."
          },
          "analogy": {
            "model": "Your attack surface is the outside of a house: every door, window, pet flap and skylight is a point where someone could try to get in. Minimizing the surface is bricking up the windows you never open.",
            "breaks": "A bricked window stays bricked, but a disabled service can be quietly re-enabled by an update or a helpful admin, so surface reduction needs verification, not just configuration. And a house's surface is fixed by its walls, while an organization's grows with every supplier, SaaS app and device added, which is why supply chain and cloud are named vectors."
          },
          "practice": {
            "worked": "Shrink this surface: internet-facing RDP on default 3389, SMB reachable externally, and a vendor portal. Reason: exposed RDP invites credential attacks, external SMB invites worm propagation, the portal invites application attacks. Least-functionality move: close 3389 at the edge behind the VPN, restrict SMB to internal zones, keep the portal patched and fronted by a WAF. Narrate the rule: every closed path is a removed vector, and the best answer eliminates the most attacker paths while breaking the fewest legitimate ones.",
            "step2": "Now the vector is given as removable media. Finish the classification: which named technique drops an infected USB where staff will find it, and which two controls pair with the media policy?",
            "step2sol": "Baiting, the lure-based technique that tempts the finder with a dropped device. It pairs with disabling autorun and scanning media on mount, plus awareness training that reframes found USB sticks as hostile. The exam wants technique first, control second.",
            "step3": "Half done: an unpatchable legacy inventory server is the biggest remaining point on your surface. You know the guide calls isolation a compensating control. Write the two-sentence justification that gets the isolation approved, naming which risk each element, the segment, the rules and the monitoring, retires.",
            "step3sol": "Isolation removes the paths an attacker could reach while the system stays unpatched: the segment cuts lateral routes, allow-list rules keep only required flows, and monitoring proves the boundary holds. The framing that wins approval: patching is impossible, and isolation reduces exploitability to near zero for the same risk, which is the compensating standard of equivalent or better protection.",
            "blank": "Blank slate: given an nmap-style service listing for one host, produce a surface-reduction plan. For each open port mark keep, close or tunnel with a one-line justification, then state which closure removes the most attack paths per unit of user pain."
          },
          "critique": {
            "brief": "This change request justifies widening an attack surface. It cites the right vocabulary and applies one term wrongly.",
            "code": "CHANGE REQUEST CR-8821\nAction: open inbound TCP 22 (SSH) from 0.0.0.0/0 to\nthe build server, replacing the current VPN-only rule.\nJustification: SSH is an encrypted, secure protocol,\nso this does not increase our attack surface.\nRisk: low - SSH is hardened by default",
            "fix": "The wrong application: a secure protocol does not shrink the attack surface. SSH encryption reduces eavesdropping risk, but any internet-reachable SSH listener is a credential-attack and key-management surface, and hardened by default repeats the exact default-configuration fallacy the hardening material warns about. Fix: keep the VPN-restricted scope, or justify the change with compensating controls such as key-only authentication, rate limiting and a source allowlist, and state honestly that the surface increases but is managed."
          }
        },
        {
          "id": "tv-vulnmgmt",
          "title": "Vulnerability Types & Management",
          "mins": 20,
          "tag": "SY0-701 Section 8",
          "intro": "<p><strong>Vulnerability management</strong> is the continuous loop of finding, scoring, prioritizing, and patching weaknesses before attackers exploit them. Know the core naming and scoring tools: <strong>CVE</strong> (unique bug ID), <strong>CVSS</strong> (0 to 10 severity score), and <strong>zero-day</strong> (a flaw exploited before a patch exists).</p>",
          "explain": "<div class=\"explain\"><h4>Vulnerability types to know</h4><ul><li><strong>Zero-day</strong>: an unknown flaw with no vendor patch yet.</li><li><strong>Memory corruption</strong>: buffer overflows, use-after-free, and race conditions (like TOCTOU: Time-of-Check to Time-of-Use).</li><li><strong>Web &amp; config flaws</strong>: SQL injection, XSS, default credentials, weak TLS, and open cloud buckets.</li></ul><h4>The vulnerability management lifecycle</h4><ol><li><strong>Identify</strong>: run authenticated vulnerability scanners (more accurate than unauthenticated scans) and check threat feeds.</li><li><strong>Analyze &amp; prioritize</strong>: combine <strong>CVSS</strong> score with real-world context (is it internet-facing? Is an active exploit listed in CISA KEV?).</li><li><strong>Remediate</strong>: patch, reconfigure, or apply a compensating control (like a WAF rule or network block) if patching must wait.</li><li><strong>Validate</strong>: re-scan to confirm the fix actually worked.</li></ol><h4>Scanning, code testing, and threat intel sharing</h4><ul><li><strong>Scan accuracy</strong>: a <strong>false positive</strong> flags a flaw that does not exist; a <strong>credentialed scan</strong> logs into hosts to check local patch levels far more accurately than an unauthenticated scan.</li><li><strong>Memory flaws</strong>: watch for <strong>integer overflow</strong> (a counter wraps past its max value) alongside buffer overflows and TOCTOU race conditions.</li><li><strong>Application testing</strong>: <strong>SAST</strong> inspects source code before it runs; <strong>DAST</strong> tests the running app from outside; <strong>fuzzing</strong> feeds malformed/random inputs to trigger crashes.</li><li><strong>Threat intelligence exchange</strong>: <strong>STIX</strong> defines the structured threat indicator format, and <strong>TAXII</strong> is the transport protocol used to share STIX feeds automatically.</li></ul></div>",
          "simple": {
            "title": "Vuln management loop",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">discover</text><rect x=\"220\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"295\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">prioritize</text><rect x=\"410\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"485\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">remediate</text><rect x=\"600\" y=\"46\" width=\"90\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"645\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">verify</text></svg>"
          },
          "artifact": {
            "caption": "CVSS severity triage board",
            "type": "table",
            "body": "<span class=\"err\">CVE-2026-22114  CVSS 9.8 CRITICAL  RCE in internet-facing file service</span>\nCVE-2026-18830  CVSS 7.5 HIGH      SQLi in customer portal search\nCVE-2026-04517  CVSS 5.3 MEDIUM    XSS in internal wiki (auth required)\nCVE-2025-99120  CVSS 3.1 LOW       verbose error page leaks framework\n\nDECISION RULES (from guide severity levels)\ncritical/high -> significant damage potential, remediate immediately\nmedium        -> adverse consequences eventually, schedule by impact\nlow           -> limited impact, fold into ongoing maintenance\n\nSCAN RESULT LEDGER\nfinding confirmed real        -> true positive\n<span class=\"hl\">benign flagged as malicious   -> false positive (noisy, tune rules)</span>\n<span class=\"err\">attack missed by scanner      -> false negative (dangerous)</span>",
            "notes": "<p><span class=\"an\">Read</span>The board shows CVSS scores driving triage: 9.8 internet-facing RCE first, 3.1 low folded into maintenance. The ledger maps the four result classes, with the false negative flagged as the dangerous one because it hides an active attack.</p>"
          },
          "diagram": {
            "title": "From scan to patch",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"60\" width=\"120\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"85\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">scan</text><rect x=\"185\" y=\"60\" width=\"120\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"245\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CVE match</text><rect x=\"345\" y=\"60\" width=\"120\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"405\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CVSS rank</text><rect x=\"505\" y=\"60\" width=\"180\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"595\" y=\"83\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">patch / mitigate</text><text x=\"595\" y=\"103\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">rescan to verify</text><line x1=\"145\" y1=\"85\" x2=\"178\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"185,85 175,80 175,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"305\" y1=\"85\" x2=\"338\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"345,85 335,80 335,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"465\" y1=\"85\" x2=\"498\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"505,85 495,80 495,90\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"150\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">window of vulnerability: exploit active to exploit irrelevant</text></svg>"
          },
          "recall": "CVE names the bug, CVSS scores severity (0-10), zero-day has no patch yet. Prioritize internet-facing, actively exploited flaws and always re-scan after patching.",
          "quiz": [
            {
              "q": "A scanner reports CVE-2026-22114, CVSS 9.8, remote code execution in an internet-facing service, plus three lower-scored findings. Per the guide's severity levels, what happens first?",
              "o": [
                "All findings are remediated in next quarter's maintenance window",
                "The critical internet-facing RCE is remediated immediately",
                "The low finding is fixed first because it is quickest",
                "Scoring is rerun manually before any remediation"
              ],
              "a": 1,
              "why": "Critical and high vulnerabilities can cause significant damage and require immediate attention, exactly how the artifact's board ranks the 9.8 RCE.",
              "d": {
                "0": "Next-quarter remediation of a 9.8 internet-facing RCE directly contradicts the decision rule that critical and high findings demand immediate attention.",
                "2": "Quickest-first inverts prioritization: the low finding has limited impact and explicitly belongs to ongoing maintenance, not the front of the queue.",
                "3": "Manual rescoring delays action on a known-critical finding, and the artifact's board already encodes the guide's severity decisions."
              }
            },
            {
              "q": "A researcher publishes complete exploit code for a new vulnerability immediately, without coordinating with the vendor, accepting possible harm. Which disclosure style is this?",
              "o": [
                "Responsible disclosure limited to need-to-know details",
                "Full disclosure without regard to additional harm",
                "Ethical disclosure through a paid bounty platform",
                "Coordinated disclosure under an NDA"
              ],
              "a": 1,
              "why": "Full disclosure makes all details public without regard to additional harm such as adversary exploitation; responsible disclosure withholds weaponizable detail.",
              "d": {
                "0": "Withholding need-to-know detail is responsible disclosure's definition; the scenario's everything-immediately-harm-accepted is the other style.",
                "2": "Ethical disclosure publishes findings to inform users; the bounty platform is decoration, and the defining feature here is releasing exploit code regardless of harm.",
                "3": "Coordinated disclosure under NDA is the opposite of publishing complete exploit code immediately."
              }
            },
            {
              "q": "Which flaw occurs when an outcome depends on events executing in an order and timing the developer did not intend?",
              "o": [
                "Integer overflow flipping a positive count negative",
                "A race condition around timing-dependent execution",
                "Null pointer dereferencing an invalid address",
                "DLL injection loading a malicious library"
              ],
              "a": 1,
              "why": "Race conditions are engineered timing failures; the other options are distinct memory and library attacks defined separately in the guide.",
              "d": {
                "0": "Integer overflow is arithmetic exceeding fixed bounds; the timing-and-ordering dependency in the stem is the race-condition signature.",
                "2": "Dereferencing an invalid pointer crashes or hijacks a process; nothing in the stem touches invalid memory addresses.",
                "3": "DLL injection forces a legitimate process to load a malicious library, an execution technique rather than a timing flaw."
              }
            },
            {
              "q": "During a configuration review you find this line in sudoers: svc_backup ALL=(root) NOPASSWD: /usr/bin/rsync. Which mechanism from the earlier Linux material turns this exact line into a root-equivalent foothold, and what change keeps backups working while closing it?",
              "o": [
                "rsync's -e or --rsh option executes a caller-chosen program, so scope the rule to the exact command line with pinned arguments or wrap it in a restricted script",
                "NOPASSWD cannot be exploited; it only removes prompt friction",
                "Deleting the rule and granting svc_backup full sudo is the fix",
                "Moving the entry into /etc/sudoers.d makes it safe"
              ],
              "a": 0,
              "why": "The earlier lesson: any binary that can spawn processes widens its own grant, and rsync's -e runs a caller-supplied command. Pin the exact invocation, path plus fixed arguments, or delegate to a purpose-built wrapper so the grant cannot be repurposed.",
              "d": {
                "1": "NOPASSWD removes the password prompt, not the privilege; the escape hatch lives in rsync's own flags, and prompt friction was never the risk.",
                "2": "Full sudo is strictly worse: it converts a narrow over-grant into exactly the broad, unscoped privilege the rule was trying to avoid.",
                "3": "File location changes organization, not matching semantics; the over-broad path match behaves identically from a drop-in file."
              }
            }
          ],
          "puzzle": {
            "q": "Your ops team patches a critical RCE bug and verifies the fix, yet the weekly vulnerability scanner still flags it as Critical. What type of scan result is this, and why did it happen?",
            "hint": "Many scanners read version banners instead of testing the actual exploit.",
            "answer": "A false positive. The scanner likely matched an unupdated version banner (common with backported Linux patches) rather than verifying the vulnerable behavior."
          },
          "analogy": {
            "model": "Vulnerability management is dental care: the scan is the X-ray, prioritization is deciding which cavity hurts worst, the patch is the filling, and the rescan is the follow-up appointment that proves the filling held.",
            "breaks": "X-rays show every cavity including ones too small to treat, and scanners show every matching signature including ones not exploitable, because severity is not risk. Teeth do not regress after a filling, but systems drift: a golden image rebuilt last month may already be missing this week's patch, so the loop never closes permanently."
          },
          "practice": {
            "worked": "Triage the artifact board: CVE-2026-22114 at 9.8, RCE, internet-facing. Reason: severity critical, exposure external, exploitation trivial, so the decision rules say remediate immediately. The 3.1 verbose-error finding folds into ongoing maintenance. Narrate the ranking rule: severity times exposure times exploitability, and the what-first answers fall out of it.",
            "step2": "Now the critical RCE has no vendor patch and exploitation is in the wild. You know this is a zero-day. Finish the response: name the compensating pair and the lifecycle stage where verification happens.",
            "step2sol": "Compensate with virtual patching, IPS or WAF rules blocking the exploit pattern, plus segmentation of the affected hosts. Verification lives in the remediate-then-verify tail of the loop: rescan and confirm the compensating rules actually block a test of the exploit pattern.",
            "step3": "Half done: leadership asks whether the scanned findings are the whole story. Which result classification is the silent killer, why, and which process artifact exposes it?",
            "step3sol": "The false negative: a real flaw or abnormal activity present but unreported, dangerous because no alert fires and no ticket exists. It hides in unscanned assets, weak scanner credentials and signature gaps, and the exposure comes from a coverage reconciliation comparing the asset inventory against what the scanner actually authenticated to and scanned.",
            "blank": "Blank slate: given a scan export of twenty-five findings with IDs, CVSS scores, hosts and exposure tags, produce a remediation plan: rank order with reasoning, compensating controls for anything unpatchable this quarter, and the verification step for each of the top five."
          },
          "critique": {
            "brief": "This vulnerability-management policy clause survived legal review. It quietly breaks the lifecycle in one place and misprioritizes in another.",
            "code": "VULN MGMT POLICY v3, section 4.2\nAll critical (CVSS 9.0+) findings shall be remediated\nwithin 7 days of scan. Findings below 7.0 are handled\nin the quarterly maintenance window. Scan results are\ndeleted after remediation to reduce storage. No other\nseverity inputs are considered.",
            "fix": "The quiet break: deleting scan results after remediation destroys the verification record, and the rescan-and-compare step plus any later audit of what was fixed and when both need the history; findings, like logs, need a retention policy. The misprioritization: ranking on CVSS alone ignores exposure and exploitability, which the guide's own decision rules fold in, so a 9.8 on an isolated host and a 7.5 on the internet edge do not always queue in score order."
          }
        },
        {
          "id": "tv-social",
          "title": "Social Engineering & Third-Party Risk",
          "mins": 15,
          "tag": "SY0-701 2.7-2.8",
          "intro": "<p><strong>Social engineering</strong> hacks people instead of software by exploiting trust, urgency, authority, or fear. Meanwhile, <strong>third-party / supply chain risk</strong> happens when an attacker breaches a trusted vendor or software update to reach your network.</p>",
          "explain": "<div class=\"explain\"><h4>Social engineering techniques</h4><ul><li><strong>Phishing</strong>: mass deceptive emails. <strong>Spear phishing</strong> targets a specific person/team; <strong>Whaling</strong> targets executives (CEO/CFO).</li><li><strong>Vishing</strong>: phone/voice phishing. <strong>Smishing</strong>: SMS text phishing.</li><li><strong>Pretexting</strong>: inventing a believable story (like pretending to be IT helpdesk) to extract secrets.</li><li><strong>Watering hole</strong>: compromising a legitimate website your target group visits frequently.</li><li><strong>Typosquatting</strong>: registering lookalike domains (like <code>g00gle.com</code>).</li><li><strong>Tailgating / Piggybacking</strong>: following an employee through a badge-locked door.</li></ul><h4>Managing third-party &amp; vendor risk</h4><p>Vet vendors before onboarding (security questionnaires, SOC 2 reports), define breach-notification timelines in contracts/SLAs, limit vendor accounts to least privilege, and monitor supply-chain dependencies.</p></div>",
          "simple": {
            "title": "SE by channel",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"35\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">email: phishing</text><rect x=\"275\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"375\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">voice: vishing</text><rect x=\"515\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SMS: smishing</text><rect x=\"120\" y=\"80\" width=\"480\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">physical: tailgate | shoulder surf | USB drop</text></svg>"
          },
          "artifact": {
            "caption": "Social engineering recognition drill",
            "type": "table",
            "body": "SCENARIO                                                   TECHNIQUE\n---------------------------------------------------------- ---------------\n<span class=\"err\">email to CFO, urgent wire transfer, spoofed CEO signature   whaling</span>\nSMS: \"your parcel is held, pay 1.99 redelivery\"             smishing\ncall: \"IT helpdesk, read me your MFA code\"                  vishing\nUSB stick in the parking lot labeled \"payroll 2027\"         baiting\nentering the badge-controlled door behind a smiling admin   tailgating\n<span class=\"err\">registered facbook.com to harvest logins                    typosquatting</span>\n<span class=\"err\">poisoned DNS sends staff to a lookalike banking portal      pharming</span>\n\nTHIRD-PARTY DATA RISKS\n1. vendor granted access to your data\n2. vendor hosts the data or its backups\nprecautions: equal protections, monitor/audit access, compliance impact",
            "notes": "<p><span class=\"an\">Read</span>Each scenario line is a one-clue exam question: target rank makes it whaling, the channel makes it smishing or vishing, and the lookalike domain spelling makes it typosquatting. The third-party block lists the guide's two data risks and three precautions verbatim.</p>"
          },
          "recall": "Phishing (email), spear (targeted), whaling (execs), vishing (voice), smishing (SMS), watering hole (compromised site). Vet vendors and limit their access.",
          "quiz": [
            {
              "q": "An attacker registers instagarm.com and harvests credentials from users who mistype the real site. Which technique is this?",
              "o": [
                "Pharming via DNS cache poisoning",
                "Watering hole compromise of a visited site",
                "Typosquatting, also called URL hijacking",
                "Angler phishing on social media"
              ],
              "a": 2,
              "why": "Registering misspelled domains of popular sites to capture sensitive information is typosquatting, exactly as the artifact's drill lists.",
              "d": {
                "0": "DNS cache poisoning is pharming's mechanism; the scenario has no poisoned resolver, only a misspelled registered domain catching mistyped traffic.",
                "1": "A watering hole compromises a site the target group already visits; here the attacker registered a new lookalike rather than infecting a legitimate one.",
                "3": "Angler phishing operates on social media platforms; nothing in the stem involves social media."
              }
            },
            {
              "q": "Per the artifact's third-party block, which two data risks dominate when using a vendor?",
              "o": [
                "Unpatched vendor software and missing NDAs",
                "Vendor access to your data, and the vendor hosting the data or its backups",
                "Vendor staff turnover and shared credentials",
                "Cross-border latency and contract renewal timing"
              ],
              "a": 1,
              "why": "The guide names exactly two data risks: the vendor may need access to your data, and the vendor may host the data or its backups.",
              "d": {
                "0": "Unpatched vendor software and missing NDAs are real concerns but not the guide's two named data risks, and the stem asks for that pair.",
                "2": "Staff turnover and shared credentials are vendor-internal issues, not the two data risks of relying on a third party.",
                "3": "Latency and renewal timing are operational concerns; neither touches data risk."
              }
            },
            {
              "q": "A person without authorization slips through a reserved door close behind a badged employee. A second person asks a badged employee to hold the door and enters with their consent. These are respectively:",
              "o": [
                "Piggybacking and tailgating",
                "Tailgating and piggybacking",
                "Both tailgating, differing only in speed",
                "Both authorized entry under escort policy"
              ],
              "a": 1,
              "why": "Tailgating is following an authorized person without authorization; piggybacking is entering with the employee's permission.",
              "d": {
                "0": "The pair is swapped: following without authorization is tailgating, entering with the badge holder's permission is piggybacking.",
                "2": "Speed distinguishes nothing; the authorization of the badge holder is the entire definitional line.",
                "3": "Tailgating is explicitly unauthorized, so calling both authorized erases the distinction the question tests."
              }
            },
            {
              "q": "After a whaling near-miss, the firm mandates MFA on all executive email. An attacker then runs a real-time proxy phishing page and relays a live OTP to sign in as the executive. Which property from the earlier phishing-resistance material would have blocked this, and why does OTP-based MFA not?",
              "o": [
                "FIDO2 or WebAuthn binds the ceremony to the origin and signs a per-site challenge, so a proxy for example.com cannot replay credentials minted for it; OTP codes are bearer secrets a real-time proxy can forward within their validity window",
                "FIDO2 is stronger because biometrics cannot be phished at all",
                "OTP fails because six-digit codes are too short; longer codes fix it",
                "FIDO2 blocks this because going passwordless removes the phishing surface entirely"
              ],
              "a": 0,
              "why": "The earlier lesson: WebAuthn signs an origin-specific challenge, so the response is useless to any other origin and the proxy gets a credential that only works against itself. OTP is a bearer factor; whoever sees it inside the window can use it, which is exactly how relay kits defeat SMS and TOTP.",
              "d": {
                "1": "Biometric presence is a usability property of some FIDO2 authenticators, not the anti-phishing mechanism; origin binding of the possession key is.",
                "2": "Code length is irrelevant when the code is forwarded in real time; relay kits spend the code well inside its validity window.",
                "3": "Going passwordless removes one phishing surface, but OTP would relay just the same; the blocking property is the origin-bound signing ceremony."
              }
            }
          ],
          "puzzle": {
            "q": "The CFO gets a text: 'CEO here, wire $240k by 3pm.' She calls the phone number printed at the bottom of the text to verify, hears a convincing voice, and sends the money. Why did her callback check fail?",
            "hint": "Who chose the phone number she called?",
            "answer": "She verified using the attacker's own phone number from the smishing text. True out-of-band verification always uses a trusted number from the company directory, never one inside the suspicious message."
          },
          "analogy": {
            "model": "Social engineering is picking a lock made of emotion: fear, urgency, curiosity and guilt are the tension wrenches, and the target's trust in authority is the pin set. Every named technique is a different doorway into the same lock.",
            "breaks": "Locks do not improve with use, but people do, and awareness training genuinely hardens this lock. The model also breaks at scale: a technical lock fails identically for everyone, while an emotional one fails idiosyncratically, which is why the guide calls social engineering less predictable than any software flaw."
          },
          "practice": {
            "worked": "Classify the artifact drill line: email to the CFO, urgent wire transfer, spoofed CEO signature. Channel is email, so the phishing family; target is a senior executive, so whaling. Emotions: urgency plus authority. Narrate the naming rule: channel first, target second, and those two axes name every technique in the catalog.",
            "step2": "Now the channel is SMS: your parcel is held, pay 1.99 redelivery. Name the technique, the emotion it pulls, and the control that scales against it.",
            "step2sol": "Smishing, SMS-borne phishing pulling curiosity plus mild fear of loss. The scaling control is awareness training paired with a reporting button, so one recipient's report becomes everyone's warning. The exam accepts awareness as the primary mitigation for the entire phishing family.",
            "step3": "Half done: an attacker poisons DNS so staff reach a lookalike login page. You know the technique is pharming. Complete the defense pairing and the discrimination: why is domain monitoring, the typosquatting defense, the wrong answer here?",
            "step3sol": "Pharming's pairing is DNSSEC and resolver hygiene, because the attack corrupts resolution itself and validating responses fixes the root cause. Domain monitoring watches for newly registered lookalike names, which targets typosquatting; here no fake domain was registered, the real path was poisoned, so that defense never fires.",
            "blank": "Blank slate: write a one-page tailgating and piggybacking drill for reception staff: define both terms with the authorization difference, give the two physical controls that address them, and include a three-line script for politely challenging an unbadged follower."
          },
          "critique": {
            "brief": "This vendor-agreement clause will be signed by both parties as-is. One sentence quietly transfers accountability that cannot be transferred.",
            "code": "VENDOR AGREEMENT EXCERPT - DATA HANDLING\nThe vendor shall apply protections equal to those used\nfor on-premises storage, shall permit monitoring and\nauditing of vendor access, and shall host backups in\na second region.\nAccountability: upon go-live, liability for any breach\nof hosted customer data transfers to the vendor.",
            "fix": "The non-transferable sentence is the accountability one: outsourcing a service never outsources legal accountability, so your organization still answers to regulators and customers for a vendor-caused breach even under full indemnification, which is the same reason GDPR keeps breach responsibility with the controller. Fix: keep the vendor obligations as written and restate accountability as contractual liability plus cooperation duties on the vendor's side, with regulatory accountability remaining yours."
          }
        }
      ],
      "challenge": [
        {
          "q": "A marketing firm's designer plugs in a USB drive found in the lobby labeled 'Conference Photos', which installs malware. Which vector and technique combination is correct?",
          "o": [
            "Message-based vector, phishing",
            "Lure-based vector, baiting",
            "Supply chain vector, watering hole",
            "Wireless vector, evil twin"
          ],
          "a": 1,
          "why": "A dropped, infected USB drive that tempts the finder is baiting, a lure-based vector from the guide's catalog.",
          "d": {
            "0": "Message-based vectors ride email, SMS, IM and social platforms; a physically dropped USB stick is found in the real world, not received in a message.",
            "2": "Supply chain compromises a vendor or update mechanism so the attacker arrives inside trusted deliveries, and watering hole infects sites the group visits; a lobby USB drive is neither channel.",
            "3": "Wireless vectors and evil twins operate over radio connections; the USB stick never touched a network."
          }
        },
        {
          "q": "An attacker poisons a DNS cache so bank customers reach a lookalike site and enter credentials. Which technique and mitigation pair is correct?",
          "o": [
            "Typosquatting, mitigated by domain monitoring",
            "Pharming, mitigated by DNSSEC and resolver hygiene",
            "Watering hole, mitigated by web filtering",
            "Vishing, mitigated by callback verification"
          ],
          "a": 1,
          "why": "Pharming redirects victims via DNS cache poisoning; DNSSEC validation and resolver controls address it directly.",
          "d": {
            "0": "Typosquatting registers misspelled domain names to catch mistyped traffic; no fake domain was registered here, the legitimate resolution path itself was poisoned.",
            "2": "A watering hole compromises sites the target group already visits; the attack modified DNS resolution, not any website.",
            "3": "Vishing is phone-based social engineering; the scenario has no call, only poisoned cache entries steering browsers."
          }
        },
        {
          "q": "A retail chain stores its cardholder data archive with a hosting vendor. Which precaution set matches the guide's requirements?",
          "o": [
            "Trust the vendor's compliance logo and skip audits",
            "Apply equal protections, monitor and audit vendor access, and assess compliance impacts",
            "Move the archive back on-premises and end the contract",
            "Encrypt only during transmission to the vendor"
          ],
          "a": 1,
          "why": "The guide lists exactly these three precautions for third-party data storage; compliance logos do not remove the audit duty.",
          "d": {
            "0": "Compliance logos attest to the vendor's certification, not to your data's handling, and the guide's whole point is that trusting logos removes the audit duty you still owe.",
            "2": "Ending the contract may be a business decision but it is not a control set, and the question asks which precautions match the guide's requirements for using the vendor.",
            "3": "Encrypting only in transit leaves the archive plaintext at rest on vendor systems; the guide demands equal protections, monitored access and compliance review, which transmission-only encryption fails."
          }
        },
        {
          "q": "Which actor is defined by the ongoing ability to compromise security and maintain access using varied tools and techniques?",
          "o": [
            "Gray hat hacker",
            "Advanced persistent threat",
            "Insider second-streamer",
            "Criminal syndicate affiliate"
          ],
          "a": 1,
          "why": "That persistence-focused definition is the guide's description of an APT, typically associated with state actors.",
          "d": {
            "0": "Gray hat hackers employ black-hat techniques for white-hat objectives, like unauthorized auditing; the definition in the stem says nothing about objectives and everything about persistent access.",
            "2": "Insider second-streamers and spies are insider categories defined by their relationship to the organization; the stem's defining trait is ongoing compromise capability, which is not insider-specific.",
            "3": "Criminal syndicate affiliates are profiled by profit motive and cross-jurisdiction operation; the persistence definition belongs to a different actor entirely."
          }
        },
        {
          "q": "A vulnerability is being exploited in the wild and the vendor has not yet shipped a fix. The security team segments the affected hosts and adds virtual patching at the firewall. The vulnerability is a:",
          "o": [
            "Race condition with a compensating control",
            "Zero-day being handled with compensating controls",
            "False positive handled by tuning",
            "Deprecated finding awaiting vendor EOL notice"
          ],
          "a": 1,
          "why": "Exploitation before a patch exists is the zero-day definition, and the segmentation and virtual patching are compensating measures until a real patch lands.",
          "d": {
            "0": "A race condition depends on event ordering and timing; the stem's defining facts are in-the-wild exploitation and a missing patch, which say nothing about timing flaws.",
            "2": "A false positive is a scan result misclassifying a benign condition; the vulnerability is confirmed exploited, which is the opposite of a scanner error.",
            "3": "Deprecated or end-of-life findings concern products past support; an unpatched but actively exploited current vulnerability is the zero-day window, not a lifecycle notice."
          }
        }
      ]
    },
    {
      "id": "sec-crypto",
      "title": "Cryptography",
      "code": "CRY3",
      "skill": "Choose the right hash, cipher suite, salt, and PKI certificate flow for Security+ exam scenarios.",
      "blurb": "CompTIA Security+ (SY0-701) cryptography: hashing, encryption, cipher suites, salting, and PKI.",
      "tags": "hashing sha256 aes rsa stream block cipher digital signature pki ca ocsp salting pbkdf2 blockchain",
      "subs": [
        {
          "id": "cry-hash",
          "title": "Hashing & Encryption Foundations",
          "mins": 17,
          "tag": "SY0-701 3.1-3.2",
          "intro": "<p>Cryptography splits into three foundations: <strong>Hashing</strong> (one-way fingerprints for integrity), <strong>Symmetric encryption</strong> (one shared key for fast confidentiality), and <strong>Asymmetric encryption</strong> (public/private key pair for key exchange and digital signatures).</p>",
          "explain": "<div class=\"explain\"><h4>Hashing (Integrity)</h4><p>Turns any input into a fixed-length digest. You cannot reverse a hash. Changing 1 bit changes the entire output (avalanche effect). Use <strong>SHA-256</strong> or <strong>SHA-3</strong>; avoid legacy <strong>MD5</strong> and <strong>SHA-1</strong> because attackers can create <strong>collisions</strong> (two different inputs with the same hash, often via birthday attacks).</p><h4>Symmetric vs. Asymmetric encryption</h4><ul><li><strong>Symmetric (AES, ChaCha20)</strong>: same key encrypts and decrypts. Very fast for bulk data, but sharing the key safely is hard.</li><li><strong>Asymmetric (RSA, ECC/ECDSA, Ed25519)</strong>: public key encrypts (or verifies signatures); private key decrypts (or creates signatures). Slower, so used for handshakes and signatures.</li></ul><h4>Digital signatures</h4><p>To sign a message, you hash it and encrypt the hash with your <strong>private key</strong>. Anyone with your <strong>public key</strong> can verify both <strong>integrity</strong> and <strong>non-repudiation</strong>.</p></div>",
          "simple": {
            "title": "Three primitives",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">hash: integrity</text><rect x=\"270\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">symmetric: speed</text><rect x=\"500\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">asymmetric: trust</text></svg>"
          },
          "artifact": {
            "caption": "Primitive comparison bench notes",
            "type": "table",
            "body": "PROPERTY        HASH          SYMMETRIC          ASYMMETRIC\n--------------  ------------  -----------------  ---------------------\nkeys            none          one shared secret  public + private pair\nspeed           fast          fastest (bulk)     slow (compute heavy)\nanswers         integrity     confidentiality    identity + key exchange\nreversible      no            yes                yes (with pair key)\nexample         SHA-256       AES-256            RSA, ECC\nsizes           256-bit dig.  128-bit blocks     2048/4096-bit keys\n\nTRAPS\n<span class=\"err\">MD5 (128-bit) = legacy, collision-prone</span>\n<span class=\"err\">birthday attack hunts hash collisions to forge signatures</span>\n<span class=\"err\">same key + reused IV on a stream cipher = keystream reuse failure</span>",
            "notes": "<p><span class=\"an\">Read</span>The bench shows the one-line exam answers: hashing is irreversible integrity, symmetric is fast bulk confidentiality with a shared secret, asymmetric is slow identity and key exchange. Note the MD5 and IV-reuse traps.</p>"
          },
          "diagram": {
            "title": "Symmetric vs asymmetric workflow",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"40\" width=\"140\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"100\" y=\"70\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">sender</text><rect x=\"550\" y=\"40\" width=\"140\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"620\" y=\"70\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">receiver</text><rect x=\"250\" y=\"30\" width=\"220\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"57\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">same key both ends</text><text x=\"360\" y=\"75\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">symmetric: fast, bulk</text><rect x=\"250\" y=\"120\" width=\"220\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"147\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">encrypt pub, decrypt priv</text><text x=\"360\" y=\"165\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">asymmetric: slow, exchange</text><line x1=\"170\" y1=\"65\" x2=\"242\" y2=\"52\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"478\" y1=\"52\" x2=\"544\" y2=\"65\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"170\" y1=\"145\" x2=\"242\" y2=\"142\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"478\" y1=\"142\" x2=\"544\" y2=\"145\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/></svg>"
          },
          "recall": "Hash = one-way integrity (SHA-256; avoid MD5/SHA-1). Symmetric = shared key, fast (AES). Asymmetric = key pair for handshakes and digital signatures (RSA/ECC).",
          "quiz": [
            {
              "q": "A system encrypts real-time voice traffic one byte at a time using a keystream derived from a secret key and an initialization vector. Which description matches?",
              "o": [
                "A block cipher padding plaintext to 128-bit boundaries",
                "A stream cipher combining plaintext with key and IV generated keystream",
                "An asymmetric cipher using a public-private key pair",
                "A hashing algorithm producing a fixed-length digest"
              ],
              "a": 1,
              "why": "Bit or byte-at-a-time encryption from a key plus IV is the stream cipher definition; block ciphers instead pad into fixed 128-bit blocks.",
              "d": {
                "0": "Padding to 128-bit boundaries is the block cipher's behavior; the stem describes byte-at-a-time keystream encryption, which is the stream definition.",
                "2": "Public-private pairs are asymmetric; the stem's single secret key plus IV is symmetric by construction.",
                "3": "Hashing is one-way with no IV; nothing reversible can match the described decryption behavior."
              }
            },
            {
              "q": "In the artifact's bench, which row property distinguishes asymmetric from symmetric encryption for key distribution?",
              "o": [
                "Speed, because asymmetric is fastest for bulk data",
                "Key count, because a public-private pair travels openly while a shared secret must be distributed securely",
                "Digest size, because asymmetric fixes output at 256 bits",
                "Reversibility, because only asymmetric can be decrypted"
              ],
              "a": 1,
              "why": "Both are reversible; the artifact's key-count row captures the real difference: public keys distribute freely, shared secrets do not.",
              "d": {
                "0": "Asymmetric is the slowest family, compute-heavy by the artifact's own speed row; bulk speed belongs to symmetric.",
                "2": "256-bit digests are hashing's output size; asymmetric keys run 2048 or 4096 bits and are not digests.",
                "3": "Both symmetric and asymmetric are reversible; reversibility separates them from hashing, not from each other."
              }
            },
            {
              "q": "An attacker finds two different documents with the same SHA-1 hash to substitute a benign contract for a signed one. Which attack is this?",
              "o": [
                "A rainbow table attack against stored passwords",
                "A birthday attack exploiting hash collisions",
                "A pass-the-hash reuse of a credential blob",
                "A known-plaintext attack on a stream cipher"
              ],
              "a": 1,
              "why": "Brute-forcing hash collisions to forge a signature is the birthday attack, exactly the guide's use case.",
              "d": {
                "0": "Rainbow tables target stored password hashes; substituting a signed document via a collision is the signature-forgery scenario the guide reserves for birthday attacks.",
                "2": "Pass-the-hash reuses captured NTLM credential material; no credential hashes were captured here, only document collisions forged.",
                "3": "Known-plaintext attacks work against ciphers given a plaintext-ciphertext sample; the stem involves only hash collisions."
              }
            },
            {
              "q": "The earlier crypto bench ran openssl enc -aes-256-cbc -pbkdf2 -salt and produced a Salted__ header, with a different ciphertext on every run of identical input that still decrypted with the same passphrase. At exam depth, which property does that salt provide, and why does fresh ciphertext per run not break decryptability?",
              "o": [
                "The salt randomizes key derivation per encryption so the derived key differs each run; the salt is stored in the clear header, so decryption re-derives the identical key from passphrase plus stored salt",
                "The salt encrypts the file a second time for extra confidentiality",
                "The salt is a checksum that verifies the passphrase before decryption begins",
                "Random-looking ciphertext means CBC is misbehaving; ECB should be used instead"
              ],
              "a": 0,
              "why": "The salt defeats precomputed key tables and guarantees freshness; because it travels in the clear header, the recipient recomputes the identical derived key. Secrecy of the salt is never required, only its presence and uniqueness, which is the same logic as password salting.",
              "d": {
                "1": "The salt never encrypts anything; it is an input to key derivation, which is exactly why it can sit in a public header.",
                "2": "No verification runs through the salt; a wrong passphrase simply derives the wrong key and decryption fails with a bad-decrypt error.",
                "3": "Random-looking ciphertext is the success case, since fresh salt and IV per run are what make modes like CBC safe against precomputation; ECB is the mode to avoid."
              }
            }
          ],
          "puzzle": {
            "q": "A developer stores credit card numbers hashed with plain SHA-256 so a database leak won't expose them. A pentester recovers almost every card number in one afternoon. Why?",
            "hint": "Does a hash have a secret key, and how many valid 16-digit card numbers exist for one bank prefix?",
            "answer": "Hashing provides integrity, not confidentiality. Because SHA-256 has no secret key and card numbers follow predictable patterns, an attacker can hash guesses offline and match them. Encrypt sensitive data instead."
          },
          "analogy": {
            "model": "A cryptographic hash is a blender: pour in a smoothie recipe and you can always verify a claimed recipe by re-blending and comparing, but you cannot un-blend the smoothie back into whole strawberries.",
            "breaks": "The blender model fails where the input space is tiny: with only so many ways to combine sixteen digits, an attacker pre-blends every candidate and matches yours, the rainbow-table problem that salt solves for passwords. And two different recipes occasionally blend into identical smoothies, which is the collision property SHA-256 makes impractical and MD5 no longer does."
          },
          "practice": {
            "worked": "Pick the primitive for: prove this downloaded ISO is unmodified. Reason: no secret is needed, only change detection, so hashing; algorithm SHA-256, since MD5 is legacy and collision-prone. Narrate the primitive interrogation: is a secret involved? No, so not encryption. Is bulk data involved? No. Is identity claimed? No, so not asymmetric. Hash it is.",
            "step2": "Now a secret IS required: protect forty gigabytes of backup at rest. The primitive is symmetric. Finish: state the block size and padding behavior from the guide, and the IV-reuse trap that comes with it.",
            "step2sol": "Block ciphers divide plaintext into 128-bit blocks and pad the final block, so a 1200-bit plaintext becomes ten blocks with eighty bits of padding. The trap: reusing an IV with the same key destroys the keystream's randomness and can expose relationships between messages, so a fresh IV per encryption is mandatory.",
            "step3": "Half done: two offices must exchange bulk files daily with both origin and integrity verified. You know the split: asymmetric bootstraps, symmetric moves data. Write the three-line handshake narrative naming which primitive does which job and where the certificate enters.",
            "step3sol": "One: asymmetric crypto verifies identities and establishes or exchanges the shared session key, with public keys traveling openly. Two: the bulk files flow under that fast symmetric session key. Three: each file carries a hash plus signature or MAC for integrity, and the certificate is what turns an untrusted public key into a trusted identity.",
            "blank": "Blank slate: given six requirements, integrity, bulk speed, identity, key distribution, password storage and a tamper-evident log, produce a primitive-selection table mapping each requirement to its primitive and algorithm family from the artifact, with one line each on why the runner-up primitive fails."
          },
          "critique": {
            "brief": "This design note from a storage team gets implemented next sprint. One sentence swaps two primitive families.",
            "code": "DESIGN NOTE - INTEGRITY FOR ARCHIVE TIER\nFiles are hashed with SHA-256 at write time. To also\nprotect confidentiality, we store the SHA-256 hash\nencrypted with AES-256, keyed by a password-derived\nkey. Restoration verifies integrity by re-hashing and\ncomparing against the decrypted hash.",
            "fix": "The swap: encrypting the hash protects the confidentiality of the digest, a pointless goal, while the forty gigabytes of file data itself sits in plaintext on the archive tier. The confidentiality requirement attaches to the data, so the files or the volume need encryption, with the hash stored in the clear or MAC'd. As written, an intruder reads every archive file and cannot read only the digests, which is the exact inversion the primitive-selection questions punish."
          }
        },
        {
          "id": "cry-suites",
          "title": "Cipher Suites & Use Cases",
          "mins": 15,
          "tag": "SY0-701 3.3-3.4",
          "intro": "<p>A <strong>cipher suite</strong> is a named bundle of crypto algorithms that a client and server agree to use during a TLS handshake. Reading a suite name like <code>ECDHE-RSA-AES128-GCM-SHA256</code> tells you the exact key exchange, authentication, bulk cipher, and hash in one line.</p>",
          "explain": "<div class=\"explain\"><h4>Decoding a cipher suite name</h4><p>Take <code>ECDHE-RSA-AES128-GCM-SHA256</code> from left to right:</p><ul><li><strong><code>ECDHE</code> (Key exchange)</strong>: Ephemeral Elliptic Curve Diffie-Hellman. The 'E' (ephemeral) gives you <strong>Perfect Forward Secrecy</strong> (fresh session keys every connection).</li><li><strong><code>RSA</code> (Authentication)</strong>: algorithm used by the server certificate to prove identity.</li><li><strong><code>AES128-GCM</code> (Bulk encryption)</strong>: AES with a 128-bit key in GCM mode (provides both encryption and integrity in one step).</li><li><strong><code>SHA256</code> (Hash / PRF)</strong>: used for key derivation and handshake integrity.</li></ul><h4>Choosing the right crypto for the job</h4><ul><li><strong>Data at rest</strong> (disks, databases): AES-256.</li><li><strong>Data in transit</strong> (web, APIs): TLS 1.3 with ECDHE + AES-GCM or ChaCha20-Poly1305.</li><li><strong>Low-power / IoT</strong>: lightweight ECC (smaller keys, faster than RSA) and ChaCha20.</li></ul></div>",
          "simple": {
            "title": "Suite anatomy",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"210\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">key exchange ECDHE</text><rect x=\"270\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">signature RSA</text><rect x=\"480\" y=\"46\" width=\"210\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"585\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">bulk AES-GCM + hash</text></svg>"
          },
          "artifact": {
            "caption": "Cipher suite decode: ECDHE-RSA-AES128-GCM-SHA256",
            "type": "code",
            "body": "SUITE: ECDHE-RSA-AES128-GCM-SHA256   (pre-TLS 1.3 form)\n\nECDHE        elliptic curve Diffie-Hellman Ephemeral\n             -> key agreement: both sides derive the same session key\nRSA          -> signature algorithm: authenticates the server key\nAES128-GCM   -> 128-bit AES, Galois Counter Mode: symmetric bulk cipher\nSHA256       -> 256-bit SHA for HMAC integrity\n\n<span class=\"hl\">TLS 1.3 EQUIVALENT: TLS_AES_256_GCM_SHA384</span>\n<span class=\"hl\">  - ephemeral key agreement only</span>\n<span class=\"hl\">  - signature type carried in the certificate, not the suite</span>\n  - suite lists bulk cipher + hash alone\n\nKEY EXCHANGE PUZZLE\nsymmetric: fast bulk, hard key distribution\nasymmetric: easy key distribution, too slow for bulk\nsolution: asymmetric bootstraps a symmetric session key",
            "notes": "<p><span class=\"an\">Read</span>The decode maps each suite token to its role, which is the exact exam skill. Note the TLS 1.3 change: signature moves into the certificate, so only bulk cipher and hash remain in the suite name.</p>"
          },
          "diagram": {
            "title": "Signature verification flow",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"30\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"110\" y=\"52\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">sender: hash msg</text><text x=\"110\" y=\"72\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">sign w/ private key</text><rect x=\"280\" y=\"30\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">message + signature</text><rect x=\"530\" y=\"30\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"610\" y=\"52\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">receiver: verify</text><text x=\"610\" y=\"72\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">pub key + re-hash</text><line x1=\"190\" y1=\"55\" x2=\"272\" y2=\"55\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"280,55 270,50 270,60\" fill=\"hsl(217 28% 55%)\"/><line x1=\"440\" y1=\"55\" x2=\"522\" y2=\"55\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"530,55 520,50 520,60\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"140\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">hashes match: integrity + origin proven</text><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">receiver can decrypt but not create = non-repudiation</text></svg>"
          },
          "recall": "Cipher suites bundle key exchange (ECDHE for forward secrecy), auth (RSA/ECDSA), bulk cipher (AES-GCM), and hash (SHA-256). Prefer AEAD modes like GCM.",
          "quiz": [
            {
              "q": "In the suite ECDHE-RSA-AES128-GCM-SHA256, which component lets the client and server derive the same symmetric bulk key?",
              "o": [
                "RSA, because it signs the certificate",
                "ECDHE, the ephemeral Diffie-Hellman key agreement",
                "AES128-GCM, the Galois Counter Mode encryption",
                "SHA256, the integrity hash"
              ],
              "a": 1,
              "why": "The key exchange component, here ECDHE, is what both sides run to derive the same bulk encryption session key.",
              "d": {
                "0": "RSA in the string signs; the key-agreement component, ECDHE, is what both sides actually run to derive the same bulk key.",
                "2": "AES-GCM encrypts bulk data after the key exists; it derives nothing.",
                "3": "SHA256 provides handshake integrity; it contributes no shared secret."
              }
            },
            {
              "q": "Why does a digital signature deliver non-repudiation that a shared-secret MAC cannot?",
              "o": [
                "Because MACs use weaker 128-bit hashes",
                "Because only the private key holder could have created the signature, and the receiver can verify but not produce it",
                "Because signatures are always longer than MACs",
                "Because MACs cannot protect integrity, only confidentiality"
              ],
              "a": 1,
              "why": "The guide's test: the recipient can decrypt authentication and integrity data but cannot encrypt it, so the sender cannot deny authorship; both parties know a MAC secret.",
              "d": {
                "0": "MAC strength is not the discriminator, since both mechanisms competently protect integrity; the difference is who holds the secret.",
                "2": "Signature length is irrelevant; non-repudiation comes from key asymmetry, not size.",
                "3": "MACs protect integrity fine; what they cannot do is prove which party created the tag, because both sides hold the same secret."
              }
            },
            {
              "q": "Per the artifact's TLS 1.3 note, why does TLS_AES_256_GCM_SHA384 name no signature algorithm?",
              "o": [
                "TLS 1.3 removed authentication entirely",
                "The signature type is supplied by the certificate, and only ephemeral key agreement is supported",
                "RSA signatures are renamed AES in 1.3",
                "The hash field doubles as the signature field"
              ],
              "a": 1,
              "why": "TLS 1.3 supports only ephemeral key agreement and carries the signature type in the certificate, so the suite lists just bulk cipher and hash.",
              "d": {
                "0": "TLS 1.3 did not remove authentication; it moved the signature declaration into the certificate.",
                "2": "RSA was not renamed; it simply no longer appears in 1.3 suite names.",
                "3": "The hash field remains the integrity component; it never doubled as the signature field."
              }
            },
            {
              "q": "Your TLS 1.3 endpoint is publicly trusted and renews without human touch. Which mechanism from the earlier PKI-operations material renews the certificate automatically, and which outage class did that automation eliminate?",
              "o": [
                "ACME validation and automated issuance; it eliminated the forgotten-renewal outage, the single most common TLS failure in practice",
                "OCSP stapling; it eliminated revocation-related outages",
                "IKE phase 2; it eliminated rekey outages",
                "Certificate transparency; it eliminated mis-issuance outages"
              ],
              "a": 0,
              "why": "ACME, via certbot, step-ca or cert-manager, validates domain control and renews on schedule, killing the lapsed-certificate outage; stapling, IKE and CT address revocation freshness, VPN rekeying and mis-issuance visibility respectively.",
              "d": {
                "1": "OCSP stapling improves revocation-check freshness and efficiency; certificates still expire on their validity dates no matter how revocation is checked.",
                "2": "IKE negotiates IPsec security associations in two phases, VPN territory entirely unrelated to publicly trusted web certificates.",
                "3": "Certificate transparency logs expose mis-issued certificates; they neither renew anything nor prevent expiry."
              }
            }
          ],
          "puzzle": {
            "q": "An older scanner flags <code>TLS_AES_128_GCM_SHA256</code> as 'missing authentication' because it doesn't see <code>RSA</code> in the suite name. Why is the scanner wrong?",
            "hint": "How did cipher suite names get shorter in TLS 1.3?",
            "answer": "That short format is TLS 1.3. TLS 1.3 removed static key exchange and moved certificate/signature negotiation out of the cipher suite string, leaving only the bulk cipher and hash."
          },
          "analogy": {
            "model": "A cipher suite is a restaurant order. Pre-TLS 1.3 you ordered by listing every course: appetizer for key exchange, main for the bulk cipher, dessert for the hash. TLS 1.3 fixed the appetizer, ephemeral and non-negotiable, and moved the wine pairing, the signature, onto the certificate's label.",
            "breaks": "No restaurant fixes the appetizer, but TLS 1.3's deliberately narrow menu exists to make forward secrecy mandatory, so the choice learners memorized from old suites is gone by design. And unlike dinner, the wine label is verified by a third party, the certificate authority, which no restaurant promises."
          },
          "practice": {
            "worked": "Decode ECDHE-RSA-AES128-GCM-SHA256 token by token: ECDHE is the key agreement both sides run to derive the same session key; RSA is the signature algorithm authenticating the server's key; AES128-GCM is the symmetric bulk cipher in a mode that adds integrity; SHA256 is the hash for HMAC. Narrate the rule: left to right, one role per token, and exam questions hinge on matching token to role.",
            "step2": "Now the suite is TLS_AES_256_GCM_SHA384. Finish the decode: which role is absent from the string, where does it live instead, and what does that absence prove about the protocol version?",
            "step2sol": "The signature algorithm is absent, carried in the certificate instead. The absence itself identifies TLS 1.3, which supports only ephemeral key agreement; every pre-1.3 suite names its key exchange and signature explicitly.",
            "step3": "Half done: an auditor asks why RSA signatures are needed at all when ECDHE already establishes keys. Write the two-sentence answer distinguishing agreement from authentication, and name the failure that appears if signatures are dropped without a replacement.",
            "step3sol": "ECDHE agrees on a shared secret but authenticates no one; without a signature on the exchange, a man-in-the-middle runs separate ECDHE agreements with each side and reads everything. Dropping signatures without an authenticated replacement collapses the handshake into anonymous key agreement, which is why certificates and signatures bind ephemeral keys to an identity.",
            "blank": "Blank slate: given three suite strings, one TLS 1.3, one old-style with static RSA, one malformed, produce a decode sheet: a token-to-role table for each, flag which one cannot authenticate the server, and state which suite you would disable first and why."
          },
          "critique": {
            "brief": "This TLS hardening memo went to the platform team. One recommendation quietly removes the protection the rest of the memo builds.",
            "code": "TLS HARDENING RECOMMENDATION\n- Enable TLS 1.3 suites (TLS_AES_256_GCM_SHA384)\n- For legacy-client compatibility, also permit suites\n  with static RSA key exchange (no ephemeral\n  agreement) on the same listener\n- Certificate validation remains the client's duty",
            "fix": "The quiet removal: static RSA key exchange provides no forward secrecy, so a compromised server private key decrypts previously captured sessions, exactly what ephemeral agreement prevents, and permitting it for compatibility reintroduces the downgrade surface TLS 1.3 deleted. Fix: keep ephemeral suites everywhere and drop static-RSA suites; treat legacy clients as legacy, and note that certificate validation failures are where real deployments actually break, so monitor them rather than delegating the duty in a memo."
          }
        },
        {
          "id": "cry-obfuscate",
          "title": "Salting, Stretching, Obfuscation & Blockchain",
          "mins": 15,
          "tag": "SY0-701 3.5",
          "intro": "<p>Password storage needs more than plain hashing: <strong>salting</strong> stops precomputed lookup tables, and <strong>key stretching</strong> slows down brute-force cracking. Security+ also contrasts true encryption with <strong>obfuscation</strong> (steganography, tokenization, masking) and covers how <strong>blockchain</strong> provides tamper-evident ledgers.</p>",
          "explain": "<div class=\"explain\"><h4>Protecting stored passwords</h4><ul><li><strong>Salt</strong>: random bytes added to each password before hashing and stored openly alongside the hash. Two users with the same password get totally different hashes, defeating <strong>rainbow tables</strong>.</li><li><strong>Key stretching</strong> (<strong>Argon2, bcrypt, scrypt, PBKDF2</strong>): runs thousands of slow rounds so testing billions of guesses on a GPU becomes painfully expensive.</li></ul><h4>Obfuscation &amp; data protection</h4><ul><li><strong>Steganography</strong>: hiding a secret message inside an ordinary file like an image or audio clip.</li><li><strong>Tokenization</strong>: swapping sensitive data (like a credit card number) for a random placeholder token stored in a vault.</li><li><strong>Data masking</strong>: hiding part of a value on screen (<code>****-****-****-1234</code>).</li></ul><h4>Blockchain basics</h4><p>A blockchain links blocks of transactions using cryptographic hashes across a distributed ledger so altering any past record breaks every hash after it (strong integrity, not automatic confidentiality).</p></div>",
          "simple": {
            "title": "Hardening a password hash",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">password</text><rect x=\"270\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">+ salt, stretch</text><rect x=\"500\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">PBKDF2 hash</text></svg>"
          },
          "artifact": {
            "caption": "Password storage: salted and stretched",
            "type": "code",
            "body": "/etc/shadow style entries (illustrative)\n\n<span class=\"hl\">alice:$6$saltA$9f3c...:19720:0:99999:7:::</span>\n<span class=\"hl\">bob:  $6$saltB$1a77...:19720:0:99999:7:::</span>\n\n$6$       hashing method (SHA-512 based)\nsaltA/B   per-user salt, stored in the clear with the hash\n...       stretched hash output\n\nFORMULA (guide): (salt + password) * SHA = stored hash\n\nWHY SALT defeats precomputation\n<span class=\"err\">attacker table: hash(\"password123\") -> one lookup</span>\nsalted world:    hash(saltA + \"password123\") per user\n                 hash(saltB + \"password123\") again\n=> every unique salt forces recomputation\nWHY STRETCH (PBKDF2) adds cost\ncandidate -> thousands of hash iterations -> compare",
            "notes": "<p><span class=\"an\">Read</span>The shadow-style lines show the salt sitting in plain sight next to the hash: salts are not secret, they just break precomputed tables. The formula is the guide's own, and PBKDF2 multiplies per-guess cost on top.</p>"
          },
          "recall": "Salt defeats rainbow tables; key stretching (Argon2/bcrypt/PBKDF2) slows brute force. Tokenization replaces sensitive values; steganography hides data inside media.",
          "quiz": [
            {
              "q": "In the artifact's shadow-style entries, why is saltA visible alongside alice's hash without weakening the scheme?",
              "o": [
                "Salts are encrypted with the password before storage",
                "Salt secrecy is unnecessary; its purpose is defeating precomputed tables, not adding secrecy",
                "The salt is only used during login, never for the stored hash",
                "Visible salts let users recover forgotten passwords"
              ],
              "a": 1,
              "why": "The guide states the salt is not kept secret because verifiers must know it, but it stops attackers from reusing precomputed hash tables.",
              "d": {
                "0": "Salts are not encrypted; the artifact shows saltA stored in the clear next to the hash, and verifiers must know it.",
                "2": "The salt is used at every hash computation, including the one that produced the stored value; login simply repeats the recipe.",
                "3": "Recovering forgotten passwords is impossible by design because hashing is one-way, which is why reset flows exist."
              }
            },
            {
              "q": "A hospital wants a analytics vendor to compute statistics on patient records the hospital must not disclose in readable form. Which technology fits?",
              "o": [
                "Homomorphic encryption allowing computation on ciphertext",
                "Steganography hiding records in covertext images",
                "Salting and stretching the record identifiers",
                "Blockchain linking records to prior block hashes"
              ],
              "a": 0,
              "why": "Homomorphic encryption enables complex mathematical operations on encrypted data without compromising the encryption.",
              "d": {
                "1": "Steganography hides existence inside covertext, the opposite of what the hospital needs, which is computation over undisclosed content.",
                "2": "Salting and stretching harden stored secrets; they do not let anyone compute statistics over protected records.",
                "3": "Blockchain links records for tamper-evidence; it neither hides data nor computes on ciphertext."
              }
            },
            {
              "q": "Which mechanism makes a blockchain historically tamper-evident?",
              "o": [
                "Every block is encrypted with the network's public key",
                "Each block's hash calculation includes the previous block's hash",
                "Blocks are signed individually by a certificate authority",
                "Miners rotate symmetric keys every block"
              ],
              "a": 1,
              "why": "Chaining hashes means changing an old block breaks its hash and every link that follows, per the guide's description.",
              "d": {
                "0": "Blocks are not encrypted with public keys, and per-block public-key encryption would not chain history; the ledger's integrity is purely hash linkage.",
                "2": "No certificate authority signs blocks; tamper-evidence comes from each block embedding the previous block's hash.",
                "3": "Key rotation by miners is not the mechanism; the chaining of hashes is what makes history tamper-evident."
              }
            },
            {
              "q": "An operator re-encrypts the same backup file twice with openssl enc -aes-256-cbc -pbkdf2 and gets different ciphertexts, both decrypting fine with the passphrase. Which explanation from the earlier crypto material carries over directly to password salting, and which contrast does the pair illustrate?",
              "o": [
                "A fresh random salt per run changes the derived key; like per-user password salts, uniqueness defeats precomputation while staying public, and the contrast is that one guards a one-way hash while the other guards a reversible cipher's key derivation",
                "Random ciphertext proves the cipher is weak and leaking state",
                "The passphrases silently differed between the two runs",
                "CBC mode re-randomizes the plaintext before encryption"
              ],
              "a": 0,
              "why": "The openssl salt sits publicly in the Salted__ header yet forces fresh key derivation per run, the same uniqueness-without-secrecy property as password salts; the difference is only which construction the randomness feeds, one-way hashing versus a KDF in front of a reversible cipher.",
              "d": {
                "1": "Random output is the design goal, not a weakness alarm; IV and salt freshness is what makes the mode safe versus deterministic reuse.",
                "2": "The stem states the same passphrase decrypts both runs; only the salt and IV changed between them.",
                "3": "Modes transform ciphertext, never the plaintext itself; re-randomizing plaintext is not an operation that exists."
              }
            }
          ],
          "puzzle": {
            "q": "In a leaked password file, Alice and Bob have the exact same hash and the same salt <code>saltA</code>. What two problems does this reveal at once?",
            "hint": "Why should Alice and Bob never share a salt in the first place?",
            "answer": "First, Alice and Bob chose the exact same password. Second, the system reused a global salt instead of generating a unique random salt per user, letting attackers crack identical passwords together."
          },
          "analogy": {
            "model": "Salting is stamping a unique serial number on every house-key blank before cutting: a burglar's pre-cut master keyring, the rainbow table, no longer fits, because each lock was cut from a differently numbered blank.",
            "breaks": "The serial number is stamped visibly on the key, and that is fine, because salts are stored in the open. The analogy breaks when the locksmith uses one serial for the whole neighborhood: precomputation pays off again, so salts must be per-user random. And stretching is different physics entirely: it does not change the key blank, it makes every cutting attempt slower."
          },
          "practice": {
            "worked": "Harden password123 for storage using the artifact's formula, salt plus password times SHA equals stored hash. Generate a unique random salt, concatenate, run through a stretching KDF with thousands of iterations, and store the salt alongside the hash. Narrate the division of labor: the salt defeats precomputation, the stretching makes each guess expensive.",
            "step2": "Now the attacker holds the hash file and ten million precomputed SHA-256 candidates. Finish: what must the attacker redo under per-user salts, and what does the PBKDF2 iteration count do to that cost?",
            "step2sol": "Re-hash every candidate with each user's individual salt, so no table is reused across accounts; PBKDF2's thousands of iterations multiply that cost per guess, turning a microsecond lookup into measurable CPU per candidate, which is precisely how stretching prices out offline attack.",
            "step3": "Half done: a vendor proposes storing session tokens with a proprietary encoder for confidentiality. You know obfuscation is not encryption. Complete the three-way comparison: what does obfuscation hide, what does encryption hide, what does steganography hide, and which exam phrase separates steganography from both?",
            "step3sol": "Obfuscation hides understandability, hard to read and reversible by design with no key; encryption hides meaning without the key; steganography hides existence inside a covertext. The exam phrase: encryption hides the meaning, steganography hides the message's existence. Tokens needing confidentiality need encryption, not encoding.",
            "blank": "Blank slate: given a shadow-style file with five entries and the artifact's formula, produce an audit note: for each entry, whether salt uniqueness holds and whether the method field indicates stretching, then the single change that most raises offline-cracking cost across all entries."
          },
          "critique": {
            "brief": "This authentication-service design note passed code review. One stored-value decision quietly re-enables the attack that salting exists to stop.",
            "code": "AUTH SERVICE DESIGN v1.2\n- Passwords hashed with PBKDF2-SHA256, 10,000 iterations\n- Salt: generated once at service install, reused for\n  all users (stored in config)\n- Salt kept secret in the config file, noted as\n  extra security\n- Rainbow table risk: none, per design review",
            "fix": "The enabling decision is one static salt for all users: an attacker builds a precomputed table against that salt once and reuses it for every account, the exact attack that per-user salts force an attacker to redo per row. The kept-secret note adds nothing, since any system verifying hashes must read the salt, and treating it as a control hides the real fix: a unique random salt per user, generated at password set and change time."
          }
        },
        {
          "id": "cry-pki",
          "title": "PKI, Certificates & Key Management",
          "mins": 20,
          "tag": "SY0-701 3.6-3.9",
          "intro": "<p><strong>PKI (Public Key Infrastructure)</strong> is the trust system that issues, verifies, and revokes digital certificates. Know the roles (<strong>CA</strong> and <strong>RA</strong>), certificate types (wildcard, SAN, self-signed), and revocation tools (<strong>CRL</strong>, <strong>OCSP</strong>, and <strong>OCSP stapling</strong>).</p>",
          "explain": "<div class=\"explain\"><h4>PKI roles &amp; hierarchy</h4><ul><li><strong>CA (Certificate Authority)</strong>: signs and issues certificates. Root CAs are kept offline for safety; Intermediate CAs do daily signing.</li><li><strong>RA (Registration Authority)</strong>: verifies the applicant's identity before forwarding the <strong>CSR</strong> (Certificate Signing Request) to the CA.</li><li><strong>Key Escrow / Recovery</strong>: securely storing a backup copy of encryption keys so the business can still recover files if an employee leaves.</li></ul><h4>Certificate types &amp; revocation</h4><ul><li><strong>Wildcard cert</strong> (<code>*.example.com</code>): covers all first-level subdomains.</li><li><strong>SAN (Subject Alternative Name)</strong>: lists multiple specific domains on one certificate.</li><li><strong>CRL</strong>: a downloadable list of revoked serial numbers. <strong>OCSP</strong> checks one cert's status live; <strong>OCSP stapling</strong> lets the web server attach a fresh signed status receipt directly to the TLS handshake.</li></ul><h4>Hardware cryptographic modules (TPM vs. HSM)</h4><ul><li><strong>TPM (Trusted Platform Module)</strong>: a security chip soldered onto a laptop or server motherboard that stores disk-encryption keys (like BitLocker) and checks boot integrity.</li><li><strong>HSM (Hardware Security Module)</strong>: a dedicated, tamper-resistant enterprise appliance or cloud module that generates and protects high-value CA and application keys at scale.</li></ul></div>",
          "simple": {
            "title": "Chain of trust",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"180\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"130\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">root CA (offline)</text><rect x=\"280\" y=\"20\" width=\"180\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">intermediate CA</text><rect x=\"520\" y=\"20\" width=\"170\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">leaf / server</text><line x1=\"220\" y1=\"42\" x2=\"272\" y2=\"42\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"460\" y1=\"42\" x2=\"512\" y2=\"42\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"110\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">RA vets identity, CA signs the CSR</text></svg>"
          },
          "artifact": {
            "caption": "Server certificate field dump (openssl-style)",
            "type": "code",
            "body": "Certificate:\n    Data:\n        Version: 3 (0x2)\n        Serial Number: 04:9a:2f:11:c8 (unique within its CA)\n        Signature Algorithm: sha256WithRSAEncryption\n<span class=\"hl\">        Issuer: C=US, O=Example CA, CN=Example Intermediate CA</span>\n        Validity\n            Not Before: Jan  5 00:00:00 2026 GMT\n<span class=\"hl\">            Not After : Jan  5 23:59:59 2027 GMT   (1-year server cert)</span>\n        Subject: C=US, O=Widget Corp, CN=portal.widget.example\n        Subject Public Key Info: RSA 2048-bit\n        X509v3 extensions:\n            X509v3 Subject Alternative Name:\n<span class=\"hl\">                DNS:portal.widget.example, DNS:api.widget.example</span>\n            X509v3 Extended Key Usage:\n                TLS Web Server Authentication\n            X509v3 Key Usage: Digital Signature, Key Encipherment",
            "notes": "<p><span class=\"an\">Read</span>Every exam-tested field appears here: serial unique to the CA, issuer, one-year validity against a ten-year root, the CN matching the FQDN, SAN carrying the preferred DNS names including a second host, and EKU limiting use to server authentication.</p>"
          },
          "diagram": {
            "title": "CSR to issued certificate",
            "svg": "<svg viewBox=\"0 0 720 180\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"60\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">subject: CSR</text><rect x=\"240\" y=\"60\" width=\"140\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"310\" y=\"83\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">RA: vet identity</text><text x=\"310\" y=\"103\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">registration</text><rect x=\"440\" y=\"60\" width=\"120\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"500\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CA: sign</text><rect x=\"610\" y=\"60\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"655\" y=\"83\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">cert</text><text x=\"655\" y=\"103\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">issued</text><line x1=\"180\" y1=\"85\" x2=\"232\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"240,85 230,80 230,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"380\" y1=\"85\" x2=\"432\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"440,85 430,80 430,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"560\" y1=\"85\" x2=\"602\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"610,85 600,80 600,90\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"155\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">renew = same key | rekey = new key | revoke vs suspend (hold)</text></svg>"
          },
          "recall": "RA vets identity, CA signs the CSR, Root CA stays offline. Use SAN/wildcard certs for multiple names, and CRL/OCSP stapling for revocation.",
          "quiz": [
            {
              "q": "In the artifact's certificate dump, which field lists portal.widget.example and api.widget.example together, and why does it exist?",
              "o": [
                "The common name, which may hold exactly one FQDN",
                "The subject alternative name, the preferred mechanism for identifying the DNS name or names of a host",
                "The issuer distinguished name",
                "The extended key usage extension"
              ],
              "a": 1,
              "why": "The dump shows both names under the SAN extension, which the guide names as the preferred field for a host's DNS names, replacing single-value CN matching.",
              "d": {
                "0": "The common name holds one value and is legacy; the dump shows both names under the SAN extension, which the guide names as the preferred mechanism.",
                "2": "The issuer distinguished name identifies who signed the certificate, not which names the subject answers to.",
                "3": "Extended key usage limits the certificate's purpose, such as server authentication or code signing; it carries no DNS names."
              }
            },
            {
              "q": "A CA operator wants the signing root protected from network attack while day-to-day certificates are still issued. Which design satisfies this?",
              "o": [
                "A single online CA with a long passphrase",
                "A hierarchical PKI with an offline root CA and online intermediates",
                "Self-signed certificates on every server",
                "A web of trust where users sign each other's keys"
              ],
              "a": 1,
              "why": "The hierarchy lets the root stay offline, brought online only to update intermediates, while online intermediate CAs process routine requests.",
              "d": {
                "0": "A single online CA is exactly the model the guide says collapses entirely on one compromise, the opposite of the protection asked for.",
                "2": "Self-signed certificates push trust distribution onto every client and provide no hierarchy or revocation.",
                "3": "A web of trust is peer signing; it offers no offline root or centralized issuance guarantees."
              }
            },
            {
              "q": "A web server's private key is suspected stolen. The CA must immediately mark the certificate unusable, and the site will not be re-secured on the same key. Which pair of actions applies?",
              "o": [
                "Suspend with certificate hold, then renew on the existing key",
                "Revoke for key compromise, then rekey with a new key",
                "Let it expire and deploy a wildcard SAN certificate",
                "Escrow the compromised key with a third party"
              ],
              "a": 1,
              "why": "Key compromise is a codified revocation reason, revocation is not reversible, and generating a new key is rekeying rather than renewal.",
              "d": {
                "0": "Hold is suspension, reversible, which is exactly wrong for a suspected compromise, and renewal keeps the same key the attacker may hold.",
                "2": "Expiration solves nothing on the attacker's schedule, and a wildcard or SAN certificate does not address the stolen key at all.",
                "3": "Escrow is defensive backup of keys with a third party; escrowing a compromised key archives the compromise."
              }
            },
            {
              "q": "A retired root CA key must sign nothing for a decade, yet the organization must be able to revoke a mis-issued intermediate tomorrow. Which design pair from the earlier PKI-operations material achieves both, and what single operational discipline keeps the root trustworthy?",
              "o": [
                "An offline root, air-gapped with its key in an HSM, that issues only intermediates, while intermediates run online and are revocable via CRL or OCSP; the discipline is bringing the root online only to add or update intermediates, under dual control",
                "An online root with daily key rotation and OCSP checking; the discipline is automation",
                "Cross-certification with a partner CA; the discipline is annual audits",
                "A bridge CA plus certificate transparency logging"
              ],
              "a": 0,
              "why": "The hierarchy's entire point: an offline root cannot be attacked over a network, online intermediates handle issuance and can be revoked independently, and the root stays trustworthy only if its key never touches a networked machine except under ceremony.",
              "d": {
                "1": "An always-online root is the single point of compromise the hierarchy exists to avoid; rotation does not compensate for continuous network exposure.",
                "2": "Cross-certification links separate hierarchies for interoperability; it does not isolate your root from network attack.",
                "3": "A bridge CA connects hierarchies and transparency logging records issuance; neither substitutes for offline custody of the root key."
              }
            }
          ],
          "puzzle": {
            "q": "Ops renews an expired TLS certificate and pastes the new PEM into the load balancer. New browsers connect fine, but older clients still fail certificate validation. What did ops forget to paste?",
            "hint": "What links your server certificate to the trusted Root CA?",
            "answer": "The intermediate CA certificate chain. Without the intermediate certificate bundled in the server config, clients that don't cache intermediates cannot verify the chain of trust to a root CA."
          },
          "analogy": {
            "model": "PKI is the passport system: your passport is issued by a national office, whose authority traces to an internationally recognized body that every border guard already trusts in advance.",
            "breaks": "A border guard physically inspects the passport, but a browser verifies mathematical links and validity windows, so a perfectly genuine passport with broken presentation, a missing intermediate, still fails; trust here is computed, not inspected. And passports expire gracelessly at midnight, which is why automation, not vigilance, is the operational answer."
          },
          "practice": {
            "worked": "Validate the artifact dump: subject CN portal.widget.example matches the host, SAN lists portal and api, validity one year, issuer Example Intermediate CA. Reason: the leaf looks fine, but validation continues up the chain, find the intermediate, then confirm the root sits in the trust store. Narrate the walk: leaf, then intermediate, then root, checking names, dates and key usage at each link.",
            "step2": "Now the key is suspected stolen. Finish the two-action sequence with exact vocabulary: the irreversible marking, its reason code, and the key decision that follows.",
            "step2sol": "Revoke with reason key compromise, because revocation is permanent, then rekey, generating a new key pair, rather than renew, which reuses the existing key. Publish status via CRL or the faster OCSP so relying parties can check.",
            "step3": "Half done: an internal service needs certificates covering five hostnames on one box, renewed automatically. You know SAN carries multiple names. Complete the design: which automation protocol issues and renews, which validation proves control, and which certificate type must never face the public?",
            "step3sol": "ACME issues and renews automatically after validating domain control through an HTTP or DNS challenge, and SAN carries all five names. A self-signed certificate must not face public clients, because they cannot build a chain to it; self-signed certificates are for internal trust-store distribution only.",
            "blank": "Blank slate: given an openssl-style dump with one deliberately wrong field, a mismatched CN or SAN, lapsed validity, or wrong EKU, produce a finding sheet: the failing field, the exact client-visible symptom, and the correction stated in PKI vocabulary."
          },
          "critique": {
            "brief": "This key-management runbook step looks conservative. It quietly selects the wrong lifecycle operation for the situation.",
            "code": "RUNBOOK - SUSPECTED KEY EXPOSURE\n1. Suspend the certificate (certificate hold) so it\n   can be restored if the alarm is false\n2. Renew the certificate on the existing key pair to\n   keep the same identity\n3. Update the load balancer with the new certificate",
            "fix": "Two wrong calls for a suspected compromise: suspension via certificate hold is the reversible mechanism for temporary doubts, but key compromise is a codified revocation reason because a stolen key never becomes unstolen; and renewing on the existing key keeps the exposed key in service, defeating the exercise. Fix: revoke for key compromise, rekey with a fresh pair, then reissue. Hold-plus-renew is the runbook for a server that is briefly offline, not for a private key that may have been copied."
          }
        }
      ],
      "challenge": [
        {
          "q": "A signing service must guarantee that a vendor cannot deny submitting an approved invoice file. Which mechanism provides this?",
          "o": [
            "SHA-256 checksum published on a dashboard",
            "Digital signature created with the vendor's private key",
            "AES-256 encryption of the invoice at rest",
            "PBKDF2 stretching of the vendor's password"
          ],
          "a": 1,
          "why": "Only a private-key digital signature gives non-repudiation: the receiver can verify but cannot create the signature.",
          "d": {
            "0": "A published SHA-256 checksum proves the file is unchanged; anyone can compute a hash, so it binds content but never binds it to a specific signatory.",
            "2": "AES-256 at rest protects confidentiality of the stored invoice; it creates no verifiable artifact tying the submission to the vendor's identity.",
            "3": "PBKDF2 stretching hardens a password against offline guessing; it has no relationship to proving who submitted a file."
          }
        },
        {
          "q": "A suite string reads TLS_AES_128_GCM_SHA256 with no key exchange or signature component. What does this indicate?",
          "o": [
            "The connection is unauthenticated and should be blocked",
            "A TLS 1.3 suite: ephemeral key agreement only, signature type in the certificate",
            "A pre-1.3 suite with RSA fields stripped for brevity",
            "A malformed suite that clients will reject"
          ],
          "a": 1,
          "why": "TLS 1.3 supports only ephemeral key agreement and carries the signature type in the certificate, leaving bulk cipher and hash in the name.",
          "d": {
            "0": "The connection is fully authenticated; the signature type moved into the certificate rather than disappearing, so blocking on the short suite name is the scanner's error, not a security property.",
            "2": "Pre-1.3 suites always name the key exchange and signature explicitly; the missing fields are the 1.3 design, not a stripped-down legacy form.",
            "3": "The suite is the canonical TLS 1.3 form that every 1.3 client accepts; malformed suites are rejected during negotiation, which is not what happens here."
          }
        },
        {
          "q": "An attacker with a stolen hash database builds lookup tables once and cracks every unsalted account instantly, but each salted account needs its own recomputation. The salt works because:",
          "o": [
            "It is encrypted separately and kept secret",
            "It forces per-user recomputation, defeating precomputed tables",
            "It lengthens the password beyond brute-force range",
            "It converts the one-way hash into a reversible cipher"
          ],
          "a": 1,
          "why": "The salt's known value mixes into each hash so precomputed tables no longer match; secrecy is not required, only uniqueness.",
          "d": {
            "0": "Salts are not secrets; the artifact shows them stored in the clear beside the hashes, because any system verifying a hash must read the salt.",
            "2": "Lengthening the password would help, but the salt does not change the password; it changes the input to each hash computation, forcing recomputation per unique salt.",
            "3": "Hashing stays one-way with or without salt; a salt cannot make a one-way function reversible, which is the point of the design."
          }
        },
        {
          "q": "Which certificate model leaves the entire PKI exposed to a single compromise of one component?",
          "o": [
            "Hierarchical model with an offline root",
            "Single CA issuing all certificates directly",
            "Cross-certification between two organizations",
            "Bridge CA connecting separate hierarchies"
          ],
          "a": 1,
          "why": "The guide's single CA model states that if the CA is compromised, the entire PKI collapses.",
          "d": {
            "0": "The hierarchical model's offline root is specifically the design that avoids single-component collapse at the top, since intermediates can be revoked and reissued while the root stays air-gapped.",
            "2": "Cross-certification links two separate hierarchies; it spreads trust but does not concentrate issuance under one component the way the single-CA model does.",
            "3": "A bridge CA connects hierarchies for interoperability; the single-point-of-failure property in the stem is the single CA model's defining weakness."
          }
        },
        {
          "q": "A certificate for shop.widget.example must also secure pay.widget.example without a second purchase. Which field solves this?",
          "o": [
            "Extended key usage set to server authentication",
            "Subject alternative name listing both DNS names, or a wildcard *.widget.example",
            "The serial number extended to two entries",
            "Key usage flagged for digital signature"
          ],
          "a": 1,
          "why": "SAN carries multiple DNS names and wildcards extend validity to all subdomains of the parent domain.",
          "d": {
            "0": "Extended key usage limits the certificate's purpose, such as server authentication; it cannot carry a second hostname.",
            "2": "The serial number is a single unique identifier within the CA; it is not a name-bearing field and holds no entries.",
            "3": "Key usage flags describe permitted cryptographic operations, like digital signature or key encipherment; they never carry DNS names."
          }
        }
      ]
    },
    {
      "id": "sec-arch",
      "title": "Architecture & Identity",
      "code": "AR4",
      "skill": "Design segmented networks, cloud responsibility splits, IAM models, and backup resilience.",
      "blurb": "CompTIA Security+ (SY0-701) Domain 3: secure architecture, cloud models, IAM, and business resiliency.",
      "tags": "dmz zero trust iaas paas saas shared responsibility aaa kerberos radius oauth saml raid rto rpo backup sites",
      "subs": [
        {
          "id": "arch-ent",
          "title": "Secure Enterprise Network Design",
          "mins": 20,
          "tag": "SY0-701 Section 5",
          "intro": "<p>Secure enterprise networks place each device in the right zone so an internet breach cannot walk straight into internal databases. Public-facing servers sit in a <strong>DMZ (screened subnet)</strong>, internal teams sit on segmented <strong>VLANs</strong>, and traffic flows through controlled choke points.</p>",
          "explain": "<div class=\"explain\"><h4>Core network building blocks</h4><ul><li><strong>Switch (Layer 2)</strong>: connects local devices using MAC addresses and separates broadcast domains via <strong>VLANs</strong>.</li><li><strong>Router (Layer 3)</strong>: forwards packets between subnets using IP addresses.</li><li><strong>DMZ / Screened Subnet</strong>: a buffer zone between the internet and your internal LAN that holds public web, mail, or DNS servers. If a DMZ server is hacked, strict firewall rules block it from reaching the internal LAN.</li><li><strong>Proxy &amp; Load Balancer</strong>: forward proxies filter outbound employee web traffic; reverse proxies and load balancers sit in front of web servers to inspect traffic, offload TLS, and spread load.</li><li><strong>Jump Box / Bastion Host</strong>: a hardened single entry point admins must use to reach sensitive servers.</li></ul><h4>Bastion hosts, proxies, and failure modes</h4><ul><li><strong>Jump server (bastion host)</strong>: a single hardened, MFA-protected gateway admins must connect through before reaching sensitive internal subnets.</li><li><strong>Reverse proxy</strong>: sits in front of backend web servers to terminate TLS, hide internal IPs, and balance load.</li><li><strong>Fail-open vs. fail-closed</strong>: a <strong>fail-closed</strong> firewall blocks all traffic if it crashes (security first); a <strong>fail-open</strong> device lets traffic pass uninspected to preserve uptime.</li></ul></div>",
          "simple": {
            "title": "Zone map",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">internet</text><rect x=\"240\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"325\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">DMZ: web, mail</text><rect x=\"470\" y=\"46\" width=\"220\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"580\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">intranet: trusted</text></svg>"
          },
          "artifact": {
            "caption": "Using Secure Protcols.txt; reference artifact excerpt",
            "type": "policy",
            "body": "USING SECURE PROTCOLS (course reference artifact, excerpt)\n\n\"Videoconferencing tools often rely on HTTPS, but secure versions of the\nSession Initiation Protocol (SIP) and the Real-time Transport Protocol\n<span class=\"hl\">(RTP) exist in the form of SIPS and SRTP...\"</span>\n\n\"A secure version of the Network Time Protocol (NTP) exists and is called\n<span class=\"hl\">NTS... NTS does not protect the time data. Instead, it focuses on</span>\nauthentication to make sure that the time information is from a trusted\nserver and has not been changed in transit.\"\n\n\"FTP has largely been replaced by a combination of HTTPS file transfers and\n<span class=\"hl\">SFTP or FTPS... Directory services like LDAP can be moved to LDAPS...</span>\nshell access, which was once accomplished via telnet and is now almost\nexclusively done via SSH...\"\n\n\"Routing... protocols like BGP lack built-in security features... attacks\nsuch as BGP hijacking remain possible. DHCP does not offer a secure\nprotocol, and protection relies on detection and response.\"",
            "notes": "<p><span class=\"an\">Read</span>The artifact is the exam's protocol-substitution table: SIPS and SRTP for voice and video, NTS authenticating rather than encrypting time, SFTP or FTPS for files, LDAPS for directories, SSH for shell. Note the honest gaps: BGP and DHCP still lack secure protocols, so design around them.</p>"
          },
          "diagram": {
            "title": "Triple-homed firewall and zones",
            "svg": "<svg viewBox=\"0 0 720 210\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"85\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"95\" y=\"115\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">internet</text><rect x=\"230\" y=\"85\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"305\" y=\"108\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">firewall</text><text x=\"305\" y=\"126\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">triple-homed</text><rect x=\"450\" y=\"30\" width=\"240\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"570\" y=\"57\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">DMZ: web / mail</text><rect x=\"450\" y=\"145\" width=\"240\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"570\" y=\"172\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">LAN: trusted</text><line x1=\"160\" y1=\"110\" x2=\"222\" y2=\"110\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"230,110 220,105 220,115\" fill=\"hsl(217 28% 55%)\"/><line x1=\"380\" y1=\"100\" x2=\"442\" y2=\"57\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"380\" y1=\"120\" x2=\"442\" y2=\"167\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"30\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">public iface</text><text x=\"360\" y=\"200\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">DMZ iface + LAN iface</text></svg>"
          },
          "recall": "Switches = L2/VLANs, Routers = L3/IPs. Put public servers in a DMZ (screened subnet), route admins through a bastion/jump box, and segment internal zones.",
          "quiz": [
            {
              "q": "Per the artifact, an organization needs authenticated, tamper-proof time source but does not require the time data itself to be confidential. Which protocol and property apply?",
              "o": [
                "SNTP, which encrypts time values with AES",
                "NTS, which authenticates that time data came from a trusted server and was unchanged in transit",
                "NTPsec, which tunnels time over SSH",
                "PTP, which signs each timestamp"
              ],
              "a": 1,
              "why": "The artifact states NTS relies on TLS but protects authenticity, not the time data's secrecy: trusted server and unmodified in transit.",
              "d": {
                "0": "SNTP is simplified NTP and adds no authentication; the artifact's point is that NTS authenticates the time source without encrypting the time values.",
                "2": "Tunneling time over SSH is not the guide's mechanism; the stem's requirement of trusted-server authentication with no confidentiality need maps to NTS.",
                "3": "PTP is the precision time protocol for latency-sensitive synchronization, and it does not sign individual timestamps per the artifact."
              }
            },
            {
              "q": "A monitoring sensor must receive a copy of every frame on a link, including errored frames, without switch resource limits. Which deployment fits?",
              "o": [
                "A SPAN mirror port configured for all VLANs",
                "A network TAP physically copying the signal from the cabling",
                "An inline IPS bridged between router and switch",
                "A wireless analyzer capturing beacons"
              ],
              "a": 1,
              "why": "SPAN copies can drop errored frames and frames under heavy load, while a TAP copies every single frame.",
              "d": {
                "0": "SPAN is precisely the mechanism that drops errored frames and sheds load, the negation of the requirement.",
                "2": "An inline IPS sits in the traffic path and can affect it; the requirement is passive full-fidelity capture.",
                "3": "Wireless analyzers capture radio traffic, not switched wired frames on a specific link."
              }
            },
            {
              "q": "A gateway security appliance must block all traffic when it fails, prioritizing confidentiality over availability. Which failure mode is configured?",
              "o": [
                "Fail-open",
                "Fail-closed",
                "Passive monitoring",
                "Bridged transparent mode"
              ],
              "a": 1,
              "why": "Fail-closed blocks access on failure and prioritizes confidentiality and integrity; fail-open preserves availability instead.",
              "d": {
                "0": "Fail-open preserves access on failure, the opposite prioritization; the stem demands blocking on failure.",
                "2": "Passive monitoring observes without enforcing; a failure mode of blocking presupposes an inline control.",
                "3": "Bridged transparent mode describes placement and addressing, not failure behavior."
              }
            },
            {
              "q": "Your earlier DNS work showed resolvers caching answers until each record's TTL lapses. In an enterprise zone design, which earlier-DNS fact makes instant failover to the DR site via DNS a false promise, and what must accompany the DNS change?",
              "o": [
                "Cached records live until their TTL expires, so publish the change with a lowered TTL in advance and pair DNS with health checks or a load-balancing layer for genuinely fast failover",
                "DNS changes propagate instantly to all resolvers worldwide",
                "Lowering the TTL after the failover is the standard practice",
                "CNAME chains make failover instant because aliases resolve recursively"
              ],
              "a": 0,
              "why": "Resolvers serve the old answer until each hop's TTL lapses, and a CNAME chain caches at every hop, the earlier lesson's two-hop trap. Lower TTLs before the event, restore them after, and back the switch with active health checking or users sit on stale records for hours.",
              "d": {
                "1": "Propagation is bounded by caching, which is the entire reason TTL exists; instant worldwide updates is precisely the assumption the earlier DNS lesson dismantled.",
                "2": "The standard practice is lowering TTL BEFORE the change and restoring it after; lowering during the outage only helps resolvers that happen to re-query.",
                "3": "CNAME chains add hops that each cache under their own TTL, making staleness worse rather than better."
              }
            }
          ],
          "puzzle": {
            "q": "Your perimeter firewall logs are spotless, yet an attacker pivoted from a compromised web server straight into the internal database. What traffic direction did the architecture ignore?",
            "hint": "Perimeter firewalls watch north-south traffic. What moves sideways inside?",
            "answer": "East-west (server-to-server) traffic. Putting the web tier and database tier in one flat internal network lets a single web compromise walk straight into the database. Segment tiers with internal firewall rules."
          },
          "analogy": {
            "model": "A perimeter-only network is a castle with one mighty gate and no walls inside: once any visitor passes the gate, they may walk into the treasury, the kitchen and the king's bedroom unchallenged.",
            "breaks": "Castles repel slow sieges, but networks face automated lateral movement in minutes, so interior walls matter as much as the gate. And a castle's rooms are fixed in stone, while zones are VLANs and policy that drift with every deployment, which is why segmentation pairs with NAC and health checks rather than standing alone."
          },
          "practice": {
            "worked": "Place these devices by layer: switch, router, stateful firewall, load balancer, DNS server. Reason from what each reads to decide: MAC addresses for the layer-2 switch, IP addresses for the layer-3 router, sessions and protocol-to-port for the stateful firewall, connections for the layer-4 load balancer, names for the layer-7 DNS server. Narrate the interrogation, because device-placement questions are always this question in disguise.",
            "step2": "Now place the control: a monitoring sensor must see every frame on a link, including errored ones. Finish: SPAN or TAP, and state the one limitation of the loser.",
            "step2sol": "TAP: it physically copies every frame, including errored frames and frames under load. SPAN drops errored frames and can drop frames when the switch is busy, which disqualifies it whenever completeness is the requirement.",
            "step3": "Half done: a branch gateway must fail safely for two assets, the cardholder database gateway and the guest Wi-Fi controller. You know fail-closed favors confidentiality and integrity. Complete both decisions and name the tradeoff each choice makes explicit.",
            "step3sol": "Cardholder gateway: fail-closed, blocking rather than passing unfiltered, sacrificing availability to protect confidentiality and integrity. Guest controller: fail-open, because losing guest internet is acceptable while bricking the portal protects nothing sensitive. Each choice states which triad element you sacrifice when the control itself fails.",
            "blank": "Blank slate: given a flat datacenter diagram with web, app, database and backup tiers, produce a segmentation plan: zone boundaries, a traffic-direction matrix of permitted inter-zone flows, and the one existing flow whose removal most shrinks lateral-movement paths."
          },
          "critique": {
            "brief": "This DMZ design note from a contractor sounds textbook. One placement quietly defeats the DMZ's purpose.",
            "code": "DMZ DESIGN NOTE\n- Triple-homed firewall: WAN, DMZ, LAN interfaces\n- Web servers in DMZ, back-end database in LAN\n- For performance, the LAN database may open sessions\n  outward to the DMZ web servers directly on 3306\n- IDS deployed via SPAN port on the LAN switch",
            "fix": "The defeating placement: allowing the LAN database to initiate sessions into the DMZ reverses the direction the DMZ exists to enforce, giving a compromised web server a database-initiated path for exfiltration and pivoting. Fix: the DMZ initiates toward the LAN on specific ports, and the LAN never initiates toward the DMZ. Secondary note: the SPAN-based IDS drops frames under load, so the design should either accept degraded visibility or use a TAP."
          }
        },
        {
          "id": "arch-firewalls",
          "title": "Firewall technologies & IPsec",
          "mins": 17,
          "tag": "SY0-701 5.5-5.6",
          "intro": "<p>Firewalls have evolved from simple port filters to deep application-aware engines. Security+ expects you to distinguish <strong>stateless</strong>, <strong>stateful</strong>, <strong>NGFW</strong>, and <strong>WAF</strong> firewalls, plus know how <strong>IPsec</strong> builds encrypted VPN tunnels in tunnel vs. transport mode.</p>",
          "explain": "<div class=\"explain\"><h4>Firewall generations</h4><ul><li><strong>Stateless (Packet filter)</strong>: checks each packet's IP and port against an ACL with no memory of prior packets.</li><li><strong>Stateful inspection</strong>: tracks active TCP/UDP sessions in a state table so return traffic passes automatically.</li><li><strong>NGFW (Next-Gen Firewall)</strong>: inspects Layer 7 applications, user identity, and integrates IPS/threat intel.</li><li><strong>WAF (Web Application Firewall)</strong>: sits in front of web apps to block HTTP-level attacks like SQLi and XSS.</li></ul><h4>IPsec essentials</h4><ul><li><strong>AH (Authentication Header)</strong>: provides integrity and authentication, NO encryption.</li><li><strong>ESP (Encapsulating Security Payload)</strong>: provides <strong>encryption</strong> plus integrity/authentication (used almost everywhere).</li><li><strong>Tunnel mode</strong>: encrypts the entire original IP packet (used for site-to-site gateway VPNs). <strong>Transport mode</strong>: encrypts only the payload (used host-to-host).</li></ul><h4>VPN tunneling choices</h4><ul><li><strong>Split tunnel</strong>: routes only corporate subnet traffic through the VPN while sending general web traffic straight out the user's local internet (faster, but less visibility).</li><li><strong>Full tunnel</strong>: forces all device traffic through the corporate VPN for central inspection and filtering.</li></ul></div>",
          "simple": {
            "title": "Firewall stack",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">packet filter L3</text><rect x=\"210\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"290\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">stateful L4</text><rect x=\"395\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"470\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">proxy / L7</text><rect x=\"570\" y=\"46\" width=\"130\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"635\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">NGFW + IPS</text></svg>"
          },
          "artifact": {
            "caption": "iptables ruleset (guide example, Section 5.8)",
            "type": "code",
            "body": "LINUX IPTABLES (guide example: drop one hostile host, allow\nICMP echo, DNS and web from the local subnet)\n\n<span class=\"err\">iptables -A INPUT -s 10.1.0.192 -j DROP</span>\niptables -A INPUT -p icmp -s 10.1.0.0/24 -j ACCEPT\niptables -A INPUT -p udp --dport 53 -j ACCEPT\niptables -A INPUT -p tcp --dport 80 -j ACCEPT\niptables -A INPUT -p tcp --dport 443 -j ACCEPT\n\nCHAINS: INPUT (to local host), FORWARD, OUTPUT\neach chain has a default policy: DROP or ACCEPT\nstateless match: header fields only, no session state\n<span class=\"hl\">rules apply in order; first matching rule wins</span>",
            "notes": "<p><span class=\"an\">Read</span>Each rule matches header fields and jumps to a target, and the input chain's default policy catches anything unmatched; rules apply in order, so the early DROP for 10.1.0.192 outranks the later port accepts. This is stateless filtering in its purest form, and the guide pairs it with the state table that lets a stateful firewall pass established traffic unmonitored.</p>"
          },
          "diagram": {
            "title": "IPsec ESP tunnel mode packet",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><text x=\"360\" y=\"30\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">tunnel mode: whole original packet encrypted</text><rect x=\"25\" y=\"70\" width=\"110\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"80\" y=\"99\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">new IP hdr</text><rect x=\"155\" y=\"70\" width=\"80\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"195\" y=\"99\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">ESP hdr</text><rect x=\"255\" y=\"70\" width=\"250\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"380\" y=\"92\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">orig IP hdr + payload</text><text x=\"380\" y=\"110\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">encrypted</text><rect x=\"525\" y=\"70\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"570\" y=\"92\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">ESP</text><text x=\"570\" y=\"110\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">trailer</text><rect x=\"635\" y=\"70\" width=\"60\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"665\" y=\"99\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">ICV</text><line x1=\"135\" y1=\"95\" x2=\"147\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"235\" y1=\"95\" x2=\"247\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"505\" y1=\"95\" x2=\"517\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"615\" y1=\"95\" x2=\"627\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">transport mode: IP header stays plaintext, payload only</text></svg>"
          },
          "recall": "Stateless = ACL per packet; Stateful = tracks sessions; NGFW = L7/identity/IPS; WAF = HTTP apps. IPsec ESP encrypts (AH does not); Tunnel mode = gateway VPNs.",
          "quiz": [
            {
              "q": "Per the artifact's ruleset, a packet arrives from 10.1.0.192 destined for TCP port 443. What happens and why?",
              "o": [
                "It is accepted by the port 443 rule because rules match in parallel",
                "It is dropped by the first matching rule for source 10.1.0.192",
                "It is dropped by the chain's default policy after no match",
                "It is forwarded to the FORWARD chain for a routing decision"
              ],
              "a": 1,
              "why": "Rules apply in order and the artifact drops traffic from 10.1.0.192 first, so the later port 443 accept never applies to that host.",
              "d": {
                "0": "Rules do not match in parallel; the artifact's own annotation states rules apply in order with the first match winning.",
                "2": "A rule matched, so the default policy never applies; that fallback exists only for unmatched packets.",
                "3": "The INPUT chain governs traffic to the local host; FORWARD is for routed traffic, and nothing in the stem routes the packet."
              }
            },
            {
              "q": "A gateway-to-gateway VPN between two branch offices must encrypt the entire original packet, including both IP headers, across the internet. Which IPsec configuration fits?",
              "o": [
                "AH in transport mode, hashing each packet's header",
                "ESP in tunnel mode with a new IP header encapsulating the packet",
                "ESP in transport mode with only the payload encrypted",
                "IKE phase 2 negotiating without any security association established"
              ],
              "a": 1,
              "why": "Tunnel mode encrypts the whole packet and encapsulates it under a new IP header for gateway-to-gateway VPNs; ESP supplies the encryption AH lacks.",
              "d": {
                "0": "AH hashes including the IP header but provides no confidentiality, and transport mode leaves the header readable; both fail the encrypt-everything requirement.",
                "2": "Transport mode keeps the original IP header exposed and suits host-to-host links, not the gateway-to-gateway site link described.",
                "3": "IKE phase 2 negotiates ciphers over a channel that phase 1 already authenticated with Diffie-Hellman; negotiation without phase 1 is not how the two-phase design works."
              }
            },
            {
              "q": "Which control inspects HTTP payloads, blocks SQL injection against a published web application, and sits closest to the web server in the DMZ?",
              "o": [
                "A stateless packet-filtering ACL on the border router",
                "A web application firewall enforcing application-aware rules at the server",
                "A transparent proxy enforcing URL and content categorization for users",
                "A UTM appliance combining antimalware, VPN and spam filtering"
              ],
              "a": 1,
              "why": "WAFs protect web servers and their back-end databases from code injection and DoS using application-aware rules and application-specific intrusion detection.",
              "d": {
                "0": "A stateless border ACL matches headers only and never inspects HTTP payloads.",
                "2": "A transparent proxy serves user outbound browsing with categorization; it does not sit in the DMZ shielding a published application from injection.",
                "3": "UTM centralizes many functions, but the question asks for the control purpose-built against web application injection, and UTM's known costs are single point of failure and latency."
              }
            },
            {
              "q": "Your earlier segmentation lab put an ACL-controlled layer-3 boundary in front of a cardholder VLAN. At exam depth: which state-table behavior of a stateful firewall closes which loophole a stateless ACL leaves open, and what does it still not inspect?",
              "o": [
                "It verifies the TCP three-way handshake and tracks sessions, dropping out-of-state and unsolicited packets that a stateless ACL would pass; it still does not parse application payloads the way a WAF or deep inspection would",
                "The state table encrypts all transit traffic automatically",
                "Statefulness makes boundary ACLs unnecessary on the segment",
                "Stateful inspection parses SQL injection payloads inside HTTP bodies"
              ],
              "a": 0,
              "why": "Stateful inspection validates the handshake and tracks sessions, so packets claiming an existing connection without one, and unsolicited responses, are dropped, loopholes a header-matching ACL cannot see. It remains session-oriented: payload-level attacks need layer-7 inspection.",
              "d": {
                "1": "Stateful firewalls do not encrypt; IPsec or TLS adds confidentiality, and inspection and encryption are different jobs on different layers.",
                "2": "ACLs still enforce coarse policy at every boundary; the state table adds session awareness, not a replacement for segmentation rules.",
                "3": "Parsing HTTP bodies for injection is deep packet inspection and WAF territory; the state table works on sessions and headers."
              }
            }
          ],
          "puzzle": {
            "q": "An admin appends a new <code>ACCEPT tcp --dport 443</code> rule to the bottom of an <code>iptables</code> list, yet host <code>10.1.0.192</code> still cannot reach HTTPS. Why?",
            "hint": "In what order does a firewall read its rules?",
            "answer": "First match wins. An earlier rule at the top already drops all traffic from <code>10.1.0.192</code>, so the packet never reaches the new rule at the bottom. Rule order always decides the outcome."
          },
          "analogy": {
            "model": "A stateless ACL is a nightclub bouncer with a printed checklist: he checks each guest against line one, then line two, and the first line that says in or out decides. He never remembers who entered earlier.",
            "breaks": "The analogy breaks at state: a stateful firewall remembers established handshakes and waves existing sessions through without re-checking every packet, a memory the checklist bouncer lacks. And a bouncer judges people while ACLs judge packets, so a multi-packet attack can slip past a stateless filter one innocent-looking piece at a time."
          },
          "practice": {
            "worked": "Read the artifact ruleset top-down for a packet from 10.1.0.5 to TCP 80: rule one no match, different source; rule two no, ICMP; rule three no, UDP 53; rule four match, so ACCEPT. Narrate the mechanics: ordered evaluation, first match wins, and the chain's default policy applies only when nothing matches.",
            "step2": "Now a packet from 10.1.0.192 to UDP 53. Finish: the outcome, which rule decided it, and what the default policy contributed.",
            "step2sol": "Dropped by the first rule, which drops source 10.1.0.192 before the DNS accept is reached; the default policy contributed nothing because a rule matched first. The lesson: an early specific DROP silently overrides every later ACCEPT.",
            "step3": "Half done: the team wants SSH, TCP 22, allowed only from the admin subnet 10.1.0.0/28 while the chain's default policy stays ACCEPT for this exercise. Write the rule pair and explain why one rule alone is insufficient.",
            "step3sol": "Accept TCP 22 from 10.1.0.0/28, then drop TCP 22 from everyone else, both placed above any broader accept that would catch port 22. One rule alone permits the whole world once the default is ACCEPT; the paired explicit drop scopes the service, and ordering is what makes the scope real.",
            "blank": "Blank slate: given a five-line ruleset and three test packets, produce an evaluation trace per packet listing each rule considered in order, the deciding rule, and the one reorder or scoping change that makes the ruleset match its stated intent."
          },
          "critique": {
            "brief": "This IPsec proposal from a vendor answers the branch-to-HQ requirement. One mode choice quietly leaves half the packet readable.",
            "code": "VPN PROPOSAL - BRANCH TO HQ\nRequirement: encrypt all traffic between branches and\nHQ, including addressing information, so observers\nlearn nothing about internal topology.\nProposal:   ESP in TRANSPORT mode between the\n            gateways, AH for integrity, IKE phase 2\n            with a pre-shared key.",
            "fix": "The mode choice: transport mode encrypts only the payload and leaves the original IP header readable, so observers still map internal topology, which the requirement forbids. Gateway-to-gateway site links need tunnel mode, where the entire original packet is encrypted and encapsulated under a new IP header. Also drop the AH: ESP with integrity does the job, and AH breaks under NAT anyway."
          }
        },
        {
          "id": "arch-cloud",
          "title": "Cloud Models & Network Security",
          "mins": 18,
          "tag": "SY0-701 Section 6",
          "intro": "<p>Cloud architectures trade physical hardware management for software-defined networking (<strong>VPCs</strong>, security groups, APIs) and shared responsibility. Know the three service models (<strong>IaaS, PaaS, SaaS</strong>), deployment models (public, private, hybrid, community), and tools like <strong>CASB</strong> and <strong>SASE</strong>.</p>",
          "explain": "<div class=\"explain\"><h4>Cloud service models</h4><ul><li><strong>IaaS</strong> (VMs, storage): you manage OS patching, apps, IAM, and data.</li><li><strong>PaaS</strong> (managed DBs, app platforms): provider manages OS/runtime; you manage app code, configs, IAM, and data.</li><li><strong>SaaS</strong> (email, CRM): provider manages the app; you manage user access, MFA, sharing, and data.</li></ul><h4>Cloud security controls</h4><ul><li><strong>VPC (Virtual Private Cloud)</strong>: your isolated virtual network with public/private subnets, stateful <strong>Security Groups</strong>, and stateless <strong>Network ACLs</strong>.</li><li><strong>CASB (Cloud Access Security Broker)</strong>: sits between users and SaaS apps to enforce DLP, spot Shadow IT, and control sharing.</li><li><strong>SASE / SSE</strong>: combines SD-WAN with cloud-delivered security (SWG, CASB, ZTNA) for remote users everywhere.</li></ul><h4>Modern cloud patterns (IaC and serverless)</h4><ul><li><strong>Infrastructure as Code (IaC)</strong>: builds cloud networks and servers from version-controlled templates; <strong>idempotence</strong> ensures re-running the template always converges on the exact same secure state with no configuration drift.</li><li><strong>Serverless</strong>: runs event-driven functions without managing VMs or OS patching.</li></ul></div>",
          "simple": {
            "title": "Shared responsibility drift",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"130\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IaaS: OS shared</text><rect x=\"270\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">PaaS: platform</text><rect x=\"500\" y=\"20\" width=\"190\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"595\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SaaS: CSP runs OS</text><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">customer always owns data + access</text></svg>"
          },
          "artifact": {
            "caption": "Shared responsibility matrix (excerpt)",
            "type": "table",
            "body": "RESPONSIBILITY            on-prem   IaaS    PaaS    SaaS\n------------------------  --------  ------  ------  -----\nData classification       customer  cust.   cust.   customer\nClient/endpoint protection customer  cust.   cust.   customer\n<span class=\"hl\">Identity & access mgmt    customer  cust.   cust.   customer</span>\nApplication-level controls customer cust.   shared  shared\nNetwork controls          customer  shared  shared  provider\nHost infrastructure       customer  shared  provider provider\n<span class=\"hl\">Physical security         customer  provider provider provider</span>\n\nREAD IT AS: the provider's share grows left to right.\nSaaS: CSP does OS config as part of the service\nIaaS: OS security is SHARED\n<span class=\"err\">always: breach liability stays with the customer</span>",
            "notes": "<p><span class=\"an\">Read</span>The matrix is the exam's favorite cloud table: read any column to see who owns each layer, and note that endpoint and identity duties never leave the customer. Physical security is the provider's everywhere in the cloud columns.</p>"
          },
          "diagram": {
            "title": "Zero trust logical components",
            "svg": "<svg viewBox=\"0 0 720 190\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"60\" width=\"140\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"100\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">subject</text><rect x=\"230\" y=\"60\" width=\"200\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"330\" y=\"83\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">PDP: PE + PA</text><text x=\"330\" y=\"101\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">decision point</text><rect x=\"490\" y=\"60\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"535\" y=\"90\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">PEP</text><rect x=\"620\" y=\"60\" width=\"80\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"660\" y=\"83\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">resource</text><line x1=\"170\" y1=\"85\" x2=\"222\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"230,85 220,80 220,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"430\" y1=\"85\" x2=\"482\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"490,85 480,80 480,90\" fill=\"hsl(217 28% 55%)\"/><line x1=\"580\" y1=\"85\" x2=\"612\" y2=\"85\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"620,85 610,80 610,90\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"160\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">continuous verification, per-session access, small blast radius</text></svg>"
          },
          "recall": "You own IAM and data in every cloud model (IaaS/PaaS/SaaS). Use VPCs + Security Groups for isolation, CASB for SaaS visibility, and SASE for remote Zero Trust.",
          "quiz": [
            {
              "q": "In the artifact's matrix, which cell describes operating system security in an IaaS model?",
              "o": [
                "Provider responsibility, as with physical security",
                "Shared between the CSP and the customer",
                "Customer responsibility for data classification only",
                "Not applicable, since IaaS has no operating system"
              ],
              "a": 1,
              "why": "The artifact's IaaS column marks host infrastructure shared, matching the guide's statement that OS security is shared under IaaS while SaaS hands OS configuration to the CSP.",
              "d": {
                "0": "Provider responsibility describes the physical security cell; host infrastructure in IaaS is explicitly the shared row.",
                "2": "Data classification is a separate row that stays with the customer in every column; the OS row's answer is shared.",
                "3": "IaaS absolutely includes an operating system, whose security is the model's defining shared duty."
              }
            },
            {
              "q": "A company wants visibility into employee use of unapproved SaaS apps, SSO enforcement to cloud services, and exfiltration mitigation. Which control fits?",
              "o": [
                "A next-generation firewall at the internet edge",
                "A cloud access security broker deployed as forward proxy, reverse proxy or API",
                "A VPC endpoint on the provider's internal network",
                "Geo-redundant storage replication"
              ],
              "a": 1,
              "why": "CASBs provide cloud visibility, enforce SSO and access control, scan for malware and mitigate exfiltration across the three deployment modes listed.",
              "d": {
                "0": "An NGFW at the internet edge sees only traffic that traverses it; SaaS use from branch offices and API clients escapes, which is the visibility gap CASBs fill.",
                "2": "A VPC endpoint publishes your services over the provider's internal network; it provides no SaaS visibility or SSO enforcement.",
                "3": "Storage replication answers durability and disaster recovery, not usage visibility or access control."
              }
            },
            {
              "q": "An infrastructure team guarantees that re-running a configuration script always produces the same system state, eliminating snowflake servers. Which concept is demonstrated?",
              "o": [
                "Orchestration chaining automated tasks",
                "Idempotence enforced by infrastructure as code",
                "Serverless function-as-a-service billing",
                "Immutable backups with a 3-2-1 rule"
              ],
              "a": 1,
              "why": "Idempotence means the same call with the same parameters always yields the same result, the primary objective of IaC.",
              "d": {
                "0": "Orchestration chains tasks into workflows; the stem's guarantee that the same call always yields the same state is idempotence's definition.",
                "2": "Serverless billing is a cost model; it guarantees nothing about configuration reproducibility.",
                "3": "Immutable backups and the 3-2-1 rule are data-resilience practices, unrelated to eliminating snowflake systems."
              }
            },
            {
              "q": "Your PaaS-hosted web app inherits the platform's TLS termination. Which control from the earlier web-application material still belongs to the application and cannot be inherited from the platform, and which platform-level duty genuinely transfers?",
              "o": [
                "Content Security Policy and HSTS response headers are application-owned; certificate lifecycle and cipher selection genuinely transfer to the platform in PaaS",
                "Input validation transfers to the platform runtime",
                "SQL query parameterization is the platform's duty under PaaS",
                "TLS termination removes the need for application-level header controls"
              ],
              "a": 0,
              "why": "Headers like CSP and HSTS are emitted by the application or its explicit configuration, and TLS termination does not set them; meanwhile certificate management and cipher suites sit on the platform's side of the PaaS split. Validation and parameterization are application code in every model.",
              "d": {
                "1": "Input validation is application code in every service model; platforms sanitize nothing in your code paths on your behalf.",
                "2": "Parameterization lives in the application's data access layer, the classic shared-row mistake in the responsibility matrix.",
                "3": "TLS termination encrypts transport; CSP and HSTS govern browser script execution and downgrade behavior, which termination never touches."
              }
            }
          ],
          "puzzle": {
            "q": "A company moves its CRM to SaaS. Attackers phish an employee's login and steal the customer list. The CTO blames the SaaS vendor's security. Who actually owns that failure?",
            "hint": "Even in SaaS, which two rows stay on the customer's side of the shared responsibility chart?",
            "answer": "The customer. Even in SaaS, the customer always owns identity/access management (MFA, phishing defense), endpoint security, and data classification."
          },
          "analogy": {
            "model": "The shared responsibility model is renting an apartment: the landlord maintains the building's structure and shared systems, but what you keep inside, who you give keys to, and whether you lock your door are yours.",
            "breaks": "A landlord never claims your stolen TV, yet cloud customers routinely expect a provider SLA to cover breaches that began with a phished password, because liability for data never transfers no matter the service model. And an apartment has one tenant while the cloud is multi-tenant, so your responsibilities execute on shared infrastructure, which is why the matrix, not the lease, decides."
          },
          "practice": {
            "worked": "Read the matrix row physical security left to right: customer on-premises, provider in IaaS, PaaS and SaaS. Reason: physical control transfers the moment infrastructure leaves your building, so the provider's share grows left to right while data classification never does. Narrate the habit: read every row as a handoff question.",
            "step2": "Now the OS row. Finish the drift: who patches the operating system in IaaS, in PaaS, and in SaaS, and which row's drift surprises customers most in PaaS?",
            "step2sol": "IaaS: shared, the customer patches the guest OS. PaaS: largely the provider for the managed runtime, with the customer owning application code and configuration. SaaS: the provider entirely. The surprise row in PaaS is application-level and configuration controls, which customers wrongly assume the platform hardens for them.",
            "step3": "Half done: the team wants SSO enforcement to cloud apps and visibility into unapproved SaaS usage. You know the control is a CASB. Complete the deployment decision: which of the three modes fits remote users on unmanaged devices, and what does each of the other two sacrifice?",
            "step3sol": "Forward proxy at the client edge fits unmanaged and remote users, intercepting traffic client-side, but sees only traffic routed through it. Reverse proxy at the cloud edge covers specific apps on any device but not arbitrary unmanaged SaaS. API integration reads provider-side audit and configuration for supported apps but offers no inline enforcement. Choose by where the control must bite.",
            "blank": "Blank slate: given a five-row responsibility matrix and an incident report, produce an accountability memo: for each contributing factor, the responsible party per the matrix, the control that would have caught it, and the one row whose ownership must be documented before the next SaaS contract is signed."
          },
          "critique": {
            "brief": "This cloud-migration risk entry goes to the steering committee. One line quietly moves a duty that cannot move.",
            "code": "RISK ENTRY - SAAS MIGRATION, CRM DATA\nRisk:      customer PII processed by SaaS vendor\nTreatment: TRANSFER - the SaaS contract includes full\n           liability indemnification and the vendor is\n           SOC 2 Type 2 certified, so breach risk is\n           now the vendor's.\nResidual:  none.   Owner: vendor's DPO",
            "fix": "The unmovable duty: legal and regulatory accountability for the data never transfers to the vendor. Indemnification shifts financial loss, not the obligation to notify regulators and customers, the controller responsibility GDPR keeps with whoever determines purpose and means. Residual none is also false while any exposure remains unmitigated, and the owner must be internal; a vendor's DPO cannot own your risk entry."
          }
        },
        {
          "id": "arch-embedded",
          "title": "Embedded, OT & ICS security",
          "mins": 17,
          "tag": "SY0-701 6.5-6.6",
          "intro": "<p><strong>Embedded systems</strong>, <strong>IoT</strong>, and industrial <strong>OT/ICS/SCADA</strong> devices run factories, power grids, and medical gear. Unlike office laptops, they have tight CPU/power limits, cannot easily be rebooted or patched, and prioritize <strong>availability and physical safety</strong> above everything else.</p>",
          "explain": "<div class=\"explain\"><h4>Why OT/ICS security is different from IT</h4><ul><li><strong>Safety &amp; availability first</strong>: rebooting a PLC (Programmable Logic Controller) mid-shift can shut down a factory or hurt people.</li><li><strong>Hardware constraints</strong>: tiny CPUs, little RAM, and long lifespans (15+ years) mean many devices cannot run heavy EDR agents or modern TLS.</li><li><strong>Legacy protocols</strong>: protocols like Modbus or DNP3 often lack built-in authentication or encryption.</li></ul><h4>How to secure OT and embedded devices</h4><p>Because you often cannot patch them directly, use strong <strong>compensating controls</strong>: strict <strong>network segmentation</strong> (Purdue model / air-gapping OT from corporate IT), unidirectional gateways (data diodes), passive network monitoring (never active aggressive port scans!), and changing default passwords.</p></div>",
          "simple": {
            "title": "OT vs IT priority",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"60\" y=\"30\" width=\"260\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IT: C then I then A</text><rect x=\"400\" y=\"30\" width=\"260\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"530\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">OT: A then I then C</text><text x=\"360\" y=\"115\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">OT stops the plant before it hides data</text></svg>"
          },
          "artifact": {
            "caption": "Purdue reference model with IEC 62443 zone mapping",
            "type": "table",
            "body": "PURDUE MODEL LEVELS (IEC 62443 zones in brackets)\n\nL4/L5   enterprise IT: ERP, email, internet      [IT zone]\n<span class=\"hl\">L3.5    DMZ: historians, patch staging           [conduit terminus]</span>\nL3      site operations: MES, domain services    [site zone]\nL2      supervision: SCADA servers, HMI          [supervisory zone]\nL1      control: PLC, DCS loops, RTU             [control zone]\nL0      field: sensors, actuators, drives        [field zone]\n\nRULES: traffic crosses levels only through defined conduits\n<span class=\"err\">IT must never reach L0/L1 directly</span>\nOT priority: availability &gt; integrity &gt; confidentiality\n<span class=\"err\">LEGACY: Modbus and DNP3 serial links carry no native encryption</span>",
            "notes": "<p><span class=\"an\">Read</span>Read the table bottom-up: an attack like Stuxnet had to traverse every level to reach L0 actuators, and each level boundary is a place to enforce a conduit. The priority line explains why OT teams accept weaker confidentiality controls to protect uptime and safety.</p>"
          },
          "diagram": {
            "title": "Purdue levels, zones and conduit",
            "svg": "<svg viewBox=\"0 0 720 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"300\" height=\"32\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"41\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">L4/L5 enterprise IT</text><rect x=\"40\" y=\"58\" width=\"300\" height=\"32\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"79\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">L3 site operations</text><rect x=\"40\" y=\"96\" width=\"300\" height=\"32\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"117\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">L2 supervisory: SCADA, HMI</text><rect x=\"40\" y=\"134\" width=\"300\" height=\"32\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"155\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">L1 control: PLC, DCS</text><rect x=\"40\" y=\"172\" width=\"300\" height=\"32\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"193\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">L0 field: sensors, actuators</text><line x1=\"190\" y1=\"52\" x2=\"190\" y2=\"58\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"190\" y1=\"90\" x2=\"190\" y2=\"96\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"190\" y1=\"128\" x2=\"190\" y2=\"134\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"190\" y1=\"166\" x2=\"190\" y2=\"172\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"420\" y1=\"20\" x2=\"420\" y2=\"204\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\" stroke-dasharray=\"6 4\"/><rect x=\"470\" y=\"90\" width=\"210\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"575\" y=\"112\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">conduit: inspected</text><text x=\"575\" y=\"130\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">path between zones</text><text x=\"575\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IT zone</text><text x=\"575\" y=\"190\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">OT zone</text><text x=\"360\" y=\"222\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">traffic crosses levels only through defined conduits</text></svg>"
          },
          "recall": "OT/ICS prioritizes safety and availability over patching. Protect constrained legacy devices with strict network segmentation, passive monitoring, and air-gapping.",
          "quiz": [
            {
              "q": "Per the artifact's level map, a workstation in the L4 enterprise zone needs to read a level 0 flow meter. Where must that traffic pass?",
              "o": [
                "Directly over a Modbus TCP route to the sensor",
                "Through a defined conduit, typically via the L3.5 DMZ and lower zone boundaries",
                "Over the cellular NB-IoT backhaul to bypass the plant network",
                "Through the historian's cellular SIM failover channel to the sensor"
              ],
              "a": 1,
              "why": "The artifact's rules state traffic crosses levels only through defined conduits and IT must never reach L0 or L1 directly, making the DMZ-anchored conduit path the compliant route.",
              "d": {
                "0": "Direct Modbus routes are exactly what the artifact forbids: IT must never reach L0 or L1 directly, and the sensor sits behind conduit-controlled boundaries.",
                "2": "The cellular NB-IoT backhaul is field-device connectivity, not a sanctioned path for IT-to-sensor reads, and it would bypass the conduit rules.",
                "3": "The historian's failover channel carries historian data, not interactive reads, and would also violate the conduit-only rule."
              }
            },
            {
              "q": "A plant's controller must apply the same repetitive logic indefinitely with deterministic timing, and engineers must retarget it as the line changes. Which component fits?",
              "o": [
                "An application-specific integrated circuit fixed at manufacture time",
                "A field programmable gate array configured after manufacture",
                "A general-purpose PC with a dynamic user-changeable environment",
                "A serverless cloud function billed only by execution time"
              ],
              "a": 1,
              "why": "ASICs are expensive and single-purpose, while an FPGA's logic is configured after manufacture for the specific application; the RTOS-style determinism rules out general-purpose PCs.",
              "d": {
                "0": "An ASIC is fixed at manufacture, the opposite of the retargeting requirement, and its inflexibility is exactly why FPGAs exist.",
                "2": "A general-purpose PC's dynamic environment lacks deterministic timing, the requirement the RTOS-style controller exists to meet.",
                "3": "Serverless functions are a cloud billing construct with no presence on a plant-floor controller."
              }
            },
            {
              "q": "During a mandatory production run, OT staff decline an emergency security patch for a legacy PLC. Which reasoning and compensating control match OT practice?",
              "o": [
                "Patch immediately; confidentiality always comes first in OT",
                "Schedule within maintenance windows; isolate the PLC and monitor its conduit instead",
                "Air-gap the entire plant until the patch is applied",
                "Replace the PLC with an RTOS-based SoC during the run"
              ],
              "a": 1,
              "why": "OT prioritizes availability, so patching waits for maintenance windows while compensating controls such as isolation and conduit monitoring cover the gap.",
              "d": {
                "0": "Confidentiality-first is IT's ordering, and patch immediately ignores the maintenance-window constraint that defines OT practice.",
                "2": "Air-gapping the entire plant is availability suicide and wildly disproportionate; isolating the PLC is the scaled response.",
                "3": "Swapping a controller mid-run contradicts both the maintenance-window practice and the commissioning a deterministic replacement requires."
              }
            },
            {
              "q": "After suspicious commands appear on an OT historian, the plant manager orders immediate power-cycling of controllers to clear the malware. Which consideration from the earlier forensics material makes this the wrong first move in OT specifically, and what should run first instead?",
              "o": [
                "Power loss destroys volatile evidence like RAM-resident process and connection state, and in OT availability outranks forensic purity: capture live in-band telemetry and conduit traffic while the process keeps running, then acquire at the next window",
                "Power-cycling is fine as long as a write blocker is attached first",
                "The order of volatility puts disk first, so power-cycle immediately",
                "Chain of custody requires powering off before any documentation"
              ],
              "a": 0,
              "why": "The order of volatility puts registers, RAM and live network state first, and in OT an outage is itself the incident, since availability outranks everything. Capture what the running system exposes through telemetry and conduit monitoring, and schedule disk acquisition for the maintenance window.",
              "d": {
                "1": "A write blocker protects media during imaging; it does nothing for the running process's volatile state or for the production stoppage that availability-first OT cannot afford.",
                "2": "The order of volatility puts volatile memory FIRST, not disk, so power-cycling immediately is the exact inversion of the rule.",
                "3": "Documentation accompanies every acquisition step; powering off is not a custody requirement, custody is the record of hands and hashes."
              }
            }
          ],
          "puzzle": {
            "q": "A factory's HMI screen shows normal pump speeds while the physical machine is spinning itself apart. Which famous ICS attack pioneered this exact trick of lying to operators?",
            "hint": "Think of the 2010 worm that sabotaged uranium centrifuges.",
            "answer": "Stuxnet. It silently reprogrammed PLCs to damage physical centrifuges while replaying fake normal readings to the HMI. In OT, safety depends on validating physical reality, not trusting one screen."
          },
          "analogy": {
            "model": "An OT network is a ship's engine room: PLCs are the crew at the valves, the HMI is the bridge telegraph, and the Purdue model is the chain of command from bridge to engine room.",
            "breaks": "A ship's crew can be shouted at across decks, but a PLC only speaks its protocol, and protocols like Modbus carry no authentication, so anyone on the wire sounds like the bridge. And the bridge trusts the telegraph absolutely, which is exactly the trust Stuxnet weaponized: hierarchy without verification is theater."
          },
          "practice": {
            "worked": "Identify this component: reads sensors, drives actuators, runs deterministic control loops. Reason: not the HMI, which only presents state, not SCADA, which supervises at scale, so it is a PLC at Purdue level 1 in the control zone. Narrate the method: classify components by loop position, sensor-to-actuator versus presentation versus supervision.",
            "step2": "Now placement: an IT workstation in the L4 enterprise zone must read a level-0 flow meter. Finish the path: which rule in the artifact governs it, and through what structure must the traffic pass?",
            "step2sol": "The rules state traffic crosses levels only through defined conduits and IT must never reach L0 or L1 directly, so the read passes through the L3.5 DMZ's controlled conduit, with the historian or patch staging as the terminus, never a direct Modbus route.",
            "step3": "Half done: a legacy PLC cannot take the vendor's emergency patch mid-run. You know OT schedules patches for maintenance windows and compensates meanwhile. Complete the compensating set and the priority argument that justifies it.",
            "step3sol": "Isolate the PLC in its control zone, allow-list the conduit's permitted commands, monitor the conduit for anomalies, and document the substitution as compensating with a review date. The priority argument: OT orders availability, integrity, confidentiality, so stopping the production run costs more than the temporary exposure, which is why the window, not the advisory, schedules the patch.",
            "blank": "Blank slate: given a plant description with four zones and three inter-zone data flows, produce an IEC 62443 review: zone and conduit assignments, the rule each conduit must enforce, and the one flow you would terminate or move behind a unidirectional gateway first, with the OT-triad justification."
          },
          "critique": {
            "brief": "This OT patch policy adapts an IT standard. One clause quietly inverts the wrong triad, and another contradicts OT practice.",
            "code": "OT PATCH POLICY (adapted from IT standard)\nPatches apply within 30 days of release, matching IT\nservers. Emergency security patches may be applied\nimmediately during production runs. Availability is\nlisted LAST in the priority order to align with\ncorporate risk appetite.",
            "fix": "The inverted line is the priority order: OT orders availability, integrity, confidentiality, the AIC inversion, precisely because stopping a plant or endangering safety outweighs disclosure, so writing availability last imports IT's CIA ordering wholesale. The second clause contradicts OT's own constraint: maintenance windows exist because continuous processes cannot tolerate live patching. Fix: schedule by maintenance window with compensating conduit controls meanwhile, and state the AIC order explicitly."
          }
        },
        {
          "id": "arch-iam",
          "title": "IAM: Authentication & Authorization",
          "mins": 20,
          "tag": "SY0-701 Section 4",
          "intro": "<p><strong>IAM</strong> ensures the right people get the right access. Security+ tests the five authentication factor types, biometric error metrics (<strong>FAR, FRR, CER</strong>), access control models (<strong>DAC, MAC, RBAC, ABAC</strong>), and enterprise directory protocols (<strong>LDAP, RADIUS, TACACS+, Kerberos</strong>).</p>",
          "explain": "<div class=\"explain\"><h4>Authentication factors &amp; biometrics</h4><p>True <strong>MFA</strong> requires at least two <em>different</em> categories: something you <strong>know</strong> (password/PIN), <strong>have</strong> (token/phone), <strong>are</strong> (fingerprint), <strong>do</strong> (typing cadence), or <strong>somewhere you are</strong> (geofencing). For biometrics: <strong>FRR</strong> (False Rejection Rate) locks out valid users, <strong>FAR</strong> (False Acceptance Rate) lets imposters in, and <strong>CER</strong> (Crossover Error Rate) is where FRR = FAR (lower CER = more accurate).</p><h4>Access control models</h4><ul><li><strong>DAC</strong>: resource owner sets permissions (standard OS files).</li><li><strong>MAC</strong>: strict system-enforced security labels (Top Secret / Classified).</li><li><strong>RBAC</strong>: permissions tied to job roles.</li><li><strong>ABAC</strong>: dynamic rules based on attributes (department + device health + time of day).</li></ul><h4>AAA protocols</h4><p><strong>RADIUS</strong> (UDP, encrypts password only, common for Wi-Fi/VPN), <strong>TACACS+</strong> (TCP, encrypts entire packet, separates AAA, common for Cisco/network admin), and <strong>Kerberos</strong> (ticket-based SSO in Active Directory).</p><h4>Privileged access and modern federation</h4><ul><li><strong>PAM &amp; Just-in-Time (JIT) access</strong>: eliminates standing admin rights by granting temporary elevated privileges only for an approved ticket window, then revoking them automatically.</li><li><strong>Federation protocols</strong>: <strong>SAML</strong> exchanges XML assertions for enterprise single sign-on to SaaS apps; <strong>OAuth 2.0</strong> provides scoped tokens for delegated API authorization without sharing passwords.</li></ul></div>",
          "simple": {
            "title": "AAA pipeline",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">identify</text><rect x=\"220\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"300\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">authenticate</text><rect x=\"420\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"495\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">authorize</text><rect x=\"610\" y=\"46\" width=\"90\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"655\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">audit</text></svg>"
          },
          "artifact": {
            "caption": "Factor vs attribute quick check",
            "type": "table",
            "body": "CLAIM                             FACTOR OR ATTRIBUTE?      VERDICT\n-------------------------------- ------------------------- -----------\n<span class=\"err\">password + PIN                    both knowledge            NOT MFA</span>\nsmart card + fingerprint          have + are                MFA\nGPS location of the device        somewhere you are         attribute\nwalks with a characteristic gait  something you do          attribute\nvouched by an existing user       someone you know          attribute\nTOTP app code + passphrase        have + know               MFA\n\nBIOMETRIC ERROR RATES\nFRR  type 1  legit user rejected   (frustration cost)\n<span class=\"err\">FAR  type 2  impostor accepted     (security cost)</span>\n<span class=\"hl\">CER  point where FRR = FAR; LOWER is better tech</span>",
            "notes": "<p><span class=\"an\">Read</span>The verdicts column settles the classic trap: two knowledge items never make MFA, while a TOTP code plus passphrase does. The error-rate block pairs each metric with its cost owner: FRR annoys users, FAR admits attackers.</p>"
          },
          "diagram": {
            "title": "Kerberos SSO exchange",
            "svg": "<svg viewBox=\"0 0 720 190\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"65\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"95\" y=\"95\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">principal</text><rect x=\"250\" y=\"65\" width=\"200\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"350\" y=\"88\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">KDC: auth service</text><text x=\"350\" y=\"106\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">issues tickets</text><rect x=\"540\" y=\"65\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"615\" y=\"95\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">app server</text><line x1=\"160\" y1=\"90\" x2=\"242\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"250,90 240,85 240,95\" fill=\"hsl(217 28% 55%)\"/><line x1=\"450\" y1=\"90\" x2=\"532\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"540,90 530,85 530,95\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"35\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">1. request</text><text x=\"500\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">2. ticket</text><text x=\"360\" y=\"160\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">one login, SSO across domain services</text></svg>"
          },
          "recall": "MFA = 2+ different factor types. Lower CER = better biometrics (FAR admits imposters, FRR blocks valid users). MAC = labels, RBAC = roles, ABAC = attributes.",
          "quiz": [
            {
              "q": "Per the artifact's verdict column, which combination constitutes true multifactor authentication?",
              "o": [
                "Passphrase plus date of birth",
                "TOTP app code plus passphrase",
                "PIN plus security question answer",
                "Password plus password hint"
              ],
              "a": 1,
              "why": "A TOTP code is something you have and the passphrase something you know, distinct factors; the other rows mix knowledge with knowledge or attributes.",
              "d": {
                "0": "Passphrase plus date of birth is knowledge plus knowledge, the artifact's NOT-MFA verdict, and a birthdate is public information.",
                "2": "PIN plus security-question answer is again two knowledge factors, and security questions are the weakest kind of secret.",
                "3": "Password plus password hint is one factor twice, and the hint usually lowers the password's entropy."
              }
            },
            {
              "q": "A biometric door system frequently rejects legitimate staff while rarely admitting strangers, and management wants the single figure summarizing overall quality. Which metric?",
              "o": [
                "The false rejection rate alone",
                "The crossover error rate where FRR and FAR meet, with lower being better",
                "The false acceptance rate alone",
                "The enrollment throughput rate"
              ],
              "a": 1,
              "why": "CER is the point where FRR and FAR intersect; the guide states the lower the CER, the more efficient and reliable the technology.",
              "d": {
                "0": "FRR alone measures only legit-user rejection, and an absurd scanner could tune FRR to zero while accepting everyone; the metric games itself.",
                "2": "FAR alone has the mirror flaw: tighten acceptance to zero and every legitimate user bounces.",
                "3": "Enrollment throughput is an operations metric, not an accuracy summary."
              }
            },
            {
              "q": "An administrator's account normally has no elevated rights; for a maintenance window the system grants admin membership for two hours, then removes it. Which PAM model is this?",
              "o": [
                "Password vaulting with checked-out credentials",
                "Just-in-time temporary elevation with zero standing privileges",
                "Secure administrative workstation enforcement",
                "Discretionary access control on the admin group"
              ],
              "a": 1,
              "why": "Temporary elevation for a limited period with rights requested rather than standing is JIT under ZSP, like sudo or UAC.",
              "d": {
                "0": "Vaulting checks out stored credentials; the stem describes time-boxed group membership granted and removed, which is elevation, not check-out.",
                "2": "A secure administrative workstation hardens where administration happens; it grants nothing temporarily.",
                "3": "DAC is an authorization model for resources; the scenario is privileged account management, a PAM concern."
              }
            },
            {
              "q": "Your earlier IAM work applied current password guidance: length over composition, no forced aging, screening against breach lists. An organization keeps 90-day forced rotation and complex twelve-character minimums. Which earlier finding makes the rotation rule counterproductive, and what pairing does current guidance prefer instead?",
              "o": [
                "Forced aging drives predictable increments like Summer2026 becoming Summer2027 and weaker memorized secrets; pair long user-chosen passphrases or manager-generated unique secrets with breach-list screening and MFA",
                "Forced aging is fine as long as complexity rules remain",
                "The fix is shorter passwords changed more often",
                "Breach screening replaces the need for MFA entirely"
              ],
              "a": 0,
              "why": "The earlier lesson's core: users game rotation with incrementing passwords, degrading real entropy; current guidance keeps length, drops composition theater and forced aging, and spends the effort on screening plus MFA.",
              "d": {
                "1": "Keeping complexity rules repeats the guidance the stem violates; composition adds little once length is enforced, which is why current guidance drops it.",
                "2": "Shorter passwords changed more often is the opposite direction: length drives entropy while frequent forced rotation drives predictability.",
                "3": "Breach screening complements MFA and neither substitutes for the other; screening catches known-compromised secrets while MFA survives their disclosure."
              }
            }
          ],
          "puzzle": {
            "q": "A fingerprint scanner rejects the CFO three times (annoying) and lets an impostor in once (dangerous). Which single metric lets you compare two biometric scanners fairly?",
            "hint": "Look for the point where False Rejection Rate and False Acceptance Rate cross.",
            "answer": "The Crossover Error Rate (CER), where FRR (Type 1) equals FAR (Type 2). The lower the CER, the more accurate the biometric system overall."
          },
          "analogy": {
            "model": "Access control models are restaurant seating policies: DAC lets the diner at the table decide who joins, flexible and chaotic; RBAC seats by uniform color; MAC seats by clearance badge in strict hierarchy; ABAC runs an algorithm weighing who you are, which table and how busy tonight.",
            "breaks": "Restaurant policies assume a host enforces them, and DAC's fatal weakness is that the resource owner is also the weakest link, one careless share defeating the model. ABAC's algorithm needs good attribute data, which real organizations maintain about as well as restaurants maintain reservation lists."
          },
          "practice": {
            "worked": "Classify the artifact rows: password plus PIN is knowledge plus knowledge, so NOT MFA; smart card plus fingerprint is have plus are, so MFA; GPS location is somewhere you are, an attribute. Narrate the interrogation: factors ask what kind of proof, knowledge, possession or inherence, and MFA requires different kinds, not different instances.",
            "step2": "Now judge a proposed control: TOTP app code plus passphrase. Finish: is it MFA, and which attribute-only combination would fool a naive checker?",
            "step2sol": "Yes, MFA: the TOTP code is something you have, the passphrase something you know. The fooling case is two knowledge items, such as a PIN plus a mother's maiden name, which pass a lazy checker while adding no possession, exactly the artifact's first row.",
            "step3": "Half done: a maintenance contractor needs admin rights for one afternoon. You know the model is just-in-time elevation under zero standing privileges. Complete the control set, and name the account-control pair that would have caught last month's impossible-travel compromise.",
            "step3sol": "JIT elevation for the window, password vaulting with check-out and justification, and administration only from a secure administrative workstation. The catching pair: time-of-day and impossible-travel policies plus usage audits, which detect compromised or misused accounts no matter how the access was granted.",
            "blank": "Blank slate: given six access requests, produce an authorization-model decision sheet: the model each maps to, DAC, RBAC, MAC, ABAC or rule-based, the factor set required, and the one request you would defer pending attribute data quality."
          },
          "critique": {
            "brief": "This access-policy clause made it past HR review. One sentence quietly removes the enforcement that makes the model mean anything.",
            "code": "ACCESS POLICY - RBAC ADOPTION\nRole 'Finance-Reader' grants read access to all\nfinance systems. Department heads may assign any role\nto any employee at their discretion. Roles are granted\nfor convenience and reviewed annually.\nSeparation of duties holds because no single role\ngrants both read and write.",
            "fix": "The enforcement removal: letting department heads assign any role at their discretion converts RBAC into DAC wearing RBAC's clothes, because the model's meaning is rights granted implicitly through managed roles, not owner whim; assignments need a documented approval path with least privilege and recertification. The separation-of-duties claim is also fragile: role design may be clean, but one approver stacking complementary roles across systems defeats SoD in practice."
          }
        },
        {
          "id": "arch-resil",
          "title": "Resiliency, Backups & Site Strategy",
          "mins": 18,
          "tag": "SY0-701 Section 7",
          "intro": "<p><strong>Resiliency</strong> keeps services running through hardware failures and disasters. Security+ focuses on <strong>RAID levels</strong>, <strong>backup types</strong> (full, incremental, differential), recovery targets (<strong>RTO, RPO, MTTR, MTBF</strong>), and disaster recovery sites (<strong>cold, warm, hot</strong>).</p>",
          "explain": "<div class=\"explain\"><h4>Backup types (know the restore trade-off!)</h4><ul><li><strong>Full</strong>: copies everything. Slowest backup, fastest single-file restore.</li><li><strong>Incremental</strong>: copies only changes since the <em>last backup of any kind</em>. Fastest nightly backup, but restoring requires the last Full PLUS every Incremental in order.</li><li><strong>Differential</strong>: copies all changes since the <em>last Full backup</em>. Slower nightly backup than incremental, but restoring only needs the last Full PLUS the latest Differential.</li></ul><h4>RAID &amp; DR sites</h4><ul><li><strong>RAID 0</strong>: striping (speed only, zero redundancy). <strong>RAID 1</strong>: mirroring (50% capacity). <strong>RAID 5</strong>: striping + 1 parity disk (survives 1 failure). <strong>RAID 10</strong>: mirrored stripes (fast + redundant).</li><li><strong>Cold site</strong>: empty space/power (cheapest, slowest recovery). <strong>Warm site</strong>: hardware ready, needs latest data restore. <strong>Hot site</strong>: live synced replica (costliest, near-instant failover).</li></ul><h4>Key metrics</h4><p><strong>RTO</strong> = max acceptable downtime. <strong>RPO</strong> = max acceptable data loss (backup frequency). <strong>MTBF</strong> = average time between failures. <strong>MTTR</strong> = average time to repair.</p><h4>Immutable backups, BIA metrics, and media sanitization</h4><ul><li><strong>Immutable (WORM) backups</strong>: write-once retention locks prevent ransomware or compromised admins from deleting or encrypting backups.</li><li><strong>BIA metrics</strong>: a <strong>BIA</strong> (Business Impact Analysis) pairs RPO and RTO with hardware reliability metrics: <strong>MTBF</strong> (repairable uptime between failures), <strong>MTTF</strong> (lifespan of non-repairable parts), and <strong>MTTR</strong> (average repair time).</li><li><strong>Media sanitization</strong>: <strong>degaussing</strong> destroys magnetic fields on spinning HDDs and tapes, but does not work on <strong>SSD</strong> flash storage; sanitize SSDs with <strong>cryptographic erasure</strong> (destroying the encryption key) or physical shredding.</li></ul></div>",
          "simple": {
            "title": "Backup types",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"130\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">full: everything</text><rect x=\"270\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">incr: since last</text><rect x=\"520\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"605\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">diff: since full</text></svg>"
          },
          "artifact": {
            "caption": "Backup strategy comparison board",
            "type": "table",
            "body": "TYPE          COPIES SINCE       RESTORE NEEDS       NIGHTLY COST\n------------  -----------------  ------------------  ------------\nFull          --                 one set             highest\n<span class=\"hl\">Incremental   last backup (any)  full + chain of ALL incrementals, in order</span>\n<span class=\"hl\">Differential  last FULL backup   full + latest differential only</span>\n\nARCHIVE ATTRIBUTE: set on modify; incremental and differential\nboth read it to decide what to copy. full ignores it.\nSNAPSHOTS: capture OPEN files (VSS on NTFS)\n<span class=\"hl\">3-2-1: multiple copies, two media types, one offline+offsite</span>\n\nSITE LADDER\ncold  -> space + arrangement, longest setup\nwarm  -> equipment ready, load latest data\nhot   -> near-instant failover",
            "notes": "<p><span class=\"an\">Read</span>The board is the recall table: incremental saves nightly time but restores the whole chain, differential pays growing nightly cost for a two-set restore. The archive attribute drives both, snapshots handle open files, and the site ladder orders cold, warm, hot by readiness.</p>"
          },
          "diagram": {
            "title": "Restore chain: incremental vs differential",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"35\" width=\"110\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"80\" y=\"62\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">full Sun</text><rect x=\"175\" y=\"35\" width=\"100\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"225\" y=\"62\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">i Mon</text><rect x=\"315\" y=\"35\" width=\"100\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"365\" y=\"62\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">i Tue</text><rect x=\"455\" y=\"35\" width=\"100\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"505\" y=\"62\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">d Wed</text><rect x=\"595\" y=\"35\" width=\"100\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"645\" y=\"62\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">restore</text><line x1=\"135\" y1=\"57\" x2=\"167\" y2=\"57\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"275\" y1=\"57\" x2=\"307\" y2=\"57\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"415\" y1=\"57\" x2=\"447\" y2=\"57\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"555\" y1=\"57\" x2=\"587\" y2=\"57\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"120\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">incremental: full + i Mon + i Tue + ... every link</text><text x=\"360\" y=\"150\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">differential: full + latest differential only</text></svg>"
          },
          "recall": "Incremental = fast backup, long restore chain; Differential = bigger backup, 2-step restore. RTO = max downtime, RPO = max data loss. Hot > Warm > Cold sites.",
          "quiz": [
            {
              "q": "A team backs up nightly: a full on Sunday, incrementals Monday through Wednesday. The server fails Thursday morning. What must be restored?",
              "o": [
                "Only Wednesday's incremental",
                "Sunday's full plus Wednesday's incremental",
                "Sunday's full plus Monday, Tuesday and Wednesday incrementals in order",
                "Wednesday's incremental plus Tuesday's differential"
              ],
              "a": 2,
              "why": "Incremental restores replay the last full then every incremental since, in order, exactly the chain the artifact's restore rule describes.",
              "d": {
                "0": "Only Wednesday's incremental omits Sunday's full and the Monday and Tuesday links; incremental restores replay the entire chain.",
                "1": "Full plus Wednesday alone is the differential restore; with incrementals, every intermediate night is required.",
                "3": "No differential exists in an incremental schedule, and mixing the two types in one restore chain is the classic wrong answer."
              }
            },
            {
              "q": "Per the artifact, which backup type ignores the archive attribute?",
              "o": [
                "Incremental, which reads it to select changed files",
                "Differential, which reads it since the last full",
                "Full, which copies everything regardless",
                "Snapshot, which reads it for open files"
              ],
              "a": 2,
              "why": "The board states full copies all files and directories and ignores the archive attribute that incremental and differential consult.",
              "d": {
                "0": "Incremental exists precisely because it reads the archive attribute to select files changed since the last backup of any type.",
                "1": "Differential reads the same attribute but measures from the last full backup; it does not ignore it.",
                "3": "Snapshots capture open files through VSS as a separate mechanism; they do not consult the archive attribute for copy selection, which makes the open-files clause the distractor."
              }
            },
            {
              "q": "An organization requires near-instant failover for its order-processing platform but can accept loading the latest data set for its reporting site. Which site pair matches?",
              "o": [
                "Cold site for processing, hot site for reporting",
                "Hot site for processing, warm site for reporting",
                "Warm site for processing, cold site for reporting",
                "Cold site for both, with daily tape restores"
              ],
              "a": 1,
              "why": "Hot sites fail over almost immediately while warm sites need the latest data loaded first, matching the required pair.",
              "d": {
                "0": "A cold site for near-instant failover contradicts the site ladder, since cold is space and arrangement awaiting equipment.",
                "2": "A warm site needs the latest data loaded before serving, which is the reporting-site profile, not the order platform's.",
                "3": "Daily tape restores at a cold site is the slowest option on the board, the opposite of near-instant."
              }
            },
            {
              "q": "Your cloud design uses geo-redundant storage replication between regions. At exam depth: which fact from the earlier cloud material caps how tight an asynchronous geo-replication RPO can be, and which storage-tier choice trades restore speed against cost?",
              "o": [
                "The inter-region copy schedule and WAN latency bound asynchronous divergence, so RPO equals the lag and a five-minute RPO needs a faster or synchronous path; hot storage restores quickly and costs more than cold",
                "Geo-replication is always synchronous across regions",
                "Cold storage restores faster because it is archived",
                "Region choice has no effect on RPO"
              ],
              "a": 0,
              "why": "Asynchronous copies diverge by the schedule and the pipe between regions, and the earlier replication ladder of local, regional and geo-redundant applies directly: tighter RPO demands faster or synchronous paths, and hot versus cold is precisely the speed-versus-cost dial.",
              "d": {
                "1": "Synchronous writes demand proximity, and cross-region synchronous links are latency-bound and often impractical; always synchronous is the false absolute.",
                "2": "Cold and archival storage are slower to restore by design, with rehydration and retrieval queues; cheapness is the point, not speed.",
                "3": "Region distance sets the latency and legal constraints that shape the replication schedule, so it directly bounds the achievable RPO."
              }
            }
          ],
          "puzzle": {
            "q": "A team runs nightly backups to a NAS sitting in the same rack as the server. Ransomware encrypts both the server and the NAS on Saturday. Which single backup rule did they violate?",
            "hint": "Think of the 3-2-1 backup rule.",
            "answer": "The '1' in 3-2-1: keep at least one copy offline/immutable and offsite. Any backup reachable over the live network can be encrypted right alongside production."
          },
          "analogy": {
            "model": "Resiliency planning is packing for a long hike: redundancy is the spare pair of socks, RAID means your laces are not tied together, and the hot site is a fully packed duplicate bag already in the car, while the cold site is an empty bag at home.",
            "breaks": "The spare-sock model fails for synchronized disasters: if both bags ride in the same car, one crash ruins both, which is exactly what backups sharing a rack with the server do. And hiking gear degrades slowly, while recovery objectives are hard clocks that start at failure, not at your convenience."
          },
          "practice": {
            "worked": "Compute the restore for the artifact schedule: full on Sunday, incrementals Monday through Wednesday, failure Thursday morning. Reason: incremental copies since the last backup of any type, so restore Sunday's full, then Monday, Tuesday and Wednesday's incrementals in order. Narrate the rule: the chain is serial, and every link matters.",
            "step2": "Now the same schedule switches to differentials. Finish: what restores on Thursday morning, and what grows through the week that incrementals avoid?",
            "step2sol": "Sunday's full plus the latest differential only, because differential copies everything since the last full, so Wednesday's set contains the whole week. What grows: each differential gets larger and slower through the week, while incrementals stay small but demand the complete chain.",
            "step3": "Half done: an organization needs an RTO of two hours and an RPO of fifteen minutes for the order database. You know the replication modes. Complete the design: which replication mode, the geographic constraint it carries, and the site class implied by a two-hour RTO.",
            "step3sol": "Synchronous replication, writing to all replicas simultaneously, meets a fifteen-minute RPO exactly but demands proximity because latency bounds distance, so the replica is regional. Asynchronous tolerates geography but diverges by the copy schedule. A two-hour RTO with loaded data implies at least a warm site, since hot fails over almost immediately and warm needs the latest data loaded first.",
            "blank": "Blank slate: given a backup schedule, a replication mode and a site class, produce a resilience scorecard: achievable RPO, achievable RTO, the restore-chain walkthrough for a Wednesday failure, and the single design change that most improves each number."
          },
          "critique": {
            "brief": "This DR policy clause reads prudent. One number quietly promises what the architecture cannot deliver, and the testing clause agrees with it.",
            "code": "DR POLICY EXCERPT\nRPO: 5 minutes, achieved via nightly full backups to\na NAS in the same rack (snapshots cover open files).\nRTO: 1 hour, achieved by restoring from the NAS.\nTesting: tabletop exercise annually; the restore path\nhas never been exercised with real data.",
            "fix": "The impossible number: nightly backups give an RPO of up to twenty-four hours, not five minutes; only near-continuous replication, synchronous or on a short asynchronous schedule, can underwrite that figure, and a NAS in the same rack shares the failure domain the RPO is supposed to survive. Second flaw: tabletop-only testing cannot validate a restore path, so the one-hour RTO is asserted, not demonstrated; exercises must climb to walkthroughs and simulations with actual restores."
          }
        }
      ],
      "challenge": [
        {
          "q": "An e-commerce firm must survive one failed disk in its database array with better storage efficiency than mirroring, and tolerate a second failure during rebuilds. Which RAID choice fits both?",
          "o": [
            "RAID 1 mirroring across two disks",
            "RAID 5 striping with parity across three disks",
            "RAID 6 double parity across four or more disks",
            "RAID 0 striping without parity"
          ],
          "a": 2,
          "why": "RAID 5 survives one failure efficiently but RAID 6's double parity survives two, which the rebuild-window scenario demands.",
          "d": {
            "0": "RAID 1 mirroring survives one failure but at 50 percent storage efficiency, the exact cost the scenario says must be beaten.",
            "1": "RAID 5 survives one disk efficiently, but the scenario explicitly demands tolerance for a SECOND failure during rebuild, which single parity cannot deliver.",
            "3": "RAID 0 striping has no parity at all; any single disk failure loses the array, failing both requirements."
          }
        },
        {
          "q": "Per the shared responsibility model, which duty remains with the cloud customer in every service model?",
          "o": [
            "Physical security of the data center",
            "Hypervisor patching",
            "Data classification and access decisions",
            "Network backbone availability"
          ],
          "a": 2,
          "why": "The matrix keeps data classification, endpoint protection and IAM with the customer across IaaS, PaaS and SaaS; physical security transfers immediately.",
          "d": {
            "0": "Physical security of the data center transfers to the provider in every cloud model, which is the mirror image of what the question asks.",
            "1": "Hypervisor patching is provider infrastructure work; the matrix moves it to the provider's column outside on-premises deployments.",
            "3": "Network backbone availability is the provider's infrastructure duty; the customer's unchanging duties are the data, endpoint and identity rows."
          }
        },
        {
          "q": "A firewall pair is configured so that a device failure blocks all traffic into the cardholder zone rather than passing it unfiltered. This deployment mode is:",
          "o": [
            "Fail-open, preserving availability",
            "Fail-closed, prioritizing confidentiality and integrity",
            "Inline passive monitoring",
            "SPAN-based detection"
          ],
          "a": 1,
          "why": "Fail-closed blocks access on failure and prioritizes confidentiality and integrity over availability.",
          "d": {
            "0": "Fail-open preserves availability by passing traffic when the device fails, which is the opposite of the blocking behavior described.",
            "2": "Passive monitoring describes a detection posture that cannot block anything, so it cannot be the mode that blocks all traffic on failure.",
            "3": "SPAN-based monitoring copies frames for analysis; like passive monitoring it is a detection placement, not an enforcement fail mode."
          }
        },
        {
          "q": "An application authenticates users once against a directory and issues assertions that partner web apps accept for sign-on, with authorization delegated separately by token. Which pairing describes the pieces?",
          "o": [
            "Kerberos for partner federation, LDAP for tokens",
            "SAML or OIDC for federated authentication with OAuth for delegated authorization",
            "RADIUS for web assertions, TACACS for tokens",
            "EAP-TLS for browsers, PEAP for APIs"
          ],
          "a": 1,
          "why": "SAML and OIDC carry federated authentication assertions while OAuth authorizes delegated API access; Kerberos stays inside the Windows domain.",
          "d": {
            "0": "Kerberos issues tickets inside a Windows domain through a KDC and does not federate to partners, and LDAP is a directory protocol, not a token format.",
            "2": "RADIUS validates credentials for network access and TACACS+ does device administration; neither issues the web SSO assertions the scenario describes.",
            "3": "EAP-TLS and PEAP are network authentication methods for 802.1X, not browser SSO or API authorization frameworks."
          }
        },
        {
          "q": "Which deception mechanism plants a convincingly useful but fake document on a file server to flag insider snooping?",
          "o": [
            "A honeynet spanning an isolated segment",
            "A honeyfile such as a fake payroll spreadsheet",
            "A DNS sinkhole for malware domains",
            "A honeypot in the DMZ running decoy services"
          ],
          "a": 1,
          "why": "A honeyfile is convincingly useful but fake data, used to detect internal snooping; honeynets and honeypots are whole systems or networks.",
          "d": {
            "0": "A honeynet is a network of decoy systems, typically isolated, built to study attacker behavior at scale; it is far heavier than a single planted document.",
            "2": "A DNS sinkhole redirects queries to malicious domains away from real infrastructure; it monitors and blocks name resolution, not file access.",
            "3": "A honeypot is a decoy system often in the DMZ running fake services; the scenario plants one convincingly useful FILE, which is the honeyfile definition."
          }
        }
      ]
    },
    {
      "id": "sec-ops",
      "title": "Security Operations",
      "code": "OP5",
      "skill": "Apply network and endpoint hardening, run incident response, and spot real indicators of compromise.",
      "blurb": "CompTIA Security+ (SY0-701) Domain 4: network defense, endpoint hardening, IR, forensics, and IoCs.",
      "tags": "nac 802.1x eap ids ips siem malware ir playbook forensics ioc ioa ransomware injection csrf",
      "subs": [
        {
          "id": "ops-netsec",
          "title": "Network Security Capabilities",
          "mins": 18,
          "tag": "SY0-701 Section 9",
          "intro": "<p>Network security operations combine <strong>device hardening</strong> (replacing insecure protocols like Telnet/FTP with SSH/SFTP), <strong>port-level access control (802.1X / NAC)</strong>, and <strong>DNS/web filtering</strong> so rogue devices cannot simply plug into a wall jack and reach internal servers.</p>",
          "explain": "<div class=\"explain\"><h4>Hardening &amp; secure protocol swaps</h4><p>Always disable default credentials, unused ports, and plaintext protocols: swap Telnet (23) -> <strong>SSH (22)</strong>, HTTP (80) -> <strong>HTTPS (443)</strong>, FTP (21) -> <strong>SFTP/FTPS</strong>, SNMPv1/v2 -> <strong>SNMPv3</strong> (encrypted + authenticated).</p><h4>802.1X and NAC (Network Access Control)</h4><p><strong>802.1X</strong> blocks switch ports or Wi-Fi until a device authenticates: the <strong>Supplicant</strong> (client device) sends credentials to the <strong>Authenticator</strong> (switch/AP), which checks the <strong>Authentication Server</strong> (RADIUS). <strong>NAC</strong> can also check device health (antivirus up to date, OS patched) and put unhealthy laptops into a quarantine VLAN.</p><h4>Switch-level protections</h4><p>Use <strong>Port Security</strong> (MAC limits), <strong>DHCP Snooping</strong> (blocks rogue DHCP servers), and <strong>Dynamic ARP Inspection (DAI)</strong> (stops ARP spoofing).</p><h4>Wireless, DNS, and email authentication</h4><ul><li><strong>WPA3 &amp; SAE</strong>: WPA3 replaces WPA2's PSK handshake with <strong>SAE</strong> (Simultaneous Authentication of Equals), stopping offline dictionary cracking and adding forward secrecy.</li><li><strong>Email authentication</strong>: <strong>SPF</strong> lists authorized sending IPs, <strong>DKIM</strong> cryptographically signs outgoing headers, and <strong>DMARC</strong> tells receivers to quarantine or reject mail that fails SPF/DKIM.</li><li><strong>DNSSEC</strong>: digitally signs DNS records so resolvers detect spoofed or poisoned responses.</li></ul></div>",
          "simple": {
            "title": "802.1X handshake",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">supplicant</text><rect x=\"270\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"350\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">authenticator</text><rect x=\"490\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">AAA / RADIUS</text></svg>"
          },
          "artifact": {
            "caption": "Network Access Control.txt; reference artifact excerpt",
            "type": "policy",
            "body": "NETWORK ACCESS CONTROL (course reference artifact, excerpt)\n\n\"Network Access Control (NAC) not only authenticates users and devices\n<span class=\"hl\">before allowing them access to the network but also checks and enforces</span>\ncompliance with established security policies. By evaluating the operating\nsystem version, patch level, antivirus status, or the presence of specific\nsecurity software, NAC ensures that devices meet a minimum set of security\nstandards before being granted network access.\"\n\n<span class=\"hl\">\"Dynamic VLAN assignment is a NAC feature that assigns a VLAN to a device</span>\nbased on the user's identity attributes, device type, device location, or\nhealth check results.\"\n\n<span class=\"hl\">\"An agent-based NAC implementation can enable features such as automatic</span>\nremediation, where the NAC agent can perform actions like updating software\nor disabling specific settings... agentless NAC may use DHCP fingerprinting\nto identify the type and configuration of a device.\"",
            "notes": "<p><span class=\"an\">Read</span>The artifact supplies the exam's NAC definition with its four evaluation inputs and the dynamic VLAN triggers: identity, device type, location, health. Agent-based buys automatic remediation; agentless fingerprints with DHCP and scans.</p>"
          },
          "diagram": {
            "title": "Detection stack placement",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"75\" width=\"120\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"90\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">internet</text><rect x=\"190\" y=\"75\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"255\" y=\"98\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">NGFW / IPS</text><text x=\"255\" y=\"116\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">inline, blocks</text><rect x=\"360\" y=\"75\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"425\" y=\"98\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IDS sensor</text><text x=\"425\" y=\"116\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">SPAN/TAP, alerts</text><rect x=\"530\" y=\"75\" width=\"160\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"610\" y=\"98\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">HIDS + FIM</text><text x=\"610\" y=\"116\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">on the host</text><line x1=\"150\" y1=\"100\" x2=\"182\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"190,100 180,95 180,105\" fill=\"hsl(217 28% 55%)\"/><line x1=\"320\" y1=\"100\" x2=\"352\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"360,100 350,95 350,105\" fill=\"hsl(217 28% 55%)\"/><line x1=\"490\" y1=\"100\" x2=\"522\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"530,100 520,95 520,105\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">defense in depth: block, detect, watch the host</text></svg>"
          },
          "recall": "Replace plaintext protocols with SSH/HTTPS/SNMPv3. 802.1X (Supplicant -> Authenticator -> RADIUS) gates port access, and NAC quarantines unhealthy devices.",
          "quiz": [
            {
              "q": "Per the artifact, a NAC system places a BYOD laptop into a restricted VLAN based on its failed patch-level check. Which feature and trigger are at work?",
              "o": [
                "Port security triggered by MAC limiting",
                "Dynamic VLAN assignment driven by health check results",
                "DHCP snooping triggered by rogue offers",
                "Captive portal assignment driven by location"
              ],
              "a": 1,
              "why": "The artifact lists health check results, alongside identity, device type and location, as dynamic VLAN assignment triggers.",
              "d": {
                "0": "Port security and MAC limiting are switch-layer controls; the trigger in the stem is a failed patch-level health check evaluated by NAC, not a MAC count.",
                "2": "DHCP snooping counters rogue DHCP offers; it plays no role in health-based VLAN placement.",
                "3": "Captive portals gate web access after association; the patch failure has nothing to do with location."
              }
            },
            {
              "q": "Which EAP variant avoids deploying a server-side certificate by instead distributing a protected access credential derived from the server's master key?",
              "o": [
                "PEAP with its TLS tunnel",
                "EAP-FAST using a PAC",
                "EAP-TTLS with inner client authentication",
                "EAP-TLS with mutual certificates"
              ],
              "a": 1,
              "why": "EAP-FAST is similar to PEAP but substitutes a protected access credential for the server-side public key certificate.",
              "d": {
                "0": "PEAP requires the server-side certificate the stem explicitly avoids; its tunnel is exactly what EAP-FAST achieves with a PAC instead.",
                "2": "EAP-TTLS also builds its outer tunnel on a server TLS certificate, the same infrastructure problem.",
                "3": "EAP-TLS uses mutual certificates on both sides, the heaviest infrastructure of all, not a PAC."
              }
            },
            {
              "q": "A security appliance must inspect application payloads and drop non-HTTP traffic sent to port 80, while tracking every session's handshake state. Which firewall capability set applies?",
              "o": [
                "Stateless packet filtering by ACL alone",
                "Stateful inspection at transport and application layers",
                "Passive IDS signature matching",
                "Content categorization via secure web gateway"
              ],
              "a": 1,
              "why": "Stateful inspection tracks sessions and, at the application layer, verifies the protocol matches the port, exactly the two behaviors named.",
              "d": {
                "0": "Stateless ACLs match headers only and never inspect application payloads; the question demands both session tracking and protocol-to-port verification.",
                "2": "An IDS matches signatures and alerts; it does not track session handshakes as an enforcement capability.",
                "3": "Content categorization is web-filtering behavior for user browsing, not session-state inspection at the firewall."
              }
            },
            {
              "q": "Your earlier segmentation work used ACL-controlled VLAN boundaries checked statically. At exam depth: which NAC mechanism enforces that segmentation dynamically per identity rather than per port, and which static-rule weakness does it fix?",
              "o": [
                "Dynamic VLAN assignment driven by identity, device type, location or health results; it fixes the static assumption that a wall port's VLAN is fixed regardless of who or what authenticates through it",
                "DHCP snooping, which blocks rogue DHCP offers",
                "Port security MAC limiting, which caps addresses per port",
                "Captive portals, which replace boundary ACLs entirely"
              ],
              "a": 0,
              "why": "Dynamic VLAN assignment moves the placement decision into AAA: the same wall port yields a guest, corporate or quarantine VLAN depending on the authenticated result, which no static ACL can know.",
              "d": {
                "1": "DHCP snooping validates the legitimacy of DHCP servers; it never assigns network placement based on identity.",
                "2": "MAC limiting caps addresses per port, an anti-flooding control; it is not identity-driven segmentation.",
                "3": "Captive portals gate web access after association; they do not place devices into VLANs or replace boundary ACLs."
              }
            }
          ],
          "puzzle": {
            "q": "NAC quarantines an infected laptop until it gets patched, then lets it back onto the corporate network still infected because the check only verified that antivirus was installed. What did the NAC policy miss?",
            "hint": "Installed does not mean up-to-date or clean.",
            "answer": "Compliance currency: checking antivirus definition age, recent scan status, and current patch level rather than merely checking whether the agent binary exists."
          },
          "analogy": {
            "model": "NAC is the club doorman: 802.1X checks your name is on the list, and the health check is the dress code, no sneakers, no entry, with a side room for people sent home to change.",
            "breaks": "Doormen inspect once at the door, and NAC's real gap is the same: compliance drifts after entry, since a patched laptop goes unpatched the next day, so periodic re-evaluation or continuous monitoring is needed. The analogy also breaks for agentless checks: the doorman can only see what you carry, not what you know, which is why agent-based NAC reports deeper health."
          },
          "practice": {
            "worked": "Classify the 802.1X handshake roles: the supplicant, the laptop, proves identity; the authenticator, the switch or access point, relays and enforces; the AAA server decides. Reason: the switch never interprets credentials, it only enforces the AAA verdict, which is why the artifact's diagram shows credentials passing through to the wired AAA server. Narrate the three-role pattern: who proves, who relays, who decides.",
            "step2": "Now pick the EAP variant for an organization with no server-certificate infrastructure: distribute a protected access credential derived from the server's master key instead. Finish: which variant, and what does its tunnel protect?",
            "step2sol": "EAP-FAST: it substitutes a PAC for PEAP's server-side certificate, and the resulting tunnel protects the inner authentication exchange from credential theft. PEAP and TTLS would demand exactly the certificate infrastructure the stem lacks.",
            "step3": "Half done: a rogue access point appears in the parking lot broadcasting your corporate SSID. You know this is the evil-twin pattern. Complete the response: which tool class detects it, and which two design choices make clients immune to auto-join capture?",
            "step3sol": "Detection: Wi-Fi analyzers such as inSSIder and Kismet reveal duplicate SSIDs and their characteristics. Immunity: 802.1X enterprise authentication so there is no shared PSK to harvest, and disabling auto-join to open networks while treating unknown captive portals as hostile. Disassociation attacks additionally call for protected management frames.",
            "blank": "Blank slate: given a switch configuration excerpt and a health-policy draft, produce a NAC design review: the attributes the health check should gate on with their currency signals, the dynamic-VLAN mapping per verdict, and the one agentless limitation that forces an agent where automatic remediation is required."
          },
          "critique": {
            "brief": "This wireless hardening memo closes one hole and quietly opens two others.",
            "code": "WIRELESS HARDENING MEMO\n- Migrate guest SSID from WPA2-PSK to open with a\n  captive portal (easier onboarding)\n- Corporate SSID stays WPA2-PSK; the passphrase is\n  rotated quarterly and given to all staff\n- WPS remains enabled for printer onboarding",
            "fix": "The quiet openers: WPA2-PSK with one passphrase shared by all staff means any departing or phished employee holds the network key until rotation, and PSK invites offline passphrase cracking, so corporate wireless belongs on 802.1X enterprise with per-user credentials. And WPS's eight-digit PIN is brute-forceable, the exact weakness WPA3 replaced with Easy Connect; keeping it for convenience undoes the memo's purpose. The guest move itself is defensible with a portal, but the corporate SSID lines are the finding."
          }
        },
        {
          "id": "ops-endpoint",
          "title": "Endpoint & Application Security",
          "mins": 18,
          "tag": "SY0-701 Sections 10-11",
          "intro": "<p><strong>Endpoint security</strong> hardens laptops and servers using <strong>least functionality</strong> (turn off what you do not need), <strong>application allowlisting</strong>, <strong>EDR</strong> (Endpoint Detection and Response), and <strong>DLP</strong> (Data Loss Prevention) to stop malware and data theft directly on the host.</p>",
          "explain": "<div class=\"explain\"><h4>Key endpoint defenses</h4><ul><li><strong>Hardening &amp; least functionality</strong>: uninstall bloatware, disable unused services, enforce full-disk encryption (BitLocker/FileVault), and enable host firewalls.</li><li><strong>EPP vs. EDR vs. XDR</strong>: <strong>EPP</strong> (Endpoint Protection Platform) is traditional prevention/AV; <strong>EDR</strong> records deep process/registry behavior to detect, investigate, and isolate threats; <strong>XDR</strong> correlates EDR with network, email, and cloud telemetry.</li><li><strong>Application Allowlisting</strong>: only pre-approved signed binaries can run (stronger than blocklisting, which misses new malware).</li><li><strong>Host DLP</strong>: blocks sensitive files (SSNs, credit cards, source code) from being copied to USB drives or uploaded to personal cloud sites.</li></ul><h4>Patch &amp; configuration management</h4><p>Test patches in staging first, deploy quickly for critical CVEs, and use golden images/MDM baselines so systems do not drift out of compliance.</p><h4>Integrity monitoring and automated response</h4><ul><li><strong>FIM (File Integrity Monitoring)</strong>: tracks cryptographic hashes of critical binaries and configs (like <code>/etc/passwd</code>) and alerts immediately on unexpected changes.</li><li><strong>SOAR &amp; UEBA</strong>: <strong>SOAR</strong> runs automated response playbooks (blocking IPs, isolating hosts, opening tickets), while <strong>UEBA</strong> baselines normal user behavior to spot anomalous logins or bulk downloads.</li></ul></div>",
          "simple": {
            "title": "Endpoint stack",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">least functionality</text><rect x=\"280\" y=\"20\" width=\"180\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">EPP single agent</text><rect x=\"500\" y=\"20\" width=\"190\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"595\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">FIM on key files</text><rect x=\"120\" y=\"80\" width=\"480\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">patch | sandbox | MDM container | validate input</text></svg>"
          },
          "artifact": {
            "caption": "Hardening Concepts.txt; reference artifact excerpt",
            "type": "policy",
            "body": "HARDENING CONCEPTS (course reference artifact, excerpt)\n\n\"Network equipment, software, and operating systems use default settings\nfrom the developer or manufacturer which attempt to balance ease of use with\nsecurity. Unfortunately these default configurations are an attractive\n<span class=\"err\">target for attackers as they usually include well-documented credentials,</span>\nallow simple passwords and use insecure protocols...\"\n\nSwitches & Routers\n<span class=\"hl\">- Change default credentials</span>\n- Disable unnecessary services and interfaces\n<span class=\"hl\">- Use secure management protocols such as SSH and HTTPS instead of Telnet</span>\n  or HTTP\n- Implement Access Control Lists / Configure port security\n\nServer Hardware and Operating Systems\n<span class=\"hl\">- Change default credentials / Disable unnecessary services</span>\n- Apply security patches and updates\n- Use firewalls and intrusion detection systems\n- Enable logging and monitoring / Use Antivirus and Antimalware\n- Enforce physical security",
            "notes": "<p><span class=\"an\">Read</span>The artifact gives both hardening checklists verbatim, and the reasoning line is exam gold: defaults attract attackers because credentials are documented, passwords weak, protocols insecure. Every hardening control answers one of those three weaknesses.</p>"
          },
          "diagram": {
            "title": "SPF, DKIM, DMARC pipeline",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"70\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"93\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SPF: IP check</text><text x=\"105\" y=\"111\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">DNS TXT record</text><rect x=\"230\" y=\"70\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"305\" y=\"93\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">DKIM: signature</text><text x=\"305\" y=\"111\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">integrity verified</text><rect x=\"430\" y=\"70\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"495\" y=\"93\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">DMARC: policy</text><text x=\"495\" y=\"111\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">quarantine/reject</text><rect x=\"600\" y=\"70\" width=\"90\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"645\" y=\"100\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">inbox</text><line x1=\"180\" y1=\"95\" x2=\"222\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"230,95 220,90 220,100\" fill=\"hsl(217 28% 55%)\"/><line x1=\"380\" y1=\"95\" x2=\"422\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"430,95 420,90 420,100\" fill=\"hsl(217 28% 55%)\"/><line x1=\"560\" y1=\"95\" x2=\"592\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"600,95 590,90 590,100\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">ports: SMTP 25/587/465 - SFTP 22 - LDAPS 636 - NTP 123</text></svg>"
          },
          "recall": "Least functionality shrinks host risk. EDR monitors behavior and isolates hosts; allowlisting beats blocklisting; DLP blocks sensitive data leaving endpoints.",
          "quiz": [
            {
              "q": "Per the artifact's reasoning line, a router still answering on Telnet with vendor-default credentials exhibits which weaknesses exactly?",
              "o": [
                "Missing physical security and no antivirus",
                "Documented default credentials and an insecure management protocol",
                "Open permissions and weak encryption key derivation",
                "Missing logging and absent FIM"
              ],
              "a": 1,
              "why": "The artifact names well-documented default credentials and insecure protocols like Telnet as the two of the three default weaknesses this violates.",
              "d": {
                "0": "Missing physical security and antivirus are real server-hardening items but appear nowhere in the stem; the artifact's reasoning line is about documented credentials and insecure protocols.",
                "2": "Open permissions and weak key derivation are separate weakness families; the stem names credentials and a protocol, not permissions or cryptography.",
                "3": "Logging and file-integrity monitoring are detection measures; the stem's failures are authentication and transport, which precede detection."
              }
            },
            {
              "q": "A receiving mail server verifies the sending IP against the domain's DNS TXT records, then validates a signed header, then applies a quarantine policy from a third record. Which sequence is this?",
              "o": [
                "DKIM then SPF then DMARC, in arrival order",
                "SPF then DKIM then DMARC, the guide's authentication stack",
                "DMARC then DKIM then S/MIME",
                "S/MIME then SPF then DKIM"
              ],
              "a": 1,
              "why": "SPF verifies sender IP against DNS, DKIM verifies the digital signature, and DMARC applies handling rules to both results.",
              "d": {
                "0": "That ordering inverts the second and third layers: the signed header is DKIM and the policy record is DMARC, so DKIM then SPF reverses the actual stack.",
                "2": "DMARC comes last, after both verifications, and S/MIME is per-message end-to-end protection, not the receiver's gateway stack.",
                "3": "S/MIME first is wrong for gateway processing, and the described final record applying policy is unmistakably DMARC."
              }
            },
            {
              "q": "Which header prevents a browser downgrade to HTTP and thereby defeats SSL stripping?",
              "o": [
                "Content Security Policy",
                "HTTP Strict Transport Security",
                "Cache-Control: no-store",
                "X-Frame-Options: DENY alone"
              ],
              "a": 1,
              "why": "HSTS forces the browser to connect using HTTPS only, mitigating downgrade attacks such as SSL stripping; CSP targets injection and clickjacking instead.",
              "d": {
                "0": "CSP mitigates script injection and clickjacking; it does not force transport security.",
                "2": "Cache-Control protects shared-device data residue; it says nothing about HTTP downgrades.",
                "3": "X-Frame-Options alone blocks framing for clickjacking; it never forces HTTPS."
              }
            },
            {
              "q": "Your earlier web-application work catalogued the OWASP injection family. At exam depth: an application builds LDAP search filters by concatenating raw form input, and an attacker submits filter metacharacters that bypass the password check. Which earlier-webapp principle names the root cause and the fix pair, and why is encrypting the directory connection with LDAPS not the answer?",
              "o": [
                "Improper input handling is the root cause; validate and normalize input before constructing the query, and LDAPS only encrypts transport, leaving the injected filter semantics untouched",
                "The root cause is weak cipher selection; enforce TLS 1.3 suites",
                "The root cause is authentication design; move to SAML federation",
                "The root cause is verbose errors; suppress error messages"
              ],
              "a": 0,
              "why": "LDAP injection thrives on unsanitized input reaching query syntax, exactly the improper-input-handling class; the guide's remedy is validation plus normalization before query construction. LDAPS protects the wire, not the query, so it changes nothing about the injection.",
              "d": {
                "1": "The ordering inverts the second and third layers: the signed header is DKIM and the policy record is DMARC, so DKIM-then-SPF reverses the actual stack.",
                "2": "DMARC comes last, after both verifications, and S/MIME is per-message end-to-end protection rather than the receiving gateway's stack.",
                "3": "S/MIME first is wrong for gateway processing, and the final record applying policy is unmistakably DMARC."
              }
            }
          ],
          "puzzle": {
            "q": "An admin sees green checks for SPF, DKIM, and DMARC in the console, yet spoofed emails still land in users' inboxes. Why didn't the green DMARC check stop them?",
            "hint": "Having a valid DMARC record does not tell you what policy action it enforces.",
            "answer": "The DMARC record is likely set to <code>p=none</code> (monitor only) instead of <code>p=quarantine</code> or <code>p=reject</code>. A valid record syntax is useless for blocking until you enforce it."
          },
          "analogy": {
            "model": "Email authentication is airport security for messages: SPF checks the sender's badge against the airline's staff list, DKIM is a tamper-evident seal stamped at the gate, and DMARC is the supervisor deciding what to do with anyone whose badge or seal fails.",
            "breaks": "Badges and seals do not testify about each other, but SPF and DKIM pass independently of DMARC's decisions, so green lights everywhere can still coexist with bad policy. And airport checks are continuous; mail policies apply per message with alignment subtleties, which is why forwarding legitimately breaks SPF and the exam expects you to know the stack's seams."
          },
          "practice": {
            "worked": "Classify the hardening gap from the artifact: a router answering Telnet with vendor-default credentials. Reason through the artifact's three named default weaknesses: well-documented credentials, simple password policies, insecure protocols. This hits two of the three, so the fix list is change default credentials and use SSH over Telnet. Narrate: map every hardening checklist item to the weakness it retires.",
            "step2": "Now the mail server: a message arrives, the receiver checks the sending IP against DNS records, validates a signed header, then applies a quarantine decision from a third record. Finish the sequence: name the three layers in order and what each contributes.",
            "step2sol": "SPF verifies the sending IP against the domain's DNS-published authorized addresses; DKIM validates the digital signature carried in the header via its DNS record; DMARC applies the policy, monitor, quarantine or reject, to both results. The order in the stem is exactly the guide's stack order.",
            "step3": "Half done: a colleague proposes defending against SSL stripping by enabling HTTPS on the login page. You know the header that actually forces the browser. Complete the defense: name the header, what it changes in the browser, and the one sibling header that mitigates script injection and clickjacking instead.",
            "step3sol": "HSTS, HTTP Strict Transport Security: it forces the browser to connect over HTTPS only, defeating downgrade and SSL-stripping attempts. The sibling is Content Security Policy, which constrains script sources and framing to mitigate injection and clickjacking. HTTPS alone still permits a first-connection downgrade, which is the gap HSTS closes.",
            "blank": "Blank slate: given a server hardening checklist with ten line items, produce a two-column audit sheet: the default-configuration weakness each item retires, and the one verification command or evidence artifact that proves the item is actually enforced rather than documented."
          },
          "critique": {
            "brief": "This secure-coding guideline sentence sounds like best practice. It quietly inverts where the control lives.",
            "code": "CODING GUIDELINE, section 3.1\nAll form inputs shall be validated client-side with\nJavaScript before submission, which constitutes our\ninput validation control. Server-side code may trust\ninputs that passed client validation to reduce load.",
            "fix": "The inversion: client-side validation is convenience only, since malware and crafted requests interfere with or bypass it entirely, and the guide is explicit that server-side validation is the control. Trusting pre-validated inputs hands injection attacks a free path via any tool that posts directly to the endpoint. Fix: make server-side validation with normalization the control, and reposition client-side checks as user-experience feedback that carries no security weight."
          }
        },
        {
          "id": "ops-mobile",
          "title": "Mobile & specialized endpoint security",
          "mins": 17,
          "tag": "SY0-701 10.4",
          "intro": "<p>Securing phones and tablets depends on who owns the device. Security+ compares four deployment models (<strong>BYOD, COBO, COPE, CYOD</strong>) and tests <strong>MDM/UEM</strong> controls like containerization, remote wipe, and geofencing.</p>",
          "explain": "<div class=\"explain\"><h4>Mobile ownership models</h4><ul><li><strong>BYOD (Bring Your Own Device)</strong>: employee-owned. Cheapest, but hardest to secure and raises privacy concerns.</li><li><strong>CYOD (Choose Your Own Device)</strong>: employee picks from a company-approved list.</li><li><strong>COPE (Company-Owned, Personally Enabled)</strong>: company owns and manages the phone, allows personal use.</li><li><strong>COBO (Company-Owned, Business Only)</strong>: company owns the phone, strictly work-only. Highest security and control.</li></ul><h4>MDM / UEM controls</h4><ul><li><strong>Containerization / MAM</strong>: isolates work email and apps inside an encrypted container so IT can <strong>selective-wipe</strong> corporate data without erasing personal photos.</li><li><strong>Full remote wipe</strong>: erases a lost or stolen device completely.</li><li><strong>Geofencing &amp; screen locks</strong>: restrict work apps to approved locations and enforce PIN/biometrics.</li><li>Watch out for <strong>jailbreaking/rooting</strong> (removes OS sandboxing) and <strong>sideloading</strong> (installing unvetted apps outside official stores).</li></ul></div>",
          "simple": {
            "title": "Deployment control split",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"40\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"68\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">BYOD: riskiest</text><rect x=\"210\" y=\"40\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"290\" y=\"68\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">CYOD: chosen list</text><rect x=\"395\" y=\"40\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"475\" y=\"68\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">COPE: some personal</text><rect x=\"580\" y=\"40\" width=\"115\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"637\" y=\"68\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">COBO: strict</text><text x=\"360\" y=\"118\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">MDM device + MAM apps + container for work data</text></svg>"
          },
          "artifact": {
            "caption": "Mobile deployment matrix with hardening baseline (matrix per guide; rationale quoted from Hardening Concepts.txt)",
            "type": "table",
            "body": "MODEL   OWNER               PERSONAL USE           SECURITY CONTROL\n<span class=\"err\">BYOD    employee            full                   hardest to secure; MAM + container only</span>\nCYOD    employee (chosen)   some                   MDM enrollment at issue\nCOPE    company             email, social, browse  MDM + work container\n<span class=\"hl\">COBO    company             none                   strict MDM profile; least risk</span>\n\nHARDENING RATIONALE (Hardening Concepts.txt)\n\"these default configurations are an attractive target for attackers\nas they usually include well-documented credentials, allow simple\npasswords and use insecure protocols\"\n\n<span class=\"hl\">BASELINE: screen lock + lockout | full encryption | remote wipe</span>\ncontext-aware auth | geofencing | no sideloading\nno rooting / jailbreaking | peer-to-peer links disabled",
            "notes": "<p><span class=\"an\">Read</span>The owner column predicts the exam answer: the less personal use, the stronger the enforceable profile, with COBO lowest risk and BYOD highest. The quoted default-settings rationale is why every baseline row exists, and why rooted or jailbroken devices are often excluded from corporate mail entirely.</p>"
          },
          "recall": "BYOD = employee-owned (hardest to secure); COBO = company-only (strictest); COPE/CYOD sit in between. Use MDM containerization for selective wipe.",
          "quiz": [
            {
              "q": "Per the artifact's matrix, a firm wants staff to pick their own handset while keeping an enforceable corporate profile. Which row and control level match?",
              "o": [
                "COBO, company device with a strict profile and no personal use",
                "CYOD, choice from a list with MDM enrollment at issue",
                "BYOD, employee-owned device controlled only through a work container",
                "COPE, company device with limited email and social personal use"
              ],
              "a": 1,
              "why": "CYOD is like COPE except the employee chooses the device from a list, and the matrix ties it to MDM enrollment at issue rather than container-only control.",
              "d": {
                "0": "COBO is the company device with no personal use and the strictest profile; the scenario wants employee choice, which is CYOD's definition.",
                "2": "BYOD gives the employer no enrollment at issue and only container-level control, the opposite of an enforceable corporate profile.",
                "3": "COPE is company-issued with limited personal use; the employee never chooses the handset."
              }
            },
            {
              "q": "An attacker in an airport sends unsolicited contact-card messages to passengers' discoverable phones, and separately copies a victim's contact list over the same radio. Which pair names the attacks?",
              "o": [
                "Bluejacking sends unsolicited messages while bluesnarfing steals data over Bluetooth",
                "Skimming reads contactless cards while evil twinning clones a wireless access point",
                "Jamming overpowers the radio while disassociation spoofs management frames",
                "Tethering shares a connection while hotspot hijacking captures Wi-Fi clients"
              ],
              "a": 0,
              "why": "Bluejacking is unsolicited messaging to discoverable Bluetooth devices and bluesnarfing exploits Bluetooth to steal information from another's phone.",
              "d": {
                "1": "Skimming and evil twins are contactless-card and Wi-Fi attacks; the stem describes two attacks over one Bluetooth radio.",
                "2": "Jamming and disassociation are availability attacks on the radio; neither matches unsolicited messages followed by data theft.",
                "3": "Tethering and hotspot hijacking concern connection sharing; the stem's pair is messaging plus data theft."
              }
            },
            {
              "q": "A stolen corporate phone must become unrecoverable data-wise even if the thief keeps it offline. Which baseline combination and mechanism fit?",
              "o": [
                "Screen lock with swipe pattern and GPS tagging",
                "Full device encryption plus remote wipe that deletes the decryption key",
                "Context-aware authentication plus geofenced camera and authentication controls",
                "Containerization with storage segmentation and mobile application management"
              ],
              "a": 1,
              "why": "On iOS all user data is always encrypted with the key stored on the device, and remote wipe deletes that key so the data stays inaccessible even offline.",
              "d": {
                "0": "A swipe pattern and GPS tagging neither encrypt data nor survive an offline thief; GPS is a location attribute, not protection.",
                "2": "Context-aware authentication and geofencing gate access to the workspace; they do nothing to the data at rest once the device is gone.",
                "3": "Containerization and MAM separate work from personal data but leave device-local keys intact unless the wipe deletes them."
              }
            },
            {
              "q": "Your earlier IAM material treated geolocation as an attribute used for continuous verification. At exam depth: a corporate app re-prompts for authentication whenever the device leaves trusted locations, and management calls it an MFA failure. Which earlier distinction corrects them, and which mobile hardening feature is this behavior an instance of?",
              "o": [
                "Location is an attribute, not an authentication factor, so this is not MFA at all; the behavior is context-aware authentication re-challenging the user outside trusted locations",
                "It is MFA because geography adds a fourth factor",
                "It is a geofencing camera policy, not an authentication control",
                "It is impossible-travel detection, which replaces authentication entirely"
              ],
              "a": 0,
              "why": "The earlier material files somewhere you are under attributes, non-unique and non-independent properties, so re-challenging on location change is context-aware authentication, a policy trigger, not a second factor; MFA still requires distinct factor types.",
              "d": {
                "1": "Skimming and evil twins are contactless-card and Wi-Fi attacks; the stem describes two attacks over one Bluetooth radio.",
                "2": "Jamming and disassociation are availability attacks on the radio itself; neither matches unsolicited messages followed by data theft.",
                "3": "Tethering and hotspot hijacking concern connection sharing; the stem's pair is messaging plus data theft over Bluetooth."
              }
            }
          ],
          "puzzle": {
            "q": "A corporate iPhone is stolen and immediately put in airplane mode so it never goes online again. Why is the company's data still safe even though a remote wipe command never arrives?",
            "hint": "What protects data on disk before any network command can reach the phone?",
            "answer": "Full-device encryption backed by a strong passcode and auto-wipe after failed attempts. Remote wipe needs a network signal, so encryption is what protects offline stolen devices."
          },
          "analogy": {
            "model": "Mobile ownership models are car policies: BYOD is driving your own car on company errands, CYOD is picking from the company fleet list, COPE is a company car you may use on weekends, and COBO is the delivery van that never leaves the route.",
            "breaks": "Cars degrade identically regardless of owner, but phones diverge: personal devices resist full control, which is why BYOD gets containers and MAM instead of device-wide MDM. And unlike a car, a phone's work and personal halves can share one radio and one clipboard, so segmentation is logical, not physical, and leaks across the boundary are the model's permanent tax."
          },
          "practice": {
            "worked": "Classify the artifact rows: BYOD is employee-owned with only MAM and a work container to control corporate data, the hardest to secure; COBO is company-owned with no personal use and the least risk. Narrate the axis: ownership sets the control ceiling, and personal-use permission sets the leak surface between them.",
            "step2": "Now a COPE phone: the user reports the employer can see personal photos. Finish the control fix: which mechanism separates the profiles, and what can MDM still legitimately reach?",
            "step2sol": "Containerization with storage segmentation splits the work profile from personal data, so the employer manages and wipes only the corporate-facing portion. MDM legitimately still enforces device-wide baselines such as screen lock, encryption and jailbreak detection, but not personal content inspection, which is where the policy overreach occurred.",
            "step3": "Half done: an airport attacker sends unsolicited contact cards to discoverable phones and separately copies one victim's contacts. You know the pair is bluejacking versus bluesnarfing. Complete the hardening: the two device settings that close each, and the Wi-Fi sibling attack that pairs with them in the same exam question.",
            "step3sol": "Bluejacking closes by disabling discoverability or rejecting unsolicited messages; bluesnarfing closes by removing simple pairing passkeys and requiring secure pairing. The Wi-Fi sibling is the evil twin, the masquerading access point, which pairs with rogue AP detection in the same exam cluster.",
            "blank": "Blank slate: given four employee scenarios and the deployment matrix, produce a control-assignment sheet: the model per scenario, the MDM, MAM and container decisions, and the one scenario where you would deny the request outright with the risk justification."
          },
          "critique": {
            "brief": "This BYOD policy clause reassures employees and quietly removes the only control BYOD has.",
            "code": "BYOD POLICY EXCERPT\nEmployees may use personal devices for corporate\nemail and files. To respect privacy, the company\nwill NOT deploy any management agent, container, or\napp-level policy on personal devices. Remote wipe is\nconsidered an invasion of privacy and is disabled.",
            "fix": "The removed control is the whole control set: BYOD's security rests entirely on MAM plus containerization, since the employer owns neither the device nor its baseline, and disabling remote wipe removes the last containment for a lost or exiting device. The privacy concern is real but is answered by container-scoped wipes that touch only corporate data. Fix: require MAM enrollment with a work container, restore container-scoped wipe, and document precisely what the employer can and cannot reach."
          }
        },
        {
          "id": "ops-ir",
          "title": "Incident Response & Monitoring",
          "mins": 20,
          "tag": "SY0-701 Section 12",
          "intro": "<p>Effective <strong>Incident Response</strong> combines a repeatable 6-step process (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned) with regular practice like <strong>tabletop exercises</strong> and simulations so teams do not improvise during a real breach.</p>",
          "explain": "<div class=\"explain\"><h4>The 6 IR steps in order</h4><ol><li><strong>Preparation</strong>: playbooks, backups, contact lists, jump kits, and training.</li><li><strong>Identification (Detection)</strong>: confirm an event is a real incident and determine scope.</li><li><strong>Containment</strong>: isolate affected hosts/accounts to stop spread (short-term isolation -> long-term segmented containment).</li><li><strong>Eradication</strong>: remove malware, persistence, and close the root vulnerability.</li><li><strong>Recovery</strong>: rebuild from clean images/backups, verify integrity, and monitor closely.</li><li><strong>Lessons Learned</strong>: blameless post-mortem to update playbooks and detections.</li></ol><h4>Testing the plan</h4><ul><li><strong>Tabletop exercise</strong>: low-cost discussion walkthrough of a scenario in a conference room.</li><li><strong>Walkthrough / Simulation</strong>: hands-on technical drill testing actual tools and alerts without breaking production.</li></ul></div>",
          "simple": {
            "title": "IR lifecycle",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"46\" width=\"130\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"90\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">prepare</text><rect x=\"185\" y=\"46\" width=\"130\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"250\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">identify</text><rect x=\"345\" y=\"46\" width=\"140\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"415\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">contain</text><rect x=\"515\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">eradicate, recover</text></svg>"
          },
          "artifact": {
            "caption": "SIEM correlation ruleset (excerpt)",
            "type": "log",
            "body": "RULE 1  BRUTE FORCE\n  error.logonfailure > 3 AND logonfailure.alice AND duration < 10 minutes\n  criticality: medium  -> notify soc-tier1\n\nRULE 2  IMPOSSIBLE TRAVEL\n<span class=\"err\">  geo.login.countryA AND geo.login.countryB within 45 minutes</span>\n  criticality: high    -> page on-call\n\nRULE 3  EGRESS VOLUME\n<span class=\"err\">  bytes.out.host > 5GB/hour AND host.tag = \"db-prod\"</span>\n  criticality: medium  -> open ticket, attach netflow\n\nTUNING LEDGER (week 41)\n<span class=\"hl\">rule 1 fired 412x, 408 false positives -> raise threshold, group by source</span>\nrule 3 fired 11x, 2 true (backup misconfig caught)\n\nNOTE: >50% of breaches are found weeks late; retention keeps evidence.",
            "notes": "<p><span class=\"an\">Read</span>Rule 1 is the guide's exact example shape, a threshold with logical operators, and the tuning ledger shows the SIEM's real battle: false positives, fixed by tuning sensitivity. The retention note ties monitoring to forensics evidence availability.</p>"
          },
          "diagram": {
            "title": "Order of volatility",
            "svg": "<svg viewBox=\"0 0 720 210\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"20\" width=\"300\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"180\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">1. CPU registers + cache</text><rect x=\"30\" y=\"70\" width=\"300\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"180\" y=\"95\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">2. RAM, routing table, ARP</text><rect x=\"30\" y=\"120\" width=\"300\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"180\" y=\"145\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">3. disk / persistent storage</text><rect x=\"30\" y=\"170\" width=\"300\" height=\"36\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"180\" y=\"193\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">4. remote logs - 5. topology - 6. archive</text><rect x=\"380\" y=\"20\" width=\"310\" height=\"186\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"535\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">capture most volatile FIRST</text><text x=\"535\" y=\"95\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">write blocker on source media</text><text x=\"535\" y=\"125\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">chain of custody documents every hand</text><text x=\"535\" y=\"155\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">timestamps normalized to UTC</text></svg>"
          },
          "recall": "IR order: Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned. Practice beforehand with tabletop exercises and simulations.",
          "quiz": [
            {
              "q": "In the artifact, rule 1 fires when one account exceeds three logon failures within ten minutes. This correlation rule is primarily designed to detect:",
              "o": [
                "Data exfiltration over DNS tunneling",
                "Password brute force or spraying against a single account",
                "A rogue access point joining the network",
                "Ransomware encryption behavior on a file share"
              ],
              "a": 1,
              "why": "Repeated failed logons for one account in a short window is the classic brute-force signature the guide uses as its correlation example.",
              "d": {
                "0": "DNS tunneling is exfiltration over name queries; failed logons against one account say nothing about DNS volume or patterns.",
                "2": "Rogue access points appear in wireless logs, not authentication failure counts on a single account.",
                "3": "Ransomware encryption shows as mass file modification and shadow-copy deletion, not as repeated logon failures."
              }
            },
            {
              "q": "Responders secure a compromised server. Which capture order follows the order of volatility?",
              "o": [
                "Disk image, then RAM dump, then CPU cache",
                "CPU registers and cache, then RAM, then persistent storage",
                "Remote logs first because they are easiest, then RAM, then disk",
                "Archival media first, then topology, then RAM"
              ],
              "a": 1,
              "why": "Volatile sources die first: registers and cache, then RAM contents including routing and ARP tables, then persistent storage, then logs and archives.",
              "d": {
                "0": "Disk imaging before RAM destruction inverts the order of volatility, which is the exact trap the question sets.",
                "2": "Ease of acquisition is not the ordering principle; volatility is, and remote logs rank fifth on the ISOC list.",
                "3": "Archival media is the least volatile source on the list, the opposite end of the ordering."
              }
            },
            {
              "q": "A web server log shows repeated requests returning 403 followed by 502 responses from an upstream application server. What does the guide's status-code guidance suggest?",
              "o": [
                "Both codes indicate client-side input errors",
                "403 shows rejected unauthorized access attempts; 502 indicates the upstream server is down or blocked",
                "403 proves the firewall dropped the packets; 502 proves DNS failure",
                "Both codes are informational and can be ignored"
              ],
              "a": 1,
              "why": "403 signals the server rejecting access to unauthorized resources, and 502 bad gateway points to the upstream server being down or communication blocked.",
              "d": {
                "0": "403 is a client-side authorization rejection from the server, and calling both codes client errors ignores that 502 is a server-side gateway failure.",
                "2": "403 is generated by the application's authorization decision, not the firewall, and 502 is an upstream application failure, not DNS.",
                "3": "Both codes carry diagnostic weight; 403 patterns reveal probing and 502 bursts reveal upstream outages, so ignoring them hides the attack timeline."
              }
            },
            {
              "q": "Your earlier forensics work built chain-of-custody records for evidence moving from collection to presentation. At exam depth: an IR team contains an incident by reimaging three hosts, then the legal team asks whether any of it is usable as evidence. Which earlier-forensics artifact decides that question, and which single logging habit during the response makes or breaks it?",
              "o": [
                "The chain-of-custody record decides admissibility, and it survives only if every handler, transfer and hash was documented at the time, from first containment action through reimaging",
                "The SIEM correlation rules decide admissibility",
                "The backup verification report decides admissibility",
                "The post-incident lessons-learned memo decides admissibility"
              ],
              "a": 0,
              "why": "The earlier material's rule: chain of custody documents every hand from collection through analysis to presentation, and hashes prove images unchanged; admissibility lives or dies on contemporaneous documentation, not on post-hoc memos or monitoring rules.",
              "d": {
                "1": "SIEM correlation rules are detection logic that fires alerts; they constitute no record of evidence handling, which is what admissibility actually turns on.",
                "2": "Backup verification proves the data was restorable, not that evidence was handled cleanly; a clean restore is silent on custody.",
                "3": "A lessons-learned memo is written after the incident for improvement; admissibility requires contemporaneous documentation, and a retrospective memo proves nothing about the evidence's journey."
              }
            }
          ],
          "puzzle": {
            "q": "During an incident, the team restores a hacked server from Tuesday's clean backup and puts it right back online. Two weeks later, the exact same attacker is back. Which IR phase did they skip?",
            "hint": "Restoring a backup does not patch the hole the attacker walked through.",
            "answer": "Eradication. They restored the server without patching the root vulnerability or removing attacker credentials/persistence, leaving the front door wide open."
          },
          "analogy": {
            "model": "The incident response lifecycle is an emergency-room pathway: preparation is the hospital's standing readiness, identification is triage, containment is isolation, eradication is surgery removing the infection, recovery is rehabilitation, and lessons learned is the mortality-and-morbidity review.",
            "breaks": "Surgery removes the patient's infection once; a network's attacker may hold multiple footholds, so eradication must sweep persistence everywhere, not just where the alert fired. And the ER never asks why the patient got sick, while lessons learned is the stage that feeds preparation, making the loop circular rather than linear."
          },
          "practice": {
            "worked": "Read the artifact's rule 1: more than three logon failures for one account inside ten minutes. Reason: repeated failed authentication against a single principal is the brute-force and spraying signature, so the rule detects password attacks, and its criticality is medium because the attack has not yet succeeded. Narrate the correlation pattern: field, threshold, window, principal.",
            "step2": "Now rule 2 fires: logins from two countries within forty-five minutes. Finish the classification: which prioritization factors apply, and what single data-quality prerequisite makes the rule meaningful at all?",
            "step2sol": "Impossible travel weighs detection time and scope, and its criticality is high because a valid credential is likely compromised, meaning an incident may be in progress. The prerequisite: synchronized clocks across sources, since a forty-five-minute window is meaningless if sources disagree on time, which is the NTP dependency.",
            "step3": "Half done: responders secure a compromised server that is still running. You know the order of volatility. Complete the acquisition plan for the first three sources with the tool class for each, and state why the SIEM export is both row four and a special case.",
            "step3sol": "Row one: CPU registers and cache via a live agent snapshot, immediately. Row two: RAM via a memory-analysis framework before shutdown, capturing processes, connections and keys. Row three: persistent storage imaged behind a write blocker. The SIEM export is row four but special because remote logs exist independently of the host and can be pulled without touching it, so they are often secured first in practice even though volatility ranks them later.",
            "blank": "Blank slate: given an incident timeline and the artifact's ruleset, produce a response brief: the lifecycle stage for each action taken, the correlation rules that should have fired earlier, and the one tuning change that would have caught the incident a week sooner without flooding the SOC."
          },
          "critique": {
            "brief": "This containment runbook step will be used by junior analysts. One instruction quietly destroys evidence and one mislabels a stage.",
            "code": "CONTAINMENT RUNBOOK, step 4\nUpon confirming compromise: (a) power off affected\nhosts immediately to stop the attacker; (b) restore\nfrom last night's backup and return hosts to service;\n(c) label this entire procedure ERADICATION.",
            "fix": "Two errors: powering off first destroys the volatile evidence the order of volatility says to capture first, RAM and live state, so containment should isolate at the network level while volatile data is acquired; and restoring before removing persistence is recovery performed during eradication, which is how reinfections happen. Labeling it eradication compounds the confusion. Fix: isolate, capture volatile evidence, image, eradicate persistence, then restore, with each step named for the stage it actually is."
          }
        },
        {
          "id": "ops-forensics",
          "title": "Forensic concepts",
          "mins": 17,
          "tag": "SY0-701 12.4",
          "intro": "<p><strong>Forensic readiness</strong> ensures evidence collected during an incident stays legally admissible and trustworthy. Follow the <strong>order of volatility</strong>, use <strong>write-blockers</strong> for disk imaging, hash every file, and maintain an unbroken <strong>chain of custody</strong>.</p>",
          "explain": "<div class=\"explain\"><h4>Forensic collection essentials</h4><ul><li><strong>Order of volatility (most to least volatile)</strong>: CPU registers/cache -> RAM -> swap/pagefile -> network state &amp; running processes -> local hard drives -> remote logs -> archival backups.</li><li><strong>Bit-level image</strong>: copies every sector of a disk (including deleted files in unallocated space), unlike a normal file copy.</li><li><strong>Write-blocker</strong>: hardware or software tool that lets you read a suspect drive without altering a single byte or timestamp.</li><li><strong>Legal hold</strong>: formal legal notice requiring IT to freeze deletion/auto-purge of emails, logs, and files relevant to a case.</li></ul><h4>Chain of custody</h4><p>Document who collected the evidence, exact UTC timestamp, SHA-256 hash, storage location, and every person who handled it. Any unexplained gap can get evidence thrown out in court.</p><h4>Hardware write blockers and legal holds</h4><ul><li><strong>Write blocker</strong>: a hardware adapter placed between a suspect drive and the forensic workstation so imaging cannot alter timestamps or bytes on the original evidence.</li><li><strong>Legal hold</strong>: a legal directive suspending routine log or email deletion during pending litigation or investigations.</li></ul></div>",
          "simple": {
            "title": "Evidence lifecycle",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">document scene</text><rect x=\"215\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"300\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">acquire: volatile 1st</text><rect x=\"415\" y=\"46\" width=\"150\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"490\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">hash + custody</text><rect x=\"595\" y=\"46\" width=\"100\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"645\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">analyze</text></svg>"
          },
          "artifact": {
            "caption": "Acquisition worksheet: order of volatility (ISOC list) with capture actions",
            "type": "table",
            "body": "ORDER  SOURCE                          CAPTURE ACTION         TOOL CLASS\n<span class=\"hl\">1      CPU registers + cache           snapshot immediately   live agent</span>\n<span class=\"hl\">2      RAM: routing table, ARP cache,  memory dump before     memory analysis</span>\n       kernel statistics               shutdown               framework\n3      persistent storage: HDD/SSD/USB image behind a           disk imaging\n                                       write blocker          suite\n4      remote logging + monitoring     pull from SIEM first   SIEM export\n5      physical config, topology       photograph + export    diagrams\n6      archival media, printed docs    bag and tag            manual\n\n<span class=\"hl\">INTEGRITY: hash each image at acquisition; re-verify before analysis</span>\n<span class=\"hl\">CHAIN OF CUSTODY: every handler, time and purpose recorded</span>",
            "notes": "<p><span class=\"an\">Read</span>The order column is the exam's favorite list, but the action column is the practice: memory dies in minutes, logs rotate, disks persist. Hash at acquisition and re-verify before analysis, because a chain of custody without integrity checks is only paperwork.</p>"
          },
          "diagram": {
            "title": "Chain of custody pipeline",
            "svg": "<svg viewBox=\"0 0 720 190\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"60\" width=\"150\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"100\" y=\"84\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">scene: photos,</text><text x=\"100\" y=\"102\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">video, interviews</text><rect x=\"205\" y=\"60\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"290\" y=\"84\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">bag and tag</text><text x=\"290\" y=\"102\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">tamper-evident, anti-static</text><rect x=\"405\" y=\"60\" width=\"170\" height=\"56\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"490\" y=\"84\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">write-blocked image</text><text x=\"490\" y=\"102\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">+ hash at acquisition</text><rect x=\"605\" y=\"60\" width=\"90\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"650\" y=\"84\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">analysis</text><text x=\"650\" y=\"102\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">repeatable</text><line x1=\"175\" y1=\"88\" x2=\"197\" y2=\"88\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"205,88 195,83 195,93\" fill=\"hsl(217 28% 55%)\"/><line x1=\"375\" y1=\"88\" x2=\"397\" y2=\"88\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"405,88 395,83 395,93\" fill=\"hsl(217 28% 55%)\"/><line x1=\"575\" y1=\"88\" x2=\"597\" y2=\"88\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"605,88 595,83 595,93\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"160\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">custody log records every handler, time and purpose</text></svg>"
          },
          "recall": "Capture RAM before disk (order of volatility), use write-blockers for bit-level copies, hash immediately, apply legal holds, and log every chain-of-custody handoff.",
          "quiz": [
            {
              "q": "Per the artifact's worksheet, responders reach a running compromised server. Which acquisition sequence matches both the volatility order and the tool column?",
              "o": [
                "Pull the plug at the wall, then image the disk, then dump memory",
                "Dump RAM with a memory analysis tool, then image the disk behind a write blocker, then export SIEM logs",
                "Export SIEM logs, then image the disk, then dump RAM",
                "Photograph the topology, then dump RAM, then pull the plug"
              ],
              "a": 1,
              "why": "The worksheet orders RAM in row 2 before disk in row 3 and logs in row 4, pairing memory with a memory analysis framework and disk with a write-blocked imaging suite.",
              "d": {
                "0": "Pulling the plug first destroys RAM evidence and inverts the worksheet's ordering, which is the trap the stem sets.",
                "2": "Exporting SIEM logs before RAM and disk inverts rows four, three and two; ease of access is not the volatility order.",
                "3": "Photographing topology is row five, nearly last; putting it first abandons the most volatile data."
              }
            },
            {
              "q": "A defense attorney argues a seized drive's contents were altered between seizure and trial. Which combination rebuts the claim?",
              "o": [
                "A forensic report plus an e-discovery tag alone",
                "Hashes matching at acquisition and analysis plus an unbroken chain of custody",
                "A legal hold plus tamper-evident anti-static bags alone",
                "UTC-normalized timestamps plus recorded witness interviews from the scene"
              ],
              "a": 1,
              "why": "Matching hashes prove the image is byte-identical to the original and the custody log documents every hand between collection and presentation; bags and holds alone prove nothing.",
              "d": {
                "0": "A report plus an e-discovery tag summarize and label evidence; neither proves the bytes between seizure and trial are unchanged.",
                "2": "Bags and holds demonstrate care and preservation scope, but without recorded hashes and custody entries they rebut nothing about content.",
                "3": "UTC normalization keeps timelines consistent and witness interviews document the scene; neither addresses whether the drive's bytes changed."
              }
            },
            {
              "q": "An investigator must analyze evidence so third parties can reach the same conclusions from the same data. Which property pair is required?",
              "o": [
                "Latent evidence interpretation plus due process trial guarantees",
                "Unbiased analysis methods that repeatable third parties can reproduce",
                "Live acquisition plus strong resistance to anti-forensics techniques",
                "Carving deleted file fragments plus de-duplicating collected evidence files"
              ],
              "a": 1,
              "why": "The guide's report rules require analysis without bias, based only on direct evidence, and methods repeatable by third parties with access to the same evidence.",
              "d": {
                "0": "Latent-evidence interpretation and due process describe the evidentiary landscape, not the analyst's method discipline.",
                "2": "Live acquisition trades integrity for completeness and anti-forensics resistance is a malware property, not an analysis method property.",
                "3": "Carving and de-duplication are processing techniques; the question asks what makes conclusions reproducible by third parties."
              }
            },
            {
              "q": "Your earlier crypto work made SHA-256 the integrity primitive. At exam depth: a forensic imager computes one SHA-256 value at acquisition and a second at analysis. Which earlier-crypto property makes the pair probative, and which attack class would a collision-vulnerable hash have enabled here?",
              "o": [
                "Hashing is one-way and collision-resistant enough that two different images producing one digest is computationally infeasible; a collision-vulnerable hash like MD5 would have enabled birthday-style substitution of a doctored image with a matching digest",
                "Encryption with the analyst's key proves the image is unchanged",
                "The hash pair proves provenance even if never recorded at acquisition time",
                "Salting the image hash prevents tampering"
              ],
              "a": 0,
              "why": "The probative force is collision resistance plus the one-way property: nobody can craft an altered image matching the recorded digest. That is the same birthday-attack lesson from the earlier material, scaled from documents to disk images, and it is why MD5 fell out of forensic favor.",
              "d": {
                "1": "Encryption with the analyst's key protects confidentiality of the image; it does not prove the bytes are unchanged, and key management adds risk rather than proof.",
                "2": "A hash computed after the fact proves nothing about the intervening period; the pair is probative only because the first value was recorded at acquisition time.",
                "3": "Salting defeats precomputation for small input spaces like passwords; it adds nothing to the integrity proof for a disk image."
              }
            }
          ],
          "puzzle": {
            "q": "In court, an attorney claims a seized laptop's drive was altered after arrest. The investigator shows photos and tamper-evident bags, yet the judge still questions integrity. What two records are missing?",
            "hint": "What proves bytes never changed, and who touched the drive at every step?",
            "answer": "Cryptographic hashes (SHA-256 taken at acquisition and re-verified at analysis) and an unbroken chain of custody log recording every handler, date, and purpose."
          },
          "analogy": {
            "model": "Forensic integrity is a nightclub's bottle-service chain: every bottle is sealed at delivery, each person who touches it signs for it, and the seal is checked in front of the customer before pouring.",
            "breaks": "A broken seal is obvious to the eye, but digital evidence has no visible seal, so the seal is a hash value that must be recorded and recomputed; without the recorded number, the check is theater. And a nightclub hands one bottle to one server, while a disk image is copied endlessly, so every copy needs its own verification, not just the original."
          },
          "practice": {
            "worked": "Sequence the artifact worksheet for a running compromised server: RAM dumped by a memory-analysis framework first, then the disk imaged behind a write blocker, then SIEM logs exported. Reason from the ISOC list: registers and cache, RAM, persistent storage, remote logs. Narrate the rule: capture most-volatile-first, pairing each source with its tool class.",
            "step2": "Now the advocate demands proof the image was never modified. Finish the rebuttal: which two artifacts are produced, and which one detail makes the hash pair meaningful?",
            "step2sol": "The acquisition-time hash and the analysis-time re-hash, matching, plus the chain-of-custody log covering every transfer. The detail: the hash must have been recorded at acquisition time and the algorithm documented, because a hash computed later proves nothing about the intervening period.",
            "step3": "Half done: the investigation will face third-party review. You know analysis must be unbiased and repeatable. Complete the standard: state the two properties the method must have, and the one timestamp practice that keeps the timeline verifiable across hosts.",
            "step3sol": "Conclusions drawn only from direct evidence without bias, and methods repeatable by third parties with access to the same evidence. Timestamps normalized to UTC with each system's local offset recorded, because mixed local-time sources silently corrupt cross-host timelines.",
            "blank": "Blank slate: given an evidence-handling narrative with six steps, produce a custody audit: for each step, whether it preserves admissibility, the artifact it must generate, and the one step you would redo before the evidence reaches a courtroom."
          },
          "critique": {
            "brief": "This acquisition note will be Exhibit A's provenance record. One sentence quietly legitimizes a legally challengeable act.",
            "code": "ACQUISITION NOTE - HR INVESTIGATION\nEmployee suspected of exfiltration. To preserve\nevidence, the investigator seized the employee's\npersonally owned BYOD laptop from the office desk,\nimaged it on scene, and returned it the same day.\nHashes were taken before and after imaging.",
            "fix": "The challengeable sentence is the seizure itself: acquiring a device the organization does not own, such as BYOD hardware, can be challenged legally, since imaging someone's personal device without proper authority or consent taints everything downstream regardless of hash hygiene. Fix: obtain the device via the BYOD agreement's consent clause or a formal legal process, and record that authority in the note, because provenance includes the right to acquire, not just the right to handle."
          }
        },
        {
          "id": "ops-logdesign",
          "title": "Logging fundamentals & design",
          "mins": 15,
          "tag": "SY0-701 9.1-9.3",
          "intro": "<p>Good logging gives defenders a clear trail across endpoints, servers, firewalls, and cloud APIs. Standard log shipping uses <strong>Syslog</strong> (typically UDP 514, or TLS/TCP 6514 for encryption), synchronized clocks (<strong>NTP</strong>), and a central <strong>SIEM</strong> with defined retention tiers.</p>",
          "explain": "<div class=\"explain\"><h4>What to log and how to ship it</h4><ul><li><strong>Sources</strong>: OS auth/security logs, firewall/DNS/proxy logs, web/app logs, EDR telemetry, and cloud audit trails (like CloudTrail).</li><li><strong>Syslog</strong>: standard Unix/network logging format with severity levels (0 Emergency down to 7 Debug). Plain UDP 514 is fast but unencrypted and unreliable; use <strong>Syslog over TLS (TCP 6514)</strong> for security.</li><li><strong>Time sync (NTP)</strong>: synchronize every device to UTC so SIEM timelines line up accurately.</li></ul><h4>Designing log retention &amp; protection</h4><p>Keep logs write-once/off-host so attackers cannot alter them, scrub sensitive secrets (passwords, credit card numbers) before logging, and balance hot searchable storage with cheaper cold archival storage to meet compliance rules.</p><h4>Network metadata and HTTP status clues</h4><ul><li><strong>NetFlow</strong>: captures flow metadata (source/destination IPs, ports, protocol, byte counts) without storing full packet payloads.</li><li><strong>Web log status codes</strong>: watch for spikes in <strong>403</strong> (Forbidden, often probing restricted paths like <code>/admin</code>) and <strong>502</strong> (Bad Gateway, upstream backend failure or overload).</li></ul></div>",
          "simple": {
            "title": "Log pipeline",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"25\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"110\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">sources: all tiers</text><rect x=\"235\" y=\"46\" width=\"160\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"315\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">agent / relay</text><rect x=\"435\" y=\"46\" width=\"130\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"500\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">collector</text><rect x=\"605\" y=\"46\" width=\"90\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"650\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SIEM</text></svg>"
          },
          "artifact": {
            "caption": "One failed logon, four log formats",
            "type": "log",
            "body": "EVENT: user alice, 3rd failed logon, host ws-441, 2026-12-24 08:14:02Z\n\n<span class=\"hl\">SYSLOG (UDP 514):</span>\n  &lt;34&gt;Dec 24 08:14:02 ws-441 sshd[2211]: Failed password for alice\n  from 10.1.0.192 port 51444\n  PRI 34 = facility 4 (auth) + severity 2 (critical)\n\nJSON (structured):\n  {\"ts\":\"2026-12-24T08:14:02Z\",\"host\":\"ws-441\",\"app\":\"sshd\",\n   \"user\":\"alice\",\"result\":\"fail\",\"src\":\"10.1.0.192\",\"count\":3}\n\nXML (structured):\n  &lt;event ts=\"2026-12-24T08:14:02Z\" host=\"ws-441\"&gt;\n    &lt;app&gt;sshd&lt;/app&gt;&lt;user&gt;alice&lt;/user&gt;\n    &lt;result&gt;fail&lt;/result&gt;&lt;count&gt;3&lt;/count&gt;\n  &lt;/event&gt;\n\nWINDOWS EVENT LOG:\n  Log Name: Security    Event ID: 4625\n  Time: 2026-12-24T08:14:02.000Z    Computer: WS-441\n\nCORRELATION: error.logonfailure &gt; 3 AND logonfailure.alice\n             AND duration &lt; 10 minutes  -&gt;  alert soc-tier1",
            "notes": "<p><span class=\"an\">Read</span>Same event, four encodings: the syslog PRI packs facility and severity into one number, the JSON and XML rows carry queryable fields, and the Windows security log speaks in event IDs like 4625. The correlation rule at the bottom only works because every source delivered matching timestamps and field values to the same collector.</p>"
          },
          "diagram": {
            "title": "Centralized logging pipeline",
            "svg": "<svg viewBox=\"0 0 720 230\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"25\" width=\"180\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">endpoints: sec log</text><rect x=\"30\" y=\"69\" width=\"180\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"91\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">servers: app, DNS</text><rect x=\"30\" y=\"113\" width=\"180\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"135\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">fw, routers, APs</text><rect x=\"30\" y=\"157\" width=\"180\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"120\" y=\"179\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">cloud + containers</text><rect x=\"290\" y=\"95\" width=\"160\" height=\"56\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"118\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">relay / collector</text><text x=\"370\" y=\"136\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">rsyslog, syslog-ng</text><rect x=\"560\" y=\"95\" width=\"130\" height=\"56\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"625\" y=\"128\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SIEM</text><line x1=\"210\" y1=\"42\" x2=\"282\" y2=\"105\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"86\" x2=\"282\" y2=\"115\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"130\" x2=\"282\" y2=\"132\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"210\" y1=\"174\" x2=\"282\" y2=\"145\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"450\" y1=\"123\" x2=\"552\" y2=\"123\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"560,123 550,118 550,128\" fill=\"hsl(217 28% 55%)\"/><rect x=\"290\" y=\"20\" width=\"160\" height=\"34\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"370\" y=\"42\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">NTP: UDP 123</text><line x1=\"300\" y1=\"54\" x2=\"140\" y2=\"69\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><line x1=\"440\" y1=\"54\" x2=\"600\" y2=\"95\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\" stroke-dasharray=\"5 4\"/><text x=\"360\" y=\"215\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">clock skew breaks correlation windows and timelines</text></svg>"
          },
          "recall": "Log endpoints, network, apps, and cloud centrally. Sync clocks with NTP (UTC), ship syslog over TLS (6514) rather than plain UDP 514, and never log plaintext passwords.",
          "quiz": [
            {
              "q": "In the artifact's syslog line, the PRI value 34 encodes which facility and severity pair?",
              "o": [
                "Facility 4, auth, paired with severity 2, critical",
                "Facility 2, daemon, paired with severity 4, warning",
                "Facility 34, local use, paired with severity 0, emergency",
                "Facility 3, system, paired with severity 4, warning"
              ],
              "a": 0,
              "why": "PRI equals facility times eight plus severity, so 34 = 4 x 8 + 2: facility 4, the auth facility, at severity 2, critical, exactly as the artifact annotates.",
              "d": {
                "1": "Facility 2 with severity 4 would encode as PRI 20, not 34; the arithmetic is facility times eight plus severity.",
                "2": "PRI 34 cannot mean facility 34, since PRI packs two small integers into one number via the times-eight rule.",
                "3": "Facility 3 at severity 4 encodes PRI 28; the artifact's own annotation confirms facility 4, severity 2."
              }
            },
            {
              "q": "A SIEM rule requires three failed logons within ten minutes for the same account, but alerts arrive hours apart for events that happened together. Which design gap is most likely?",
              "o": [
                "Logs are encrypted at rest inside the SIEM",
                "Sources are not synchronized to the same NTP hierarchy",
                "The collector is a relay instead of an agent",
                "Windows events use event ID 4625 for failures"
              ],
              "a": 1,
              "why": "Correlation windows are meaningless when clocks skew; every source must run NTP against the same hierarchy so timestamps align before duration-based rules can match.",
              "d": {
                "0": "Encryption at rest protects stored logs; it does nothing about timestamps recorded at the source, which is where correlation windows break.",
                "2": "Relay versus agent changes how logs arrive, not when the source thinks events happened.",
                "3": "Windows event IDs are the failure record's identity, unrelated to the hours-apart arrival of correlated events."
              }
            },
            {
              "q": "An investigator must ensure a SIEM-captured log will be usable in court months from now. Which retention feature and integrity duty apply?",
              "o": [
                "Hot storage tiering with JSON structured fielded formats",
                "Retention policy with legal hold, and demonstrable accuracy and integrity",
                "Agent-based collection with TLS protection while in transit",
                "Structured log formats plus recorded UTC offsets per source"
              ],
              "a": 1,
              "why": "The retention policy keeps historic logs until indicators are discovered months later, legal holds suspend deletion for litigation, and captured records must demonstrate accuracy and integrity to be admissible.",
              "d": {
                "0": "Tiering and structured formats serve search speed; the question asks what keeps records usable in court months later.",
                "2": "Agent-based collection and TLS protect the pipeline while logs flow; admissibility rests on retention, integrity and legal hold.",
                "3": "UTC normalization and structured formats improve analysis; they neither retain records nor demonstrate integrity to a court."
              }
            },
            {
              "q": "Your earlier Linux work read authentication events from journald and auth logs. At exam depth: a journald-only host's binary journal is unreadable by the SIEM's text parser after the host died. Which earlier-lesson mechanism should have shipped those events out while the host lived, and which two syslog extensions make the shipment reliable and confidential?",
              "o": [
                "Forwarding from journald to a relay such as rsyslog, which adds TCP transport for reliability and TLS or a secure syslog variant for confidentiality",
                "Compressing the journal files and shipping them manually",
                "Increasing the journal's disk quota so nothing is lost",
                "Converting journald output to JSON after the fact"
              ],
              "a": 0,
              "why": "The earlier lesson's rule: an unlogged host is an unmonitored one, and a container or dead host's local journal is evidence that dies with it, so events must ship via a relay while the host lives; rsyslog adds TCP and secure transport over plain UDP 514.",
              "d": {
                "1": "Compressing and manually shipping journals is an after-the-fact copy of evidence that dies with the host; the pipeline must stream events while the host lives.",
                "2": "A larger journal quota delays the loss but still strands the evidence when the host dies, and it does nothing about confidentiality or reliability in transit.",
                "3": "Converting after the host died relies on the same stranded local journal; the conversion adds nothing to availability of the events."
              }
            }
          ],
          "puzzle": {
            "q": "A SIEM rule requires three failed logons within ten minutes for one account. In testing it fired perfectly. In production, matched events arrive hours apart. The rule, the thresholds and the collector are all correct. Which single infrastructure prerequisite is broken, and what does its absence specifically corrupt?",
            "hint": "The rule measures a window. Ask what defines a window's endpoints.",
            "answer": "Time synchronization: sources not running NTP against the same hierarchy produce timestamps that disagree, so events that happened together record hours apart and correlation windows misfire. Its absence corrupts exactly the duration-based correlation the rule performs, and forensic timelines likewise, which is why NTP on UDP 123 is a logging prerequisite rather than an option."
          },
          "analogy": {
            "model": "Centralized logging is an orchestra: every section ships its part to one conductor, the SIEM, who combines them into the symphony, and the relay is the concertmaster collecting parts before the podium.",
            "breaks": "Orchestras share one hall's acoustics and one clock, while log sources live on hosts whose clocks drift independently, so the conductor receives parts recorded at different tempos, which is the NTP problem. And a symphony is scored in advance, while correlation rules are written after the fact against formats nobody standardized, which is why structured logging exists."
          },
          "practice": {
            "worked": "Decode the artifact's syslog PRI: 34 equals facility times eight plus severity, so 34 is facility 4, the auth facility, at severity 2, critical. Reason: PRI is a single packed integer, never read as facility 34. Narrate the decomposition: divide by eight for facility, remainder is severity, and the artifact's annotation confirms.",
            "step2": "Now the JSON line in the artifact: ts, host, app, user, result, src, count. Finish the comparison: what makes this structured format correlate faster than the syslog line, and what does that speed cost at generation time?",
            "step2sol": "Named fields are queried directly by correlation engines, no regex over free text, which is why the guide's correlation example presumes fielded data. The cost is more expensive to produce: applications must emit structured events with schemas, and unstructured sources still need parsers at the collector.",
            "step3": "Half done: an investigator must prove a SIEM-captured log is trustworthy in court months from now. You know the retention and legal-hold pair. Complete the integrity side: which two properties must the captured records demonstrate, and which transport and storage controls support them?",
            "step3sol": "Accuracy and integrity: the records must be demonstrably complete and unmodified. Supporting controls: TLS or a secure syslog variant in transit, encryption at rest in the SIEM, and retention with legal holds so the evidence survives deletion cycles until the case resolves.",
            "blank": "Blank slate: given four log sources with their native formats, produce a pipeline design: the collector path, agent or relay, for each, the normalization decision to UTC, and the one source whose container lifetime forces shipping before it dies."
          },
          "critique": {
            "brief": "This logging-policy clause looks like cost discipline. It quietly deletes the property that makes logs evidence.",
            "code": "LOGGING POLICY, section 2\nTo control storage cost, log entries older than 30\ndays are purged. Legal holds are exempt. Logs in the\nSIEM are encrypted at rest with the SIEM's built-in\nkey management. Sources may set their clocks from\nany reachable NTP server for redundancy.",
            "fix": "The quiet deletion is the last line: letting sources sync from any reachable NTP server defeats the same-hierarchy requirement, so correlation windows and forensic timelines disagree in ways encryption cannot reveal; clock sources must be one controlled hierarchy. The 30-day purge is also aggressive for the guide's premise that retention is what makes breach indicators discoverable months later, so the default needs an investigative-value review, with legal holds as the exception rather than the design."
          }
        },
        {
          "id": "ops-ioc",
          "title": "Indicators of Malicious Activity",
          "mins": 18,
          "tag": "SY0-701 Section 13",
          "intro": "<p><strong>Indicators of Compromise (IoCs)</strong> are the clues that a breach is happening or already happened: suspicious file hashes, weird outbound beaconing, impossible travel logins, disabled antivirus, or sudden spikes in outbound traffic.</p>",
          "explain": "<div class=\"explain\"><h4>Common host &amp; network IoCs</h4><ul><li><strong>Host IoCs</strong>: unexpected admin accounts, disabled EDR/logging, sudden file encryption or shadow-copy deletion, weird scheduled tasks, and fileless PowerShell scripts living only in memory.</li><li><strong>Network IoCs</strong>: regular periodic outbound beacons (C2), huge unusual uploads (exfiltration), connections to newly registered or DGA domains, and weird port usage (like SSH over port 443).</li><li><strong>Account IoCs</strong>: impossible travel (two distant countries in minutes), login bursts outside work hours, or sudden privilege changes.</li></ul><h4>Malware behavior recap</h4><p><strong>Viruses</strong> attach to host files; <strong>worms</strong> self-spread over networks; <strong>trojans</strong> disguise themselves; <strong>rootkits</strong> hide deep in the OS; <strong>logic bombs</strong> trigger on a date or condition; <strong>keyloggers/spyware</strong> silently steal input.</p></div>",
          "simple": {
            "title": "IoC vs IoA",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"300\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"190\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IoC: breach already happened</text><rect x=\"380\" y=\"46\" width=\"300\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"530\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">IoA: attack in progress</text></svg>"
          },
          "artifact": {
            "caption": "IOC triage queue with classification",
            "type": "log",
            "body": "IOC QUEUE (SIEM export, excerpt)\nTIME     HOST      OBSERVATION                            CLASS\n<span class=\"hl\">08:14    ws-441    powershell.exe spawned from winword     IoA</span>\n08:14    ws-441    encoded command, outbound 443 to new IP IoA\n09:02    db-prod1  4.7GB egress, unknown UDP/8443 flow     IoC\n09:02    db-prod1  new local admin \"svc_backup2\" created   IoC\n11:30    ws-118    registry run key added, no installer    IoC\n11:30    ws-118    sally@corp replied to credential phish   IoC\n\nESCALATION NOTES\nws-441: behavior matches fileless, living-off-the-land pattern\nws-118: phish reply + persistence = likely compromise, isolate\nring check: rootkit suspects need ring0 (kernel) inspection",
            "notes": "<p><span class=\"an\">Read</span>The queue demonstrates the split: an encoded PowerShell child of Word is an attack in progress, IoA, while the new admin account and egress spike are residual evidence, IoC. The escalation notes tie observations to fileless, living-off-the-land behavior.</p>"
          },
          "diagram": {
            "title": "Injection attack paths",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"75\" width=\"130\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"95\" y=\"98\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">user input</text><text x=\"95\" y=\"116\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">unvalidated</text><rect x=\"250\" y=\"20\" width=\"200\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"350\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">LDAP / XML filter</text><rect x=\"250\" y=\"78\" width=\"200\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"350\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">../ directory escape</text><rect x=\"250\" y=\"136\" width=\"200\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"350\" y=\"163\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SSRF: server requests</text><line x1=\"160\" y1=\"95\" x2=\"242\" y2=\"45\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"160\" y1=\"100\" x2=\"242\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"160\" y1=\"105\" x2=\"242\" y2=\"155\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"560\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">fix: validate + normalize</text></svg>"
          },
          "recall": "Watch host IoCs (new admins, disabled EDR, fileless PowerShell), network IoCs (beaconing, large uploads), and account IoCs (impossible travel).",
          "quiz": [
            {
              "q": "In the artifact's queue, powershell.exe spawned by winword.exe with an encoded command is classified IoA rather than IoC because:",
              "o": [
                "It involves a legitimate signed binary",
                "It is evidence of an intrusion attempt in progress rather than residual proof of success",
                "The host is a workstation, not a server",
                "Encoded commands cannot be attributed to any actor"
              ],
              "a": 1,
              "why": "The IoA covers evidence of an intrusion attempt in progress; IoCs are residual signs that an attack already succeeded, like the new admin account rows.",
              "d": {
                "0": "Legitimate signed binaries are precisely what living-off-the-land abuses; using a signed binary is the mechanism, not the reason for the classification.",
                "2": "Host type, workstation versus server, never determines IoA versus IoC; the classification follows the evidence's temporal position in the attack.",
                "3": "Encoded commands are routinely attributed in investigations; and attribution was never the IoA-IoC dividing line."
              }
            },
            {
              "q": "An attacker tries the password Summer2026! against 500 harvested usernames before moving to the next candidate. Which attack pattern is this?",
              "o": [
                "Offline brute force against a captured SAM database",
                "Password spraying, a horizontal brute force attack",
                "A hybrid dictionary-plus-mask attack",
                "A rainbow table lookup against unsalted hashes"
              ],
              "a": 1,
              "why": "Trying one common password across many usernames is exactly the guide's horizontal password spraying definition.",
              "d": {
                "0": "Offline brute force works a captured database without touching the authentication service; the stem describes live attempts against 500 usernames.",
                "2": "A hybrid attack combines dictionary words with mask rules for one account space; the stem's one-password-many-accounts pattern is spraying.",
                "3": "Rainbow tables require precomputed chains against unsalted hashes; the stem describes trying a live password against many accounts."
              }
            },
            {
              "q": "A URL parameter contains %0d%0a sequences and doubled ../ fragments that evade naive filters. Which techniques are combined?",
              "o": [
                "DNS canonization and homoglyph substitution",
                "Percent encoding with directory traversal, potentially canonicalization-assisted",
                "Cookie poisoning with session replay",
                "CSRF token reuse with clickjacking"
              ],
              "a": 1,
              "why": "Percent encoding hides unsafe characters and traversal sequences escape the web root, with canonicalization able to disguise the malicious input further.",
              "d": {
                "0": "There is no DNS canonization attack in the taxonomy, and homoglyphs are lookalike-character tricks, not traversal encoding.",
                "2": "Cookie poisoning and session replay target session state; the stem's URL payload is path traversal material.",
                "3": "CSRF abuses the victim's session for forged actions and clickjacking overlays frames; neither matches percent-encoded traversal in a URL parameter."
              }
            },
            {
              "q": "Your earlier forensics work ranked RAM above disk in the order of volatility. At exam depth: fileless malware leaves no disk artifacts, so which earlier-forensics source class becomes the primary evidence repository for it, and which registry detail from the taxonomy still lands on disk?",
              "o": [
                "Memory forensics, the RAM capture near the top of the volatility order, holds the injected code and live execution state; the registry-value persistence mechanism is the disk-resident detail that remains",
                "Network packet captures alone, since fileless means nothing is stored",
                "The file system's recycle bin artifacts",
                "Cloud audit trails, because fileless malware is a cloud technique"
              ],
              "a": 0,
              "why": "Fileless malware runs memory-resident and lives off the land, so RAM capture is where the shellcode, injected code and live connections survive, per the volatility order; its registry-value persistence writes to disk, which is the one thread disk forensics still pulls.",
              "d": {
                "1": "Packet captures help, but fileless execution state, injected code and in-memory configuration live in RAM, the source the volatility order ranks near the top.",
                "2": "Recycle-bin artifacts are disk residue, and fileless malware by definition leaves minimal file system traces.",
                "3": "Fileless malware is a host technique, not inherently a cloud one; cloud audit trails would only matter for cloud-hosted workloads."
              }
            }
          ],
          "puzzle": {
            "q": "Your SOC queue shows two alerts on the same laptop: Word spawning encoded PowerShell, and a single failed VPN password. Which one is a high-confidence Indicator of Compromise (IoC), and why?",
            "hint": "Normal users mistype passwords every day. Do normal Word documents launch encoded PowerShell?",
            "answer": "Word spawning encoded PowerShell is a high-confidence IoC signaling macro-based code execution. A single failed login is routine noise until paired with brute-force volume or impossible travel."
          },
          "analogy": {
            "model": "IoCs and IoAs are the difference between finding mud inside the house and watching someone climb through the window: mud proves a visit happened, the climbing figure tells you it is happening now and you can still act.",
            "breaks": "Mud never climbs back out the window, but indicators age: C2 domains rotate and hashes change, so IoCs decay quickly and feed detection content, not investigations alone. And watching the climber is not proof they entered, which is why IoAs trigger response while IoCs anchor scope and timeline."
          },
          "practice": {
            "worked": "Classify the attack pattern: one common password tried against five hundred harvested usernames before moving to the next candidate. Reason: many usernames, one password, horizontal, so password spraying; and because it runs against a live authentication service it is an online attack, throttled by lockout policies. Narrate the two-axis classification: direction of brute force, and online versus offline.",
            "step2": "Now the offline variant: an attacker holds a captured NTDS database. Finish the taxonomy: which three attack classes apply against the captured hashes, and which single defense measure named in the material defeats the precomputation class?",
            "step2sol": "Offline brute force, dictionary attacks and rainbow tables all work against the captured hash database. The defense is salting, because unique per-user salts force recomputation and defeat precomputed hash chains, exactly the mechanism from the salting material.",
            "step3": "Half done: a URL parameter contains percent-encoded control characters and doubled traversal fragments. You know the techniques are percent encoding with directory traversal. Complete the analysis: what canonicalization does to the detection problem, and which privilege-escalation axis a successful exploitation typically feeds next?",
            "step3sol": "Canonicalization can disguise traversal sequences so naive filters that match raw strings miss the decoded attack, which is why normalization belongs at the application layer before filtering. A successful directory traversal that lands code execution typically feeds vertical privilege escalation, gaining functionality above the process's level.",
            "blank": "Blank slate: given a triage queue of ten observations, produce a classification sheet: IoA or IoC per row with the definitional word that decides it, the malware class or attack technique each suggests, and the one row you would escalate first with the reason."
          },
          "critique": {
            "brief": "This detection-engineering note will tune the SIEM. One sentence quietly swaps two indicators in a way that misdirects response.",
            "code": "DETECTION NOTE, beacons\nObserved: host beaconing to a known C2 domain at\nregular 60-second intervals, right now.\nClassification: IoC, because the C2 domain is a\nknown indicator from the threat feed.\nAction: backfill the IoC list and review next week.",
            "fix": "The swap: active beaconing is evidence of an attack in progress, an IoA, not residual evidence of completed compromise, and the action follows the classification. Treating it as an IoC produces backfill-and-review-next-week while the attacker is operating now; the right response is immediate containment and scoping. The feed-match detail is the tempter: matching a known indicator does not convert an in-progress event into residue."
          }
        }
      ],
      "challenge": [
        {
          "q": "A NAC solution must automatically patch a noncompliant laptop and disable its risky settings without user action. Which deployment and capability match?",
          "o": [
            "Agentless NAC with DHCP fingerprinting",
            "Agent-based NAC with automatic remediation",
            "Captive portal with a health questionnaire",
            "Dynamic VLAN assignment by device type"
          ],
          "a": 1,
          "why": "Agent-based NAC enables automatic remediation where the agent updates software or disables settings; agentless relies on scans and fingerprinting.",
          "d": {
            "0": "Agentless NAC relies on scans, DHCP fingerprinting and port-based checks; it observes but cannot push patches or change settings, which the scenario demands.",
            "2": "A captive portal collects a self-reported health questionnaire over the web; questionnaires do not remediate anything automatically.",
            "3": "Dynamic VLAN assignment places the device in a matching network segment based on results; it segregates but never fixes the noncompliance."
          }
        },
        {
          "q": "During eradication, responders must remove the attacker's persistence and restore systems to a secure state before reintegrating them. Which lifecycle stages bound this work?",
          "o": [
            "Containment and lessons learned",
            "Identification and recovery",
            "Preparation and identification",
            "Eradication between containment and recovery"
          ],
          "a": 3,
          "why": "Eradication removes the issue and restores secure state after containment and before recovery reintegrates systems into business processes.",
          "d": {
            "0": "Containment precedes eradication and limits scope; lessons learned follows recovery and analyzes the response, so neither bounds eradication from either side.",
            "1": "Identification determines whether an incident occurred, long before eradication; recovery is the stage AFTER, not a bound in the option's pairing.",
            "2": "Preparation builds readiness before any incident and identification starts the response; neither brackets the removal-and-restore work described."
          }
        },
        {
          "q": "Which malware class writes no files to disk, persists via registry values, and executes through legitimate tools like PowerShell?",
          "o": [
            "A polymorphic boot-sector virus",
            "Fileless malware living off the land",
            "A PUP installed as grayware",
            "A macro virus in a document template"
          ],
          "a": 1,
          "why": "Fileless malware stays memory-resident, uses registry persistence and shellcode, and uses legitimate system scripting tools to avoid detection.",
          "d": {
            "0": "A polymorphic boot-sector virus self-modifies but lives in boot sectors and writes itself to disk; fileless persistence via registry values is a different class entirely.",
            "2": "A PUP or grayware rides along with chosen software and is present but not necessarily malicious; the registry-persistence and PowerShell execution pattern is the fileless signature.",
            "3": "A macro virus infects document templates and executes when the document opens; it does not match the memory-resident, registry-persisting behavior described."
          }
        },
        {
          "q": "A junior analyst receives an alert that a host is beaconing to a command-and-control domain right now. The alert is best labeled:",
          "o": [
            "An IoC, since the C2 domain is a known indicator",
            "An IoA, since it evidences an intrusion attempt in progress",
            "A false positive until malware is confirmed",
            "A TTP entry in the kill chain"
          ],
          "a": 1,
          "why": "Active beaconing is evidence of an attack in progress, IoA; IoCs are residual evidence of completed compromise.",
          "d": {
            "0": "The C2 domain being a known indicator is what makes the alert actionable, but it does not change the classification: beaconing right now is evidence of an attempt in progress, an IoA.",
            "2": "A false positive requires evidence the alert is wrong; active beaconing to a known C2 is positive evidence, and confirmation of malware is not a prerequisite for labeling the indicator class.",
            "3": "A TTP entry describes adversary behavior at tactic-technique-procedure granularity for intelligence; it is not a label for a live detection alert."
          }
        },
        {
          "q": "An application builds LDAP queries by concatenating raw form input, and an attacker submits a filter string that bypasses the password check. The fix pairing is:",
          "o": [
            "Encrypt the LDAP connection with LDAPS",
            "Input validation with normalization before query construction",
            "Move authentication to SAML federation",
            "Enable HSTS on the login page"
          ],
          "a": 1,
          "why": "LDAP injection thrives on unsanitized input; validating and normalizing input before constructing the query is the guide's remedy.",
          "d": {
            "0": "LDAPS encrypts the LDAP transport so credentials and queries are not readable on the wire; the injected filter still parses identically over the encrypted channel.",
            "2": "SAML federation changes where authentication happens; the vulnerable application still constructs LDAP queries from input somewhere, so the injection survives.",
            "3": "HSTS forces browser HTTPS transport on the web tier; it touches nothing about how the application builds its LDAP filter strings."
          }
        }
      ]
    },
    {
      "id": "sec-grc",
      "title": "Governance, Risk & Compliance",
      "code": "GC6",
      "skill": "Calculate risk math (ALE/SLE/ARO), match privacy laws, and know your audits and breach rules.",
      "blurb": "CompTIA Security+ (SY0-701) Domain 5: governance, risk formulas, data privacy roles, and compliance.",
      "tags": "gdpr hipaa sox iso 27001 ale sle rpo dpo controller processor dlp compliance breach notification",
      "subs": [
        {
          "id": "grc-gov",
          "title": "Governance, Regulations & Standards",
          "mins": 17,
          "tag": "SY0-701 Section 14",
          "intro": "<p><strong>Governance</strong> sets the rules an organization must follow, from internal policies down to laws and industry standards. Security+ expects you to match major regulations (<strong>GDPR, HIPAA, PCI DSS, SOX, GLBA, FISMA</strong>) to what they protect and know the policy hierarchy.</p>",
          "explain": "<div class=\"explain\"><h4>Policy hierarchy (top to bottom)</h4><ul><li><strong>Policies</strong>: high-level mandatory rules from leadership ('All laptops must be encrypted').</li><li><strong>Standards</strong>: specific mandatory requirements ('Use AES-256 BitLocker').</li><li><strong>Procedures</strong>: step-by-step instructions to implement a standard.</li><li><strong>Guidelines</strong>: flexible, non-mandatory best-practice advice.</li></ul><h4>Key laws &amp; standards for the exam</h4><ul><li><strong>GDPR</strong>: EU personal data privacy (strict consent, breach notification within 72 hours, heavy fines).</li><li><strong>HIPAA</strong>: US healthcare patient data (ePHI).</li><li><strong>PCI DSS</strong>: industry standard (not a law) for anyone handling payment card data.</li><li><strong>SOX</strong>: US public-company financial reporting controls.</li><li><strong>GLBA</strong>: US financial institutions protecting customer financial info.</li><li><strong>FISMA</strong>: US federal government information systems.</li></ul><h4>Acceptable use and physical workplace policies</h4><ul><li><strong>AUP (Acceptable Use Policy)</strong>: defines permitted and prohibited use of company devices, networks, and data.</li><li><strong>Clean desk policy</strong>: requires staff to lock screens when stepping away and clear sensitive papers or sticky notes off desks to prevent casual exposure.</li></ul></div>",
          "simple": {
            "title": "Document hierarchy",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"140\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">policy: high-level</text><rect x=\"280\" y=\"20\" width=\"200\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"380\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">standard: mandatory</text><rect x=\"520\" y=\"20\" width=\"170\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"605\" y=\"45\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">guideline: advice</text><rect x=\"120\" y=\"80\" width=\"480\" height=\"40\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"360\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">baseline: aggregate | procedure: step-by-step</text></svg>"
          },
          "artifact": {
            "caption": "Regulation and attestation quick map",
            "type": "table",
            "body": "INSTRUMENT      SCOPE                          KEY OBLIGATION\n--------------  -----------------------------  --------------------------------\nSOX             public company financials      risk assessment, internal controls, audit\nFISMA           US federal agencies            govern security of federal data\nGLBA            financial services             protect customer financial data\nHIPAA           health information             safeguard PHI\n<span class=\"hl\">GDPR            EU personal data               informed consent, 72h breach notice</span>\nISO 27001       certifiable ISMS (purchased)   manage security per 27k series\nSOC 2 Type 1    service org, trust criteria    design of controls assessed\n<span class=\"hl\">SOC 2 Type 2    service org, trust criteria    effectiveness over 6-12 months</span>\n<span class=\"hl\">SOC 3           public distribution            summary, no testing detail</span>\n\nTRAP: SOC 2 reports are detailed and RESTRICTED; SOC 3 is the\nfreely shareable cousin with the same certification claim.",
            "notes": "<p><span class=\"an\">Read</span>The map pairs each scenario keyword with its instrument, and the trap line settles the SOC question that appears on nearly every exam: Type 2 proves operation over time, SOC 3 is the public summary, SOC 2 itself is restricted.</p>"
          },
          "recall": "Policies = high-level must-dos, Standards = specific must-dos, Procedures = step-by-step, Guidelines = optional advice. Know GDPR, HIPAA, PCI DSS, SOX, GLBA, FISMA.",
          "quiz": [
            {
              "q": "Per the artifact's trap line, a vendor emails you its 'SOC 2 certification' PDF for public posting on your procurement portal. What is the correct response?",
              "o": [
                "Post it, since SOC 2 reports are public",
                "Request the SOC 3 report instead, because SOC 2 reports are detailed and restricted",
                "Ask for SOC 1, which is the distribution copy",
                "Refuse both, since no attestation may be shared"
              ],
              "a": 1,
              "why": "SOC 2 reports are highly detailed and designed to be restricted; SOC 3 is the freely distributable report certifying SOC 2 compliance.",
              "d": {
                "0": "SOC 2 reports are exactly the detailed, restricted reports the watermark signals; posting one publicly contradicts its design.",
                "2": "SOC 1 covers controls relevant to financial statements; it is not a distribution copy of anything.",
                "3": "Attestations exist precisely to be shared in the right form; refusing both throws away the distributable SOC 3."
              }
            },
            {
              "q": "A US SaaS startup with no EU offices signs EU customers and processes their personal data. What does the guide say about GDPR's reach?",
              "o": [
                "GDPR does not apply to American companies",
                "GDPR applies because the company collects or processes personal data of people in EU countries",
                "GDPR applies only if data is stored inside the EU",
                "Only the EU customers' own national law applies"
              ],
              "a": 1,
              "why": "GDPR does not apply to American data subjects but does apply to American companies collecting or processing EU residents' personal data.",
              "d": {
                "0": "GDPR explicitly does apply to American companies collecting or processing personal data of people in EU countries; the guide's extraterritorial reach is the point.",
                "2": "Storage location is not the trigger; processing EU residents' data is, wherever the servers sit.",
                "3": "GDPR sits above national law for its subject matter; customer nationality alone does not exempt the processor."
              }
            },
            {
              "q": "A critical vulnerability forces the team to switch to the backup server immediately, without prior approval, documenting afterward. Which change type is this?",
              "o": [
                "Standard change with pre-established procedure",
                "Normal change approved by the change control board",
                "Major change with multi-level approval",
                "Emergency change assessed and implemented without prior authorization"
              ],
              "a": 3,
              "why": "Emergency changes exist to resolve major incidents without prior authorization, per the guide's change taxonomy.",
              "d": {
                "0": "Standard changes are frequent, low-risk and run on a pre-established procedure; an emergency cutover without prior approval is the other end of the taxonomy.",
                "1": "Normal changes are approved by the change control board BEFORE implementation; the stem says none occurred.",
                "2": "Major changes involve high risk and multi-level approval arranged in advance, not implemented first and documented after."
              }
            },
            {
              "q": "Your earlier risk material treated a risk register as the artifact that makes risk decisions defensible. At exam depth: an auditor asks how SOX compliance demonstrates due diligence over financial-reporting controls. Which earlier-register fields map directly onto the SOX obligation, and which governance document gives those fields their authority?",
              "o": [
                "The register's risk assessment, owner and treatment fields demonstrate the required risk assessments and internal-control accountability, and the security policy is the artifact that gives every control below it its authority",
                "The register's CVSS scores demonstrate SOX compliance directly",
                "The AUP demonstrates due diligence because staff sign it",
                "An NDA satisfies the internal-control obligation"
              ],
              "a": 0,
              "why": "SOX mandates risk assessment, internal controls and audit procedures; a maintained register with named owners and recorded treatments is the standing evidence, and it is the policy, the formalized statement of how security is implemented, that gives those controls authority.",
              "d": {
                "1": "CVSS scores a vulnerability's severity in isolation; SOX obligations concern internal control over financial reporting, which a vulnerability score cannot evidence.",
                "2": "An AUP evidences that staff accepted behavioral rules; it demonstrates nothing about risk assessment or internal-control accountability over reporting.",
                "3": "An NDA protects information disclosure; it satisfies no internal-control or audit obligation under SOX."
              }
            }
          ],
          "puzzle": {
            "q": "A vendor emails you their confidential SOC 2 Type II report so you can post it publicly on your website to reassure customers. Why should you ask for a different SOC report instead?",
            "hint": "Which SOC report is designed specifically for public marketing distribution?",
            "answer": "Ask for a SOC 3 report. SOC 2 contains sensitive control and exception details meant only under NDA, while SOC 3 is the public-facing summary seal."
          },
          "analogy": {
            "model": "The governance document stack is building code: the policy is the law saying buildings must be safe, standards are the mandatory specifications for wiring and stairs, baselines bundle them per building type, guidelines are the architect's non-binding advice, and procedures are the step-by-step the crew follows.",
            "breaks": "Building code is universal; a policy's authority stops at the organization's front door, which is why contracts and regulations extend it outward. And code enforcement is continuous inspection, while most policies are audited annually, so the stack's real teeth are the review cadence, not the documents themselves."
          },
          "practice": {
            "worked": "Map the instrument from the artifact: SOX applies to public-company financial reporting and mandates risk assessments, internal controls and audit procedures. Reason: the trigger is who you are, a public company, not what data you hold, and that is the pattern for every row in the map. Narrate the identification: sector first, obligation second.",
            "step2": "Now the trigger is data, not sector: a company processes EU residents' personal data with no EU offices. Finish: which regulation applies, what it demands at collection, and the one clock it starts at breach discovery?",
            "step2sol": "GDPR applies to any company collecting or processing the personal data of people in EU countries, regardless of where the company sits. It demands informed consent before collection, processing or retention, and it starts the seventy-two-hour clock for notifying affected individuals once a breach becomes known.",
            "step3": "Half done: a critical vulnerability forces a cutover to the backup server with no prior approval, documented afterward. You know the change type is emergency. Complete the governance loop: which body normally approves such changes, what the emergency path must still produce, and which trend metric signals the process is being abused?",
            "step3sol": "Normally the change control board approves normal changes, with major changes taking multi-level approval. The emergency path must still produce retrospective assessment and documentation, tracked as a change record. The abuse signal is the emergency-change rate trending upward, which indicates planning failures being laundered through the emergency lane.",
            "blank": "Blank slate: given six organizational changes, produce a change-desk decision sheet: type per change, standard, normal, major or emergency, the approving body, and the one retrospective artifact each emergency change owes the next audit."
          },
          "critique": {
            "brief": "This governance charter clause will be ratified by the board. One sentence quietly grants away the body's own authority.",
            "code": "GOVERNANCE CHARTER, article 4\nThe board determines the desired future state and\nholds fiduciary duty. To ensure agility, individual\npolicies may be approved and amended by any vice\npresident without board review. Guidelines are\nmandatory for all staff and supersede conflicting\nprocedures.",
            "fix": "The quiet grant: policies are high-level requirements approved by the highest governing body, so letting any vice president approve or amend them severs policies from board authority and dissolves the document hierarchy's top. The guidelines sentence inverts the cascade too: guidelines are non-mandatory advice and never supersede procedures that implement approved standards. Fix: keep policy approval at the top, delegate only procedures within approved standards, and restore the hierarchy's direction."
          }
        },
        {
          "id": "grc-risk",
          "title": "Risk Management & Analysis",
          "mins": 18,
          "tag": "SY0-701 Section 15",
          "intro": "<p><strong>Risk management</strong> turns security worries into business decisions. Security+ tests both <strong>qualitative</strong> risk (High/Medium/Low matrices) and <strong>quantitative</strong> risk math (<strong>SLE, ARO, ALE</strong>), plus the four risk responses (Mitigate, Avoid, Transfer, Accept).</p>",
          "explain": "<div class=\"explain\"><h4>Quantitative risk formulas (memorize these!)</h4><ul><li><strong>AV (Asset Value)</strong>: what the asset is worth in dollars.</li><li><strong>EF (Exposure Factor)</strong>: percentage of the asset lost in one incident (e.g., 40% = 0.40).</li><li><strong>SLE (Single Loss Expectancy)</strong> = <code>AV x EF</code> (cost of ONE incident).</li><li><strong>ARO (Annualized Rate of Occurrence)</strong>: how many times per year it is expected to happen (once every 2 years = 0.5).</li><li><strong>ALE (Annualized Loss Expectancy)</strong> = <code>SLE x ARO</code> (expected yearly loss).</li></ul><p>If a control costs LESS per year than the ALE it prevents, it is financially worth buying.</p><h4>Risk terms &amp; responses</h4><p><strong>Inherent risk</strong> = risk before controls; <strong>Residual risk</strong> = risk left over after controls; <strong>Risk appetite</strong> = how much risk leadership is willing to take. Handle risks by <strong>Mitigating</strong> (add controls), <strong>Transferring</strong> (insurance), <strong>Avoiding</strong> (stop the risky activity), or <strong>Accepting</strong> (document and live with it).</p><h4>Risk tracking and third-party agreements</h4><ul><li><strong>Risk register</strong>: a living log tracking every identified risk, its likelihood, impact, owner, and mitigation status.</li><li><strong>Key agreements</strong>: an <strong>MOU</strong> (Memorandum of Understanding) documents informal alignment between parties; <strong>Rules of Engagement (RoE)</strong> define the exact scope, hours, and boundaries before a penetration test begins.</li></ul></div>",
          "simple": {
            "title": "ALE math",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"190\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"135\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">AV x EF = SLE</text><rect x=\"280\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"365\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">SLE x ARO</text><rect x=\"500\" y=\"46\" width=\"180\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">= ALE / year</text></svg>"
          },
          "artifact": {
            "caption": "Quantitative risk worksheet",
            "type": "table",
            "body": "ASSET                    VALUE     EF    SLE      ARO   ALE\n-----------------------  --------  ----  -------  ----  --------\n<span class=\"err\">Customer DB (ransomware) $500,000  40%   $200,000  0.5   $100,000</span>\nEmail gateway (flood)    $80,000   25%   $20,000   2.0   $40,000\nLegacy file server       $30,000   100%  $30,000   0.1   $3,000\n\nDECISIONS\n<span class=\"hl\">DMS/backup service quote: $35,000/yr vs DB ALE $100,000 -> MITIGATE, buys down risk</span>\nFlood mitigation quote: $120,000 one-time vs $40,000/yr -> borderline, compare TCO\nLegacy server: patch + isolate (compensating), cost under ALE\n\nVOCAB LOCK-IN\nAV asset value | EF exposure factor | SLE single occurrence\nARO annual rate of occurrence | ALE = SLE x ARO",
            "notes": "<p><span class=\"an\">Read</span>Work the worksheet left to right: 500,000 times 40 percent gives a 200,000 SLE, halved by an ARO of 0.5 for a 100,000 ALE. Control spend is then judged against ALE, which is how the exam phrases mitigate versus accept decisions.</p>"
          },
          "diagram": {
            "title": "Risk response decision",
            "svg": "<svg viewBox=\"0 0 720 200\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"75\" width=\"150\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"105\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">identified risk</text><rect x=\"240\" y=\"20\" width=\"180\" height=\"44\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"330\" y=\"47\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">mitigate: controls</text><rect x=\"240\" y=\"78\" width=\"180\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"330\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">avoid: stop activity</text><rect x=\"240\" y=\"136\" width=\"180\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"330\" y=\"163\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">transfer: insure/contract</text><rect x=\"480\" y=\"78\" width=\"200\" height=\"44\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"580\" y=\"105\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">accept: cost exceeds loss</text><line x1=\"180\" y1=\"95\" x2=\"232\" y2=\"45\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"180\" y1=\"100\" x2=\"232\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"180\" y1=\"105\" x2=\"232\" y2=\"155\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><line x1=\"420\" y1=\"100\" x2=\"472\" y2=\"100\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"480,100 470,95 470,105\" fill=\"hsl(217 28% 55%)\"/><text x=\"580\" y=\"60\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">residual risk remains after controls</text></svg>"
          },
          "recall": "SLE = AV x EF. ALE = SLE x ARO. Compare control cost against ALE. Four responses: Mitigate, Transfer, Avoid, Accept.",
          "quiz": [
            {
              "q": "Using the artifact's worksheet, a warehouse fire would destroy 60 percent of a $250,000 inventory system, expected once every four years. What is the ALE?",
              "o": [
                "$150,000, the raw loss estimate",
                "$37,500, SLE of 150,000 times an ARO of 0.25",
                "$62,500, dividing the asset value by four",
                "$10,000, quarterly loss averaged over a year"
              ],
              "a": 1,
              "why": "SLE is 250,000 times 0.60, or 150,000; once in four years means ARO 0.25, so ALE equals 37,500.",
              "d": {
                "0": "150,000 is the SLE, the raw loss estimate; the question asks for the annualized figure, which requires the ARO step.",
                "2": "Dividing the asset value by four ignores the exposure factor and misreads ARO as a divisor of value rather than of SLE.",
                "3": "Quarterly averaging is invented arithmetic; the formula chain is AV times EF, then times ARO."
              }
            },
            {
              "q": "A control's antivirus coverage has degraded as new malware families appeared, and leadership asks for the term describing this decay. Which metric applies?",
              "o": [
                "Residual risk, what remains after controls",
                "Control risk, how much less effective the control has become over time",
                "Inherent risk, before any controls",
                "Risk appetite, the institution-wide threshold"
              ],
              "a": 1,
              "why": "Control risk is explicitly the measure of how much less effective a security control has become over time, antivirus being the guide's example.",
              "d": {
                "0": "Residual risk is what remains after controls, a different axis than effectiveness decay; the antivirus example is the guide's control-risk case.",
                "2": "Inherent risk exists before any controls are applied; decay over time is the opposite direction.",
                "3": "Risk appetite is the institution-wide threshold for how much risk leadership tolerates, not a measure of a control's decline."
              }
            },
            {
              "q": "An audit finds minor deviations and scope limitations but overall conformance, and the auditor issues its report. Which opinion type was rendered?",
              "o": [
                "Unqualified, a clean report",
                "Qualified, due to minor deviations or scope limitations",
                "Adverse, signaling non-conformance",
                "Disclaimer, refusing to opine"
              ],
              "a": 1,
              "why": "Qualified opinions are rendered for minor deviations or scope limitations; adverse indicates actual non-conformance with control objectives.",
              "d": {
                "0": "Unqualified is the clean report; minor deviations and scope limitations are precisely what qualifies an opinion.",
                "2": "Adverse signals actual non-conformance with control objectives, a much stronger finding than minor deviations.",
                "3": "Disclaimer is rendered when the auditor cannot obtain sufficient evidence to opine, not when minor issues are found."
              }
            },
            {
              "q": "Your earlier foundations material insisted severity is not risk: a critical CVSS on an isolated host can rank below a medium on the internet edge. At exam depth: a vulnerability team ranks its queue purely by CVSS. Which earlier lesson does that repeat, and which single register field forces exposure into the ranking?",
              "o": [
                "It repeats the severity-versus-risk confusion; the asset's exposure or reachability field forces context into the ranking, converting CVSS severity into environmental likelihood",
                "It repeats the difference between qualitative and quantitative ranking",
                "It repeats control risk decay, which CVSS corrects",
                "It repeats the inherent-versus-residual distinction, which CVSS measures"
              ],
              "a": 0,
              "why": "The earlier lesson: CVSS scores a vulnerability in isolation, and risk needs likelihood-in-context, which exposure and reachability supply; a register field recording exposure is what turns a severity sort into a risk ranking.",
              "d": {
                "1": "Qualitative ranking uses opinion scales rather than computed figures; the repeated error here is scoring severity as if it were contextual risk.",
                "2": "Control risk decay describes a control losing effectiveness over time; CVSS has no relationship to control decay and corrects nothing.",
                "3": "Inherent versus residual describes risk before and after controls; CVSS measures neither, it scores a vulnerability."
              }
            }
          ],
          "puzzle": {
            "q": "A security tool costs $25,000 per year to protect an asset whose Annualized Loss Expectancy (ALE) is $18,000. Normally the CFO rejects it. When could spending $25,000 still make business sense?",
            "hint": "What if that single tool also protects other assets or avoids a regulatory fine?",
            "answer": "When the control reduces risk across multiple assets, prevents legal/regulatory shutdowns, or protects brand reputation beyond that single asset's $18,000 ALE."
          },
          "analogy": {
            "model": "Quantitative risk analysis is actuarial pricing for your own bad luck: asset value times exposure factor prices one bad day, and multiplying by how often that day arrives per year turns it into an annual budget line.",
            "breaks": "Insurance actuaries have centuries of fleet data; your ARO for a novel attack is a guess wearing a decimal point, so the arithmetic is precise but the inputs are opinions. And insurance prices one peril, while a control protects against many at once, which is why per-risk ALE comparisons systematically understate a good control's value."
          },
          "practice": {
            "worked": "Compute from the artifact's worksheet: customer database, asset value 500,000, exposure factor 40 percent, ARO 0.5. Reason: SLE is 500,000 times 0.40, or 200,000; ALE is 200,000 times 0.5, or 100,000 per year. Narrate the chain: price one occurrence, then multiply by annual frequency, then compare control cost against the annual figure.",
            "step2": "Now the warehouse-fire scenario: asset 250,000, exposure 60 percent, expected once every four years. Finish the two-step arithmetic and state the ARO conversion explicitly.",
            "step2sol": "SLE is 250,000 times 0.60, or 150,000. Once in four years is an ARO of 0.25, so ALE is 150,000 times 0.25, or 37,500 per year. The explicit conversion step is where most exam errors happen: never divide the asset value by four, and never leave the ARO as 4.",
            "step3": "Half done: an audit renders its opinion with minor deviations and scope limitations noted. You know this is a qualified opinion. Complete the four-opinion ladder: state what each of the other three signals, and which one an organization should treat as a red alert requiring immediate remediation planning.",
            "step3sol": "Unqualified means clean conformance; adverse signals actual non-conformance and is the red alert demanding immediate remediation planning, because it states the controls do not meet objectives; disclaimer means the auditor could not obtain sufficient evidence to opine at all, which is its own kind of failure. Qualified sits between clean and adverse for minor deviations.",
            "blank": "Blank slate: given three assets with value, exposure factor and ARO, produce a one-page risk memo: SLE and ALE per asset, the recommended response strategy per asset from mitigate, avoid, transfer or accept with justification, and the register fields each recommendation must carry."
          },
          "critique": {
            "brief": "This risk-acceptance memo will be filed in the register. One sentence quietly converts a decision into neglect.",
            "code": "RISK ACCEPTANCE MEMO - R-077\nRisk: legacy OS on build server, no vendor patches\nDecision: ACCEPT\nJustification: mitigation would cost more than the\nloss; no better solution exists.\nReview date: none - accepted risks do not need\nre-review since nothing will change.",
            "fix": "The neglect sentence is the last one: acceptance is a conscious, documented, single-system-scoped decision with a signature and a review date, because control risk decays, the antivirus example, and the environment changes around an unchanging risk. A dated re-review is what distinguishes acceptance from hope. Fix: add an owner with authority to accept, a review date tied to control-risk decay, and the residual-risk statement that acceptance always implies."
          }
        },
        {
          "id": "grc-data",
          "title": "Data Protection & Privacy",
          "mins": 17,
          "tag": "SY0-701 16.1-16.3",
          "intro": "<p>You cannot protect data properly until you know what it is and who owns it. <strong>Data classification</strong> (Public, Internal, Confidential, Restricted) drives how files are labeled, encrypted, stored, and destroyed, while clear roles (<strong>Owner, Steward, Custodian, Processor, Controller</strong>) define accountability.</p>",
          "explain": "<div class=\"explain\"><h4>Data roles</h4><ul><li><strong>Data Owner</strong>: senior business leader who decides classification and approves access.</li><li><strong>Data Steward</strong>: manages data quality, labeling, and day-to-day compliance with owner rules.</li><li><strong>Data Custodian</strong>: IT/ops team that implements backups, permissions, and encryption.</li><li><strong>Data Controller vs. Processor (GDPR)</strong>: the <strong>Controller</strong> decides WHY and HOW personal data is collected; the <strong>Processor</strong> (like a cloud vendor or payroll service) handles it on the controller's behalf.</li></ul><h4>Data states &amp; lifecycle</h4><p>Protect data in all three states: <strong>at rest</strong> (disk encryption), <strong>in transit</strong> (TLS), and <strong>in use</strong> (memory protection/enclaves). Watch for <strong>data sovereignty</strong> laws requiring citizen data to stay inside a specific country, and sanitize media properly (cryptographic erase, wiping, or physical shredding) before disposal.</p></div>",
          "simple": {
            "title": "Data states",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">at rest: encrypt</text><rect x=\"280\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"365\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">in transit: TLS</text><rect x=\"490\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"590\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">in use: TEE / SGX</text></svg>"
          },
          "artifact": {
            "caption": "Data role assignment sheet",
            "type": "table",
            "body": "ROLE          QUESTION THEY ANSWER              EXAMPLE\n------------  --------------------------------  ------------------------------\nOwner         why does this data exist, budget? CFO owns financial data\nSteward       is the data quality good, labeled? data governance analyst\nCustodian     how is the system run, backed up? DBA enforcing ACLs + backups\nDPO           is PII handled lawfully?          privacy officer\n<span class=\"hl\">Controller    why and how is data processed?    the company itself (GDPR term)</span>\nProcessor     executes processing on contract   cloud analytics vendor\n\nGDPR ANGLE\n<span class=\"err\">controller keeps ultimate, NON-TRANSFERABLE breach responsibility</span>\nprocessor follows controller instructions only\nbreach notice: 72 hours to affected individuals",
            "notes": "<p><span class=\"an\">Read</span>Each role is pinned to its question, which is how exam scenarios encode them: budgets point to the owner, backup enforcement to the custodian, and the GDPR block stresses that the controller cannot transfer breach accountability to the processor.</p>"
          },
          "diagram": {
            "title": "DLP enforcement points",
            "svg": "<svg viewBox=\"0 0 720 190\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"30\" y=\"65\" width=\"170\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"115\" y=\"88\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">endpoint agent</text><text x=\"115\" y=\"106\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">works offline</text><rect x=\"260\" y=\"65\" width=\"180\" height=\"50\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"350\" y=\"88\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">policy server</text><text x=\"350\" y=\"106\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">rules, logs, reports</text><rect x=\"500\" y=\"65\" width=\"190\" height=\"50\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"595\" y=\"88\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">network agent</text><text x=\"595\" y=\"106\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"13.5\" fill=\"hsl(215 25% 86%)\">scans at borders</text><line x1=\"200\" y1=\"90\" x2=\"252\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"260,90 250,85 250,95\" fill=\"hsl(217 28% 55%)\"/><line x1=\"440\" y1=\"90\" x2=\"492\" y2=\"90\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><polygon points=\"500,90 490,85 490,95\" fill=\"hsl(217 28% 55%)\"/><text x=\"360\" y=\"160\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">remediation: alert | block | quarantine | tombstone</text></svg>"
          },
          "recall": "Owner decides/classifies, Steward keeps quality/labels, Custodian runs tech controls. Controller decides purpose; Processor handles data for them. Protect at rest, in transit, and in use.",
          "quiz": [
            {
              "q": "Per the artifact, after a processor-caused breach, which party must answer to regulators and cannot delegate that duty?",
              "o": [
                "The data processor, as the technical operator",
                "The data controller, holding ultimate non-transferable breach responsibility",
                "The data custodian, who runs the storage system",
                "The data steward, who owns data quality"
              ],
              "a": 1,
              "why": "The artifact's GDPR block states the controller keeps ultimate, non-transferable responsibility for privacy breaches regardless of processor fault.",
              "d": {
                "0": "The processor executes processing on contract; answering to regulators is the controller's non-transferable duty, which the artifact's GDPR block states outright.",
                "2": "The custodian runs the storage system and its controls; breach accountability to regulators is not a custodial duty.",
                "3": "The steward owns data quality and labeling; regulatory breach accountability belongs to the controller."
              }
            },
            {
              "q": "A hospital runs analytics on patient records while they sit in RAM, and wants the memory contents unreadable if the host is compromised. Which protection state and technology applies?",
              "o": [
                "Data at rest with full-disk encryption",
                "Data in transit protected by TLS 1.3",
                "Data in use protected by a trusted execution environment such as Intel SGX",
                "Data archived with 3-2-1 backups"
              ],
              "a": 2,
              "why": "Volatile-memory processing is the in-use state, and TEE mechanisms encrypt data as it exists in memory.",
              "d": {
                "0": "Full-disk encryption protects data at rest; the analytics operate on records in volatile memory, a different state entirely.",
                "1": "TLS protects data in transit between systems; the records here never leave the host's RAM.",
                "3": "Archival backups address durability and disaster recovery, not runtime memory protection."
              }
            },
            {
              "q": "A DLP system intercepts an attempted copy of a flagged customer list and replaces the file with a stub explaining the violation and how to request release. Which remediation action is this?",
              "o": [
                "Alert only, logging without user impact",
                "Block, denying the copy while retaining access",
                "Quarantine, denying access to the original",
                "Tombstone, quarantining and replacing with a violation notice"
              ],
              "a": 3,
              "why": "Tombstoning quarantines the original and replaces it with a file describing the violation and the release path, exactly the stub behavior.",
              "d": {
                "0": "Alert-only logs the event without user impact; the stub behavior described is a stronger action by definition.",
                "1": "Block denies the copy while retaining access to the file; the stem's file is replaced by a notice, which is one step further.",
                "2": "Quarantine denies access to the original but does not replace it with a violation notice and release path."
              }
            },
            {
              "q": "Your earlier crypto work showed hashing with salt defeating precomputation on passwords. At exam depth: a de-identification design stores salted hashes of email addresses as join keys. Which earlier property carries over, which earlier contrast does the design lean on, and what must the salt policy be for the pseudonymization to hold?",
              "o": [
                "One-way hashing carries over, leaning on the hash-versus-encryption contrast, and the salt must be unique per data set and held separately, or attackers precompute candidate addresses against the known salt and reverse the pseudonyms",
                "Encryption carries over; the emails must be encrypted with the partner's public key",
                "Salting prevents all re-identification regardless of where the salt is stored",
                "Hashing proves integrity of the emails, which is its purpose here"
              ],
              "a": 0,
              "why": "Salted hashing is one-way and defeats precomputation, the earlier lesson directly; the contrast is that integrity was never the goal, pseudonymization is. If the salt is public or reused across datasets, attackers hash candidate email lists once and re-identify, so uniqueness and separate custody of the salt are the design's whole strength.",
              "d": {
                "1": "Encrypting with the partner's public key protects confidentiality of the shared data, but it does not de-identify it, and the requirement is anonymization before sharing.",
                "2": "Salting prevents precomputation-based reversal only when the salt is unique per dataset and held separately; a public or co-located salt lets attackers re-identify at will.",
                "3": "Hashing here serves pseudonymization of identifiers; integrity of the email values was never the requirement."
              }
            }
          ],
          "puzzle": {
            "q": "A cloud analytics vendor causes a breach of hospital patient records and offers to handle all GDPR regulator notifications so the hospital doesn't have to. Why does hospital Legal say no?",
            "hint": "Under GDPR, who holds ultimate legal accountability: the Controller or the Processor?",
            "answer": "The hospital is the Data Controller and holds non-transferable legal responsibility for breaches. A Data Processor (the vendor) cannot absorb the controller's legal duty to notify regulators."
          },
          "analogy": {
            "model": "The data-role set is a restaurant: the owner decides the menu and the budget, the steward is the chef guaranteeing ingredient quality and labeling, the custodian runs the kitchen and its equipment, the privacy officer answers for food safety, and the controller-processor pair is the restaurant and its catering contractor.",
            "breaks": "A restaurant can fire a bad supplier and buy elsewhere, but the controller's accountability follows the data like a debt, surviving every contract; outsourcing changes who does the work, never who answers for it. And the kitchen's physical separation does real work, while data's separation is only policy and encryption, which is why the custodian's controls are audited rather than inspected."
          },
          "practice": {
            "worked": "Assign the role: who decides why customer analytics exist and funds the controls? Reason: ultimate responsibility for the information asset's CIA sits with a senior executive, so the data owner, who chooses the steward and custodian and sets the control budget. Narrate the question each role answers: why and budget, quality and labels, system operation, lawful PII handling.",
            "step2": "Now a hospital runs analytics on patient records while they sit in RAM. Finish the states: which state is this, which technology protects it, and which two states bookend it with their protections?",
            "step2sol": "Data in use, protected by a trusted execution environment such as Intel SGX that encrypts memory contents. The bookends: at rest in persistent storage, protected by encryption and ACLs, and in transit over networks, protected by TLS or IPsec.",
            "step3": "Half done: a DLP system catches a flagged customer list being copied. You know the remediation actions run alert, block, quarantine, tombstone. Complete the severity ladder: which action suits a first-time low-risk event, which suits an active exfiltration attempt, and what exactly a tombstone leaves behind?",
            "step3sol": "Alert-only suits the first-time low-risk event, preserving user flow while building a baseline. Block or quarantine suits an active exfiltration attempt. Tombstone quarantines the original and replaces it with a stub explaining the violation and the release path, so the user self-serves without the data leaving. The ladder is escalation by risk, not by seniority of the user.",
            "blank": "Blank slate: given an organization chart and three data sets, produce a role-assignment sheet: owner, steward, custodian and DPO per data set by name or title, plus the controller-processor designation where a vendor is involved, and the one duty that never transfers in any of the assignments."
          },
          "critique": {
            "brief": "This data-handling runbook step sounds efficient. It quietly substitutes a reversible technique where the requirement demands the irreversible one.",
            "code": "RUNBOOK - SHARING DATASET WITH RESEARCH PARTNER\nRequirement: dataset must be anonymized before\nsharing, per the data sharing agreement.\nImplementation: apply pseudo-anonymization, replacing\nnames with tokens; keep the mapping table in the\nsame database for convenience and fast re-linking\nwhen the partner requests follow-up analysis.",
            "fix": "The substitution: pseudo-anonymization stays reversible through a separately held mapping, while true anonymization severs traceability entirely, and the requirement says anonymized. Keeping the mapping in the same database makes re-identification trivial for anyone with query access, which is exactly the risk that data sharing and use agreements proscribe. Fix: anonymize irreversibly, or if pseudo-anonymization is negotiated, hold the mapping separately with its own access controls and say so in the agreement."
          }
        },
        {
          "id": "grc-compliance",
          "title": "Compliance, Assessments & Notifications",
          "mins": 15,
          "tag": "SY0-701 16.4-end",
          "intro": "<p><strong>Compliance and privacy</strong> prove you actually follow the rules you promise. Key concepts include <strong>data minimization</strong>, <strong>attestation &amp; audits</strong> (internal vs. external, SOC 2 Type I vs. Type II), <strong>due diligence vs. due care</strong>, and legal breach notification timelines.</p>",
          "explain": "<div class=\"explain\"><h4>Privacy principles</h4><ul><li><strong>Data minimization</strong>: collect only the exact personal data you genuinely need, and delete it once the purpose ends.</li><li><strong>Right to be forgotten (erasure)</strong>: individuals can ask to delete their personal data, balanced against legal retention duties (like tax or medical records).</li><li><strong>PIA / DPIA</strong>: Privacy Impact Assessment run before launching a new system that handles personal data.</li></ul><h4>Audits &amp; legal terms</h4><ul><li><strong>Internal vs. External audit</strong>: internal checks readiness; external independent auditors provide formal certification/attestation (like <strong>SOC 2 Type I</strong> = point-in-time design vs. <strong>SOC 2 Type II</strong> = proven working over 6 to 12 months).</li><li><strong>Due diligence</strong>: researching and understanding your risks. <strong>Due care</strong>: taking reasonable ongoing steps to protect against them.</li><li><strong>Breach notification</strong>: laws like GDPR (72 hours) and state breach laws set strict deadlines to notify regulators and affected victims.</li></ul><h4>SOC audit reports</h4><ul><li><strong>SOC 2 Type I vs. Type II vs. SOC 3</strong>: SOC 2 Type I checks control design at one point in time, Type II verifies operating effectiveness over a period (6 to 12 months), and <strong>SOC 3</strong> is a high-level summary safe to publish on a public website.</li></ul></div>",
          "simple": {
            "title": "Compliance loop",
            "svg": "<svg viewBox=\"0 0 720 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"40\" y=\"46\" width=\"200\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"140\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">monitor + audit</text><rect x=\"290\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(217 28% 45%)\" stroke-width=\"1.4\"/><text x=\"375\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">find deviations</text><rect x=\"510\" y=\"46\" width=\"170\" height=\"46\" fill=\"none\" stroke=\"hsl(142 76% 36%)\"/><text x=\"595\" y=\"74\" text-anchor=\"middle\" font-family=\"monospace\" font-size=\"15\" fill=\"hsl(215 25% 86%)\">remediate + report</text></svg>"
          },
          "artifact": {
            "caption": "Gap Analysis.txt; reference artifact excerpt (assessment reuse)",
            "type": "policy",
            "body": "GAP ANALYSIS (course reference artifact, excerpt - assessment context)\n\n\"Gap analysis is a process that identifies how an organization's security\n<span class=\"hl\">systems deviate from those required or recommended by a framework. This</span>\nwill be performed when first adopting a framework or when meeting a new\nindustry or legal compliance requirement. The analysis might be repeated\nevery few years to meet compliance requirements or to validate any changes.\"\n\n\"While some or all work involved in gap analysis could be performed by the\n<span class=\"hl\">internal security team, a gap analysis is likely to involve third-party</span>\nconsultants. Frameworks and compliance requirements from regulations and\nlegislation can be complex enough to require a specialist.\"\n\nREPORT SHAPE: overall score per framework section,\nmissing/poorly configured controls list, remediation recommendations",
            "notes": "<p><span class=\"an\">Read</span>In the compliance context the artifact's key line is cadence: repeated every few years to meet compliance requirements or validate changes. The third-party justification, regulatory complexity, is the exam's standard rationale for external assessors.</p>"
          },
          "recall": "Collect minimum data needed. SOC 2 Type I = point-in-time design; Type II = operating over time. Due diligence = assess risk; due care = act responsibly.",
          "quiz": [
            {
              "q": "Per the artifact's cadence line, when is a gap analysis repeated after initial framework adoption?",
              "o": [
                "Only after a confirmed data breach",
                "Every few years to meet compliance requirements or validate changes",
                "Annually by law in every jurisdiction",
                "Never; it is a one-time adoption exercise"
              ],
              "a": 1,
              "why": "The artifact states the analysis might be repeated every few years to meet compliance requirements or to validate changes.",
              "d": {
                "0": "A confirmed breach is one trigger for re-running an assessment, but the artifact's cadence line is periodic repetition every few years, not event-only.",
                "2": "Annual repetition is not mandated by law in every jurisdiction; the artifact says might be repeated every few years to meet compliance or validate changes.",
                "3": "The artifact explicitly contemplates repetition, so calling it one-time contradicts the cadence line."
              }
            },
            {
              "q": "A European regulator finds a company discovered a personal-data breach but notified affected users nine days later. Against which requirement does this fail?",
              "o": [
                "PCI DSS cardholder storage rules",
                "GDPR's 72-hour notification window for affected individuals",
                "SOX internal control attestation",
                "ISO 27701 certification maintenance"
              ],
              "a": 1,
              "why": "GDPR requires informing all affected individuals within 72 hours of the breach; nine days misses the window by a wide margin.",
              "d": {
                "0": "PCI DSS governs cardholder data storage and processing; the breach described involves personal data and a notification clock, which is GDPR territory.",
                "2": "SOX attests internal controls over financial reporting; it sets no breach-notification deadline for affected individuals.",
                "3": "ISO 27701 extends privacy management certification; missing a notification window is a regulatory failure, not a certification-maintenance one."
              }
            },
            {
              "q": "A data sharing agreement forbids partners from combining a deidentified dataset with external sources to recover identities. Which risk does this target?",
              "o": [
                "Data sovereignty violations in foreign processing",
                "Re-identification of pseudo-anonymized or deidentified data",
                "Tombstoning by DLP endpoint agents",
                "Control risk decay in antivirus coverage"
              ],
              "a": 1,
              "why": "Combining deidentified data with other sources can restore personal identity, the re-identification risk that data sharing and use agreements proscribe.",
              "d": {
                "0": "Data sovereignty concerns where data is processed and stored geographically; combining datasets to recover identities is a different risk entirely.",
                "2": "Tombstoning is a DLP remediation action on endpoints; it has no relationship to dataset combination.",
                "3": "Control risk decay describes a control's effectiveness declining over time; the sharing clause targets re-identification."
              }
            },
            {
              "q": "Your earlier forensics material made retention policy the thing that keeps evidence findable months later. At exam depth: a breach investigation must support both the seventy-two-hour notification and litigation a year later. Which earlier-forensics mechanism suspends deletion for the litigation, and which evidence property must the retained logs demonstrate to be usable in court?",
              "o": [
                "A legal hold suspends retention-based deletion, and the logs must demonstrate accuracy and integrity to be admissible",
                "A chain-of-custody form replaces the retention policy",
                "E-discovery tagging exempts logs from deletion automatically",
                "Data sovereignty rules determine admissibility"
              ],
              "a": 0,
              "why": "The earlier material pairs retention policy with legal holds: the hold suspends deletion for litigation while the policy governs the normal cycle, and admissibility requires demonstrable accuracy and integrity of the captured records, which is also why logs are encrypted and centrally retained.",
              "d": {
                "1": "A chain-of-custody form documents evidence handling; it does not suspend the retention schedule, which is the legal hold's specific job.",
                "2": "E-discovery tagging organizes and de-duplicates collected evidence; deletion still proceeds under the retention policy unless a hold suspends it.",
                "3": "Data sovereignty governs where data may be processed and stored; admissibility rests on accuracy and integrity of the records."
              }
            }
          ],
          "puzzle": {
            "q": "A company discovers a personal-data breach on Friday, finishes containment Saturday, and notifies regulators nine days later so they can send a complete report. What GDPR rule did they break?",
            "hint": "Does the 72-hour clock start at discovery or after full containment?",
            "answer": "GDPR requires notifying the supervisory authority within 72 hours of becoming aware of the breach, not after containment finishes. Report what you know on time and send updates as you learn more."
          },
          "analogy": {
            "model": "Compliance is food-safety law for data: inspections, temperature logs and mandatory recall notices, all proving you operated within the rules rather than merely intended to.",
            "breaks": "A kitchen can see its own mold; data breaches are discovered through monitoring, so the compliance burden begins with detection capability itself, which is why automated monitoring is a control and not just an efficiency. And recalls are voluntary reputation plays in some industries, while breach notification is a legal clock with fines attached, so the analogy understates the teeth."
          },
          "practice": {
            "worked": "Classify the artifact line: a gap analysis repeated every few years to meet compliance requirements or validate changes. Reason: the cadence line matters because frameworks and regulations evolve, so compliance monitoring is continuous but formal assessment recurs; the artifact's assessment pattern, score, list missing controls, recommend remediation, echoes gap analysis. Narrate the pairing: monitoring finds deviations continuously, assessments formalize them periodically.",
            "step2": "Now the notification: a breach is discovered Monday 09:00. Finish the clock: when must affected individuals be informed, what starts the clock, and which two contractual instruments govern what may be shared with the affected partners?",
            "step2sol": "Within seventy-two hours of the breach being identified, so by Thursday 09:00; discovery starts the clock, not containment or confirmation of scope. SLAs govern service terms and interconnection security agreements commit both parties to security controls, while data sharing and use agreements proscribe re-identification of shared deidentified sets.",
            "step3": "Half done: the training program ships one phishing e-learning module annually. You know SETA builds insight, knowledge and behavior in rising depth. Complete the redesign: the three layers with their delivery methods, and the one technique whose failure-rate tracking makes it a measurable control.",
            "step3sol": "Awareness through videos, posters and games; training through lectures and hands-on cases; education through discussion and seminars, each deeper than the last. Phishing campaigns with tracked failure rates are the measurable control, since the click rate is a before-and-after metric per population, which is what turns awareness spending into evidence.",
            "blank": "Blank slate: given a compliance calendar and three regulations, produce a monitoring plan: the control evidence each regulation demands, the recurring assessment cadence, the notification clocks with their trigger events, and the one manual inspection you would automate first with the justification."
          },
          "critique": {
            "brief": "This breach-notification runbook step will be followed by the duty manager at 3 a.m. One clause quietly delays a legal clock.",
            "code": "BREACH RESPONSE RUNBOOK, step 2\nUpon suspected breach: assemble full facts before any\nnotification; notify affected individuals only after\nthe investigation confirms data was actually accessed,\nto avoid unnecessary alarm. Target: complete\nnotification within 30 days of confirmation.",
            "fix": "The delaying clause: GDPR's seventy-two-hour window for informing affected individuals runs from the breach being identified, not from confirmed access or completed investigation, so a 30-day target is sixfold out of compliance and the wait-for-certainty instruction manufactures the delay. Fix: notify within the legal window based on what is known, supplementing as facts develop, and reserve the investigation-first posture for internal scoping that runs parallel to, never instead of, the clock."
          }
        }
      ],
      "challenge": [
        {
          "q": "A database asset is valued at 600,000 dollars, a breach would cause a 30 percent loss, and the event is expected once per decade. A control costs 25,000 dollars per year. What is the ALE, and is the control cost justified?",
          "o": [
            "ALE 180,000; justified because it is far below the SLE",
            "ALE 18,000; not justified because 25,000 per year exceeds the annualized loss",
            "ALE 180,000; not justified because the ARO is unknown",
            "ALE 60,000; justified at a 4:1 ratio"
          ],
          "a": 1,
          "why": "SLE is 600,000 times 0.30, or 180,000, and an ARO of 0.1 gives an ALE of 18,000 per year, so a 25,000 dollar annual control costs more than the expected loss.",
          "d": {
            "0": "180,000 is the SLE, the cost of one occurrence; the annualized figure must still multiply by the ARO of 0.1, and justification compares against ALE, not SLE.",
            "2": "The ARO is given in the stem, once per decade, or 0.1; it is not unknown, and the arithmetic needs no further input.",
            "3": "ALE 60,000 would require an ARO of one occurrence every three years; with once-per-decade the annualized loss is 18,000."
          }
        },
        {
          "q": "Which role is primarily responsible for data quality, labeling and metadata under the governance model?",
          "o": [
            "The data owner setting the budget",
            "The data steward",
            "The data custodian running the system",
            "The data processor executing analysis"
          ],
          "a": 1,
          "why": "The steward is primarily responsible for data quality, ensuring labeling, metadata and secure storage format; the custodian operates the system instead.",
          "d": {
            "0": "The data owner is a senior executive who sets budgets and chooses the steward and custodian; data quality and labeling are delegated downward, not owned there.",
            "2": "The custodian manages the system storing the data, enforcing access control, encryption and backups; quality and metadata belong to the steward.",
            "3": "The data processor executes processing on contract under the controller's instructions; it holds no quality or labeling responsibility for your data."
          }
        },
        {
          "q": "A SaaS vendor's customer demands proof that controls operated effectively over the past year, distributable only under NDA. Which artifact fits?",
          "o": [
            "SOC 3 summary report",
            "SOC 2 Type 2 report",
            "Unqualified internal audit memo",
            "CIS benchmark scorecard"
          ],
          "a": 1,
          "why": "SOC 2 Type 2 assesses operating effectiveness over 6 to 12 months and is detailed and restricted, matching both requirements.",
          "d": {
            "0": "A SOC 3 is the freely distributable summary; it cannot satisfy a demand for detailed evidence of operating effectiveness over time, which is exactly what Type 2 provides.",
            "2": "An internal audit memo is not a third-party attestation and an unqualified internal opinion carries no external assurance weight for the customer.",
            "3": "A CIS benchmark scorecard shows configuration compliance against a hardening baseline at a point in time, not operating effectiveness over six to twelve months."
          }
        },
        {
          "q": "An organization cannot eliminate the risk of a supplier outage, so it purchases insurance and writes penalty clauses into the contract. Which response strategy pair is this?",
          "o": [
            "Mitigation and acceptance",
            "Transference with contractual risk sharing",
            "Avoidance and mitigation",
            "Acceptance with control risk tracking"
          ],
          "a": 1,
          "why": "Transference assigns the risk to another entity through insurance or contract terms; the penalty clauses shift part of the loss.",
          "d": {
            "0": "Mitigation reduces likelihood with countermeasures and acceptance formally retains the risk; neither assigns the loss to another party, which is the defining move here.",
            "2": "Avoidance eliminates the activity entirely; the organization kept the supplier relationship, so nothing was avoided.",
            "3": "Acceptance retains the risk knowingly, with a signature and review date; insurance and penalty clauses push the loss outward instead."
          }
        },
        {
          "q": "GDPR applies to which of the following, per the guide?",
          "o": [
            "Only organizations physically located in the EU",
            "Any company processing the personal data of people in EU countries, including US companies",
            "Only EU government agencies",
            "Only companies with more than 500 employees"
          ],
          "a": 1,
          "why": "GDPR does not apply to American data subjects but does apply to American companies that collect or process personal data of people in EU countries.",
          "d": {
            "0": "Physical location in the EU is irrelevant to GDPR's reach; the trigger is processing the personal data of people in EU countries, wherever the company sits.",
            "2": "GDPR is not limited to EU government agencies; it binds any organization processing EU residents' personal data.",
            "3": "Employee count is not a GDPR criterion; the data-protection trigger applies to companies of any size."
          }
        }
      ]
    }
  ]
});
