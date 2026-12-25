/* ===== Security+ (SY0-701) ===== */
"use strict";
SEC_LEVELS.push({
  id: "secplus",
  num: 4,
  name: "Security+",
  tag: "SY0-701",
  modules: [
    {
      id: "sec-concepts",
      title: "Security Concepts",
      code: "SC1",
      skill: `Given an SY0-701 scenario, pick the correct control category and functional type and map a security program to the NIST CSF functions.`,
      blurb: `CIA and DAD triads, gap analysis, control categories and functions, and who owns security in an organization.`,
      tags: "cia dad nist csf gap analysis controls defense in depth roles soc devsecops",
      subs: [
        {
          id: "sc-cia",
          title: "CIA, DAD & the NIST CSF",
          mins: 15,
          tag: "SY0-701 1.1-1.2",
          intro: `<p>Every Security+ question is ultimately scored against the CIA triad: confidentiality, integrity and availability. Attackers pursue the mirror-image DAD triad, and defenders organize their whole program around the five NIST Cybersecurity Framework functions. Learn to translate a scenario sentence into the triad element it threatens.</p>`,
          explain: `<div class="explain">
<h4>The CIA triad</h4>
<p>Information security professionals strive to accomplish the CIA triad, and every control you will meet on the exam serves at least one of its elements. Confidentiality means data is accessed only by those with the right permit; the guide lists encryption, passwords, biometrics and two-factor authentication as the mechanisms that deliver it. Integrity ensures data has not been tampered with or altered, and it is achieved with hashing, checksums and digital signatures rather than with access control. Availability means data and resources can be accessed and shared when needed; it is delivered by network access design, server and data availability mechanisms, redundancy and protection against denial-of-service conditions.</p>
<h4>The DAD triad: the attacker's view</h4>
<p>Black hat hackers and cyber criminals aim for the DAD triad, which inverts each CIA goal into an attack outcome. Disclosure is data accessed by unauthorized users, delivered by trojans, brute-force attacks and theft. Alteration is data compromised or tampered with, attained with malware, viruses and attacks such as SQL injection. Denial is data not made available to those who need it, caused by DoS and DDoS attacks and by ransomware that locks users out of their own files. When a scenario describes ransomware encrypting a file server, the triad elements affected are availability primarily and confidentiality secondarily, because exfiltration often accompanies modern ransomware.</p>
<h4>Non-repudiation</h4>
<p>Non-repudiation means a subject cannot deny having created, modified or sent a resource. It is achieved by combining hashing with asymmetric cryptography in a digital signature: the hash proves the content is unchanged and the private key proves who signed it. Expect the exam to test non-repudiation as the property that neither confidentiality nor integrity alone provides.</p>
<h4>The five NIST CSF functions</h4>
<p>The NIST Cybersecurity Framework classifies security work into five functions, and scenario questions often ask which function an activity belongs to. Identify means evaluating risks, threats and vulnerabilities and recommending controls to mitigate them. Protect means procuring, installing, operating and decommissioning assets with security embedded at every stage. Detect means performing ongoing proactive monitoring to confirm controls remain effective against new threats. Respond means identifying, analyzing, containing and eradicating active threats. Recover means implementing resilience so systems and data can be restored when other controls fail to prevent an attack. A vulnerability scan maps to Identify; a firewall rule change maps to Protect; a SIEM alert maps to Detect; isolating an infected host maps to Respond; restoring from backup maps to Recover.</p>
</div>`,
          simple: {
            title: "CIA triad",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="180" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="130" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">confidentiality</text><rect x="270" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">integrity</text><rect x="500" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">availability</text></svg>`,
          },
          artifact: {
            caption: "Control mapping: CIA goals vs DAD attack outcomes",
            type: "table",
            body: `GOAL          ACHIEVED WITH                  ATTACKER AIM     DELIVERED BY
------------- ------------------------------ ---------------- ---------------------------
Confident.    encryption, 2FA, biometrics     Disclosure       trojans, brute force, theft
Integrity     hashing, checksums, signatures  Alteration       malware, SQL injection
Availability  redundancy, DoS protection      Denial           DoS/DDoS, ransomware
Non-repud.    digital signature (hash+key)    Repudiation      forged or unsigned actions

SCENARIO SNAPSHOT
impact of event      -> integrity + availability
ransom note on share -> availability (DAD: denial)
leaked employee PII  -> confidentiality (DAD: disclosure)`,
            notes: `<p><span class="an">Read</span>Each CIA goal pairs with one DAD outcome and a distinct toolset: hashing answers alteration, encryption answers disclosure, redundancy answers denial. The scenario snapshots show how exam sentences translate directly into triad elements.</p>`,
          },
          diagram: {
            title: "CIA defended, DAD attacked",
            svg: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="20" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="130" y="48" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">defender: CIA</text><rect x="490" y="20" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="590" y="48" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">attacker: DAD</text><line x1="230" y1="43" x2="480" y2="43" stroke="hsl(217 32% 30%)"/><polygon points="486,43 476,38 476,48" fill="hsl(217 32% 30%)"/><line x1="480" y1="60" x2="230" y2="60" stroke="hsl(142 76% 36%)"/><polygon points="236,60 226,55 226,65" fill="hsl(142 76% 36%)"/><rect x="30" y="100" width="660" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="128" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">controls: encrypt | hash | replicate | sign</text></svg>`,
          },
          recall: `CIA is the defender's goal (encrypt, hash, replicate); DAD is the attacker's outcome (disclose, alter, deny). Non-repudiation comes only from digital signatures, and NIST CSF functions run Identify, Protect, Detect, Respond, Recover.`,
          quiz: [
            {
              q: `Ransomware encrypts a department file share and a note demands payment. Which elements of the CIA triad are MOST directly affected?`,
              o: [
                "Confidentiality and integrity, because files were read and modified",
                "Availability primarily, with confidentiality at risk if data was exfiltrated first",
                "Integrity only, because the files were altered by encryption",
                "Availability only, because ransomware never involves data theft",
              ],
              a: 1,
              why: `Ransomware denies access to data, hitting availability; modern campaigns usually exfiltrate first, putting confidentiality at risk too.`,
              d: {
                0: `The stem never shows files being read or modified before the note; assuming exfiltration and alteration without timeline evidence is the trap, which is exactly why option B hedges with at-risk rather than confirmed.`,
                2: `Encryption-by-ransomware is not the tampering the integrity element targets; the exam wants the business impact, not the byte-level change a malicious process made.`,
                3: `Never involves data theft is an absolute the exam punishes; double-extortion campaigns exfiltrate first routinely, and the hedged answer survives precisely because of that.`,
              },
            },
            {
              q: "In the artifact's scenario snapshot, a leaked employee PII file maps to which DAD outcome?",
              o: [
                "Denial, because users lost access to the record",
                "Alteration, because the file changed hands",
                "Disclosure, because unauthorized parties accessed confidential data",
                "Destruction, because the original was deleted",
              ],
              a: 2,
              why: `The artifact maps leaked PII to confidentiality under DAD disclosure: data reached parties without the right permit.`,
              d: {
                0: `Denial is the DAD mirror of availability: you losing access to the record is a different event than unauthorized parties reading it.`,
                1: `Changed hands is not alteration. Alteration means content was modified, and the scenario says only that the file leaked.`,
                3: `Destruction is not a DAD member; the triad is disclosure, alteration and denial, and inventing a fourth member is the giveaway.`,
              },
            },
            {
              q: `A manager wants proof that a supplier cannot deny sending a purchase order. Which capability satisfies this?`,
              o: [
                "AES-256 encryption of the message body",
                "A digital signature created with the sender's private key and verified with the public key",
                "A SHA-256 checksum published on the supplier's website",
                "Transport encryption using TLS 1.3",
              ],
              a: 1,
              why: `Only a private-key signature gives non-repudiation; encryption protects confidentiality and a bare checksum proves integrity but not origin.`,
              d: {
                0: `AES protects confidentiality; anyone holding the key, including the supplier, could have produced the ciphertext, so it proves nothing about origin.`,
                2: `A published checksum proves the file matches the hash, but anyone can compute a hash; it binds content, not signer.`,
                3: `TLS authenticates the transport session and evaporates when the connection closes; it leaves no artifact the supplier cannot later deny.`,
              },
            },
            {
              q: `An encrypted laptop is stolen from a salesperson's car. The drive was encrypted with a key sealed in the laptop's TPM, and the data last replicated to the cloud six hours earlier. Beyond confidentiality, which distinction from the earlier foundations material settles the availability question?`,
              o: [
                "Availability was fully protected because cloud replication existed",
                `Availability was partially protected: the six-hour-old replica bounds the loss but the laptop's current state was gone, so recovery-objective thinking, not encryption, answers the question`,
                "Integrity was protected because encryption detects tampering",
                "Availability is irrelevant whenever encryption is present",
              ],
              a: 1,
              why: `Encryption answers confidentiality only. Whether availability survived depends on the recoverable copy and its age: the replica caps the loss the way a recovery point objective does, while encryption says nothing about freshness. The Parkerian point underneath: possession of the device was lost even though confidentiality held.`,
              d: {
                0: `Replication existing is not the same as replication being current; a six-hour-old copy still loses everything written since, so full protection is the overclaim.`,
                2: `Encryption with an authenticated mode can detect tampering, but the scenario never suggests alteration, and theft exercises possession and confidentiality, not integrity.`,
                3: `Availability is never dismissed by encryption; a stolen encrypted laptop is precisely an availability event for its user, which is why the recovery objective answers it.`,
              },
            },
          ],
          puzzle: {
            q: `During an incident debrief the CISO claims the ransomware attack only hit availability, because files were merely encrypted. The forensic lead disagrees and points to one line in the incident timeline that proves a second triad element was touched hours before encryption. Which line, and which element?`,
            hint: `Modern ransomware rarely encrypts what it has not first read. Look for movement of data, not change of data.`,
            answer: `The timeline shows 4.7 GB of egress to an unknown host hours before encryption began: exfiltration, which is disclosure of confidentiality. Encryption then struck availability. The lesson the exam rewards: ransomware is availability primarily and confidentiality secondarily, and the quiet second element hides in the egress numbers.`,
          },
          analogy: {
            model: `The CIA triad is a museum's protection plan: confidentiality is who holds a vault key, integrity is the wax seal proving nothing was swapped overnight, and availability is the doors being open during posted hours.`,
            breaks: `A museum can close the vault and still be a museum; a business cannot, which is why availability controls like backups and redundancy sit inside the triad rather than beside it. And unlike a wax seal, an integrity check must itself be verified by someone trusted, or a forged seal plus a forged verifier passes both.`,
          },
          practice: {
            worked: `Take the alert: file server unreachable, ransom note on the desktop, 4 GB sent to an unknown IP the day before. Interrogate it: data unreachable now, so availability is hit (denial). Bytes sent out yesterday, so confidentiality is hit (disclosure). Nothing indicates contents were changed, so integrity is untouched. Verdict: availability primary, confidentiality secondary. Narrate the same three questions for every triad scenario.`,
            step2: `Now: an intern edits the price column in the reporting database, but the nightly hash comparison passes. Which element failed, and why did the control miss it?`,
            step2sol: `Integrity: unauthorized alteration happened. The control missed it because the hash baseline was recomputed after the edit committed through a legitimate write path, or the comparison ran before the change landed. The signal: a passing integrity check is only as good as its baseline and timing, which is why the exam pairs hashes with digital signatures when origin matters.`,
            step3: `Half done: the same server now also sits down for two hours while users wait, and the SOC had been watching egress flows all week. Assign each of the three events (egress, price edit, outage) to one of the five NIST CSF functions and justify the two hardest calls.`,
            step3sol: `Egress caught by monitoring is Detect; the outage restoration is Recover; blocking the encryption attempt would have been Protect. The hard calls: the price edit is Identify if surfaced during a risk review, Respond if handled as a live incident. CSF mapping follows what the people were doing at the time, never the artifact type.`,
            blank: `Blank slate: you are handed a one-page incident summary with five timestamped events. Produce a two-column table mapping each event to its primary CIA element and its NIST CSF function, then write one sentence naming the single missing control that would have prevented the most events.`,
          },
          critique: {
            brief: `A junior analyst wrote this incident-classification memo that will be attached to the ticket going to the audit committee. One classification is subtly wrong.`,
            code: `INCIDENT 2026-0447 - INITIAL CLASSIFICATION

Event: attacker modified wire-template records in the
payments database, then demanded payment to review them.

Triad impact:
  integrity       - YES (records altered)
  availability    - YES (records unusable until the
                    demand was met)
  confidentiality - no (nothing was copied out)

Non-repudiation: not applicable, no signatures in scope.
Control verdict: hashing satisfied our integrity duty.`,
            fix: `The wrong verdict is the last line: bare hashing detects change but cannot attribute it, so hashing did not satisfy the integrity duty of proving WHO altered the records or that the change was unauthorized rather than a mistake. The memo's own dismissal of non-repudiation is the clue: origin attribution would have required digital signatures or audit trails. Fix: restate the control verdict as integrity detection via hashing with an acknowledged attribution gap.`,
          },
        },
        {
          id: "sc-gap",
          title: "Gap Analysis & Control Objectives",
          mins: 15,
          tag: "SY0-701 1.3-1.4",
          intro: `<p>Before buying a single control, an organization measures the distance between what a framework requires and what it actually does: that measurement is gap analysis. Controls are then chosen to close the gaps, and a control objective states the result each control must achieve.</p>`,
          explain: `<div class="explain">
<h4>Gap analysis</h4>
<p>Gap analysis is the process that identifies how an organization's security systems deviate from those required or recommended by a framework. It is performed when first adopting a framework or when meeting a new industry or legal compliance requirement, and it may be repeated every few years to satisfy compliance or validate changes. A gap analysis report provides, for each section of the framework, an overall score, a detailed list of missing or poorly configured controls associated with that section, and recommendations for remediation. Because frameworks and regulations are complex, the work often involves third-party consultants even when the internal security team could technically perform it; external feedback alerts the team to oversights and to new trends in best practice.</p>
<h4>Controls and how they are measured</h4>
<p>Controls are tactics or strategies that proactively minimize risk by reducing or eliminating a vulnerability, the likelihood that a threat actor exploits that vulnerability, or the impact of an exploit. A countermeasure is simply a control implemented to address one specific threat. Controls are judged on four measures: functionality, meaning what the control does; effectiveness, meaning how consistently, reliably and timely it works; assurance, meaning the measured confidence that intended controls are actually effective in application; and cost-benefit, comparing what the control costs against the loss it prevents.</p>
<h4>Control objectives and defense in depth</h4>
<p>A control objective is a statement of the desired result that implementing a control or set of controls should achieve, for example that all remote access is authenticated and encrypted. Defense in depth is the design and implementation of multiple overlapping layers of diverse controls; the layers should stay independent so that failing controls do not trigger a cascading failure across the whole stack. A single firewall is a control; a firewall plus segmentation plus endpoint protection plus monitoring is defense in depth.</p>
<h4>Baselines and fine-tuning</h4>
<p>Security control baselines express the minimum standards for a given environment, and four terms describe how a baseline is adjusted. Scoping eliminates baseline recommendations that are not applicable to the organization, for example dropping wireless controls where no wireless exists. Tailoring customizes the remaining recommendations to align with organizational objectives. Compensating substitutes a recommended baseline control with a different control that affords the same or better protection, such as isolating an unpatchable legacy system instead of patching it. Supplementing adds controls beyond the baseline where risk demands more. Exam questions pair these four verbs with scenarios about adapting published benchmarks.</p>
</div>`,
          simple: {
            title: "From framework to tuned controls",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">framework</text><rect x="230" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="305" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">gap analysis</text><rect x="430" y="46" width="130" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="495" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">baseline</text><rect x="610" y="46" width="90" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="655" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">tuned</text></svg>`,
          },
          artifact: {
            caption: "Gap Analysis.txt — reference artifact excerpt",
            type: "policy",
            body: `GAP ANALYSIS (course reference artifact, excerpt)

"Gap analysis is a process that identifies how an organization's security
systems deviate from those required or recommended by a framework. This
will be performed when first adopting a framework or when meeting a new
industry or legal compliance requirement."

"For each section of the framework, a gap analysis report will provide
an overall score, a detailed list of missing or poorly configured controls
associated with that section, and recommendations for remediation."

"...a gap analysis is likely to involve third-party consultants... Advice
and feedback from an external party can alert the internal security team
to oversights and to new trends and changes in best practice."`,
            notes: `<p><span class="an">Read</span>The artifact gives the exact exam-ready definition and the three report components: an overall score per framework section, a list of missing or misconfigured controls, and remediation recommendations. It also explains why external consultants are typical: complexity plus a fresh pair of eyes.</p>`,
          },
          recall: `Gap analysis scores your systems against a framework and lists missing or poorly configured controls with remediation advice. Controls are measured by functionality, effectiveness, assurance and cost-benefit; scoping, tailoring, compensating and supplementing adapt a baseline.`,
          quiz: [
            {
              q: `An organization adopts ISO 27001 for the first time and hires a consultant to compare current controls against the standard, producing a scored report with remediation advice. What is this process called?`,
              o: [
                "A quantitative risk assessment producing SLE and ALE figures",
                "A business impact analysis identifying mission essential functions",
                "A gap analysis against the adopted framework",
                "A penetration test with an attestation report",
              ],
              a: 2,
              why: `Scoring systems against a framework section by section and recommending remediation is exactly a gap analysis, per the artifact.`,
              d: {
                0: `SLE and ALE figures quantify expected loss in dollars; they never compare your systems to a framework section by section.`,
                1: `A BIA identifies mission-essential functions and downtime tolerance; it does not score controls against a standard.`,
                3: `A penetration test proves an attacker can compromise you and produces exploits and evidence, not per-section framework scores.`,
              },
            },
            {
              q: `A baseline requires full-disk encryption, but a legacy POS terminal cannot support it. The team instead physically isolates the terminal on a restricted VLAN. Which fine-tuning term applies?`,
              o: [
                "Scoping, because the control was removed from the baseline",
                "Supplementing, because an extra control was added",
                "Tailoring, because the objective was rewritten",
                "Compensating, because a different control provides equivalent protection",
              ],
              a: 3,
              why: `Compensating controls substitute a different methodology or technology that affords the same or better protection when the baseline control cannot be applied.`,
              d: {
                0: `Scoping eliminates recommendations that are not applicable to the organization at all; encryption is clearly applicable to POS cardholder data, just technically unachievable, which is the compensating trigger.`,
                1: `Supplementing adds controls beyond the baseline; here the baseline control itself was substituted, not augmented.`,
                2: `Tailoring customizes how an achievable control is implemented; it never substitutes a different technology for an impossible one.`,
              },
            },
            {
              q: "Which statement best describes a control objective?",
              o: [
                "The minimum standards for controls in a given environment",
                "A statement of the desired result a control or set of controls should achieve",
                "The measured confidence that controls work as intended",
                "The list of missing controls found during an assessment",
              ],
              a: 1,
              why: `A control objective expresses the target outcome, such as all remote access being authenticated; baselines, assurance and gap findings are different concepts.`,
              d: {
                0: `Minimum standards for a given environment describe the baseline, not the objective statement.`,
                2: `Measured confidence that controls work as intended is assurance, one of the four control measures.`,
                3: `The list of missing controls is the gap finding; the objective is the target state those findings should reach.`,
              },
            },
            {
              q: `A gap analysis lists forty missing controls. Leadership funds twelve this year, picked by which gap scared us most. Which artifact from the earlier risk-management material would make the same selection defensible, and what must it contain for the choice to survive an audit?`,
              o: [
                "A penetration test report, because exploited gaps outrank theoretical ones",
                `A risk register with likelihood, impact, owner and treatment recorded per gap, so selection follows measured risk rather than fear`,
                "A CVSS severity list, because higher scores fund first",
                "A SOC 2 Type 2 report evidencing which controls already work",
              ],
              a: 1,
              why: `Choosing treatments from a scored, owned risk register is the risk-based prioritization the earlier material built; an audit survives on documented likelihood, impact and owner per decision, not on ordering by exploit drama or by CVSS alone.`,
              d: {
                0: `A penetration test proves exploitability for a handful of items and records none of the likelihood, impact and ownership that make funding decisions auditable across forty gaps.`,
                2: `CVSS scores a vulnerability's severity in isolation; the earlier material's core lesson was that severity is not risk, so a critical on an isolated host can rank below a medium on the internet edge.`,
                3: `A SOC 2 report is a third-party attestation about controls that exist; it cannot rank or prioritize the controls that do not.`,
              },
            },
          ],
          puzzle: {
            q: `A consultant's gap-analysis report scores the organization 92 out of 100 against the framework, yet the same week it suffers the exact breach a listed missing control was supposed to stop. The auditor is untroubled. What does the 92 actually measure, and what did nobody do with the remediation list?`,
            hint: `A gap analysis is a photograph of deviation, not a guarantee. Scores describe; remediation lists await owners.`,
            answer: `The 92 measures deviation from the framework at a point in time and says nothing about whether the listed missing controls were ever closed. Nobody assigned owners and dates to the remediation recommendations, so a documented gap stayed an open gap. The report did its job; the follow-up process is what failed.`,
          },
          analogy: {
            model: `A gap analysis is a pre-purchase home inspection: the inspector walks every room, scores the property against the checklist, and hands you a defect list that runs from cracked foundation to dripping faucet.`,
            breaks: `The inspection report does not fix the foundation, and paying for the report is not the same as scheduling the repair. Worse, houses do not rot on the inspector's schedule: a clean score from three years ago says little about today, which is why the guide stresses repeating the analysis when frameworks or legal obligations change.`,
          },
          practice: {
            worked: `Classify this artifact line: gap report, ISO 27001 A.9 scores 70, finding no access reviews performed, recommendation quarterly reviews signed by data owners. Reason it out: the finding names a control that does not exist, so it is a gap; the recommendation is a control objective in embryo; the owner of closing it is the internal domain manager, never the consultant. Every gap line must become owner plus action plus date or it is decoration.`,
            step2: `Now: the baseline requires quarterly access reviews, and the organization performs them annually because quarterly would cost two full-time staff. Which baseline fine-tuning verb applies, and which two does it get confused with?`,
            step2sol: `Tailoring: customizing the remaining applicable recommendations to organizational reality, backed by a documented risk decision. It is not scoping, because nothing was ruled inapplicable, and not compensating, because annual reviews are the same control less often rather than a different methodology with equivalent protection.`,
            step3: `Half done: an unpatchable legacy OT controller cannot meet the baseline requirement of a vendor-supported patched OS. You know the verb is compensating. Finish the entry: state what is substituted and the two questions an auditor asks before accepting it.`,
            step3sol: `Entry: baseline control of a supported patched OS is unachievable, so the controller is isolated in its own zone with allow-list-only conduit monitoring and firmware change control. The auditor asks: does the substitute reduce the same risk to an acceptable level, and is it documented as compensating with justification, owner and review date? Miss either and it is a wish, not a control.`,
            blank: `Blank slate: given a twelve-line gap report excerpt and the baseline document, produce a remediation tracker. For each finding record the gap, the applicable verb (scoping, tailoring, compensating, supplementing, or direct implementation), the owner role, and the one piece of evidence that proves closure.`,
          },
          critique: {
            brief: `A project manager logged this response to a gap finding. It passes a skim and fails an audit, because one field quietly misuses a framework term.`,
            code: `FINDING (gap analysis, ISO 27001 A.12.4)
Current:  no centralized log review performed
Baseline: log review at least weekly

Treatment: SCOPE - log review removed from our
baseline because we are a small organization
Owner:     external consultant (per engagement)
Review:    next gap analysis in 3 years`,
            fix: `The misused term is scoping: scoping removes recommendations that are not applicable at all, like wireless controls where no wireless exists. Being small makes review harder, not inapplicable, so this is a tailoring decision that needs a documented risk justification, or a compensating automation. Two more findings hide in plain sight: the external consultant owns the report, not the remediation, so the owner must be an internal accountable role, and a three-year review window for an accepted deviation is an unowned risk wearing a framework label.`,
          },
        },
        {
          id: "sc-controls",
          title: "Control Categories & Functional Types",
          mins: 17,
          tag: "SY0-701 1.5-1.6",
          intro: `<p>Every control on the exam has two labels: a category describing how it is implemented and a functional type describing when it acts. Scenario questions give you a control such as a fence, a log review or a backup and expect both labels instantly.</p>`,
          explain: `<div class="explain">
<h4>Three control categories</h4>
<p>A security control is anything designed to give a system or asset the properties of CIA plus non-repudiation. Categories describe how the control is implemented. Technical controls, also called logical controls, are implemented as systems: firewalls, anti-malware and operating system access control. Operational controls are implemented primarily by people rather than systems, such as security guards and training programs. Managerial controls give oversight of the information system, for example risk identification processes and security policies. A guard badge check is operational, the badge reader hardware is technical, and the written access policy that requires both is managerial.</p>
<h4>Six functional types</h4>
<p>Functional types describe when and how a control acts. Preventive controls eliminate or reduce the likelihood that an attack can succeed, for example ACLs and anti-malware; directives and standard operating procedures are the administrative versions of preventive controls. Detective controls may not stop access but will identify and record attempted or successful intrusions, for example logs and audits. Corrective controls act after an event to eliminate or reduce its impact, such as backups and patch management. Deterrent controls psychologically discourage an attacker from trying, like warning signs citing legal penalties. Compensating controls substitute for a principal control required by a standard, delivering the same or better protection through a different methodology or technology. Physical controls such as alarms, security cameras and guards deter or detect physical access to premises and hardware.</p>
<h4>Labeling controls in scenarios</h4>
<p>The exam gives a control and expects both labels. A firewall is technical and preventive. A SIEM alert is technical and detective. Restoring from backup is operational or technical and corrective. A sign warning of prosecution is physical and deterrent. A video camera is physical and detective, though its visible presence also deters. Mantraps and fences are physical and preventive. Change-management approval is managerial and preventive, while an audit is managerial and detective. When two answers both look right, prefer the function the scenario emphasizes: a camera that merely records is detective; a camera paired with visible signage is chiefly deterrent.</p>
<h4>Cascading layers</h4>
<p>Defense in depth stacks categories and functions so one failure is covered by the next layer: a blocked packet never reaches the host, an allowed attack is logged, a logged intrusion is corrected from backup, and the visible security stack deters the next attempt. Exam questions test whether you can order these responses, and the compensating type appears whenever an audited requirement cannot be met as written.</p>
</div>`,
          simple: {
            title: "Control labels",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="300" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">category: technical | operational</text><rect x="380" y="20" width="300" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="530" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">managerial</text><rect x="40" y="80" width="640" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">function: prevent | detect | correct | deter | compensate</text></svg>`,
          },
          artifact: {
            caption: "Control-type classification matrix",
            type: "table",
            body: `CONTROL                    CATEGORY     FUNCTION
-------------------------- ------------ -----------
Firewall ACL               technical    preventive
Anti-malware               technical    preventive
SIEM alert on 3 logons     technical    detective
Backup restore             technical    corrective
Security guard             operational  deterrent/detective
Awareness training         operational  preventive
Risk policy document       managerial   directive
Internal audit             managerial   detective
Warning sign (penalties)   physical     deterrent
Mantrap at data center     physical     preventive

DRILL: label before you look.
badge reader  -> technical
CCTV feed     -> physical, detective
patch tuesday -> corrective (post-event impact reduction)`,
            notes: `<p><span class="an">Read</span>Every row carries both labels, which is exactly what the exam demands. Note the guard is deterrent when seen and detective when verifying identity, and patching counts as corrective because it reduces the impact of an intrusion that already happened.</p>`,
          },
          diagram: {
            title: "Defense in depth: one attack, six controls",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="77" width="120" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="80" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">attack</text><rect x="170" y="77" width="110" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="225" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">firewall</text><rect x="310" y="77" width="110" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="365" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IPS alert</text><rect x="450" y="77" width="110" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="505" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">patch/fix</text><rect x="590" y="77" width="110" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="645" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">backup</text><line x1="140" y1="100" x2="164" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="170,100 160,95 160,105" fill="hsl(217 32% 30%)"/><line x1="280" y1="100" x2="304" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="310,100 300,95 300,105" fill="hsl(217 32% 30%)"/><line x1="420" y1="100" x2="444" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="450,100 440,95 440,105" fill="hsl(217 32% 30%)"/><line x1="560" y1="100" x2="584" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="590,100 580,95 580,105" fill="hsl(217 32% 30%)"/><text x="360" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">preventive then detective</text><text x="360" y="170" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">then corrective, layered and independent</text></svg>`,
          },
          recall: `Categories are technical, operational, managerial; functions are preventive, detective, corrective, deterrent, compensating plus physical. A firewall is technical-preventive, a backup is corrective, a warning sign is deterrent, and compensating substitutes an unachievable baseline control.`,
          quiz: [
            {
              q: `A company cannot patch an unsupported legacy application, so it isolates the system on a segmented network with restricted access. Which type of control is the isolation?`,
              o: [
                "Directive, because a standard operating procedure mandates it",
                "Compensating, because it substitutes equivalent protection for an unachievable control",
                "Corrective, because it repairs the vulnerability",
                "Deterrent, because it discourages attackers from targeting the system",
              ],
              a: 1,
              why: `Isolation stands in for patching with a different technology while providing the same or better protection: the textbook compensating control.`,
              d: {
                0: `A mandated SOP does make things directive, but the isolation substitutes a different technology for an unachievable control, the defining compensating signature; directive describes orders, not substitutions.`,
                2: `Nothing was repaired and no event had occurred, so corrective does not apply; corrective controls act after an event to reduce impact.`,
                3: `Isolation removes reachability rather than psychologically discouraging attackers; deterrence is the domain of signage and visible security.`,
              },
            },
            {
              q: "In the artifact's matrix, what labels apply to a risk policy document?",
              o: [
                "Technical and preventive",
                "Managerial and directive",
                "Operational and detective",
                "Physical and deterrent",
              ],
              a: 1,
              why: `The artifact classifies a policy as managerial in category and directive in function, the administrative form of prevention.`,
              d: {
                0: `Technical means implemented as systems; a policy document is managerial oversight, which is the entire point of that category.`,
                2: `Operational controls are implemented primarily by people performing security work, not by documents that direct it.`,
                3: `Physical controls deter or detect physical access to premises; a policy governs behavior at every layer and is managerial.`,
              },
            },
            {
              q: "Which pair correctly matches category and functional type?",
              o: [
                "Security guard: technical, corrective",
                "SIEM alert on repeated logon failures: technical, detective",
                "Awareness training: managerial, compensating",
                "Backup restore: operational, preventive",
              ],
              a: 1,
              why: `A SIEM is a system, making it technical, and alerting on intrusion evidence is detective; the other pairs mislabel category or function.`,
              d: {
                0: `A guard is a person performing security work, which is operational, not a system; and guards deter or detect, they do not correct events.`,
                2: `Training is operational in category and preventive in function, building the human layer before attack; nothing was substituted for an unachievable requirement, so compensating is wrong.`,
                3: `A backup restore acts after the event to reduce impact, which is corrective; calling it preventive misreads when the control acts.`,
              },
            },
            {
              q: `An auditor accepts a company's VLAN segmentation of cardholder systems as technical-preventive, then reads one rule on the segment boundary: permit ip guest-vlan to corporate, any any. Which fact from the earlier segmentation material makes the classification fail at that boundary, and what is the minimal fix?`,
              o: [
                "Segmentation is operational rather than technical, so the category itself is wrong",
                `A single unscoped any-any permit from an untrusted VLAN into the protected segment defeats the preventive function at that boundary; scope the ACL to required hosts and required ports only`,
                "The fix is moving the rule to a stateful firewall, which changes the control category",
                "VLANs cannot carry ACLs, so the design is invalid from the start",
              ],
              a: 1,
              why: `A control's function is judged by what the deployed configuration actually does: one unscoped permit reopens the boundary the segmentation exists to close. The earlier networking fix is scoping the rule to required destinations and ports; swapping appliance classes leaves the any-any permit in place.`,
              d: {
                0: `VLANs and ACLs are implemented by systems, which is technical by definition; who operates them never changes the category.`,
                2: `A stateful firewall is still technical-preventive; the flaw is the rule's scope, not the appliance class, and swapping devices leaves the any-any permit open.`,
                3: `VLAN ACLs are standard practice on segment boundaries; the configuration error, not the technology, is what the auditor flagged.`,
              },
            },
          ],
          puzzle: {
            q: `A datacenter installs a mantrap marketed as preventing tailgating. After three months its sensors have recorded every entry attempt, incidents dropped 80 percent, and the remaining 20 percent were caught by the weekly review of mantrap logs, which is what the auditor praised. Which two functional types are actually in play, and which one did the marketing ignore?`,
            hint: `A control can act before the event and also record it. Ask what stopped the 80 percent and what caught the 20 percent.`,
            answer: `The mantrap is physical-preventive for the entries it blocks and physical-detective through its sensors and the log review that catches what slipped through. Marketing sold prevention; the auditor valued detection, because a preventive control that fails silently is worse than a detective control that never does.`,
          },
          analogy: {
            model: `Control labels are kitchen safety. The category is who or what acts: a machine guard is technical, the chef's habit of turning pan handles inward is operational, the written kitchen rules are managerial. The function is when it acts: the guard prevents, the smoke detector detects, the fire extinguisher corrects, the health-inspection rating in the window deters.`,
            breaks: `In a kitchen the roles stay in their lanes; on the exam one artifact wears several function labels at once, since a camera both detects and deters and training both prevents and directs. The category axis blurs too: the guard is operational but the badge reader he operates is technical, so a single doorway hosts two categories on two different objects.`,
          },
          practice: {
            worked: `Label this control: quarterly access recertification signed by data owners. Kind: it is a recurring governance process performed by people following policy, so managerial. Function: it runs on a schedule to find and remove stale access before exploitation, so preventive with a detective side effect. Full label: managerial, preventive. Narrate the two-axis interrogation: category asks implemented by whom or what, function asks when it acts.`,
            step2: `Now the kind axis is given as technical. Place the function: a firewall sends the SOC a daily summary of blocked connection attempts.`,
            step2sol: `Detective. The blocks themselves were preventive at packet time, but the artifact under review is the summary, and reviewing evidence of attempted intrusion is identification and recording, the detective definition. The trap is inheriting preventive from the firewall's other job.`,
            step3: `Half done: an unpatchable file-transfer server cannot host the mandated EDR agent, so the team moves it to an isolated VLAN with allow-list egress and a weekly log review. You know the VLAN isolation is compensating. Complete the labels for the other two controls and state which one supplies the compensating evidence.`,
            step3sol: `Allow-list egress is technical-preventive, serving as the compensating substitute for the unavailable EDR. The weekly log review is technical-operational detective, and it is the evidence that the compensating control actually works. An auditor accepts the pair only because the review demonstrates effectiveness; a compensating control without monitoring evidence is asserted, not proven.`,
            blank: `Blank slate: take the ten-control audit matrix in the artifact. Produce the category-by-function grid for all ten, then write one paragraph disputing the classification of the single most commonly mislabeled control, naming the assumption that produces the wrong label and the signal that corrects it.`,
          },
          critique: {
            brief: `This risk-register entry classifies a new control. It reads plausibly and gets one label wrong in a way auditors always catch.`,
            code: `CONTROL:       CCTV camera over server room entrance
Category:      technical (it runs on the network)
Function:      preventive (it stops break-ins)
Justification: after installation, break-ins
               dropped to zero
Owner:         facilities`,
            fix: `Two labels misapplied. Category: a camera is a physical control, deterring or detecting physical access to premises; running on the network does not make it technical, because that axis means implemented as a logical system. Function: cameras record, they do not stop entry, so the function is detective with a deterrent side effect, and the post-hoc drop in break-ins cannot convert detection into prevention. Fix: physical-detective with deterrent secondary; if prevention is the goal, the mantrap or the lock is the control that carries that label.`,
          },
        },
        {
          id: "sc-roles",
          title: "Security Roles & Responsibilities",
          mins: 13,
          tag: "SY0-701 1.7",
          intro: `<p>Scenario questions name a role, from CISO to SOC analyst to incident response team, and ask what that role owns. Security responsibility is layered: policy at the top, operations in the middle, and a named team as the single point of contact for incidents.</p>`,
          explain: `<div class="explain">
<h4>Ownership and oversight</h4>
<p>Overall internal responsibility for security may be allocated to a dedicated department run by a director of security, a chief security officer or a chief information security officer. The CISO owns the security program and answers for its success or failure. Below that level, managers may hold responsibility for a domain such as building control, ICT or accounting, meaning security accountability is distributed to the people who own each business function. A security policy is the formalized statement defining how security will be implemented and can contain multiple individual policies; it is the managerial artifact that gives every role below it authority.</p>
<h4>Core duties of the security function</h4>
<p>The guide's duty list is a reliable checklist for scenario questions about what security staff do: participate in risk assessments; source, install and configure security devices and software; set up and maintain documented access control; monitor audit logs and review user privileges; manage security-related incident response and reporting; create and test business continuity and disaster recovery plans; and participate in security training and education programs. Security professionals must be competent across disciplines from network design to application design and procurement, which is why exam questions treat the role as broad rather than specialist.</p>
<h4>SOC, DevSecOps and shift-left</h4>
<p>A Security Operations Center is a location where security professionals monitor and protect critical information assets across business functions such as finance, operations and marketing; SOCs are typically employed by larger organizations such as government agencies and healthcare companies. DevSecOps extends DevOps, the cultural shift that encourages collaboration between developers and system administrators, to include security specialists, reflecting the principle that security is a primary consideration at every stage of software development, known as shift left. When a scenario says security testing moved into the sprint rather than after release, the answer is DevSecOps or shift-left culture, not a new tool.</p>
<h4>The incident response team</h4>
<p>Incident response is assigned to a dedicated cyber incident response team, computer security incident response team or computer emergency response team, CIRT, CSIRT or CERT respectively; the names are interchangeable on the exam. The team acts as the single point of contact for the notification of security incidents. Expect scenarios where an organization must decide who receives the first report of a breach: the CIRT or CSIRT is the recipient, and later questions layer on communication obligations to legal, HR and marketing during major incidents. Exam questions also test the boundary between roles: the SOC watches and alerts, the CIRT coordinates response, and the CISO answers for the whole program, so match the action in the scenario to the role that owns it rather than to the first plausible title.</p>
</div>`,
          simple: {
            title: "Who owns what",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CISO: program</text><rect x="270" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SOC: monitor</text><rect x="500" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="590" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CIRT: respond</text><rect x="40" y="80" width="640" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">policy + training + risk assessments</text></svg>`,
          },
          artifact: {
            caption: "Duty roster: security function responsibilities",
            type: "table",
            body: `ROLE / FUNCTION              OWNS
---------------------------- ----------------------------------------------
CISO / CSO / director        security program, policy, overall accountability
Domain managers              security within building/ICT/accounting scope
SOC analysts                 monitor critical assets across business units
DevSecOps engineers          security embedded in every dev stage (shift left)
CIRT / CSIRT / CERT          single point of contact for incident notification
All staff                    training participation, policy compliance

FIRST-REPORT ROUTING
breach detected -> CIRT/CSIRT inbox (single point of contact)
major incident  -> + legal, HR, marketing inputs`,
            notes: `<p><span class="an">Read</span>The routing block shows the exam pattern: first notification goes to the CIRT or CSIRT as the single point of contact, and only major incidents pull in legal, HR and marketing. Note the three interchangeable team names.</p>`,
          },
          recall: `CISO owns the program, managers own their domains, the SOC monitors assets, and the CIRT/CSIRT/CERT is the single point of contact for incident notification. DevSecOps shifts security left into every development stage.`,
          quiz: [
            {
              q: `A mid-size company wants one designated recipient for all security incident reports, regardless of severity. Which structure fulfills this?`,
              o: [
                "A security operations center staffed around the clock",
                "A dedicated CIRT or CSIRT acting as single point of contact",
                "A change advisory board with security representation",
                "An annual third-party gap analysis engagement",
              ],
              a: 1,
              why: `The guide defines the CIRT/CSIRT/CERT as the single point-of-contact for the notification of security incidents; a SOC monitors but is not the notification funnel.`,
              d: {
                0: `A SOC watches and alerts but is not the notification funnel; staffing it around the clock does not create the designated recipient the scenario asks for.`,
                2: "A change advisory board reviews changes; it carries no incident-notification duty at all.",
                3: `A gap analysis is an assessment against a framework, not a contact structure for incoming incident reports.`,
              },
            },
            {
              q: `In the artifact's first-report routing block, which functions join the response during a MAJOR incident?`,
              o: [
                "Procurement and facilities management",
                "Legal, HR and marketing inputs",
                "External penetration testers only",
                "No additional functions join the CIRT",
              ],
              a: 1,
              why: `The artifact lists legal, HR and marketing as the added inputs for major incidents, matching the guide's cross-functional escalation guidance.`,
              d: {
                0: `Procurement and facilities handle logistics; the artifact names legal, HR and marketing as the major-incident escalation set.`,
                2: `External testers support exercises and assessments; they are not standing members of the major-incident escalation.`,
                3: `The artifact lists exactly three additional functions for major incidents, so none contradicts the escalation model outright.`,
              },
            },
            {
              q: `A development organization adopts a culture where security specialists join the development and operations collaboration and testing happens inside each sprint. Which term describes this?`,
              o: [
                "Waterfall governance with stage-gate reviews",
                "DevSecOps implementing the shift-left principle",
                "ITIL configuration management",
                "Zero trust segmentation of build servers",
              ],
              a: 1,
              why: `DevSecOps extends DevOps to security specialists, embedding security at every development stage, which the guide calls shift left.`,
              d: {
                0: `Waterfall stage-gate review is the opposite of embedding security continuously inside sprints.`,
                2: `ITIL configuration management tracks configuration items; it says nothing about where security testing happens in the lifecycle.`,
                3: `Zero trust segmentation is a network architecture principle, unrelated to the culture of joining development.`,
              },
            },
            {
              q: `Three hours after a confirmed intrusion, the CISO orders the compromised laptop wiped and reissued so the salesperson stays productive. Which principle from the earlier forensics material did the order violate, and what should have happened first?`,
              o: [
                "Least functionality, because the laptop ran too many services",
                `Order of volatility plus chain of custody: RAM and live state were destroyed and no custody record exists, so at minimum a memory capture should have preceded reimaging`,
                "Due care, because the CISO personally must image every device",
                "Data minimization, because too much data was retained on the laptop",
              ],
              a: 1,
              why: `Forensic acquisition runs most-volatile-first and every step is documented for custody; reimaging destroys RAM, connection state and registry artifacts in one act. The productivity concern is solved by issuing replacement hardware, not by destroying evidence.`,
              d: {
                0: `Least functionality is a hardening principle governing what runs on a system; it says nothing about preserving evidence before a rebuild.`,
                2: `Due care is the accountability standard, not a hands-on imaging duty assigned to one executive; the violation here is procedural, not personal.`,
                3: `Data minimization limits what is collected in the first place; the laptop's problem is evidence destroyed, not data over-collected.`,
              },
            },
          ],
          puzzle: {
            q: `At 2 a.m. a malware alert fires. The SOC tier-1 analyst emails the CISO, the helpdesk and marketing's on-call person. Two hours later, nothing has happened. Which single role in the duty roster should have received the first report, and what did the sender confuse it with?`,
            hint: `One function is the notification funnel; another is the watching function. The roster names both.`,
            answer: `The CIRT or CSIRT is the single point of contact for incident notification and should have received the first report. The sender confused the SOC, which monitors and raises alerts, with the response team that coordinates and receives notifications, and pulled marketing hours too early, since legal, HR and marketing join only for major incidents.`,
          },
          analogy: {
            model: `A security organization mirrors a hospital: the CISO is the chief of medicine accountable for outcomes, domain managers are department heads, the SOC is the monitoring ward where screens watch vitals, and the CIRT is the trauma team that receives every emergency call.`,
            breaks: `A trauma team treats whoever arrives; a CIRT only coordinates and must be fed by the SOC's monitoring, so the watching and responding functions stay distinct on the exam. And unlike medicine, accountability is contractual: the CISO answers for the program's failure even when a specific team missed the alert.`,
          },
          practice: {
            worked: `Route this report: an analyst suspects data exfiltration from the finance file share. It is a suspected incident, so it goes to the CIRT or CSIRT as the single point of contact; the SOC that raised the alert stays on monitoring, and the CISO is informed per the severity policy rather than asked to triage. Narrate the pattern: match the action, whether triage, watching or governing, to the role that owns it.`,
            step2: `Now the incident is confirmed and major: personal data of forty thousand customers. Which three functions join the response, and whose input is attached to a regulatory clock?`,
            step2sol: `Legal, for compliance review and breach-notification duties; HR, for employment matters if insiders are involved; and marketing or PR, for public communications. The regulatory clock, such as GDPR's 72 hours, belongs to legal, and no public statement precedes its review of what may be said.`,
            step3: `Half done: a development organization wants security testing inside every sprint. You know the culture term is DevSecOps with shift-left. Finish the routing: who owns the resulting secure-coding standard, who owns enforcing it in the pipeline, and why does the exam treat these as different roles?`,
            step3sol: `The standard is a policy artifact owned by the security program, the CISO's office, which is managerial. Enforcing it in CI is technical and operational work done by DevSecOps engineers. The exam separates them because an unenforced standard and an unapproved gate are opposite audit findings: writing the rule and running the gate fail differently.`,
            blank: `Blank slate: given the duty roster and eight incoming reports of mixed severity, produce a routing table giving the recipient role per report, the escalation trigger that would change it, and the one report that must bypass the SOC entirely.`,
          },
          critique: {
            brief: `This policy draft assigns incident roles. It will pass a manager's read and fail the auditor's, because one assignment crosses a boundary the exam tests.`,
            code: `POLICY DRAFT - INCIDENT HANDLING ROLES

All security alerts shall be sent to the CISO, who
is the single point of contact for incident
notification. The SOC shall respond to and contain
confirmed incidents. Junior staff shall not contact
the incident response team directly.`,
            fix: `The crossed boundary: the single point of contact for incident notification is the CIRT, CSIRT or CERT, not the CISO, who owns the program and answers for it but cannot be the funnel for every alert. Second swap: the SOC watches and alerts; response and containment belong to the incident response team. Fix: alerts route to the CIRT, the SOC escalates confirmed incidents to it, and the CISO is informed per severity rather than made the recipient.`,
          },
        },
      ],
      challenge: [
        {
          q: `A security architect is asked to state the intended outcome of deploying MFA on all remote access, before any product is chosen. What artifact is this?`,
          o: [
            "A gap analysis report with scored findings",
            "A control objective statement",
            "A compensating control waiver",
            "A quantitative risk register entry",
          ],
          a: 1,
          why: `A control objective is a statement of the desired result that implementing a control or set of controls should achieve.`,
          d: {
            0: `A gap analysis report scores current systems against a framework and lists findings; it is written after deployment and states deviations, not the intended outcome that justified choosing a control in the first place.`,
            2: `A compensating-control waiver documents a substitute for a required control that cannot be met; it presumes a control already chosen, which is one step later than the scenario.`,
            3: `A quantitative risk register entry records likelihood, impact and treatment figures for a risk; the architect was asked for a target outcome, not a loss estimate.`,
          },
        },
        {
          q: `An auditor finds that a required DLP product cannot run on mainframe hosts, so the team deploys strict egress filtering and logging instead, documented as equivalent protection. This is best classified as:`,
          o: [
            "A supplemental technical preventive control",
            "A compensating control with equivalent protection",
            "A directive managerial control",
            "A corrective control applied after an incident",
          ],
          a: 1,
          why: `Substituting a different methodology that affords the same or better protection than the mandated control defines compensating.`,
          d: {
            0: `Supplemental describes controls added BEYOND a baseline where risk demands more; here a required control could not be applied at all, which is the compensating trigger, not an enhancement.`,
            2: `A directive control is an order or standard operating procedure telling people what to do; egress filtering and logging are implemented systems, and nothing was substituted-with-equivalence framing either.`,
            3: `Corrective controls act after an event to reduce impact; nothing had happened yet, so the timing label fails before the substitution argument even starts.`,
          },
        },
        {
          q: `Ransomware denies users access to a database while the attackers also publish samples of the stolen records online. Which DAD outcomes occurred?`,
          o: [
            "Alteration and disclosure only",
            "Denial and disclosure",
            "Disclosure and destruction only",
            "Denial and alteration only",
          ],
          a: 1,
          why: `Locked-out users demonstrate denial of availability; publishing stolen records is disclosure of confidentiality.`,
          d: {
            0: `Alteration means content was tampered with or modified; locked-out users and published records involve no editing of the data, so alteration is the element that never fired.`,
            2: `Destruction is not a DAD triad member; the triad is disclosure, alteration and denial, and pairing it with disclosure invents a category.`,
            3: `Denial is correct for the locked-out users, but alteration fails for the same reason as option A: no modification of contents occurred, only denial and disclosure.`,
          },
        },
        {
          q: `A camera records a server room and a sign next to it warns that trespassers will be prosecuted. Which functional types are in play?`,
          o: [
            "Preventive and corrective",
            "Detective and deterrent",
            "Compensating and directive",
            "Detective and preventive",
          ],
          a: 1,
          why: `The camera records evidence of intrusion, making it detective, and the warning sign psychologically discourages attempts, making it deterrent.`,
          d: {
            0: `Preventive and corrective would require the camera to stop entries and then repair damage; it does neither, it records, and the corrective label has no post-event repair role here at all.`,
            2: `Compensating requires substituting for an unachievable required control, and directive is an order in a document; a camera with a sign is neither substitution nor instruction.`,
            3: `Detective is right for the camera, but preventive claims it stops entry, which it does not; the sign is what does the discouraging, and that function is deterrent.`,
          },
        },
        {
          q: `During framework adoption, an organization scores each ISO 27001 section, lists controls that are missing or poorly configured, and receives remediation recommendations from an external consultant. What was performed?`,
          o: [
            "An internal audit rendering an unqualified opinion",
            "A qualitative risk assessment with a heat map",
            "A gap analysis with third-party involvement",
            "A business impact analysis of critical workflows",
          ],
          a: 2,
          why: `The per-section score, missing-control list and recommendations define gap analysis, and the guide notes external consultants are commonly involved.`,
          d: {
            0: `An unqualified opinion is an audit's clean result; the scenario scored sections and produced recommendations, which is assessment work, not an attestation opinion.`,
            1: `A qualitative risk assessment ranks assets and probabilities on high-medium-low scales; it never scores against an external framework's sections.`,
            3: `A BIA identifies mission-essential functions and downtime tolerance; no framework sections were scored and no MEFs were named.`,
          },
        },
      ],
    },
    {
      id: "threats-vulns",
      title: "Threats, Vulnerabilities & Mitigations",
      code: "TV2",
      skill: `Given an SY0-701 scenario, identify the threat actor type, classify the attack vector, and select the vulnerability management response.`,
      blurb: `Threat actors and motivations, attack surfaces and vectors, vulnerability management, and social engineering.`,
      tags: `threat actors apt hacktivist attack surface vectors zero-day cve cvss patching phishing social engineering`,
      subs: [
        {
          id: "tv-actors",
          title: "Threat Actors & Motivations",
          mins: 17,
          tag: "SY0-701 2.1-2.3",
          intro: `<p>The exam expects you to profile an attacker from scenario clues: funding, sophistication, target selection and motive. Threat, vulnerability and risk have precise definitions, and mixing them up loses easy points.</p>`,
          explain: `<div class="explain">
<h4>Vulnerability, threat, risk</h4>
<p>A vulnerability is a weakness that could be triggered accidentally or exploited intentionally to cause a security breach. A threat is a potential occurrence that can cause harm; threats can exist even when there are no vulnerabilities, but a risk needs an associated threat to exist. Risk is measured by the probability that an event occurs and the impact of that event on the business. Risk assessment identifies security risks through analysis of assets, threats and vulnerabilities including their impacts and likelihood, while threat assessment combines an actor's intention to harm with that actor's capability to carry it out. A shortcut that works on the exam: risks are event-focused, such as the database server going down, while threats are intention-focused, such as a hacker wanting to take it down.</p>
<h4>Actor attributes</h4>
<p>Actors are profiled by location, intent and motivation, and level of sophistication or capability. An external actor has no account or authorized access and must use malware or social engineering to get in; an internal or insider actor has been granted permissions, typically an employee or contractor. Intent describes what the attacker hopes to achieve, while motivation is the reason, driven by greed, curiosity or grievance. Capability is the ability to craft novel exploit techniques and tools. Threats are structured or unstructured: a criminal gang stealing financial data is a structured, targeted threat, while a script kiddie blasting spam is unstructured and opportunistic.</p>
<h4>The actor catalog</h4>
<p>Script kiddies use hacker tools without understanding them or crafting new attacks. Black hats are highly skilled with financial interests; white hats hack with full authorization to find vulnerabilities and test defenses; gray hats employ black hat tactics for white hat objectives. Hacktivists hack for a cause, leaking confidential information or defacing websites, with anonymous collectives as the classic example. State actors and advanced persistent threats possess the ongoing ability to compromise network security and maintain access using a variety of tools and techniques, which is the defining APT behavior: persistence. Criminal syndicates operate across the internet from jurisdictions different from their victims, complicating prosecution. Insider threats include compromised employees, disgruntled former employees, second-streamers, spies or saboteurs, shadow IT and the unintentional user.</p>
<h4>Matching actor to scenario</h4>
<p>Read for funding and patience: long-dwell, quiet exfiltration with custom tools means state actor or APT; defacement with a political message means hacktivist; credential theft for resale means criminal syndicate; an admin account quietly modified after a dismissal letter means disgruntled insider; a rented DDoS tool means script kiddie. Motivation questions answer with greed, curiosity or grievance, not with the attack technique.</p>
</div>`,
          simple: {
            title: "Actor spectrum",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="110" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">script kiddie</text><rect x="230" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="310" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">hacktivist</text><rect x="430" y="46" width="120" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="490" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">syndicate</text><rect x="590" y="46" width="100" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="640" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">APT</text></svg>`,
          },
          artifact: {
            caption: "Threat actor profiling sheet",
            type: "table",
            body: `ACTOR             MOTIVE            CAPABILITY   SIGNATURE BEHAVIOR
----------------- ----------------- ------------ ------------------------------
Script kiddie     curiosity         low          rented tools, noisy scans
Hacktivist        grievance / cause medium       defacement, data dumps
Criminal gang     greed (money)     med-high     ransomware, card fraud
State / APT       strategic         high         custom tools, long dwell time
Insider           varies            sanctioned   valid creds, knowledge of limits

CASE CLUES
quiet exfil over 8 months, zero detections -> APT
webpage replaced with protest banner       -> hacktivist
sales ledger exfiltrated, ransom demand    -> criminal syndicate`,
            notes: `<p><span class="an">Read</span>Profiling runs on motive plus capability plus behavior. The case clues map the two most-tested patterns: long quiet dwell time indicates an APT, and a public protest banner indicates a hacktivist, while ransom demands indicate criminal syndicates.</p>`,
          },
          diagram: {
            title: "Threat, vulnerability, risk",
            svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="30" width="180" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="130" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">threat: intent</text><rect x="270" y="30" width="180" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">vulnerability: weakness</text><rect x="500" y="30" width="180" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="590" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">risk = likelihood x impact</text><line x1="220" y1="55" x2="262" y2="55" stroke="hsl(217 32% 30%)"/><polygon points="270,55 260,50 260,60" fill="hsl(217 32% 30%)"/><line x1="450" y1="55" x2="492" y2="55" stroke="hsl(217 32% 30%)"/><polygon points="500,55 490,50 490,60" fill="hsl(217 32% 30%)"/><text x="360" y="130" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">risk is event-focused; threat is intention-focused</text><text x="360" y="155" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">threat assessment = intent + capability</text></svg>`,
          },
          recall: `Risk = likelihood times impact and is event-focused; threats are intention-focused and need no vulnerability to exist. Profile actors by external or internal status, intent, motivation (greed, curiosity, grievance) and capability; APT means persistence, not a specific tool.`,
          quiz: [
            {
              q: `A nation's intelligence service maintains quiet access to a utility's network for eight months using custom malware, exfiltrating engineering drawings. Which actor profile fits?`,
              o: [
                "Script kiddies running rented DDoS tooling opportunistically",
                "A hacktivist collective defacing the public website",
                "A state actor or APT demonstrating persistence and high capability",
                "A gray hat conducting an unauthorized but well-intentioned audit",
              ],
              a: 2,
              why: `Long dwell time, custom tooling and strategic targets are the APT signature; the guide defines APT by the ongoing ability to compromise and maintain access.`,
              d: {
                0: `Rented tooling and noise are the script-kiddie signature, the opposite of eight quiet months undetected.`,
                1: `Hacktivists want the world to watch; zero detections for eight months is the anti-defacement profile.`,
                3: `Gray hats use black-hat tactics for white-hat objectives like improving security; they do not quietly exfiltrate engineering drawings for eight months.`,
              },
            },
            {
              q: `In the artifact's case clues, a sales ledger exfiltrated alongside a ransom demand profiles as which actor?`,
              o: [
                "Script kiddie seeking curiosity-driven notoriety",
                "Criminal syndicate motivated by greed",
                "State actor pursuing strategic advantage",
                "Disgruntled insider with a grievance",
              ],
              a: 1,
              why: `The artifact pairs data theft with a ransom demand, the greed-driven signature of criminal syndicates.`,
              d: {
                0: `Curiosity-driven notoriety fits script kiddies defacing for fun; a ledger theft paired with a ransom demand is monetized crime.`,
                2: `State actors pursue strategic advantage and avoid ransom notes that draw attention to their access.`,
                3: `A grievance-motivated insider would not pair the theft with a payment demand; monetization is the external-crime signature.`,
              },
            },
            {
              q: "Which statement about threat, vulnerability and risk is correct per the guide?",
              o: [
                "Risks can exist without any associated threat",
                "Threats can exist even when no vulnerability is present",
                "Vulnerabilities are intention-focused while threats are event-focused",
                "Risk equals threat multiplied by vulnerability count",
              ],
              a: 1,
              why: `The guide states threats can exist without vulnerabilities, but a risk needs an associated threat; risk is event-focused and measured by likelihood and impact.`,
              d: {
                0: `The guide states a risk needs an associated threat to exist, so risks without threats inverts the actual rule.`,
                2: `The guide's split is the reverse of this option: threats are intention-focused and vulnerabilities describe the weakness that makes events possible.`,
                3: `Risk is likelihood times impact; threat times vulnerability count is invented arithmetic with no basis in the guide.`,
              },
            },
            {
              q: `Your team maps the APT's observed behaviors, scheduled-task persistence, custom C2 over HTTPS and credential dumping, into structured records shared with an industry consortium. Which pairing from the earlier threat-intelligence material describes the format and the transport, and why do IoCs alone undersell what was shared?`,
              o: [
                `STIX structures the TTP records and TAXII transports them; IoCs are residual artifacts of success, while TTPs describe how the adversary operates and stay useful after infrastructure changes`,
                "CVE catalogs the records and NVD transports them; IoCs simply expire faster",
                "CVSS structures the records and TAXII transports them; IoC sharing is always preferred",
                "STIX transports and TAXII structures; the two are interchangeable",
              ],
              a: 0,
              why: `STIX is the structured representation for threat data including TTPs, TAXII is the transport. Sharing behaviors outlives the specific IPs and domains in an IoC list because infrastructure rotates while tradecraft persists, which is exactly why threat research ships both.`,
              d: {
                1: `CVE catalogs vulnerabilities and NVD scores them; neither moves structured threat data between organizations, and IoC expiry is the reason TTP sharing matters rather than a count against it.`,
                2: `CVSS scores the severity of a vulnerability; it has no record structure for adversary behavior at all.`,
                3: `The pairing is reversed: STIX is the structured representation and TAXII is the transport, and they are not interchangeable.`,
              },
            },
          ],
          puzzle: {
            q: `A bank's SIEM shows night-only logins to a service account, a new scheduled task, data staged to an internal share, then nothing for five weeks, then sixty gigabytes outbound in one hour. The incident commander calls it a smash-and-grab by a criminal gang. Which timeline clue contradicts that actor profile, and which profile fits better?`,
            hint: `Dwell time and patience are actor signatures. Five weeks of quiet staging is not a smash-and-grab.`,
            answer: `The five weeks of silent staging with custom persistence contradicts a smash-and-grab: long dwell time with staged exfiltration is the APT or state-actor signature, or a structured criminal operation, and the loud hour is only the exit. Actor profiles are read from dwell time and capability, not from the volume of the finale.`,
          },
          analogy: {
            model: `Profiling threat actors is guessing who took the picnic cake: a toddler, the script kiddie, leaves crumbs everywhere; a rival family, the hacktivist, leaves a note with a slogan; a professional caterer, the criminal syndicate, takes the cake and sells slices; a state visitor, the APT, photographs the recipe and puts the cake back, for now.`,
            breaks: `Picnic thieves strike once; an APT is defined by ongoing access and may sit in your network for months with no cake missing at all. And motivations overlap in practice, since a syndicate works for greed but may pose as a hacktivist for cover, so profile by capability and behavior first and motive second.`,
          },
          practice: {
            worked: `Profile from the artifact clue: quiet exfiltration over eight months with zero detections. Internal credentials used, so an insider or an external actor with stolen credentials. Intent: exfiltrate engineering drawings. Motivation: strategic value, pointing at state or APT. Capability: eight months undetected is high. Verdict: state actor or APT. Narrate the four-attribute interrogation: internal or external, intent, motivation, capability.`,
            step2: `Now: a homepage is defaced with a political slogan and a two-gigabyte customer dump is posted publicly. Place the actor and name the one attribute that rules out an APT.`,
            step2sol: `Hacktivist: grievance-driven motivation with public display for maximum attention. The ruling-out attribute is persistence; hacktivists want visibility and leave, while an APT maintains quiet ongoing access. A defacement is a fingerprint on the front door, and APTs avoid fingerprints.`,
            step3: `Half done: a disgruntled ex-contractor's disabled account created a new admin account the day after the dismissal letter. You know the actor. Complete the threat-assessment half by stating the intention and capability components, then name the one control that catches this regardless of actor.`,
            step3sol: `Intention: revenge against a specific employer. Capability: insider knowledge of naming conventions and weak offboarding, near-sanctioned access. The catch-all control: account-lifecycle and usage monitoring, because a disabled principal performing privileged actions is an anomaly no matter who is behind it, which is why usage audits detect compromised or misused accounts.`,
            blank: `Blank slate: given five anonymized incident summaries, produce a profiling sheet per incident with the four attributes, an actor verdict, and the single clue line you weighted most heavily. Flag any summary where two actors fit and state the tiebreaker.`,
          },
          critique: {
            brief: `This threat-profile entry for a risk assessment will be reviewed by the CISO. It mixes up two guide terms in one line.`,
            code: `THREAT PROFILE - CUSTOMER DATABASE
Threat:        SQL injection by hackers
Vulnerability: unvalidated search field
Risk:          HIGH - the database server going down
Assessment:    threat assessment complete; intention:
               financial gain, capability: medium`,
            fix: `The mixed line is the whole stack: the guide's split is event-focused risk versus intention-focused threat, so risk should not be a downtime event glued to a technique-labeled threat, and the vulnerability belongs on its own line as the weakness. Fix: threat is an external actor seeking financial data, described by intention plus capability; vulnerability is the unvalidated search input; risk is likelihood times impact of database compromise, and the asset line the entry is missing should name the customer database itself.`,
          },
        },
        {
          id: "tv-vectors",
          title: "Attack Surfaces & Vectors",
          mins: 15,
          tag: "SY0-701 2.4-2.6",
          intro: `<p>An attack surface is every point where an attacker could try to get in; an attack vector is the specific path they take. The exam gives you a scenario detail, a USB drop, a default password, a zero-click image, and expects the vector named.</p>`,
          explain: `<div class="explain">
<h4>Attack surface</h4>
<p>The attack surface is all the points at which a malicious threat actor could try to exploit a vulnerability. The external attack surface should be far smaller than the insider attack surface, because insiders already hold credentials. Minimizing the attack surface means restricting access so only a few known endpoints, protocols, ports and services are permitted. Expect exam questions pairing surface reduction with closing unused ports, disabling unused services and removing shadow IT.</p>
<h4>Attack vectors</h4>
<p>The attack vector is the path or tool used by a malicious threat actor to gain access. The guide's catalog includes direct access, removable media, email, remote and wireless access, the supply chain, web and social media, and cloud access. Cloud vectors target the accounts used to develop or manage cloud services, or the cloud service provider itself as a route into the victim. Supply chain vectors compromise a vendor or update mechanism so the attacker arrives with the victim's own trust. Message-based vectors include email attachments, SMS, instant messaging and files posted to social platforms, and the most powerful exploits are zero-click: simply receiving an attachment or viewing an image triggers the exploit with no user interaction at all.</p>
<h4>Software and network vectors</h4>
<p>Vulnerable software contains a flaw in code or design that lets an attacker circumvent access control or crash the process. Unsupported systems no longer receive vendor updates, and where they cannot be replaced they are isolated, which the guide explicitly calls a compensating control. Exploits are classed as remote, executed by sending code over a network, or local, executed from an authenticated session on the computer. Unsecure networks invite direct access such as an unlocked workstation or boot disk, wired attacks where an unauthorized device is attached to a port, remote and wireless credential attacks, and removable-device drops concealing malware on USB media.</p>
<h4>Lure-based vectors</h4>
<p>A lure is something superficially attractive that conceals something dangerous; opening the bait delivers a payload hook that gives the actor control or causes disruption. Named examples: Bluetooth attacks transmit malicious files over the personal-area protocol; default credentials hand over devices or apps left on factory passwords, the exact weakness hardening exists to remove; and open service ports allow unauthenticated connections to a TCP or UDP port. Vectors are closed by hardening defaults, patching, egress filtering and user awareness, and the exam often asks which control most directly reduces each surface. Treat every reduction as a surface decision: each protocol you disable, port you close and default credential you rotate removes one entry point, and the strongest answer eliminates the most attacker paths while breaking the fewest legitimate ones.</p>
</div>`,
          simple: {
            title: "Vector catalog",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="135" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">email / SMS / IM</text><rect x="275" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="375" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">removable media</text><rect x="515" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="605" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">supply chain</text><rect x="120" y="80" width="480" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">direct access | wireless | cloud | default creds</text></svg>`,
          },
          artifact: {
            caption: "Attack Surface.txt — reference artifact excerpt",
            type: "policy",
            body: `ATTACK SURFACE (course reference artifact, excerpt)

"The network attack surface refer to all the points at which a threat actor
could gain access to hosts and services. Using the OSI model we can analyze
the potential attack surface:

Layer 1/2 - allows the attacker to connect to wall ports or wireless networks
            and communicate with hosts within the same broadcast domain
Layer 3   - allows the attacker to obtain a valid network address possibly by
            spoofing and communicate with hosts in other zones
Layer 4/7 - allows the attacker to establish connections to TCP or UDP ports
            and communicate with application layer protocols and services.

...Provisioning multiple control categories and functions to enforce multiple
layers of protection is referred to as defense in depth.

Typical weaknesses in a network include:
Single points of failure / Complex dependencies / Availability over
confidentiality and integrity / Lack of documentation / Over dependence
on perimeter security"`,
            notes: `<p><span class="an">Read</span>The artifact slices attack surface by OSI layer: wall ports and wireless at layers 1-2, spoofed addressing at layer 3, open TCP and UDP services at layers 4-7. The weaknesses list also feeds scenario questions about over-reliance on perimeter security.</p>`,
          },
          recall: `Attack surface is every entry point; shrink it by closing endpoints, ports and services. Vectors include email, removable media, supply chain, cloud, wireless and direct access, with zero-click exploits needing no user action. Isolating unpatchable legacy systems is a compensating control.`,
          quiz: [
            {
              q: `A user's phone is compromised when a crafted image is displayed in a message preview, with no tap or click. What kind of vector is this?`,
              o: [
                "A lure-based vector requiring user execution of a file",
                "A zero-click exploit triggered by receiving or viewing content",
                "A supply chain attack on the messaging app vendor",
                "A direct-access attack on an unlocked workstation",
              ],
              a: 1,
              why: `Zero-click means receiving the attachment or viewing the image alone triggers the exploit; no interaction is needed.`,
              d: {
                0: `Requiring the user to run a file is the opposite of zero-click; the exploit fired on display alone, which is what makes the class exam-favorite.`,
                2: `The messaging app vendor was not compromised; the exploit targeted the handset through the image, so this is not a supply-chain attack.`,
                3: `Direct access means an attacker at an unlocked workstation or live session; a phone rendering a received image is remote, message-based delivery.`,
              },
            },
            {
              q: `In the artifact's OSI-layer breakdown, which layer exposes an attacker to wall ports and same-broadcast-domain hosts?`,
              o: [
                "Layer 3, by obtaining a spoofed network address",
                "Layers 1/2, by physical connection and broadcast-domain access",
                "Layer 4/7, by connecting to TCP and UDP services",
                "Layer 7, by application protocol abuse",
              ],
              a: 1,
              why: `The artifact assigns wall-port and wireless connectivity plus broadcast-domain communication to layers 1 and 2.`,
              d: {
                0: `Layer 3 is where the artifact puts address spoofing and cross-zone reach; wall ports and broadcast-domain communication are layer 1/2.`,
                2: `Layer 4/7 is TCP, UDP and application service reach; the physical connection layer sits below it.`,
                3: `Layer 7 application abuse is a subset of the layer 4/7 services row, and neither covers physical connectivity.`,
              },
            },
            {
              q: `An unpatchable legacy inventory server is removed from general network reach and placed on an isolated segment with strict firewall rules. This mitigation is best described as:`,
              o: [
                "A detective control compensating for missing monitoring",
                "A compensating control substituting isolation for patching",
                "A directive control documented in a standard",
                "A preventive physical control at the perimeter",
              ],
              a: 1,
              why: `Isolation stands in for the impossible patching requirement with an equivalent-protective different method: a compensating control.`,
              d: {
                0: `Detection was not the missing piece; the isolation substitutes for patching, and calling it detective misses the substitution entirely.`,
                2: `A directive is an order in a document; the server was physically moved and firewalled, which is enforcement rather than instruction.`,
                3: `The control acts on network reachability, not premises access, so the physical category is the wrong axis entirely.`,
              },
            },
            {
              q: `The earlier networking material showed that a layer-2 foothold, plugging into a wall port, puts an attacker inside the segment's broadcast domain. Which earlier-networking control limits what that foothold reaches, and which later-stage activity does it fail to stop?`,
              o: [
                `Port security, DHCP snooping and 802.1X constrain the layer-2 entry; they do not stop an attacker who later holds valid layer-3 credentials and moves east-west`,
                "VLAN tagging alone stops all east-west movement",
                "A stateful firewall at the internet edge stops same-broadcast-domain attacks",
                "802.1X prevents all physical-port attacks, including those by compromised insiders",
              ],
              a: 0,
              why: `Port security, DHCP snooping and 802.1X constrain exactly the layer-1/2 entry the surface breakdown describes; once an attacker holds a valid identity and address, east-west movement is an authorization problem those controls never see.`,
              d: {
                1: `VLANs segment broadcast domains, but a foothold inside the VLAN still moves freely within it; tagging alone is not movement control.`,
                2: `The perimeter firewall never sees same-broadcast-domain traffic; it governs traffic crossing the edge, which is north-south.`,
                3: `802.1X authenticates the port, which helps nothing once an authenticated-but-compromised device or insider is already on the network.`,
              },
            },
          ],
          puzzle: {
            q: `A company's new laptops ship with every port enabled, Telnet installed, and the vendor's default admin password printed on the quick-start card, which IT laminates and leaves beside each dock. Nothing is exploited; the fleet is simply reachable. Which named weakness is this, and which single hardening habit removes most of the surface at zero cost?`,
            hint: `The attack surface here was shipped by the manufacturer and carefully preserved by the buyer.`,
            answer: `Weak configuration with default credentials: a standing lure rather than an exploit. Changing default credentials and disabling unused services, interfaces and protocols, the least-functionality principle, removes most entry paths for free. The laminated password card is the exam's default-credential joke made physical.`,
          },
          analogy: {
            model: `Your attack surface is the outside of a house: every door, window, pet flap and skylight is a point where someone could try to get in. Minimizing the surface is bricking up the windows you never open.`,
            breaks: `A bricked window stays bricked, but a disabled service can be quietly re-enabled by an update or a helpful admin, so surface reduction needs verification, not just configuration. And a house's surface is fixed by its walls, while an organization's grows with every supplier, SaaS app and device added, which is why supply chain and cloud are named vectors.`,
          },
          practice: {
            worked: `Shrink this surface: internet-facing RDP on default 3389, SMB reachable externally, and a vendor portal. Reason: exposed RDP invites credential attacks, external SMB invites worm propagation, the portal invites application attacks. Least-functionality move: close 3389 at the edge behind the VPN, restrict SMB to internal zones, keep the portal patched and fronted by a WAF. Narrate the rule: every closed path is a removed vector, and the best answer eliminates the most attacker paths while breaking the fewest legitimate ones.`,
            step2: `Now the vector is given as removable media. Finish the classification: which named technique drops an infected USB where staff will find it, and which two controls pair with the media policy?`,
            step2sol: `Baiting, the lure-based technique that tempts the finder with a dropped device. It pairs with disabling autorun and scanning media on mount, plus awareness training that reframes found USB sticks as hostile. The exam wants technique first, control second.`,
            step3: `Half done: an unpatchable legacy inventory server is the biggest remaining point on your surface. You know the guide calls isolation a compensating control. Write the two-sentence justification that gets the isolation approved, naming which risk each element, the segment, the rules and the monitoring, retires.`,
            step3sol: `Isolation removes the paths an attacker could reach while the system stays unpatched: the segment cuts lateral routes, allow-list rules keep only required flows, and monitoring proves the boundary holds. The framing that wins approval: patching is impossible, and isolation reduces exploitability to near zero for the same risk, which is the compensating standard of equivalent or better protection.`,
            blank: `Blank slate: given an nmap-style service listing for one host, produce a surface-reduction plan. For each open port mark keep, close or tunnel with a one-line justification, then state which closure removes the most attack paths per unit of user pain.`,
          },
          critique: {
            brief: `This change request justifies widening an attack surface. It cites the right vocabulary and applies one term wrongly.`,
            code: `CHANGE REQUEST CR-8821
Action: open inbound TCP 22 (SSH) from 0.0.0.0/0 to
the build server, replacing the current VPN-only rule.
Justification: SSH is an encrypted, secure protocol,
so this does not increase our attack surface.
Risk: low - SSH is hardened by default`,
            fix: `The wrong application: a secure protocol does not shrink the attack surface. SSH encryption reduces eavesdropping risk, but any internet-reachable SSH listener is a credential-attack and key-management surface, and hardened by default repeats the exact default-configuration fallacy the hardening material warns about. Fix: keep the VPN-restricted scope, or justify the change with compensating controls such as key-only authentication, rate limiting and a source allowlist, and state honestly that the surface increases but is managed.`,
          },
        },
        {
          id: "tv-vulnmgmt",
          title: "Vulnerability Types & Management",
          mins: 20,
          tag: "SY0-701 Section 8",
          intro: `<p>Vulnerability management is a lifecycle: discover, prioritize with CVSS, remediate by patching and verify by rescanning. The exam tests the vocabulary of discovery, from zero-days and bug bounties to CVE scores, plus the classic application flaws and patch classifications.</p>`,
          explain: `<div class="explain">
<h4>Discovery and disclosure</h4>
<p>A zero-day vulnerability is actively exploited before the vendor can develop and release a patch. Bug bounty programs compensate participants for discovering and ethically reporting bugs, and can be open or closed. Disclosure styles matter for exam scenarios: responsible disclosure makes enough information known for informed decisions without releasing details useful to adversaries; full disclosure publishes everything regardless of additional harm; ethical disclosure publishes findings to inform users. The CVE program is the community-driven catalog of hardware and software vulnerabilities, CVSS is the open framework scoring severity with five ratings from none to critical, and the NVD provides CVSS scores for almost all known vulnerabilities.</p>
<h4>Weak configurations and application flaws</h4>
<p>Weak configuration includes default manufacturer settings and unrestricted default admin accounts. Open permissions provision files or applications without differentiated access rights, letting guests read confidential data or write to read-only files. Weak encryption arises when keys come from simple passwords, the cipher has known weaknesses, or keys are distributed insecurely; verbose error messages leak platform details. On the application side: buffer overflow passes data that overfills reserved memory, with stack overflow the most common variant; integer overflow makes calculations exceed fixed bounds, even flipping positive to negative, the class EternalBlue exploited; null pointer dereferencing crashes or hijacks processes through invalid memory addresses; race conditions occur when outcomes depend on event order and timing that fails to hold; and memory leaks starve other processes until the system collapses. DLL injection forces a legitimate process to load a malicious library, and pass-the-hash reuses captured NTLM credential hashes without cracking them.</p>
<h4>Scanning, assessment and testing</h4>
<p>Vulnerability scanning is automated against a database of known CVEs; web-focused scanners are called DAST, dynamic application security testing tools. Results are classified true positive, false positive, true negative and false negative, and the false negative is the dangerous one because abnormal activity is missed. Analysis prioritizes findings into high or critical, requiring immediate attention, medium, prioritized by potential impact, and low, handled in ongoing maintenance. Assessment activities span system configuration reviews, vulnerability assessments matching host attributes to CVEs, and penetration testing that proves compromise. Mobile adds rooting on Android via custom firmware, jailbreaking iOS via a patched kernel, and sideloading apps from outside official stores, all of which enlarge the attack surface.</p>
<h4>Patch management and threat research</h4>
<p>Patch management identifies, acquires, installs and verifies patches, and the window of vulnerability is the time from when an exploit becomes active until it becomes insignificant. Classifications include critical security fixes, security service packs, update rollups, drivers, definitions and feature packs; challenges include rollback, testing, prioritization and unmanaged devices. Threat research gathers adversary TTPs and ships as behavioral research, reputation lists and threat data feeds in STIX format over TAXII transport, including the DHS AIS service.</p>
</div>`,
          simple: {
            title: "Vuln management loop",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">discover</text><rect x="220" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="295" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">prioritize</text><rect x="410" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="485" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">remediate</text><rect x="600" y="46" width="90" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="645" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">verify</text></svg>`,
          },
          artifact: {
            caption: "CVSS severity triage board",
            type: "table",
            body: `CVE-2026-22114  CVSS 9.8 CRITICAL  RCE in internet-facing file service
CVE-2026-18830  CVSS 7.5 HIGH      SQLi in customer portal search
CVE-2026-04517  CVSS 5.3 MEDIUM    XSS in internal wiki (auth required)
CVE-2025-99120  CVSS 3.1 LOW       verbose error page leaks framework

DECISION RULES (from guide severity levels)
critical/high -> significant damage potential, remediate immediately
medium        -> adverse consequences eventually, schedule by impact
low           -> limited impact, fold into ongoing maintenance

SCAN RESULT LEDGER
finding confirmed real        -> true positive
benign flagged as malicious   -> false positive (noisy, tune rules)
attack missed by scanner      -> false negative (dangerous)`,
            notes: `<p><span class="an">Read</span>The board shows CVSS scores driving triage: 9.8 internet-facing RCE first, 3.1 low folded into maintenance. The ledger maps the four result classes, with the false negative flagged as the dangerous one because it hides an active attack.</p>`,
          },
          diagram: {
            title: "From scan to patch",
            svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="60" width="120" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="85" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">scan</text><rect x="185" y="60" width="120" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="245" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CVE match</text><rect x="345" y="60" width="120" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="405" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CVSS rank</text><rect x="505" y="60" width="180" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="595" y="83" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">patch / mitigate</text><text x="595" y="103" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">rescan to verify</text><line x1="145" y1="85" x2="178" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="185,85 175,80 175,90" fill="hsl(217 32% 30%)"/><line x1="305" y1="85" x2="338" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="345,85 335,80 335,90" fill="hsl(217 32% 30%)"/><line x1="465" y1="85" x2="498" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="505,85 495,80 495,90" fill="hsl(217 32% 30%)"/><text x="360" y="150" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">window of vulnerability: exploit active to exploit irrelevant</text></svg>`,
          },
          recall: `Zero-day means exploited before a patch exists; CVE catalogs, CVSS scores none to critical, NVD hosts the scores. False negatives are the dangerous scan result. Patch classifications from critical security fixes to feature packs, and the window of vulnerability runs from exploit activation to insignificance.`,
          quiz: [
            {
              q: `A scanner reports CVE-2026-22114, CVSS 9.8, remote code execution in an internet-facing service, plus three lower-scored findings. Per the guide's severity levels, what happens first?`,
              o: [
                "All findings are remediated in next quarter's maintenance window",
                "The critical internet-facing RCE is remediated immediately",
                "The low finding is fixed first because it is quickest",
                "Scoring is rerun manually before any remediation",
              ],
              a: 1,
              why: `Critical and high vulnerabilities can cause significant damage and require immediate attention, exactly how the artifact's board ranks the 9.8 RCE.`,
              d: {
                0: `Next-quarter remediation of a 9.8 internet-facing RCE directly contradicts the decision rule that critical and high findings demand immediate attention.`,
                2: `Quickest-first inverts prioritization: the low finding has limited impact and explicitly belongs to ongoing maintenance, not the front of the queue.`,
                3: `Manual rescoring delays action on a known-critical finding, and the artifact's board already encodes the guide's severity decisions.`,
              },
            },
            {
              q: `A researcher publishes complete exploit code for a new vulnerability immediately, without coordinating with the vendor, accepting possible harm. Which disclosure style is this?`,
              o: [
                "Responsible disclosure limited to need-to-know details",
                "Full disclosure without regard to additional harm",
                "Ethical disclosure through a paid bounty platform",
                "Coordinated disclosure under an NDA",
              ],
              a: 1,
              why: `Full disclosure makes all details public without regard to additional harm such as adversary exploitation; responsible disclosure withholds weaponizable detail.`,
              d: {
                0: `Withholding need-to-know detail is responsible disclosure's definition; the scenario's everything-immediately-harm-accepted is the other style.`,
                2: `Ethical disclosure publishes findings to inform users; the bounty platform is decoration, and the defining feature here is releasing exploit code regardless of harm.`,
                3: `Coordinated disclosure under NDA is the opposite of publishing complete exploit code immediately.`,
              },
            },
            {
              q: `Which flaw occurs when an outcome depends on events executing in an order and timing the developer did not intend?`,
              o: [
                "Integer overflow flipping a positive count negative",
                "A race condition around timing-dependent execution",
                "Null pointer dereferencing an invalid address",
                "DLL injection loading a malicious library",
              ],
              a: 1,
              why: `Race conditions are engineered timing failures; the other options are distinct memory and library attacks defined separately in the guide.`,
              d: {
                0: `Integer overflow is arithmetic exceeding fixed bounds; the timing-and-ordering dependency in the stem is the race-condition signature.`,
                2: `Dereferencing an invalid pointer crashes or hijacks a process; nothing in the stem touches invalid memory addresses.`,
                3: `DLL injection forces a legitimate process to load a malicious library, an execution technique rather than a timing flaw.`,
              },
            },
            {
              q: `During a configuration review you find this line in sudoers: svc_backup ALL=(root) NOPASSWD: /usr/bin/rsync. Which mechanism from the earlier Linux material turns this exact line into a root-equivalent foothold, and what change keeps backups working while closing it?`,
              o: [
                `rsync's -e or --rsh option executes a caller-chosen program, so scope the rule to the exact command line with pinned arguments or wrap it in a restricted script`,
                "NOPASSWD cannot be exploited; it only removes prompt friction",
                "Deleting the rule and granting svc_backup full sudo is the fix",
                "Moving the entry into /etc/sudoers.d makes it safe",
              ],
              a: 0,
              why: `The earlier lesson: any binary that can spawn processes widens its own grant, and rsync's -e runs a caller-supplied command. Pin the exact invocation, path plus fixed arguments, or delegate to a purpose-built wrapper so the grant cannot be repurposed.`,
              d: {
                1: `NOPASSWD removes the password prompt, not the privilege; the escape hatch lives in rsync's own flags, and prompt friction was never the risk.`,
                2: `Full sudo is strictly worse: it converts a narrow over-grant into exactly the broad, unscoped privilege the rule was trying to avoid.`,
                3: `File location changes organization, not matching semantics; the over-broad path match behaves identically from a drop-in file.`,
              },
            },
          ],
          puzzle: {
            q: `A scanner's weekly run reports the same CVSS 9.8 RCE on the file server. The patch is installed and verified by the ops team, yet the scanner still flags it. The team is sure; the scanner is sure. What class of scan result is the likely truth, what did the scanner actually read, and which single verification step settles it?`,
            hint: "A signature matched a fingerprint, not the flaw. Ask what the scanner saw.",
            answer: `A false positive: the scanner matched the pre-patch banner or version string rather than probing the fixed behavior. Classification of results, true positive, false positive, true negative, false negative, is a formal step for exactly this reason, and the settle-it step is remediation verification: confirm the deployed build and rescan with a credentialed, version-aware check.`,
          },
          analogy: {
            model: `Vulnerability management is dental care: the scan is the X-ray, prioritization is deciding which cavity hurts worst, the patch is the filling, and the rescan is the follow-up appointment that proves the filling held.`,
            breaks: `X-rays show every cavity including ones too small to treat, and scanners show every matching signature including ones not exploitable, because severity is not risk. Teeth do not regress after a filling, but systems drift: a golden image rebuilt last month may already be missing this week's patch, so the loop never closes permanently.`,
          },
          practice: {
            worked: `Triage the artifact board: CVE-2026-22114 at 9.8, RCE, internet-facing. Reason: severity critical, exposure external, exploitation trivial, so the decision rules say remediate immediately. The 3.1 verbose-error finding folds into ongoing maintenance. Narrate the ranking rule: severity times exposure times exploitability, and the what-first answers fall out of it.`,
            step2: `Now the critical RCE has no vendor patch and exploitation is in the wild. You know this is a zero-day. Finish the response: name the compensating pair and the lifecycle stage where verification happens.`,
            step2sol: `Compensate with virtual patching, IPS or WAF rules blocking the exploit pattern, plus segmentation of the affected hosts. Verification lives in the remediate-then-verify tail of the loop: rescan and confirm the compensating rules actually block a test of the exploit pattern.`,
            step3: `Half done: leadership asks whether the scanned findings are the whole story. Which result classification is the silent killer, why, and which process artifact exposes it?`,
            step3sol: `The false negative: a real flaw or abnormal activity present but unreported, dangerous because no alert fires and no ticket exists. It hides in unscanned assets, weak scanner credentials and signature gaps, and the exposure comes from a coverage reconciliation comparing the asset inventory against what the scanner actually authenticated to and scanned.`,
            blank: `Blank slate: given a scan export of twenty-five findings with IDs, CVSS scores, hosts and exposure tags, produce a remediation plan: rank order with reasoning, compensating controls for anything unpatchable this quarter, and the verification step for each of the top five.`,
          },
          critique: {
            brief: `This vulnerability-management policy clause survived legal review. It quietly breaks the lifecycle in one place and misprioritizes in another.`,
            code: `VULN MGMT POLICY v3, section 4.2
All critical (CVSS 9.0+) findings shall be remediated
within 7 days of scan. Findings below 7.0 are handled
in the quarterly maintenance window. Scan results are
deleted after remediation to reduce storage. No other
severity inputs are considered.`,
            fix: `The quiet break: deleting scan results after remediation destroys the verification record, and the rescan-and-compare step plus any later audit of what was fixed and when both need the history; findings, like logs, need a retention policy. The misprioritization: ranking on CVSS alone ignores exposure and exploitability, which the guide's own decision rules fold in, so a 9.8 on an isolated host and a 7.5 on the internet edge do not always queue in score order.`,
          },
        },
        {
          id: "tv-social",
          title: "Social Engineering & Third-Party Risk",
          mins: 15,
          tag: "SY0-701 2.7-2.8",
          intro: `<p>Social engineering exploits human emotion rather than software flaws, which makes it less predictable than any technical attack. Third-party risk adds a second human problem: your data behind someone else's controls.</p>`,
          explain: `<div class="explain">
<h4>Why social engineering works</h4>
<p>Social engineering is the exploitation of human emotions and interactions to extract valuable information, and the guide calls it more dangerous than traditional hacking because it relies on human error, which is subjective and less predictable than software or hardware vulnerabilities. It leans on fear, curiosity, excitement, anger and guilt. Every named technique maps to a channel or setting, and the exam expects instant recognition.</p>
<h4>The technique catalog</h4>
<p>Phishing creates excitement or panic by email; spear phishing targets a specific individual or organization; whaling targets senior executives; angler phishing targets social media users; vishing uses phone calls; smishing uses text messages. Hoaxes involve impersonating an employee or angry customer. Physically, tailgating means following an authorized person through a reserved door without authorization, while piggybacking means entering with the employee's permission; shoulder surfing spies on screens and keypads; dumpster diving harvests trash. Baiting drops infected USB drives where employees will find them. Credential harvesting uses phishing and spam campaigns to gather information for resale. Pharming redirects victims to malicious sites using DNS cache poisoning. Watering hole attacks compromise or create websites a specific group already visits. Typosquatting or URL hijacking registers misspelled domains such as instagarm.com to capture traffic. Influence campaigns are large-scale opinion-shifting programs run by capable actors such as nation-states, and combined with espionage and disinformation they constitute hybrid warfare.</p>
<h4>Third-party and vendor risk</h4>
<p>Vendor management is the process of choosing suppliers and evaluating the risks inherent in relying on a third-party product or service, and system integration refers to building workflows from components of multiple vendors. Two data risks dominate: the vendor may need access to your data, or may host the data or its backups. Precautions include ensuring the same protections as on-premises storage, monitoring and auditing third-party access, and evaluating compliance impacts when personal data sits on third-party systems. Remember that outsourcing a service never outsources legal accountability for it.</p>
<h4>Defenses</h4>
<p>Mitigations pair per technique: awareness training and reporting buttons against phishing variants; mantraps and badge discipline against tailgating and piggybacking; privacy filters and screen placement against shoulder surfing; shredding against dumpster diving; DNSSEC and resolver hygiene against pharming; domain monitoring against typosquatting. Exam questions usually ask which technique a scenario describes first, then which control mitigates it. Executive impersonation deserves special attention in training because finance teams under urgency pressure skip callback verification; require out-of-band confirmation for any payment or credential change, and rehearse the refusal so the control survives the emotional leverage the scenario deliberately applies.</p>
</div>`,
          simple: {
            title: "SE by channel",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="35" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="135" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">email: phishing</text><rect x="275" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="375" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">voice: vishing</text><rect x="515" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="605" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SMS: smishing</text><rect x="120" y="80" width="480" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">physical: tailgate | shoulder surf | USB drop</text></svg>`,
          },
          artifact: {
            caption: "Social engineering recognition drill",
            type: "table",
            body: `SCENARIO                                                   TECHNIQUE
---------------------------------------------------------- ---------------
email to CFO, urgent wire transfer, spoofed CEO signature   whaling
SMS: "your parcel is held, pay 1.99 redelivery"             smishing
call: "IT helpdesk, read me your MFA code"                  vishing
USB stick in the parking lot labeled "payroll 2027"         baiting
entering the badge-controlled door behind a smiling admin   tailgating
registered facbook.com to harvest logins                    typosquatting
poisoned DNS sends staff to a lookalike banking portal      pharming

THIRD-PARTY DATA RISKS
1. vendor granted access to your data
2. vendor hosts the data or its backups
precautions: equal protections, monitor/audit access, compliance impact`,
            notes: `<p><span class="an">Read</span>Each scenario line is a one-clue exam question: target rank makes it whaling, the channel makes it smishing or vishing, and the lookalike domain spelling makes it typosquatting. The third-party block lists the guide's two data risks and three precautions verbatim.</p>`,
          },
          recall: `Phishing by email, spear at a target, whaling at executives, vishing by phone, smishing by SMS; tailgating is unauthorized, piggybacking authorized. Third-party risk means vendor access to your data or hosting it, mitigated by equal protections, audited access and compliance review; accountability is never outsourced.`,
          quiz: [
            {
              q: `An attacker registers instagarm.com and harvests credentials from users who mistype the real site. Which technique is this?`,
              o: [
                "Pharming via DNS cache poisoning",
                "Watering hole compromise of a visited site",
                "Typosquatting, also called URL hijacking",
                "Angler phishing on social media",
              ],
              a: 2,
              why: `Registering misspelled domains of popular sites to capture sensitive information is typosquatting, exactly as the artifact's drill lists.`,
              d: {
                0: `DNS cache poisoning is pharming's mechanism; the scenario has no poisoned resolver, only a misspelled registered domain catching mistyped traffic.`,
                1: `A watering hole compromises a site the target group already visits; here the attacker registered a new lookalike rather than infecting a legitimate one.`,
                3: `Angler phishing operates on social media platforms; nothing in the stem involves social media.`,
              },
            },
            {
              q: "Per the artifact's third-party block, which two data risks dominate when using a vendor?",
              o: [
                "Unpatched vendor software and missing NDAs",
                "Vendor access to your data, and the vendor hosting the data or its backups",
                "Vendor staff turnover and shared credentials",
                "Cross-border latency and contract renewal timing",
              ],
              a: 1,
              why: `The guide names exactly two data risks: the vendor may need access to your data, and the vendor may host the data or its backups.`,
              d: {
                0: `Unpatched vendor software and missing NDAs are real concerns but not the guide's two named data risks, and the stem asks for that pair.`,
                2: `Staff turnover and shared credentials are vendor-internal issues, not the two data risks of relying on a third party.`,
                3: "Latency and renewal timing are operational concerns; neither touches data risk.",
              },
            },
            {
              q: `A person without authorization slips through a reserved door close behind a badged employee. A second person asks a badged employee to hold the door and enters with their consent. These are respectively:`,
              o: [
                "Piggybacking and tailgating",
                "Tailgating and piggybacking",
                "Both tailgating, differing only in speed",
                "Both authorized entry under escort policy",
              ],
              a: 1,
              why: `Tailgating is following an authorized person without authorization; piggybacking is entering with the employee's permission.`,
              d: {
                0: `The pair is swapped: following without authorization is tailgating, entering with the badge holder's permission is piggybacking.`,
                2: `Speed distinguishes nothing; the authorization of the badge holder is the entire definitional line.`,
                3: `Tailgating is explicitly unauthorized, so calling both authorized erases the distinction the question tests.`,
              },
            },
            {
              q: `After a whaling near-miss, the firm mandates MFA on all executive email. An attacker then runs a real-time proxy phishing page and relays a live OTP to sign in as the executive. Which property from the earlier phishing-resistance material would have blocked this, and why does OTP-based MFA not?`,
              o: [
                `FIDO2 or WebAuthn binds the ceremony to the origin and signs a per-site challenge, so a proxy for example.com cannot replay credentials minted for it; OTP codes are bearer secrets a real-time proxy can forward within their validity window`,
                "FIDO2 is stronger because biometrics cannot be phished at all",
                "OTP fails because six-digit codes are too short; longer codes fix it",
                "FIDO2 blocks this because going passwordless removes the phishing surface entirely",
              ],
              a: 0,
              why: `The earlier lesson: WebAuthn signs an origin-specific challenge, so the response is useless to any other origin and the proxy gets a credential that only works against itself. OTP is a bearer factor; whoever sees it inside the window can use it, which is exactly how relay kits defeat SMS and TOTP.`,
              d: {
                1: `Biometric presence is a usability property of some FIDO2 authenticators, not the anti-phishing mechanism; origin binding of the possession key is.`,
                2: `Code length is irrelevant when the code is forwarded in real time; relay kits spend the code well inside its validity window.`,
                3: `Going passwordless removes one phishing surface, but OTP would relay just the same; the blocking property is the origin-bound signing ceremony.`,
              },
            },
          ],
          puzzle: {
            q: `The CFO receives a text: CEO here, in a board meeting, wire 240,000 to the attached account, confirm by 3pm. She calls the number listed in the message signature, a man confirms, and she pays. Every detail of the message was fake except the phone she dialed. Which technique was used, which control did she actually perform, and why did the attack still succeed?`,
            hint: "She verified out-of-band, technically. But verified with whom?",
            answer: `The technique is executive-impersonation smishing, a whaling-class attack by SMS. She performed callback verification, but the number came from the attacker's own message, so she verified with the attacker. Out-of-band verification must use an independently known channel, a number from the corporate directory or a prior contract, never one the message supplies.`,
          },
          analogy: {
            model: `Social engineering is picking a lock made of emotion: fear, urgency, curiosity and guilt are the tension wrenches, and the target's trust in authority is the pin set. Every named technique is a different doorway into the same lock.`,
            breaks: `Locks do not improve with use, but people do, and awareness training genuinely hardens this lock. The model also breaks at scale: a technical lock fails identically for everyone, while an emotional one fails idiosyncratically, which is why the guide calls social engineering less predictable than any software flaw.`,
          },
          practice: {
            worked: `Classify the artifact drill line: email to the CFO, urgent wire transfer, spoofed CEO signature. Channel is email, so the phishing family; target is a senior executive, so whaling. Emotions: urgency plus authority. Narrate the naming rule: channel first, target second, and those two axes name every technique in the catalog.`,
            step2: `Now the channel is SMS: your parcel is held, pay 1.99 redelivery. Name the technique, the emotion it pulls, and the control that scales against it.`,
            step2sol: `Smishing, SMS-borne phishing pulling curiosity plus mild fear of loss. The scaling control is awareness training paired with a reporting button, so one recipient's report becomes everyone's warning. The exam accepts awareness as the primary mitigation for the entire phishing family.`,
            step3: `Half done: an attacker poisons DNS so staff reach a lookalike login page. You know the technique is pharming. Complete the defense pairing and the discrimination: why is domain monitoring, the typosquatting defense, the wrong answer here?`,
            step3sol: `Pharming's pairing is DNSSEC and resolver hygiene, because the attack corrupts resolution itself and validating responses fixes the root cause. Domain monitoring watches for newly registered lookalike names, which targets typosquatting; here no fake domain was registered, the real path was poisoned, so that defense never fires.`,
            blank: `Blank slate: write a one-page tailgating and piggybacking drill for reception staff: define both terms with the authorization difference, give the two physical controls that address them, and include a three-line script for politely challenging an unbadged follower.`,
          },
          critique: {
            brief: `This vendor-agreement clause will be signed by both parties as-is. One sentence quietly transfers accountability that cannot be transferred.`,
            code: `VENDOR AGREEMENT EXCERPT - DATA HANDLING
The vendor shall apply protections equal to those used
for on-premises storage, shall permit monitoring and
auditing of vendor access, and shall host backups in
a second region.
Accountability: upon go-live, liability for any breach
of hosted customer data transfers to the vendor.`,
            fix: `The non-transferable sentence is the accountability one: outsourcing a service never outsources legal accountability, so your organization still answers to regulators and customers for a vendor-caused breach even under full indemnification, which is the same reason GDPR keeps breach responsibility with the controller. Fix: keep the vendor obligations as written and restate accountability as contractual liability plus cooperation duties on the vendor's side, with regulatory accountability remaining yours.`,
          },
        },
      ],
      challenge: [
        {
          q: `A marketing firm's designer plugs in a USB drive found in the lobby labeled 'Conference Photos', which installs malware. Which vector and technique combination is correct?`,
          o: [
            "Message-based vector, phishing",
            "Lure-based vector, baiting",
            "Supply chain vector, watering hole",
            "Wireless vector, evil twin",
          ],
          a: 1,
          why: `A dropped, infected USB drive that tempts the finder is baiting, a lure-based vector from the guide's catalog.`,
          d: {
            0: `Message-based vectors ride email, SMS, IM and social platforms; a physically dropped USB stick is found in the real world, not received in a message.`,
            2: `Supply chain compromises a vendor or update mechanism so the attacker arrives inside trusted deliveries, and watering hole infects sites the group visits; a lobby USB drive is neither channel.`,
            3: `Wireless vectors and evil twins operate over radio connections; the USB stick never touched a network.`,
          },
        },
        {
          q: `An attacker poisons a DNS cache so bank customers reach a lookalike site and enter credentials. Which technique and mitigation pair is correct?`,
          o: [
            "Typosquatting, mitigated by domain monitoring",
            "Pharming, mitigated by DNSSEC and resolver hygiene",
            "Watering hole, mitigated by web filtering",
            "Vishing, mitigated by callback verification",
          ],
          a: 1,
          why: `Pharming redirects victims via DNS cache poisoning; DNSSEC validation and resolver controls address it directly.`,
          d: {
            0: `Typosquatting registers misspelled domain names to catch mistyped traffic; no fake domain was registered here, the legitimate resolution path itself was poisoned.`,
            2: `A watering hole compromises sites the target group already visits; the attack modified DNS resolution, not any website.`,
            3: `Vishing is phone-based social engineering; the scenario has no call, only poisoned cache entries steering browsers.`,
          },
        },
        {
          q: `A retail chain stores its cardholder data archive with a hosting vendor. Which precaution set matches the guide's requirements?`,
          o: [
            "Trust the vendor's compliance logo and skip audits",
            "Apply equal protections, monitor and audit vendor access, and assess compliance impacts",
            "Move the archive back on-premises and end the contract",
            "Encrypt only during transmission to the vendor",
          ],
          a: 1,
          why: `The guide lists exactly these three precautions for third-party data storage; compliance logos do not remove the audit duty.`,
          d: {
            0: `Compliance logos attest to the vendor's certification, not to your data's handling, and the guide's whole point is that trusting logos removes the audit duty you still owe.`,
            2: `Ending the contract may be a business decision but it is not a control set, and the question asks which precautions match the guide's requirements for using the vendor.`,
            3: `Encrypting only in transit leaves the archive plaintext at rest on vendor systems; the guide demands equal protections, monitored access and compliance review, which transmission-only encryption fails.`,
          },
        },
        {
          q: `Which actor is defined by the ongoing ability to compromise security and maintain access using varied tools and techniques?`,
          o: [
            "Gray hat hacker",
            "Advanced persistent threat",
            "Insider second-streamer",
            "Criminal syndicate affiliate",
          ],
          a: 1,
          why: `That persistence-focused definition is the guide's description of an APT, typically associated with state actors.`,
          d: {
            0: `Gray hat hackers employ black-hat techniques for white-hat objectives, like unauthorized auditing; the definition in the stem says nothing about objectives and everything about persistent access.`,
            2: `Insider second-streamers and spies are insider categories defined by their relationship to the organization; the stem's defining trait is ongoing compromise capability, which is not insider-specific.`,
            3: `Criminal syndicate affiliates are profiled by profit motive and cross-jurisdiction operation; the persistence definition belongs to a different actor entirely.`,
          },
        },
        {
          q: `A vulnerability is being exploited in the wild and the vendor has not yet shipped a fix. The security team segments the affected hosts and adds virtual patching at the firewall. The vulnerability is a:`,
          o: [
            "Race condition with a compensating control",
            "Zero-day being handled with compensating controls",
            "False positive handled by tuning",
            "Deprecated finding awaiting vendor EOL notice",
          ],
          a: 1,
          why: `Exploitation before a patch exists is the zero-day definition, and the segmentation and virtual patching are compensating measures until a real patch lands.`,
          d: {
            0: `A race condition depends on event ordering and timing; the stem's defining facts are in-the-wild exploitation and a missing patch, which say nothing about timing flaws.`,
            2: `A false positive is a scan result misclassifying a benign condition; the vulnerability is confirmed exploited, which is the opposite of a scanner error.`,
            3: `Deprecated or end-of-life findings concern products past support; an unpatched but actively exploited current vulnerability is the zero-day window, not a lifecycle notice.`,
          },
        },
      ],
    },
    {
      id: "sec-crypto",
      title: "Cryptography",
      code: "CRY3",
      skill: `Given an SY0-701 scenario, select the right cryptographic primitive, cipher suite component or PKI role and justify the choice.`,
      blurb: `Hashing, symmetric and asymmetric encryption, cipher suites, salting and stretching, and PKI end to end.`,
      tags: `hashing sha256 aes rsa stream block cipher digital signature pki ca ocsp salting pbkdf2 blockchain`,
      subs: [
        {
          id: "cry-hash",
          title: "Hashing & Encryption Foundations",
          mins: 17,
          tag: "SY0-701 3.1-3.2",
          intro: `<p>Three algorithm families carry the whole exam domain: hashing, symmetric encryption and asymmetric encryption. Each answers a different question, integrity, confidentiality with speed, or identity at distance, and the scenarios test whether you know which.</p>`,
          explain: `<div class="explain">
<h4>Hashing</h4>
<p>Hashing is the simplest cryptographic operation: it produces a fixed-length string from input plaintext of any length, and it is one-way. A hashing collision occurs when two different plaintexts produce the same hash value, so algorithms must demonstrate collision avoidance. The guide names SHA as the strongest family, with SHA-256 producing a 256-bit digest, and MD5 producing a 128-bit digest and considered legacy. A birthday attack is a brute-force attack aimed at exploiting collisions in hash functions, and could be used to forge a digital signature by finding a benign document that hashes identically to the one being signed. Hashing proves integrity and supports password storage, but it never provides confidentiality because there is no key to reverse.</p>
<h4>Classical ciphers</h4>
<p>Plaintext is the unencrypted message, ciphertext the encrypted result, and the cipher is the algorithm performing the transformation; cryptanalysis is the art of cracking such systems. A substitution cipher replaces plaintext units with different ciphertext units, such as ROT13 rotating each letter thirteen places so that hello world becomes uryyb jbeyq. A transposition cipher keeps the same letters but changes their order according to a mechanism, producing outputs like hloolelwrd. Classical examples matter only as intuition for the two modern families.</p>
<h4>Symmetric encryption</h4>
<p>Symmetric encryption uses the same secret key for encryption and decryption. It is very fast and used for bulk encryption of large data volumes, but it is vulnerable if the key is stolen, and distributing the key securely is its standing problem. It divides into stream ciphers and block ciphers. A stream cipher combines plaintext with a separate randomly generated keystream calculated from the key and an initialization vector, encrypting one bit or byte at a time, which suits real-time traffic. A block cipher divides plaintext into equal-size blocks, usually 128 bits, and pads the final block to size; a 1200-bit plaintext becomes ten 128-bit blocks with 80 bits of padding. Reusing an IV with the same key is a classic exam trap because it destroys the keystream's randomness.</p>
<h4>Asymmetric encryption</h4>
<p>Asymmetric encryption uses two different but related keys in a public-private pair; each key reverses the other's operation, and neither can be derived from the other. It proves identity, because only the private key holder can sign, enabling authentication and non-repudiation, and it solves key distribution because public keys travel openly. Its drawback is substantial computing cost, so it is used for authentication, non-repudiation, key agreement and exchange, and almost never for bulk data. Asymmetric cryptography is also called public key cryptography, and the reference implementation is RSA, published by Rivest, Shamir and Adleman in 1977.</p>
</div>`,
          simple: {
            title: "Three primitives",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">hash: integrity</text><rect x="270" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">symmetric: speed</text><rect x="500" y="46" width="180" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">asymmetric: trust</text></svg>`,
          },
          artifact: {
            caption: "Primitive comparison bench notes",
            type: "table",
            body: `PROPERTY        HASH          SYMMETRIC          ASYMMETRIC
--------------  ------------  -----------------  ---------------------
keys            none          one shared secret  public + private pair
speed           fast          fastest (bulk)     slow (compute heavy)
answers         integrity     confidentiality    identity + key exchange
reversible      no            yes                yes (with pair key)
example         SHA-256       AES-256            RSA, ECC
sizes           256-bit dig.  128-bit blocks     2048/4096-bit keys

TRAPS
MD5 (128-bit) = legacy, collision-prone
birthday attack hunts hash collisions to forge signatures
same key + reused IV on a stream cipher = keystream reuse failure`,
            notes: `<p><span class="an">Read</span>The bench shows the one-line exam answers: hashing is irreversible integrity, symmetric is fast bulk confidentiality with a shared secret, asymmetric is slow identity and key exchange. Note the MD5 and IV-reuse traps.</p>`,
          },
          diagram: {
            title: "Symmetric vs asymmetric workflow",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="40" width="140" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="100" y="70" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">sender</text><rect x="550" y="40" width="140" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="620" y="70" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">receiver</text><rect x="250" y="30" width="220" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="57" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">same key both ends</text><text x="360" y="75" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">symmetric: fast, bulk</text><rect x="250" y="120" width="220" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="147" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">encrypt pub, decrypt priv</text><text x="360" y="165" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">asymmetric: slow, exchange</text><line x1="170" y1="65" x2="242" y2="52" stroke="hsl(217 32% 30%)"/><line x1="478" y1="52" x2="544" y2="65" stroke="hsl(217 32% 30%)"/><line x1="170" y1="145" x2="242" y2="142" stroke="hsl(217 32% 30%)"/><line x1="478" y1="142" x2="544" y2="145" stroke="hsl(217 32% 30%)"/></svg>`,
          },
          recall: `Hashing is one-way and fixed-length, SHA-256 strong, MD5 legacy, birthday attacks hunt collisions. Symmetric uses one fast shared key with stream (bit by bit, IV) or block (128-bit, padded) modes; asymmetric pairs public and private keys for identity and key exchange, with RSA as the classic algorithm.`,
          quiz: [
            {
              q: `A system encrypts real-time voice traffic one byte at a time using a keystream derived from a secret key and an initialization vector. Which description matches?`,
              o: [
                "A block cipher padding plaintext to 128-bit boundaries",
                "A stream cipher combining plaintext with key and IV generated keystream",
                "An asymmetric cipher using a public-private key pair",
                "A hashing algorithm producing a fixed-length digest",
              ],
              a: 1,
              why: `Bit or byte-at-a-time encryption from a key plus IV is the stream cipher definition; block ciphers instead pad into fixed 128-bit blocks.`,
              d: {
                0: `Padding to 128-bit boundaries is the block cipher's behavior; the stem describes byte-at-a-time keystream encryption, which is the stream definition.`,
                2: `Public-private pairs are asymmetric; the stem's single secret key plus IV is symmetric by construction.`,
                3: `Hashing is one-way with no IV; nothing reversible can match the described decryption behavior.`,
              },
            },
            {
              q: `In the artifact's bench, which row property distinguishes asymmetric from symmetric encryption for key distribution?`,
              o: [
                "Speed, because asymmetric is fastest for bulk data",
                `Key count, because a public-private pair travels openly while a shared secret must be distributed securely`,
                "Digest size, because asymmetric fixes output at 256 bits",
                "Reversibility, because only asymmetric can be decrypted",
              ],
              a: 1,
              why: `Both are reversible; the artifact's key-count row captures the real difference: public keys distribute freely, shared secrets do not.`,
              d: {
                0: `Asymmetric is the slowest family, compute-heavy by the artifact's own speed row; bulk speed belongs to symmetric.`,
                2: `256-bit digests are hashing's output size; asymmetric keys run 2048 or 4096 bits and are not digests.`,
                3: `Both symmetric and asymmetric are reversible; reversibility separates them from hashing, not from each other.`,
              },
            },
            {
              q: `An attacker finds two different documents with the same SHA-1 hash to substitute a benign contract for a signed one. Which attack is this?`,
              o: [
                "A rainbow table attack against stored passwords",
                "A birthday attack exploiting hash collisions",
                "A pass-the-hash reuse of a credential blob",
                "A known-plaintext attack on a stream cipher",
              ],
              a: 1,
              why: `Brute-forcing hash collisions to forge a signature is the birthday attack, exactly the guide's use case.`,
              d: {
                0: `Rainbow tables target stored password hashes; substituting a signed document via a collision is the signature-forgery scenario the guide reserves for birthday attacks.`,
                2: `Pass-the-hash reuses captured NTLM credential material; no credential hashes were captured here, only document collisions forged.`,
                3: `Known-plaintext attacks work against ciphers given a plaintext-ciphertext sample; the stem involves only hash collisions.`,
              },
            },
            {
              q: `The earlier crypto bench ran openssl enc -aes-256-cbc -pbkdf2 -salt and produced a Salted__ header, with a different ciphertext on every run of identical input that still decrypted with the same passphrase. At exam depth, which property does that salt provide, and why does fresh ciphertext per run not break decryptability?`,
              o: [
                `The salt randomizes key derivation per encryption so the derived key differs each run; the salt is stored in the clear header, so decryption re-derives the identical key from passphrase plus stored salt`,
                "The salt encrypts the file a second time for extra confidentiality",
                "The salt is a checksum that verifies the passphrase before decryption begins",
                "Random-looking ciphertext means CBC is misbehaving; ECB should be used instead",
              ],
              a: 0,
              why: `The salt defeats precomputed key tables and guarantees freshness; because it travels in the clear header, the recipient recomputes the identical derived key. Secrecy of the salt is never required, only its presence and uniqueness, which is the same logic as password salting.`,
              d: {
                1: `The salt never encrypts anything; it is an input to key derivation, which is exactly why it can sit in a public header.`,
                2: `No verification runs through the salt; a wrong passphrase simply derives the wrong key and decryption fails with a bad-decrypt error.`,
                3: `Random-looking ciphertext is the success case, since fresh salt and IV per run are what make modes like CBC safe against precomputation; ECB is the mode to avoid.`,
              },
            },
          ],
          puzzle: {
            q: `A developer stores credit card numbers hashed with SHA-256 so that if the database leaks, nothing is readable. A pentester recovers nearly every number in an afternoon. What did the developer misunderstand about hashing, and what property of the input made recovery trivial?`,
            hint: "Hashing is one-way, but the input space of a sixteen-digit number is not large.",
            answer: `Hashing proves integrity and supports password storage; it never provides confidentiality, because there is no secret. Anyone can hash candidate values and compare, and a sixteen-digit structured input space is small enough to precompute or brute-force entirely. Confidentiality requires encryption with a protected key, and for passwords, salt plus stretching.`,
          },
          analogy: {
            model: `A cryptographic hash is a blender: pour in a smoothie recipe and you can always verify a claimed recipe by re-blending and comparing, but you cannot un-blend the smoothie back into whole strawberries.`,
            breaks: `The blender model fails where the input space is tiny: with only so many ways to combine sixteen digits, an attacker pre-blends every candidate and matches yours, the rainbow-table problem that salt solves for passwords. And two different recipes occasionally blend into identical smoothies, which is the collision property SHA-256 makes impractical and MD5 no longer does.`,
          },
          practice: {
            worked: `Pick the primitive for: prove this downloaded ISO is unmodified. Reason: no secret is needed, only change detection, so hashing; algorithm SHA-256, since MD5 is legacy and collision-prone. Narrate the primitive interrogation: is a secret involved? No, so not encryption. Is bulk data involved? No. Is identity claimed? No, so not asymmetric. Hash it is.`,
            step2: `Now a secret IS required: protect forty gigabytes of backup at rest. The primitive is symmetric. Finish: state the block size and padding behavior from the guide, and the IV-reuse trap that comes with it.`,
            step2sol: `Block ciphers divide plaintext into 128-bit blocks and pad the final block, so a 1200-bit plaintext becomes ten blocks with eighty bits of padding. The trap: reusing an IV with the same key destroys the keystream's randomness and can expose relationships between messages, so a fresh IV per encryption is mandatory.`,
            step3: `Half done: two offices must exchange bulk files daily with both origin and integrity verified. You know the split: asymmetric bootstraps, symmetric moves data. Write the three-line handshake narrative naming which primitive does which job and where the certificate enters.`,
            step3sol: `One: asymmetric crypto verifies identities and establishes or exchanges the shared session key, with public keys traveling openly. Two: the bulk files flow under that fast symmetric session key. Three: each file carries a hash plus signature or MAC for integrity, and the certificate is what turns an untrusted public key into a trusted identity.`,
            blank: `Blank slate: given six requirements, integrity, bulk speed, identity, key distribution, password storage and a tamper-evident log, produce a primitive-selection table mapping each requirement to its primitive and algorithm family from the artifact, with one line each on why the runner-up primitive fails.`,
          },
          critique: {
            brief: `This design note from a storage team gets implemented next sprint. One sentence swaps two primitive families.`,
            code: `DESIGN NOTE - INTEGRITY FOR ARCHIVE TIER
Files are hashed with SHA-256 at write time. To also
protect confidentiality, we store the SHA-256 hash
encrypted with AES-256, keyed by a password-derived
key. Restoration verifies integrity by re-hashing and
comparing against the decrypted hash.`,
            fix: `The swap: encrypting the hash protects the confidentiality of the digest, a pointless goal, while the forty gigabytes of file data itself sits in plaintext on the archive tier. The confidentiality requirement attaches to the data, so the files or the volume need encryption, with the hash stored in the clear or MAC'd. As written, an intruder reads every archive file and cannot read only the digests, which is the exact inversion the primitive-selection questions punish.`,
          },
        },
        {
          id: "cry-suites",
          title: "Cipher Suites & Use Cases",
          mins: 15,
          tag: "SY0-701 3.3-3.4",
          intro: `<p>Real protocols never use one primitive alone. A cipher suite names the key exchange, the signature algorithm and the bulk cipher working together, and the digital signature combines hashing with asymmetric encryption to prove both integrity and origin.</p>`,
          explain: `<div class="explain">
<h4>Primitives and modes</h4>
<p>A single hash function, symmetric cipher or asymmetric cipher is a cryptographic primitive; a complete product combines several primitives, which is what a cipher suite is. A mode of operation is the means of using a cipher within a product to achieve a security goal such as confidentiality or integrity. Combining primitives covers all the goals at once: public key cryptography authenticates a sender while hashing proves integrity, and together they authenticate the sender and prove the message's integrity in one construction called a digital signature.</p>
<h4>The digital signature</h4>
<p>A digital signature works because the recipient must be able to decrypt the authentication and integrity data but not to encrypt it; if the recipient could encrypt it, they could impersonate the sender and non-repudiation would collapse. The sender hashes the message and encrypts the hash with their private key; the recipient decrypts with the sender's public key, hashes the message again, and compares. Matching hashes prove both integrity and origin. This asymmetric dance is why signatures carry authentication and non-repudiation that a bare checksum or MAC cannot.</p>
<h4>Why suites combine both families</h4>
<p>Symmetric encryption encrypts and decrypts large volumes quickly, but distributing the secret key securely is hard. Asymmetric encryption distributes keys easily but cannot handle bulk data efficiently. Every secure protocol therefore bootstraps: asymmetric or key-agreement math establishes a shared symmetric session key, then the bulk data flows under the fast symmetric cipher. Certificates enter because public keys are freely available yet nobody can inherently trust the identity behind one; a certificate authority validates the owner of a public key by issuing a certificate, and the process of issuing and verifying certificates is called public key infrastructure.</p>
<h4>Reading a cipher suite string</h4>
<p>A cipher suite is the combination of ciphers supported, made up of a signature algorithm used to assert the identity of the server's public key and facilitate authentication, and a key exchange or agreement algorithm used by client and server to derive the same bulk encryption symmetric key. Pre-TLS 1.3 suites read like ECDHE-RSA-AES128-GCM-SHA256: elliptic curve Diffie-Hellman ephemeral for key agreement, RSA for signatures, AES-128 in Galois Counter Mode for symmetric bulk encryption, and 256-bit SHA for HMAC integrity. TLS 1.3 shortens suites to TLS_AES_256_GCM_SHA384 because only ephemeral key agreement remains and the signature type now comes from the certificate, leaving the bulk cipher and hash in the string. When an exam scenario lists a suite, decode it token by token before answering: the first component usually names the key exchange, and questions hinge on which token performs which role rather than on remembering any single algorithm name.</p>
</div>`,
          simple: {
            title: "Suite anatomy",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="210" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="135" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">key exchange ECDHE</text><rect x="270" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">signature RSA</text><rect x="480" y="46" width="210" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="585" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">bulk AES-GCM + hash</text></svg>`,
          },
          artifact: {
            caption: "Cipher suite decode: ECDHE-RSA-AES128-GCM-SHA256",
            type: "code",
            body: `SUITE: ECDHE-RSA-AES128-GCM-SHA256   (pre-TLS 1.3 form)

ECDHE        elliptic curve Diffie-Hellman Ephemeral
             -> key agreement: both sides derive the same session key
RSA          -> signature algorithm: authenticates the server key
AES128-GCM   -> 128-bit AES, Galois Counter Mode: symmetric bulk cipher
SHA256       -> 256-bit SHA for HMAC integrity

TLS 1.3 EQUIVALENT: TLS_AES_256_GCM_SHA384
  - ephemeral key agreement only
  - signature type carried in the certificate, not the suite
  - suite lists bulk cipher + hash alone

KEY EXCHANGE PUZZLE
symmetric: fast bulk, hard key distribution
asymmetric: easy key distribution, too slow for bulk
solution: asymmetric bootstraps a symmetric session key`,
            notes: `<p><span class="an">Read</span>The decode maps each suite token to its role, which is the exact exam skill. Note the TLS 1.3 change: signature moves into the certificate, so only bulk cipher and hash remain in the suite name.</p>`,
          },
          diagram: {
            title: "Signature verification flow",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="30" width="160" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="110" y="52" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">sender: hash msg</text><text x="110" y="72" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">sign w/ private key</text><rect x="280" y="30" width="160" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">message + signature</text><rect x="530" y="30" width="160" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="610" y="52" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">receiver: verify</text><text x="610" y="72" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">pub key + re-hash</text><line x1="190" y1="55" x2="272" y2="55" stroke="hsl(217 32% 30%)"/><polygon points="280,55 270,50 270,60" fill="hsl(217 32% 30%)"/><line x1="440" y1="55" x2="522" y2="55" stroke="hsl(217 32% 30%)"/><polygon points="530,55 520,50 520,60" fill="hsl(217 32% 30%)"/><text x="360" y="140" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">hashes match: integrity + origin proven</text><text x="360" y="170" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">receiver can decrypt but not create = non-repudiation</text></svg>`,
          },
          recall: `A cipher suite bundles key exchange, signature algorithm and bulk cipher; ECDHE-RSA-AES128-GCM-SHA256 decodes left to right, and TLS 1.3 drops the signature into the certificate. Digital signatures combine hash with private-key encryption to give authentication plus non-repudiation.`,
          quiz: [
            {
              q: `In the suite ECDHE-RSA-AES128-GCM-SHA256, which component lets the client and server derive the same symmetric bulk key?`,
              o: [
                "RSA, because it signs the certificate",
                "ECDHE, the ephemeral Diffie-Hellman key agreement",
                "AES128-GCM, the Galois Counter Mode encryption",
                "SHA256, the integrity hash",
              ],
              a: 1,
              why: `The key exchange component, here ECDHE, is what both sides run to derive the same bulk encryption session key.`,
              d: {
                0: `RSA in the string signs; the key-agreement component, ECDHE, is what both sides actually run to derive the same bulk key.`,
                2: "AES-GCM encrypts bulk data after the key exists; it derives nothing.",
                3: "SHA256 provides handshake integrity; it contributes no shared secret.",
              },
            },
            {
              q: "Why does a digital signature deliver non-repudiation that a shared-secret MAC cannot?",
              o: [
                "Because MACs use weaker 128-bit hashes",
                `Because only the private key holder could have created the signature, and the receiver can verify but not produce it`,
                "Because signatures are always longer than MACs",
                "Because MACs cannot protect integrity, only confidentiality",
              ],
              a: 1,
              why: `The guide's test: the recipient can decrypt authentication and integrity data but cannot encrypt it, so the sender cannot deny authorship; both parties know a MAC secret.`,
              d: {
                0: `MAC strength is not the discriminator, since both mechanisms competently protect integrity; the difference is who holds the secret.`,
                2: "Signature length is irrelevant; non-repudiation comes from key asymmetry, not size.",
                3: `MACs protect integrity fine; what they cannot do is prove which party created the tag, because both sides hold the same secret.`,
              },
            },
            {
              q: `Per the artifact's TLS 1.3 note, why does TLS_AES_256_GCM_SHA384 name no signature algorithm?`,
              o: [
                "TLS 1.3 removed authentication entirely",
                `The signature type is supplied by the certificate, and only ephemeral key agreement is supported`,
                "RSA signatures are renamed AES in 1.3",
                "The hash field doubles as the signature field",
              ],
              a: 1,
              why: `TLS 1.3 supports only ephemeral key agreement and carries the signature type in the certificate, so the suite lists just bulk cipher and hash.`,
              d: {
                0: `TLS 1.3 did not remove authentication; it moved the signature declaration into the certificate.`,
                2: "RSA was not renamed; it simply no longer appears in 1.3 suite names.",
                3: "The hash field remains the integrity component; it never doubled as the signature field.",
              },
            },
            {
              q: `Your TLS 1.3 endpoint is publicly trusted and renews without human touch. Which mechanism from the earlier PKI-operations material renews the certificate automatically, and which outage class did that automation eliminate?`,
              o: [
                `ACME validation and automated issuance; it eliminated the forgotten-renewal outage, the single most common TLS failure in practice`,
                "OCSP stapling; it eliminated revocation-related outages",
                "IKE phase 2; it eliminated rekey outages",
                "Certificate transparency; it eliminated mis-issuance outages",
              ],
              a: 0,
              why: `ACME, via certbot, step-ca or cert-manager, validates domain control and renews on schedule, killing the lapsed-certificate outage; stapling, IKE and CT address revocation freshness, VPN rekeying and mis-issuance visibility respectively.`,
              d: {
                1: `OCSP stapling improves revocation-check freshness and efficiency; certificates still expire on their validity dates no matter how revocation is checked.`,
                2: `IKE negotiates IPsec security associations in two phases, VPN territory entirely unrelated to publicly trusted web certificates.`,
                3: `Certificate transparency logs expose mis-issued certificates; they neither renew anything nor prevent expiry.`,
              },
            },
          ],
          puzzle: {
            q: `A scanner flags TLS_AES_128_GCM_SHA256 as missing a signature algorithm and marks the connection unauthenticated. The server's certificate is valid and the handshake completes cleanly. What did the scanner's author assume, and what does the short suite actually indicate?`,
            hint: "Suite strings shrank in 2018. Ask where the signature went.",
            answer: `The scanner assumed pre-1.3 suite anatomy, where an RSA signature token sat in the string. The short form indicates TLS 1.3: only ephemeral key agreement exists, and the signature type is carried in the certificate, so the connection is fully authenticated. The finding is a false positive born of applying an old schema to a new format.`,
          },
          analogy: {
            model: `A cipher suite is a restaurant order. Pre-TLS 1.3 you ordered by listing every course: appetizer for key exchange, main for the bulk cipher, dessert for the hash. TLS 1.3 fixed the appetizer, ephemeral and non-negotiable, and moved the wine pairing, the signature, onto the certificate's label.`,
            breaks: `No restaurant fixes the appetizer, but TLS 1.3's deliberately narrow menu exists to make forward secrecy mandatory, so the choice learners memorized from old suites is gone by design. And unlike dinner, the wine label is verified by a third party, the certificate authority, which no restaurant promises.`,
          },
          practice: {
            worked: `Decode ECDHE-RSA-AES128-GCM-SHA256 token by token: ECDHE is the key agreement both sides run to derive the same session key; RSA is the signature algorithm authenticating the server's key; AES128-GCM is the symmetric bulk cipher in a mode that adds integrity; SHA256 is the hash for HMAC. Narrate the rule: left to right, one role per token, and exam questions hinge on matching token to role.`,
            step2: `Now the suite is TLS_AES_256_GCM_SHA384. Finish the decode: which role is absent from the string, where does it live instead, and what does that absence prove about the protocol version?`,
            step2sol: `The signature algorithm is absent, carried in the certificate instead. The absence itself identifies TLS 1.3, which supports only ephemeral key agreement; every pre-1.3 suite names its key exchange and signature explicitly.`,
            step3: `Half done: an auditor asks why RSA signatures are needed at all when ECDHE already establishes keys. Write the two-sentence answer distinguishing agreement from authentication, and name the failure that appears if signatures are dropped without a replacement.`,
            step3sol: `ECDHE agrees on a shared secret but authenticates no one; without a signature on the exchange, a man-in-the-middle runs separate ECDHE agreements with each side and reads everything. Dropping signatures without an authenticated replacement collapses the handshake into anonymous key agreement, which is why certificates and signatures bind ephemeral keys to an identity.`,
            blank: `Blank slate: given three suite strings, one TLS 1.3, one old-style with static RSA, one malformed, produce a decode sheet: a token-to-role table for each, flag which one cannot authenticate the server, and state which suite you would disable first and why.`,
          },
          critique: {
            brief: `This TLS hardening memo went to the platform team. One recommendation quietly removes the protection the rest of the memo builds.`,
            code: `TLS HARDENING RECOMMENDATION
- Enable TLS 1.3 suites (TLS_AES_256_GCM_SHA384)
- For legacy-client compatibility, also permit suites
  with static RSA key exchange (no ephemeral
  agreement) on the same listener
- Certificate validation remains the client's duty`,
            fix: `The quiet removal: static RSA key exchange provides no forward secrecy, so a compromised server private key decrypts previously captured sessions, exactly what ephemeral agreement prevents, and permitting it for compatibility reintroduces the downgrade surface TLS 1.3 deleted. Fix: keep ephemeral suites everywhere and drop static-RSA suites; treat legacy clients as legacy, and note that certificate validation failures are where real deployments actually break, so monitor them rather than delegating the duty in a memo.`,
          },
        },
        {
          id: "cry-obfuscate",
          title: "Salting, Stretching, Obfuscation & Blockchain",
          mins: 15,
          tag: "SY0-701 3.5",
          intro: `<p>Stored password hashes face offline guessing, so defenders add salt and stretch keys with PBKDF2. The same section of the exam also hides four quieter terms: homomorphic encryption, blockchain, steganography and code obfuscation.</p>`,
          explain: `<div class="explain">
<h4>Salting</h4>
<p>Passwords stored as hashes cannot be decrypted because hashing is one-way, but an attacker who captures the hash database can generate candidate hashes and look for matches. A brute-force attack runs through combinations of letters, numbers and symbols, while a dictionary attack hashes common words and phrases. Adding a salt value when creating the hash slows both attacks: the stored value is (salt + password) hashed. The salt is not kept secret, because any system verifying the hash must know it, but its presence defeats pre-computed tables of hashes such as rainbow tables, since the attacker must redo the work per unique salt.</p>
<h4>Key stretching</h4>
<p>Key stretching takes the key generated from a user password plus a random salt and repeatedly converts it to a longer, more random key, forcing the attacker through extra processing for every candidate. Password-based key derivation function 2, PBKDF2, is the widely used library implementation. The exam pairs stretching with bcrypt and PBKDF2 scenarios and expects you to connect slow derivation with offline attack resistance. Longevity is the related planning concept: confidence in a given cipher, and the consideration of how long data must stay secure, which dictates algorithm choice for archives.</p>
<h4>Obfuscation, steganography and homomorphic encryption</h4>
<p>Obfuscation is the art of making a message or code difficult to understand; developers obfuscate code to make tampering harder, though heavy obfuscation can stop the computer itself from executing it efficiently. Steganography obscures the presence of a message, for example hiding one inside a picture; the container file is called the covertext, and the exam contrast is that encryption hides the meaning while steganography hides the existence. Homomorphic encryption converts data into ciphertext that can be analyzed and worked with as if still in plaintext form, enabling mathematical operations on encrypted data without compromising the encryption, the technology behind computing on data you are not allowed to read.</p>
<h4>Blockchain</h4>
<p>Blockchain is an expanding list of transactional records secured with cryptography. Each record is a block run through a hash function, and the hash value of the previous block is included in the next block's hash calculation, so every successive block is cryptographically linked. Altering a historical block changes its hash, breaking every link after it, which is what makes the ledger tamper-evident. Exam questions test the linking mechanism itself, previous block hash inside the next block's hash, and the public distributed ledger model where all participants hold the same chain.</p>
</div>`,
          simple: {
            title: "Hardening a password hash",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="130" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">password</text><rect x="270" y="46" width="180" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">+ salt, stretch</text><rect x="500" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">PBKDF2 hash</text></svg>`,
          },
          artifact: {
            caption: "Password storage: salted and stretched",
            type: "code",
            body: `/etc/shadow style entries (illustrative)

alice:$6$saltA$9f3c...:19720:0:99999:7:::
bob:  $6$saltB$1a77...:19720:0:99999:7:::

$6$       hashing method (SHA-512 based)
saltA/B   per-user salt, stored in the clear with the hash
...       stretched hash output

FORMULA (guide): (salt + password) * SHA = stored hash

WHY SALT defeats precomputation
attacker table: hash("password123") -> one lookup
salted world:    hash(saltA + "password123") per user
                 hash(saltB + "password123") again
=> every unique salt forces recomputation
WHY STRETCH (PBKDF2) adds cost
candidate -> thousands of hash iterations -> compare`,
            notes: `<p><span class="an">Read</span>The shadow-style lines show the salt sitting in plain sight next to the hash: salts are not secret, they just break precomputed tables. The formula is the guide's own, and PBKDF2 multiplies per-guess cost on top.</p>`,
          },
          recall: `Salt defeats precomputed tables and is stored openly; key stretching via PBKDF2 makes each guess expensive. Steganography hides existence in a covertext, homomorphic encryption computes on ciphertext, and blockchain links each block's hash to the previous block's hash.`,
          quiz: [
            {
              q: `In the artifact's shadow-style entries, why is saltA visible alongside alice's hash without weakening the scheme?`,
              o: [
                "Salts are encrypted with the password before storage",
                `Salt secrecy is unnecessary; its purpose is defeating precomputed tables, not adding secrecy`,
                "The salt is only used during login, never for the stored hash",
                "Visible salts let users recover forgotten passwords",
              ],
              a: 1,
              why: `The guide states the salt is not kept secret because verifiers must know it, but it stops attackers from reusing precomputed hash tables.`,
              d: {
                0: `Salts are not encrypted; the artifact shows saltA stored in the clear next to the hash, and verifiers must know it.`,
                2: `The salt is used at every hash computation, including the one that produced the stored value; login simply repeats the recipe.`,
                3: `Recovering forgotten passwords is impossible by design because hashing is one-way, which is why reset flows exist.`,
              },
            },
            {
              q: `A hospital wants a analytics vendor to compute statistics on patient records the hospital must not disclose in readable form. Which technology fits?`,
              o: [
                "Homomorphic encryption allowing computation on ciphertext",
                "Steganography hiding records in covertext images",
                "Salting and stretching the record identifiers",
                "Blockchain linking records to prior block hashes",
              ],
              a: 0,
              why: `Homomorphic encryption enables complex mathematical operations on encrypted data without compromising the encryption.`,
              d: {
                1: `Steganography hides existence inside covertext, the opposite of what the hospital needs, which is computation over undisclosed content.`,
                2: `Salting and stretching harden stored secrets; they do not let anyone compute statistics over protected records.`,
                3: `Blockchain links records for tamper-evidence; it neither hides data nor computes on ciphertext.`,
              },
            },
            {
              q: "Which mechanism makes a blockchain historically tamper-evident?",
              o: [
                "Every block is encrypted with the network's public key",
                "Each block's hash calculation includes the previous block's hash",
                "Blocks are signed individually by a certificate authority",
                "Miners rotate symmetric keys every block",
              ],
              a: 1,
              why: `Chaining hashes means changing an old block breaks its hash and every link that follows, per the guide's description.`,
              d: {
                0: `Blocks are not encrypted with public keys, and per-block public-key encryption would not chain history; the ledger's integrity is purely hash linkage.`,
                2: `No certificate authority signs blocks; tamper-evidence comes from each block embedding the previous block's hash.`,
                3: `Key rotation by miners is not the mechanism; the chaining of hashes is what makes history tamper-evident.`,
              },
            },
            {
              q: `An operator re-encrypts the same backup file twice with openssl enc -aes-256-cbc -pbkdf2 and gets different ciphertexts, both decrypting fine with the passphrase. Which explanation from the earlier crypto material carries over directly to password salting, and which contrast does the pair illustrate?`,
              o: [
                `A fresh random salt per run changes the derived key; like per-user password salts, uniqueness defeats precomputation while staying public, and the contrast is that one guards a one-way hash while the other guards a reversible cipher's key derivation`,
                "Random ciphertext proves the cipher is weak and leaking state",
                "The passphrases silently differed between the two runs",
                "CBC mode re-randomizes the plaintext before encryption",
              ],
              a: 0,
              why: `The openssl salt sits publicly in the Salted__ header yet forces fresh key derivation per run, the same uniqueness-without-secrecy property as password salts; the difference is only which construction the randomness feeds, one-way hashing versus a KDF in front of a reversible cipher.`,
              d: {
                1: `Random output is the design goal, not a weakness alarm; IV and salt freshness is what makes the mode safe versus deterministic reuse.`,
                2: `The stem states the same passphrase decrypts both runs; only the salt and IV changed between them.`,
                3: `Modes transform ciphertext, never the plaintext itself; re-randomizing plaintext is not an operation that exists.`,
              },
            },
          ],
          puzzle: {
            q: `A leaked password file shows alice and bob with the SAME stored hash, both using salt saltA. The auditor declares a salt-reuse bug; a developer answers that identical passwords under an identical salt legitimately produce identical hashes. Who is right, and what single configuration choice makes the hashes differ even when two users pick the same password?`,
            hint: "Uniqueness of salt, not secrecy, is the design property. Ask how saltA was generated.",
            answer: `Both are conditionally right: identical hash plus identical salt means identical password, so the leak just disclosed that the two accounts share a credential. But a salt shared across all users is the bug: precomputed tables can be built once against it and reused for every account. Unique random salt per user at password-set time restores per-attacker recomputation, which is the entire point of salting.`,
          },
          analogy: {
            model: `Salting is stamping a unique serial number on every house-key blank before cutting: a burglar's pre-cut master keyring, the rainbow table, no longer fits, because each lock was cut from a differently numbered blank.`,
            breaks: `The serial number is stamped visibly on the key, and that is fine, because salts are stored in the open. The analogy breaks when the locksmith uses one serial for the whole neighborhood: precomputation pays off again, so salts must be per-user random. And stretching is different physics entirely: it does not change the key blank, it makes every cutting attempt slower.`,
          },
          practice: {
            worked: `Harden password123 for storage using the artifact's formula, salt plus password times SHA equals stored hash. Generate a unique random salt, concatenate, run through a stretching KDF with thousands of iterations, and store the salt alongside the hash. Narrate the division of labor: the salt defeats precomputation, the stretching makes each guess expensive.`,
            step2: `Now the attacker holds the hash file and ten million precomputed SHA-256 candidates. Finish: what must the attacker redo under per-user salts, and what does the PBKDF2 iteration count do to that cost?`,
            step2sol: `Re-hash every candidate with each user's individual salt, so no table is reused across accounts; PBKDF2's thousands of iterations multiply that cost per guess, turning a microsecond lookup into measurable CPU per candidate, which is precisely how stretching prices out offline attack.`,
            step3: `Half done: a vendor proposes storing session tokens with a proprietary encoder for confidentiality. You know obfuscation is not encryption. Complete the three-way comparison: what does obfuscation hide, what does encryption hide, what does steganography hide, and which exam phrase separates steganography from both?`,
            step3sol: `Obfuscation hides understandability, hard to read and reversible by design with no key; encryption hides meaning without the key; steganography hides existence inside a covertext. The exam phrase: encryption hides the meaning, steganography hides the message's existence. Tokens needing confidentiality need encryption, not encoding.`,
            blank: `Blank slate: given a shadow-style file with five entries and the artifact's formula, produce an audit note: for each entry, whether salt uniqueness holds and whether the method field indicates stretching, then the single change that most raises offline-cracking cost across all entries.`,
          },
          critique: {
            brief: `This authentication-service design note passed code review. One stored-value decision quietly re-enables the attack that salting exists to stop.`,
            code: `AUTH SERVICE DESIGN v1.2
- Passwords hashed with PBKDF2-SHA256, 10,000 iterations
- Salt: generated once at service install, reused for
  all users (stored in config)
- Salt kept secret in the config file, noted as
  extra security
- Rainbow table risk: none, per design review`,
            fix: `The enabling decision is one static salt for all users: an attacker builds a precomputed table against that salt once and reuses it for every account, the exact attack that per-user salts force an attacker to redo per row. The kept-secret note adds nothing, since any system verifying hashes must read the salt, and treating it as a control hides the real fix: a unique random salt per user, generated at password set and change time.`,
          },
        },
        {
          id: "cry-pki",
          title: "PKI, Certificates & Key Management",
          mins: 20,
          tag: "SY0-701 3.6-3.9",
          intro: `<p>PKI turns raw public keys into trusted identities through certificates. The exam drills the roles, CA versus RA, the trust hierarchy, certificate fields, and the key lifecycle from generation through escrow to revocation.</p>`,
          explain: `<div class="explain">
<h4>Key usage and the CA</h4>
<p>To receive confidential messages you publish your public key for encryption and decrypt with your private key; to authenticate you sign with your private key and others verify with your public key. Because anyone can mint a key pair, a certificate authority, the entity responsible for issuing and guaranteeing certificates, binds a public key to an identity. Registration is the process by which end users create an account with the CA and become authorized to request certificates, and a registration authority handles that identity vetting while the CA signs. The subject completes a certificate signing request, the CSR, submits it to the CA, which reviews and validates the information before signing and returning the certificate.</p>
<h4>Trust models</h4>
<p>In a single CA model one authority issues everything, and if it is compromised the entire PKI collapses. The hierarchical model has a root CA issuing certificates to intermediate CAs, which issue to leaf or end-entity subjects; every leaf traces back along a certification path called the chain of trust. The root remains a single point of failure but can be taken offline, disconnected from any network and brought online only to add or update intermediates, while online CAs handle day-to-day signing requests.</p>
<h4>Certificate fields and types</h4>
<p>A certificate wraps the subject's public key with identifying information. Key fields: serial number unique within the CA; signature algorithm used by the CA; issuer name; valid from and to dates; subject as a distinguished name whose common name should match the server FQDN or user email; the public key and algorithm; and v3 extensions covering key usage. The subject alternative name, SAN, is the preferred field for DNS names and supports multiple names, while a wildcard such as *.comptia.org covers all subdomains of the parent. Extended key usage values include server authentication, client authentication, code signing and email protection, and other certificate types include machine, user and email, code signing, root and self-signed certificates. Web server certificates come as domain validation, proving domain ownership, and extended validation, adding rigorous legal identity checks.</p>
<h4>Key lifecycle and revocation</h4>
<p>Key management spans generation, certificate generation, storage, revocation and expiration or renewal, run centrally or with each user managing their own keys. Losing a decryption key loses the data unless a backup exists, but too many backups weaken security; escrow places a key with a trusted third party. Renewal reuses the existing key, while rekeying generates a new one; root certificates may run ten years, web server certificates one. Revocation is permanent while suspension can be reversed, with codified reasons including key compromise, CA compromise, superseded and cessation of operation, and certificate hold for suspension. Browsers check status via certificate revocation lists or the faster online OCSP protocol.</p>
</div>`,
          simple: {
            title: "Chain of trust",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="180" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="130" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">root CA (offline)</text><rect x="280" y="20" width="180" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">intermediate CA</text><rect x="520" y="20" width="170" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="605" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">leaf / server</text><line x1="220" y1="42" x2="272" y2="42" stroke="hsl(217 32% 30%)"/><line x1="460" y1="42" x2="512" y2="42" stroke="hsl(217 32% 30%)"/><text x="360" y="110" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">RA vets identity, CA signs the CSR</text></svg>`,
          },
          artifact: {
            caption: "Server certificate field dump (openssl-style)",
            type: "code",
            body: `Certificate:
    Data:
        Version: 3 (0x2)
        Serial Number: 04:9a:2f:11:c8 (unique within its CA)
        Signature Algorithm: sha256WithRSAEncryption
        Issuer: C=US, O=Example CA, CN=Example Intermediate CA
        Validity
            Not Before: Jan  5 00:00:00 2026 GMT
            Not After : Jan  5 23:59:59 2027 GMT   (1-year server cert)
        Subject: C=US, O=Widget Corp, CN=portal.widget.example
        Subject Public Key Info: RSA 2048-bit
        X509v3 extensions:
            X509v3 Subject Alternative Name:
                DNS:portal.widget.example, DNS:api.widget.example
            X509v3 Extended Key Usage:
                TLS Web Server Authentication
            X509v3 Key Usage: Digital Signature, Key Encipherment`,
            notes: `<p><span class="an">Read</span>Every exam-tested field appears here: serial unique to the CA, issuer, one-year validity against a ten-year root, the CN matching the FQDN, SAN carrying the preferred DNS names including a second host, and EKU limiting use to server authentication.</p>`,
          },
          diagram: {
            title: "CSR to issued certificate",
            svg: `<svg viewBox="0 0 720 180" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="60" width="150" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">subject: CSR</text><rect x="240" y="60" width="140" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="310" y="83" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">RA: vet identity</text><text x="310" y="103" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">registration</text><rect x="440" y="60" width="120" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="500" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CA: sign</text><rect x="610" y="60" width="90" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="655" y="83" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">cert</text><text x="655" y="103" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">issued</text><line x1="180" y1="85" x2="232" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="240,85 230,80 230,90" fill="hsl(217 32% 30%)"/><line x1="380" y1="85" x2="432" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="440,85 430,80 430,90" fill="hsl(217 32% 30%)"/><line x1="560" y1="85" x2="602" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="610,85 600,80 600,90" fill="hsl(217 32% 30%)"/><text x="360" y="155" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">renew = same key | rekey = new key | revoke vs suspend (hold)</text></svg>`,
          },
          recall: `RA vets identity, CA signs the CSR, and hierarchical PKI chains leaf to intermediate to offline root. SAN is the preferred DNS name field, EKU limits purpose, renewal keeps the key while rekeying replaces it, revocation is permanent versus suspendable certificate hold, and escrow backs up keys.`,
          quiz: [
            {
              q: `In the artifact's certificate dump, which field lists portal.widget.example and api.widget.example together, and why does it exist?`,
              o: [
                "The common name, which may hold exactly one FQDN",
                `The subject alternative name, the preferred mechanism for identifying the DNS name or names of a host`,
                "The issuer distinguished name",
                "The extended key usage extension",
              ],
              a: 1,
              why: `The dump shows both names under the SAN extension, which the guide names as the preferred field for a host's DNS names, replacing single-value CN matching.`,
              d: {
                0: `The common name holds one value and is legacy; the dump shows both names under the SAN extension, which the guide names as the preferred mechanism.`,
                2: `The issuer distinguished name identifies who signed the certificate, not which names the subject answers to.`,
                3: `Extended key usage limits the certificate's purpose, such as server authentication or code signing; it carries no DNS names.`,
              },
            },
            {
              q: `A CA operator wants the signing root protected from network attack while day-to-day certificates are still issued. Which design satisfies this?`,
              o: [
                "A single online CA with a long passphrase",
                "A hierarchical PKI with an offline root CA and online intermediates",
                "Self-signed certificates on every server",
                "A web of trust where users sign each other's keys",
              ],
              a: 1,
              why: `The hierarchy lets the root stay offline, brought online only to update intermediates, while online intermediate CAs process routine requests.`,
              d: {
                0: `A single online CA is exactly the model the guide says collapses entirely on one compromise, the opposite of the protection asked for.`,
                2: `Self-signed certificates push trust distribution onto every client and provide no hierarchy or revocation.`,
                3: `A web of trust is peer signing; it offers no offline root or centralized issuance guarantees.`,
              },
            },
            {
              q: `A web server's private key is suspected stolen. The CA must immediately mark the certificate unusable, and the site will not be re-secured on the same key. Which pair of actions applies?`,
              o: [
                "Suspend with certificate hold, then renew on the existing key",
                "Revoke for key compromise, then rekey with a new key",
                "Let it expire and deploy a wildcard SAN certificate",
                "Escrow the compromised key with a third party",
              ],
              a: 1,
              why: `Key compromise is a codified revocation reason, revocation is not reversible, and generating a new key is rekeying rather than renewal.`,
              d: {
                0: `Hold is suspension, reversible, which is exactly wrong for a suspected compromise, and renewal keeps the same key the attacker may hold.`,
                2: `Expiration solves nothing on the attacker's schedule, and a wildcard or SAN certificate does not address the stolen key at all.`,
                3: `Escrow is defensive backup of keys with a third party; escrowing a compromised key archives the compromise.`,
              },
            },
            {
              q: `A retired root CA key must sign nothing for a decade, yet the organization must be able to revoke a mis-issued intermediate tomorrow. Which design pair from the earlier PKI-operations material achieves both, and what single operational discipline keeps the root trustworthy?`,
              o: [
                `An offline root, air-gapped with its key in an HSM, that issues only intermediates, while intermediates run online and are revocable via CRL or OCSP; the discipline is bringing the root online only to add or update intermediates, under dual control`,
                "An online root with daily key rotation and OCSP checking; the discipline is automation",
                "Cross-certification with a partner CA; the discipline is annual audits",
                "A bridge CA plus certificate transparency logging",
              ],
              a: 0,
              why: `The hierarchy's entire point: an offline root cannot be attacked over a network, online intermediates handle issuance and can be revoked independently, and the root stays trustworthy only if its key never touches a networked machine except under ceremony.`,
              d: {
                1: `An always-online root is the single point of compromise the hierarchy exists to avoid; rotation does not compensate for continuous network exposure.`,
                2: `Cross-certification links separate hierarchies for interoperability; it does not isolate your root from network attack.`,
                3: `A bridge CA connects hierarchies and transparency logging records issuance; neither substitutes for offline custody of the root key.`,
              },
            },
          ],
          puzzle: {
            q: `Browsers warn certificate expired for portal.widget.example, but ops renewed the certificate last week and pasted the new PEM into the load balancer. Old clients fail, new clients pass. What did the paste miss, and which PKI concept does the missing piece belong to?`,
            hint: "A certificate alone is not a chain.",
            answer: `The paste included only the leaf certificate, not the intermediate CA certificate, so clients that cannot build the chain to a trusted root fail validation even though the leaf is valid. The missing piece belongs to the chain of trust: serve the leaf plus intermediates, while roots stay in client trust stores.`,
          },
          analogy: {
            model: `PKI is the passport system: your passport is issued by a national office, whose authority traces to an internationally recognized body that every border guard already trusts in advance.`,
            breaks: `A border guard physically inspects the passport, but a browser verifies mathematical links and validity windows, so a perfectly genuine passport with broken presentation, a missing intermediate, still fails; trust here is computed, not inspected. And passports expire gracelessly at midnight, which is why automation, not vigilance, is the operational answer.`,
          },
          practice: {
            worked: `Validate the artifact dump: subject CN portal.widget.example matches the host, SAN lists portal and api, validity one year, issuer Example Intermediate CA. Reason: the leaf looks fine, but validation continues up the chain, find the intermediate, then confirm the root sits in the trust store. Narrate the walk: leaf, then intermediate, then root, checking names, dates and key usage at each link.`,
            step2: `Now the key is suspected stolen. Finish the two-action sequence with exact vocabulary: the irreversible marking, its reason code, and the key decision that follows.`,
            step2sol: `Revoke with reason key compromise, because revocation is permanent, then rekey, generating a new key pair, rather than renew, which reuses the existing key. Publish status via CRL or the faster OCSP so relying parties can check.`,
            step3: `Half done: an internal service needs certificates covering five hostnames on one box, renewed automatically. You know SAN carries multiple names. Complete the design: which automation protocol issues and renews, which validation proves control, and which certificate type must never face the public?`,
            step3sol: `ACME issues and renews automatically after validating domain control through an HTTP or DNS challenge, and SAN carries all five names. A self-signed certificate must not face public clients, because they cannot build a chain to it; self-signed certificates are for internal trust-store distribution only.`,
            blank: `Blank slate: given an openssl-style dump with one deliberately wrong field, a mismatched CN or SAN, lapsed validity, or wrong EKU, produce a finding sheet: the failing field, the exact client-visible symptom, and the correction stated in PKI vocabulary.`,
          },
          critique: {
            brief: `This key-management runbook step looks conservative. It quietly selects the wrong lifecycle operation for the situation.`,
            code: `RUNBOOK - SUSPECTED KEY EXPOSURE
1. Suspend the certificate (certificate hold) so it
   can be restored if the alarm is false
2. Renew the certificate on the existing key pair to
   keep the same identity
3. Update the load balancer with the new certificate`,
            fix: `Two wrong calls for a suspected compromise: suspension via certificate hold is the reversible mechanism for temporary doubts, but key compromise is a codified revocation reason because a stolen key never becomes unstolen; and renewing on the existing key keeps the exposed key in service, defeating the exercise. Fix: revoke for key compromise, rekey with a fresh pair, then reissue. Hold-plus-renew is the runbook for a server that is briefly offline, not for a private key that may have been copied.`,
          },
        },
      ],
      challenge: [
        {
          q: `A signing service must guarantee that a vendor cannot deny submitting an approved invoice file. Which mechanism provides this?`,
          o: [
            "SHA-256 checksum published on a dashboard",
            "Digital signature created with the vendor's private key",
            "AES-256 encryption of the invoice at rest",
            "PBKDF2 stretching of the vendor's password",
          ],
          a: 1,
          why: `Only a private-key digital signature gives non-repudiation: the receiver can verify but cannot create the signature.`,
          d: {
            0: `A published SHA-256 checksum proves the file is unchanged; anyone can compute a hash, so it binds content but never binds it to a specific signatory.`,
            2: `AES-256 at rest protects confidentiality of the stored invoice; it creates no verifiable artifact tying the submission to the vendor's identity.`,
            3: `PBKDF2 stretching hardens a password against offline guessing; it has no relationship to proving who submitted a file.`,
          },
        },
        {
          q: `A suite string reads TLS_AES_128_GCM_SHA256 with no key exchange or signature component. What does this indicate?`,
          o: [
            "The connection is unauthenticated and should be blocked",
            "A TLS 1.3 suite: ephemeral key agreement only, signature type in the certificate",
            "A pre-1.3 suite with RSA fields stripped for brevity",
            "A malformed suite that clients will reject",
          ],
          a: 1,
          why: `TLS 1.3 supports only ephemeral key agreement and carries the signature type in the certificate, leaving bulk cipher and hash in the name.`,
          d: {
            0: `The connection is fully authenticated; the signature type moved into the certificate rather than disappearing, so blocking on the short suite name is the scanner's error, not a security property.`,
            2: `Pre-1.3 suites always name the key exchange and signature explicitly; the missing fields are the 1.3 design, not a stripped-down legacy form.`,
            3: `The suite is the canonical TLS 1.3 form that every 1.3 client accepts; malformed suites are rejected during negotiation, which is not what happens here.`,
          },
        },
        {
          q: `An attacker with a stolen hash database builds lookup tables once and cracks every unsalted account instantly, but each salted account needs its own recomputation. The salt works because:`,
          o: [
            "It is encrypted separately and kept secret",
            "It forces per-user recomputation, defeating precomputed tables",
            "It lengthens the password beyond brute-force range",
            "It converts the one-way hash into a reversible cipher",
          ],
          a: 1,
          why: `The salt's known value mixes into each hash so precomputed tables no longer match; secrecy is not required, only uniqueness.`,
          d: {
            0: `Salts are not secrets; the artifact shows them stored in the clear beside the hashes, because any system verifying a hash must read the salt.`,
            2: `Lengthening the password would help, but the salt does not change the password; it changes the input to each hash computation, forcing recomputation per unique salt.`,
            3: `Hashing stays one-way with or without salt; a salt cannot make a one-way function reversible, which is the point of the design.`,
          },
        },
        {
          q: `Which certificate model leaves the entire PKI exposed to a single compromise of one component?`,
          o: [
            "Hierarchical model with an offline root",
            "Single CA issuing all certificates directly",
            "Cross-certification between two organizations",
            "Bridge CA connecting separate hierarchies",
          ],
          a: 1,
          why: `The guide's single CA model states that if the CA is compromised, the entire PKI collapses.`,
          d: {
            0: `The hierarchical model's offline root is specifically the design that avoids single-component collapse at the top, since intermediates can be revoked and reissued while the root stays air-gapped.`,
            2: `Cross-certification links two separate hierarchies; it spreads trust but does not concentrate issuance under one component the way the single-CA model does.`,
            3: `A bridge CA connects hierarchies for interoperability; the single-point-of-failure property in the stem is the single CA model's defining weakness.`,
          },
        },
        {
          q: `A certificate for shop.widget.example must also secure pay.widget.example without a second purchase. Which field solves this?`,
          o: [
            "Extended key usage set to server authentication",
            "Subject alternative name listing both DNS names, or a wildcard *.widget.example",
            "The serial number extended to two entries",
            "Key usage flagged for digital signature",
          ],
          a: 1,
          why: `SAN carries multiple DNS names and wildcards extend validity to all subdomains of the parent domain.`,
          d: {
            0: `Extended key usage limits the certificate's purpose, such as server authentication; it cannot carry a second hostname.`,
            2: `The serial number is a single unique identifier within the CA; it is not a name-bearing field and holds no entries.`,
            3: `Key usage flags describe permitted cryptographic operations, like digital signature or key encipherment; they never carry DNS names.`,
          },
        },
      ],
    },
    {
      id: "sec-arch",
      title: "Architecture & Identity",
      code: "AR4",
      skill: `Given an SY0-701 scenario, design the zone or cloud responsibility split, choose the authentication and authorization model, and pick the resiliency metric.`,
      blurb: `Enterprise network design, cloud models and shared responsibility, IAM from factors to Kerberos, and resiliency with backups and sites.`,
      tags: `dmz zero trust iaas paas saas shared responsibility aaa kerberos radius oauth saml raid rto rpo backup sites`,
      subs: [
        {
          id: "arch-ent",
          title: "Secure Enterprise Network Design",
          mins: 20,
          tag: "SY0-701 Section 5",
          intro: `<p>Enterprise security starts with where devices sit: zones, DMZs, inline versus monitoring placement, and fail-open versus fail-closed behavior. Layer that over secure protocol choices and the section's scenario questions become mechanical.</p>`,
          explain: `<div class="explain">
<h4>Devices and their layers</h4>
<p>Switches forward frames at layer 2 using MAC addresses and carve out VLANs; wireless access points bridge cabled and wireless clients at layer 2; routers forward packets at layer 3 using IP addresses; firewalls apply ACLs to traffic at layer 3 or higher; load balancers distribute traffic at layer 4 or above; and DNS servers resolve FQDNs at layer 7. A network segment is a set of hosts communicating freely at layer 2; segregation restricts how segments talk. Zones are areas sharing one security configuration, separated by VLANs and controlled by firewalls between them.</p>
<h4>Zones, DMZ and traffic directions</h4>
<p>The intranet holds trusted hosts the organization owns; the extranet holds semi-trusted business partners, suppliers and customers; the internet or guest zone permits anonymous untrusted access. Internet-facing hosts belong in a DMZ, the perimeter network where external clients reach web servers without endangering the internal network; a triple-homed firewall establishes a DMZ with one appliance holding a DMZ interface, a public interface and a LAN interface. North-south traffic flows into and out of the data center, while east-west traffic moves between servers inside it, and most data center traffic is east-west, which is why internal segmentation matters as much as the perimeter.</p>
<h4>Placement, passive and active, fail modes</h4>
<p>Preventive controls sit at segment borders; detective controls monitor inside the perimeter for traffic that evaded them. Passive controls need no agent or credential, while active controls exchange data with hosts or require configuration. Inline devices sit in the cable path with no IP or MAC of their own; SPAN or mirror ports receive frame copies on a switch but drop errored frames and can drop frames under load, while a TAP physically copies every frame. Fail-open preserves access on failure, prioritizing availability, and fail-closed blocks access, prioritizing confidentiality and integrity. Layer 2 attacks exploit this space: MAC spoofing, ARP poisoning with unsolicited replies, and MAC flooding that exhausts a switch's address table; mitigations include port security, MAC limiting, DHCP snooping and NAC health policies.</p>
<h4>Secure protocols and firewalls</h4>
<p>Packet-filtering firewalls are stateless ACL engines; stateful inspection tracks sessions in a state table and verifies the TCP three-way handshake at layer 4 or protocol-to-port matching at layer 7. Proxies can be transparent or require client configuration, and reverse proxies accept inbound public requests at the edge. VPNs encrypt remote access; IPsec operates at layer 3 with AH for integrity, ESP for encryption plus integrity, transport mode host-to-host and tunnel mode gateway-to-gateway, negotiated by IKE in two phases; TLS VPNs like OpenVPN run at the application layer. Split tunnel sends internet traffic natively while full tunnel routes it through corporate mediation for better security.</p>
</div>`,
          simple: {
            title: "Zone map",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">internet</text><rect x="240" y="46" width="170" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="325" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">DMZ: web, mail</text><rect x="470" y="46" width="220" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">intranet: trusted</text></svg>`,
          },
          artifact: {
            caption: "Using Secure Protcols.txt — reference artifact excerpt",
            type: "policy",
            body: `USING SECURE PROTCOLS (course reference artifact, excerpt)

"Videoconferencing tools often rely on HTTPS, but secure versions of the
Session Initiation Protocol (SIP) and the Real-time Transport Protocol
(RTP) exist in the form of SIPS and SRTP..."

"A secure version of the Network Time Protocol (NTP) exists and is called
NTS... NTS does not protect the time data. Instead, it focuses on
authentication to make sure that the time information is from a trusted
server and has not been changed in transit."

"FTP has largely been replaced by a combination of HTTPS file transfers and
SFTP or FTPS... Directory services like LDAP can be moved to LDAPS...
shell access, which was once accomplished via telnet and is now almost
exclusively done via SSH..."

"Routing... protocols like BGP lack built-in security features... attacks
such as BGP hijacking remain possible. DHCP does not offer a secure
protocol, and protection relies on detection and response."`,
            notes: `<p><span class="an">Read</span>The artifact is the exam's protocol-substitution table: SIPS and SRTP for voice and video, NTS authenticating rather than encrypting time, SFTP or FTPS for files, LDAPS for directories, SSH for shell. Note the honest gaps: BGP and DHCP still lack secure protocols, so design around them.</p>`,
          },
          diagram: {
            title: "Triple-homed firewall and zones",
            svg: `<svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="85" width="130" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="115" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">internet</text><rect x="230" y="85" width="150" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="305" y="108" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">firewall</text><text x="305" y="126" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">triple-homed</text><rect x="450" y="30" width="240" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="570" y="57" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">DMZ: web / mail</text><rect x="450" y="145" width="240" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="570" y="172" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">LAN: trusted</text><line x1="160" y1="110" x2="222" y2="110" stroke="hsl(217 32% 30%)"/><polygon points="230,110 220,105 220,115" fill="hsl(217 32% 30%)"/><line x1="380" y1="100" x2="442" y2="57" stroke="hsl(217 32% 30%)"/><line x1="380" y1="120" x2="442" y2="167" stroke="hsl(217 32% 30%)"/><text x="360" y="30" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">public iface</text><text x="360" y="200" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">DMZ iface + LAN iface</text></svg>`,
          },
          recall: `Switches are layer 2, routers layer 3, firewalls ACL-driven stateful or stateless; internet-facing hosts live in a DMZ behind a triple-homed firewall. SPAN drops frames under load while a TAP copies all; fail-open favors availability, fail-closed favors CIA. Substitute SIPS, SRTP, SFTP, LDAPS, SSH for their insecure ancestors.`,
          quiz: [
            {
              q: `Per the artifact, an organization needs authenticated, tamper-proof time source but does not require the time data itself to be confidential. Which protocol and property apply?`,
              o: [
                "SNTP, which encrypts time values with AES",
                `NTS, which authenticates that time data came from a trusted server and was unchanged in transit`,
                "NTPsec, which tunnels time over SSH",
                "PTP, which signs each timestamp",
              ],
              a: 1,
              why: `The artifact states NTS relies on TLS but protects authenticity, not the time data's secrecy: trusted server and unmodified in transit.`,
              d: {
                0: `SNTP is simplified NTP and adds no authentication; the artifact's point is that NTS authenticates the time source without encrypting the time values.`,
                2: `Tunneling time over SSH is not the guide's mechanism; the stem's requirement of trusted-server authentication with no confidentiality need maps to NTS.`,
                3: `PTP is the precision time protocol for latency-sensitive synchronization, and it does not sign individual timestamps per the artifact.`,
              },
            },
            {
              q: `A monitoring sensor must receive a copy of every frame on a link, including errored frames, without switch resource limits. Which deployment fits?`,
              o: [
                "A SPAN mirror port configured for all VLANs",
                "A network TAP physically copying the signal from the cabling",
                "An inline IPS bridged between router and switch",
                "A wireless analyzer capturing beacons",
              ],
              a: 1,
              why: `SPAN copies can drop errored frames and frames under heavy load, while a TAP copies every single frame.`,
              d: {
                0: `SPAN is precisely the mechanism that drops errored frames and sheds load, the negation of the requirement.`,
                2: `An inline IPS sits in the traffic path and can affect it; the requirement is passive full-fidelity capture.`,
                3: "Wireless analyzers capture radio traffic, not switched wired frames on a specific link.",
              },
            },
            {
              q: `A gateway security appliance must block all traffic when it fails, prioritizing confidentiality over availability. Which failure mode is configured?`,
              o: [
                "Fail-open",
                "Fail-closed",
                "Passive monitoring",
                "Bridged transparent mode",
              ],
              a: 1,
              why: `Fail-closed blocks access on failure and prioritizes confidentiality and integrity; fail-open preserves availability instead.`,
              d: {
                0: `Fail-open preserves access on failure, the opposite prioritization; the stem demands blocking on failure.`,
                2: `Passive monitoring observes without enforcing; a failure mode of blocking presupposes an inline control.`,
                3: "Bridged transparent mode describes placement and addressing, not failure behavior.",
              },
            },
            {
              q: `Your earlier DNS work showed resolvers caching answers until each record's TTL lapses. In an enterprise zone design, which earlier-DNS fact makes instant failover to the DR site via DNS a false promise, and what must accompany the DNS change?`,
              o: [
                `Cached records live until their TTL expires, so publish the change with a lowered TTL in advance and pair DNS with health checks or a load-balancing layer for genuinely fast failover`,
                "DNS changes propagate instantly to all resolvers worldwide",
                "Lowering the TTL after the failover is the standard practice",
                "CNAME chains make failover instant because aliases resolve recursively",
              ],
              a: 0,
              why: `Resolvers serve the old answer until each hop's TTL lapses, and a CNAME chain caches at every hop, the earlier lesson's two-hop trap. Lower TTLs before the event, restore them after, and back the switch with active health checking or users sit on stale records for hours.`,
              d: {
                1: `Propagation is bounded by caching, which is the entire reason TTL exists; instant worldwide updates is precisely the assumption the earlier DNS lesson dismantled.`,
                2: `The standard practice is lowering TTL BEFORE the change and restoring it after; lowering during the outage only helps resolvers that happen to re-query.`,
                3: `CNAME chains add hops that each cache under their own TTL, making staleness worse rather than better.`,
              },
            },
          ],
          puzzle: {
            q: `A datacenter's perimeter firewall logs are pristine, yet the database server was reached laterally from a compromised web server. The architect points at the diagram: everything inside the perimeter is one flat segment. Which traffic-direction term did the design ignore, and which single zone change would have contained the blast radius?`,
            hint: `The perimeter guards north-south. The attack traveled the direction most datacenter traffic actually flows.`,
            answer: `The design ignored east-west traffic, server-to-server flows inside the perimeter, which dominate datacenter traffic. Separating the web tier and database tier into different zones with a controlled boundary between them would have contained the compromise to the web tier instead of exposing the database to lateral movement.`,
          },
          analogy: {
            model: `A perimeter-only network is a castle with one mighty gate and no walls inside: once any visitor passes the gate, they may walk into the treasury, the kitchen and the king's bedroom unchallenged.`,
            breaks: `Castles repel slow sieges, but networks face automated lateral movement in minutes, so interior walls matter as much as the gate. And a castle's rooms are fixed in stone, while zones are VLANs and policy that drift with every deployment, which is why segmentation pairs with NAC and health checks rather than standing alone.`,
          },
          practice: {
            worked: `Place these devices by layer: switch, router, stateful firewall, load balancer, DNS server. Reason from what each reads to decide: MAC addresses for the layer-2 switch, IP addresses for the layer-3 router, sessions and protocol-to-port for the stateful firewall, connections for the layer-4 load balancer, names for the layer-7 DNS server. Narrate the interrogation, because device-placement questions are always this question in disguise.`,
            step2: `Now place the control: a monitoring sensor must see every frame on a link, including errored ones. Finish: SPAN or TAP, and state the one limitation of the loser.`,
            step2sol: `TAP: it physically copies every frame, including errored frames and frames under load. SPAN drops errored frames and can drop frames when the switch is busy, which disqualifies it whenever completeness is the requirement.`,
            step3: `Half done: a branch gateway must fail safely for two assets, the cardholder database gateway and the guest Wi-Fi controller. You know fail-closed favors confidentiality and integrity. Complete both decisions and name the tradeoff each choice makes explicit.`,
            step3sol: `Cardholder gateway: fail-closed, blocking rather than passing unfiltered, sacrificing availability to protect confidentiality and integrity. Guest controller: fail-open, because losing guest internet is acceptable while bricking the portal protects nothing sensitive. Each choice states which triad element you sacrifice when the control itself fails.`,
            blank: `Blank slate: given a flat datacenter diagram with web, app, database and backup tiers, produce a segmentation plan: zone boundaries, a traffic-direction matrix of permitted inter-zone flows, and the one existing flow whose removal most shrinks lateral-movement paths.`,
          },
          critique: {
            brief: `This DMZ design note from a contractor sounds textbook. One placement quietly defeats the DMZ's purpose.`,
            code: `DMZ DESIGN NOTE
- Triple-homed firewall: WAN, DMZ, LAN interfaces
- Web servers in DMZ, back-end database in LAN
- For performance, the LAN database may open sessions
  outward to the DMZ web servers directly on 3306
- IDS deployed via SPAN port on the LAN switch`,
            fix: `The defeating placement: allowing the LAN database to initiate sessions into the DMZ reverses the direction the DMZ exists to enforce, giving a compromised web server a database-initiated path for exfiltration and pivoting. Fix: the DMZ initiates toward the LAN on specific ports, and the LAN never initiates toward the DMZ. Secondary note: the SPAN-based IDS drops frames under load, so the design should either accept degraded visibility or use a TAP.`,
          },
        },
        {
          id: "arch-firewalls",
          title: "Firewall technologies & IPsec",
          mins: 17,
          tag: "SY0-701 5.5-5.6",
          intro: `<p>Firewalls are the exam's deepest device family: stateless ACL engines, stateful session trackers, proxies, WAFs and next-generation blends each inspect at a different layer. IPsec then supplies the encrypted tunnels, with AH versus ESP and transport versus tunnel mode as the classic discrimination questions.</p>`,
          explain: `<div class="explain">
<h4>Stateless filtering versus stateful inspection</h4>
<p>Packet-filtering firewalls are the earliest type, configured with an access control list in which each rule matches a packet type and takes a deny or accept action. They inspect IP packet headers and filter ingress and egress traffic, and are stateless: no session information is preserved, so processing effort is lowest but multi-packet attacks succeed. Stateful inspection firewalls track sessions in a state table; packets belonging to an existing connection pass unmonitored to conserve processing effort. Stateful inspection runs at two layers. At the transport layer the firewall examines the TCP three-way handshake, syn, syn/ack, ack, dropping deviations as malicious flooding or session hijacking. At the application layer it verifies the application protocol matches the port, such as HTTP web traffic using port 80. On Linux, iptables edits the kernel firewall's rules, organized into chains such as input, each with a default policy of drop or allow.</p>
<h4>Application-layer inspection, WAF, UTM and NGFW</h4>
<p>Deep packet inspection parses payload contents rather than headers alone, and application-layer filtering is typically implemented as a proxy. A non-transparent proxy requires the client to be configured with its address and port; a transparent proxy intercepts traffic without client reconfiguration; a reverse proxy accepts protocol-specific inbound requests from public clients at the network edge. A web application firewall protects web servers and their back-end databases specifically against code injection and denial of service, using application-aware rules. Unified threat management centralizes firewall, antimalware, spam filtering and VPN in one appliance, at the cost of a single point of failure and latency under load; a next-generation firewall instead combines application-aware and user-based filtering with IPS capability. Host-based firewalls run as software protecting a single host; NOS firewalls run under Windows or Linux servers.</p>
<h4>Router ACLs and appliance placement</h4>
<p>Routers apply ACLs to traffic passing in or out of a segment at layer 3 or higher, making every router a basic packet filter before a dedicated appliance appears. Standalone firewall appliances deploy routed, performing forwarding between subnets at layer 3, or bridged, inspecting traffic between two nodes such as a router and switch at layer 2. Placement follows inspection depth: stateless ACLs and NAT at the perimeter, the WAF in the DMZ in front of published web applications, and NGFW or UTM at zone boundaries.</p>
<h4>IPsec: AH, ESP, modes and IKE</h4>
<p>IPsec operates at the network layer, securing traffic without per-application support, unlike TLS VPNs such as OpenVPN. The authentication header hashes the whole packet, IP header included, together with a shared secret and adds the HMAC as an integrity check value, providing integrity but no confidentiality. Encapsulating security payload adds a header, trailer and ICV and can encrypt the packet, providing confidentiality with optional authentication and integrity. Transport mode secures host-to-host traffic on a private network, encrypting only the payload while the IP header stays readable; tunnel mode, the router implementation for gateway-to-gateway VPNs, encrypts the entire packet and encapsulates it under a new IP header. Internet Key Exchange negotiates the security associations in two phases: phase 1 authenticates peers with certificates or pre-shared keys and runs Diffie-Hellman agreement; phase 2 chooses the ciphers and key sizes for AH and ESP over that channel. Clients then pick split tunnel or full tunnel, the latter mediating everything through corporate security.</p>
</div>`,
          simple: {
            title: "Firewall stack",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">packet filter L3</text><rect x="210" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="290" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">stateful L4</text><rect x="395" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="470" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">proxy / L7</text><rect x="570" y="46" width="130" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="635" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">NGFW + IPS</text></svg>`,
          },
          artifact: {
            caption: "iptables ruleset (guide example, Section 5.8)",
            type: "code",
            body: `LINUX IPTABLES (guide example: drop one hostile host, allow
ICMP echo, DNS and web from the local subnet)

iptables -A INPUT -s 10.1.0.192 -j DROP
iptables -A INPUT -p icmp -s 10.1.0.0/24 -j ACCEPT
iptables -A INPUT -p udp --dport 53 -j ACCEPT
iptables -A INPUT -p tcp --dport 80 -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -j ACCEPT

CHAINS: INPUT (to local host), FORWARD, OUTPUT
each chain has a default policy: DROP or ACCEPT
stateless match: header fields only, no session state
rules apply in order; first matching rule wins`,
            notes: `<p><span class="an">Read</span>Each rule matches header fields and jumps to a target, and the input chain's default policy catches anything unmatched; rules apply in order, so the early DROP for 10.1.0.192 outranks the later port accepts. This is stateless filtering in its purest form, and the guide pairs it with the state table that lets a stateful firewall pass established traffic unmonitored.</p>`,
          },
          diagram: {
            title: "IPsec ESP tunnel mode packet",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><text x="360" y="30" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">tunnel mode: whole original packet encrypted</text><rect x="25" y="70" width="110" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="80" y="99" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">new IP hdr</text><rect x="155" y="70" width="80" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="195" y="99" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">ESP hdr</text><rect x="255" y="70" width="250" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="380" y="92" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">orig IP hdr + payload</text><text x="380" y="110" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">encrypted</text><rect x="525" y="70" width="90" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="570" y="92" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">ESP</text><text x="570" y="110" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">trailer</text><rect x="635" y="70" width="60" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="665" y="99" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">ICV</text><line x1="135" y1="95" x2="147" y2="95" stroke="hsl(217 32% 30%)"/><line x1="235" y1="95" x2="247" y2="95" stroke="hsl(217 32% 30%)"/><line x1="505" y1="95" x2="517" y2="95" stroke="hsl(217 32% 30%)"/><line x1="615" y1="95" x2="627" y2="95" stroke="hsl(217 32% 30%)"/><text x="360" y="170" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">transport mode: IP header stays plaintext, payload only</text></svg>`,
          },
          recall: `Packet filtering is stateless ACL matching; stateful inspection keeps a state table and verifies the three-way handshake at layer 4 and protocol-to-port at layer 7. WAFs guard web apps, UTM centralizes at the cost of a single point of failure, NGFW blends app and user filtering with IPS. IPsec AH authenticates, ESP encrypts; transport mode keeps the IP header, tunnel mode wraps everything under a new header negotiated by IKE in two phases.`,
          quiz: [
            {
              q: `Per the artifact's ruleset, a packet arrives from 10.1.0.192 destined for TCP port 443. What happens and why?`,
              o: [
                "It is accepted by the port 443 rule because rules match in parallel",
                "It is dropped by the first matching rule for source 10.1.0.192",
                "It is dropped by the chain's default policy after no match",
                "It is forwarded to the FORWARD chain for a routing decision",
              ],
              a: 1,
              why: `Rules apply in order and the artifact drops traffic from 10.1.0.192 first, so the later port 443 accept never applies to that host.`,
              d: {
                0: `Rules do not match in parallel; the artifact's own annotation states rules apply in order with the first match winning.`,
                2: `A rule matched, so the default policy never applies; that fallback exists only for unmatched packets.`,
                3: `The INPUT chain governs traffic to the local host; FORWARD is for routed traffic, and nothing in the stem routes the packet.`,
              },
            },
            {
              q: `A gateway-to-gateway VPN between two branch offices must encrypt the entire original packet, including both IP headers, across the internet. Which IPsec configuration fits?`,
              o: [
                "AH in transport mode, hashing each packet's header",
                "ESP in tunnel mode with a new IP header encapsulating the packet",
                "ESP in transport mode with only the payload encrypted",
                "IKE phase 2 negotiating without any security association established",
              ],
              a: 1,
              why: `Tunnel mode encrypts the whole packet and encapsulates it under a new IP header for gateway-to-gateway VPNs; ESP supplies the encryption AH lacks.`,
              d: {
                0: `AH hashes including the IP header but provides no confidentiality, and transport mode leaves the header readable; both fail the encrypt-everything requirement.`,
                2: `Transport mode keeps the original IP header exposed and suits host-to-host links, not the gateway-to-gateway site link described.`,
                3: `IKE phase 2 negotiates ciphers over a channel that phase 1 already authenticated with Diffie-Hellman; negotiation without phase 1 is not how the two-phase design works.`,
              },
            },
            {
              q: `Which control inspects HTTP payloads, blocks SQL injection against a published web application, and sits closest to the web server in the DMZ?`,
              o: [
                "A stateless packet-filtering ACL on the border router",
                "A web application firewall enforcing application-aware rules at the server",
                "A transparent proxy enforcing URL and content categorization for users",
                "A UTM appliance combining antimalware, VPN and spam filtering",
              ],
              a: 1,
              why: `WAFs protect web servers and their back-end databases from code injection and DoS using application-aware rules and application-specific intrusion detection.`,
              d: {
                0: "A stateless border ACL matches headers only and never inspects HTTP payloads.",
                2: `A transparent proxy serves user outbound browsing with categorization; it does not sit in the DMZ shielding a published application from injection.`,
                3: `UTM centralizes many functions, but the question asks for the control purpose-built against web application injection, and UTM's known costs are single point of failure and latency.`,
              },
            },
            {
              q: `Your earlier segmentation lab put an ACL-controlled layer-3 boundary in front of a cardholder VLAN. At exam depth: which state-table behavior of a stateful firewall closes which loophole a stateless ACL leaves open, and what does it still not inspect?`,
              o: [
                `It verifies the TCP three-way handshake and tracks sessions, dropping out-of-state and unsolicited packets that a stateless ACL would pass; it still does not parse application payloads the way a WAF or deep inspection would`,
                "The state table encrypts all transit traffic automatically",
                "Statefulness makes boundary ACLs unnecessary on the segment",
                "Stateful inspection parses SQL injection payloads inside HTTP bodies",
              ],
              a: 0,
              why: `Stateful inspection validates the handshake and tracks sessions, so packets claiming an existing connection without one, and unsolicited responses, are dropped, loopholes a header-matching ACL cannot see. It remains session-oriented: payload-level attacks need layer-7 inspection.`,
              d: {
                1: `Stateful firewalls do not encrypt; IPsec or TLS adds confidentiality, and inspection and encryption are different jobs on different layers.`,
                2: `ACLs still enforce coarse policy at every boundary; the state table adds session awareness, not a replacement for segmentation rules.`,
                3: `Parsing HTTP bodies for injection is deep packet inspection and WAF territory; the state table works on sessions and headers.`,
              },
            },
          ],
          puzzle: {
            q: `An admin loads the artifact's iptables ruleset, then appends a new rule accepting TCP 443 at the bottom for a new service. A user on 10.1.0.192 reports the new HTTPS service is unreachable, even though port 443 is accepted. What single fact about the ruleset explains it, and what is the fix?`,
            hint: "Rules are not parallel. Find who wins when two rules match.",
            answer: `Rules apply in order and the first match wins: the earlier rule dropping source 10.1.0.192 catches that host before the port-443 accept is ever reached. The fix is not the new rule's position but scoping or reordering the DROP so sanctioned hosts are judged by the intended rule, or removing that host from the block list.`,
          },
          analogy: {
            model: `A stateless ACL is a nightclub bouncer with a printed checklist: he checks each guest against line one, then line two, and the first line that says in or out decides. He never remembers who entered earlier.`,
            breaks: `The analogy breaks at state: a stateful firewall remembers established handshakes and waves existing sessions through without re-checking every packet, a memory the checklist bouncer lacks. And a bouncer judges people while ACLs judge packets, so a multi-packet attack can slip past a stateless filter one innocent-looking piece at a time.`,
          },
          practice: {
            worked: `Read the artifact ruleset top-down for a packet from 10.1.0.5 to TCP 80: rule one no match, different source; rule two no, ICMP; rule three no, UDP 53; rule four match, so ACCEPT. Narrate the mechanics: ordered evaluation, first match wins, and the chain's default policy applies only when nothing matches.`,
            step2: `Now a packet from 10.1.0.192 to UDP 53. Finish: the outcome, which rule decided it, and what the default policy contributed.`,
            step2sol: `Dropped by the first rule, which drops source 10.1.0.192 before the DNS accept is reached; the default policy contributed nothing because a rule matched first. The lesson: an early specific DROP silently overrides every later ACCEPT.`,
            step3: `Half done: the team wants SSH, TCP 22, allowed only from the admin subnet 10.1.0.0/28 while the chain's default policy stays ACCEPT for this exercise. Write the rule pair and explain why one rule alone is insufficient.`,
            step3sol: `Accept TCP 22 from 10.1.0.0/28, then drop TCP 22 from everyone else, both placed above any broader accept that would catch port 22. One rule alone permits the whole world once the default is ACCEPT; the paired explicit drop scopes the service, and ordering is what makes the scope real.`,
            blank: `Blank slate: given a five-line ruleset and three test packets, produce an evaluation trace per packet listing each rule considered in order, the deciding rule, and the one reorder or scoping change that makes the ruleset match its stated intent.`,
          },
          critique: {
            brief: `This IPsec proposal from a vendor answers the branch-to-HQ requirement. One mode choice quietly leaves half the packet readable.`,
            code: `VPN PROPOSAL - BRANCH TO HQ
Requirement: encrypt all traffic between branches and
HQ, including addressing information, so observers
learn nothing about internal topology.
Proposal:   ESP in TRANSPORT mode between the
            gateways, AH for integrity, IKE phase 2
            with a pre-shared key.`,
            fix: `The mode choice: transport mode encrypts only the payload and leaves the original IP header readable, so observers still map internal topology, which the requirement forbids. Gateway-to-gateway site links need tunnel mode, where the entire original packet is encrypted and encapsulated under a new IP header. Also drop the AH: ESP with integrity does the job, and AH breaks under NAT anyway.`,
          },
        },
        {
          id: "arch-cloud",
          title: "Cloud Models & Network Security",
          mins: 18,
          tag: "SY0-701 Section 6",
          intro: `<p>Cloud questions turn on two axes: who owns which layer, the shared responsibility matrix, and how much the customer controls the network, from VPC isolation to CASB visibility. Zero trust and IaC complete the modern architecture picture.</p>`,
          explain: `<div class="explain">
<h4>Deployment and service models</h4>
<p>Public cloud is multi-tenant service offered over the internet by providers; hosted private cloud is third-party hosted for one organization's exclusive use, better performing but costlier; private cloud is fully owned infrastructure geared to banks and government; community cloud shares costs among several organizations. Service models stack: IaaS provides servers, load balancers and storage such as Azure VMs; PaaS adds a web or database platform on top; SaaS delivers finished applications like Microsoft 365. Security services ride the same rails: MSSPs fully outsource information assurance, a good fit for SMEs without in-house capability, while SecaaS delivers a specific control such as cloud malware scanning.</p>
<h4>Shared responsibility</h4>
<p>The shared responsibility model divides security duties between customer and CSP, and the split shifts with the service model: in SaaS the CSP performs operating system configuration as part of the service, while in IaaS operating system security is shared. A responsibility matrix sets the duties out in a table covering data classification, endpoint protection, identity and access management, application controls, network controls, host infrastructure and physical security. Two facts the exam repeats: legal and regulatory liability for a breach always stays with the customer, and hosting in another country raises data sovereignty questions.</p>
<h4>Cloud network controls and CASB</h4>
<p>Virtual private clouds isolate customer networks by default; subnets inside a VPC are public or private, and extra VPCs segment more strongly than extra subnets, with VPC endpoints publishing services over the provider's internal network. Cloud firewalls filter at layer 3 by addresses and ports, layer 4 by connection state, and layer 7 by payload, deployed on instances or at the virtualization layer. CASBs, cloud access security brokers, give visibility into cloud usage, enforce SSO and access control from enterprise to cloud, scan for malware and rogue devices, audit activity and mitigate exfiltration; they deploy as forward proxy at the client edge, reverse proxy at the cloud edge, or API integration. Storage replication ranges from local through regional to geo-redundant, with hot storage faster and costlier than cold.</p>
<h4>IaC, edge and zero trust</h4>
<p>Infrastructure as code replaces manual configuration to eliminate snowflake systems, ensuring idempotence: the same call with the same parameters always yields the same result. Orchestration chains automated tasks into workflows while automation repeats a single task; serverless or function-as-a-service bills by execution time and removes server management entirely. Fog and edge computing push processing near IoT sensors to cut WAN latency. Zero trust, per NIST SP 800-207, verifies continuously, grants per-session access, limits blast radius and automates response, with a policy engine and administrator forming the policy decision point and a policy enforcement point acting on connections; the costs are complexity, expense, performance overhead and productivity friction. Embedded and OT systems, from SCADA to PLCs, prioritize availability and integrity over confidentiality, the AIC inversion of the triad.</p>
</div>`,
          simple: {
            title: "Shared responsibility drift",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="130" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IaaS: OS shared</text><rect x="270" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">PaaS: platform</text><rect x="500" y="20" width="190" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="595" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SaaS: CSP runs OS</text><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">customer always owns data + access</text></svg>`,
          },
          artifact: {
            caption: "Shared responsibility matrix (excerpt)",
            type: "table",
            body: `RESPONSIBILITY            on-prem   IaaS    PaaS    SaaS
------------------------  --------  ------  ------  -----
Data classification       customer  cust.   cust.   customer
Client/endpoint protection customer  cust.   cust.   customer
Identity & access mgmt    customer  cust.   cust.   customer
Application-level controls customer cust.   shared  shared
Network controls          customer  shared  shared  provider
Host infrastructure       customer  shared  provider provider
Physical security         customer  provider provider provider

READ IT AS: the provider's share grows left to right.
SaaS: CSP does OS config as part of the service
IaaS: OS security is SHARED
always: breach liability stays with the customer`,
            notes: `<p><span class="an">Read</span>The matrix is the exam's favorite cloud table: read any column to see who owns each layer, and note that endpoint and identity duties never leave the customer. Physical security is the provider's everywhere in the cloud columns.</p>`,
          },
          diagram: {
            title: "Zero trust logical components",
            svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="60" width="140" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="100" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">subject</text><rect x="230" y="60" width="200" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="330" y="83" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">PDP: PE + PA</text><text x="330" y="101" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">decision point</text><rect x="490" y="60" width="90" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="535" y="90" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">PEP</text><rect x="620" y="60" width="80" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="660" y="83" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">resource</text><line x1="170" y1="85" x2="222" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="230,85 220,80 220,90" fill="hsl(217 32% 30%)"/><line x1="430" y1="85" x2="482" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="490,85 480,80 480,90" fill="hsl(217 32% 30%)"/><line x1="580" y1="85" x2="612" y2="85" stroke="hsl(217 32% 30%)"/><polygon points="620,85 610,80 610,90" fill="hsl(217 32% 30%)"/><text x="360" y="160" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">continuous verification, per-session access, small blast radius</text></svg>`,
          },
          recall: `IaaS shares the OS, SaaS hands it to the CSP, and breach liability never transfers. VPCs isolate, CASBs see and enforce cloud usage as forward or reverse proxy or API, IaC demands idempotence, and zero trust runs PE plus PA as the PDP with a PEP enforcing every session.`,
          quiz: [
            {
              q: "In the artifact's matrix, which cell describes operating system security in an IaaS model?",
              o: [
                "Provider responsibility, as with physical security",
                "Shared between the CSP and the customer",
                "Customer responsibility for data classification only",
                "Not applicable, since IaaS has no operating system",
              ],
              a: 1,
              why: `The artifact's IaaS column marks host infrastructure shared, matching the guide's statement that OS security is shared under IaaS while SaaS hands OS configuration to the CSP.`,
              d: {
                0: `Provider responsibility describes the physical security cell; host infrastructure in IaaS is explicitly the shared row.`,
                2: `Data classification is a separate row that stays with the customer in every column; the OS row's answer is shared.`,
                3: `IaaS absolutely includes an operating system, whose security is the model's defining shared duty.`,
              },
            },
            {
              q: `A company wants visibility into employee use of unapproved SaaS apps, SSO enforcement to cloud services, and exfiltration mitigation. Which control fits?`,
              o: [
                "A next-generation firewall at the internet edge",
                "A cloud access security broker deployed as forward proxy, reverse proxy or API",
                "A VPC endpoint on the provider's internal network",
                "Geo-redundant storage replication",
              ],
              a: 1,
              why: `CASBs provide cloud visibility, enforce SSO and access control, scan for malware and mitigate exfiltration across the three deployment modes listed.`,
              d: {
                0: `An NGFW at the internet edge sees only traffic that traverses it; SaaS use from branch offices and API clients escapes, which is the visibility gap CASBs fill.`,
                2: `A VPC endpoint publishes your services over the provider's internal network; it provides no SaaS visibility or SSO enforcement.`,
                3: `Storage replication answers durability and disaster recovery, not usage visibility or access control.`,
              },
            },
            {
              q: `An infrastructure team guarantees that re-running a configuration script always produces the same system state, eliminating snowflake servers. Which concept is demonstrated?`,
              o: [
                "Orchestration chaining automated tasks",
                "Idempotence enforced by infrastructure as code",
                "Serverless function-as-a-service billing",
                "Immutable backups with a 3-2-1 rule",
              ],
              a: 1,
              why: `Idempotence means the same call with the same parameters always yields the same result, the primary objective of IaC.`,
              d: {
                0: `Orchestration chains tasks into workflows; the stem's guarantee that the same call always yields the same state is idempotence's definition.`,
                2: `Serverless billing is a cost model; it guarantees nothing about configuration reproducibility.`,
                3: `Immutable backups and the 3-2-1 rule are data-resilience practices, unrelated to eliminating snowflake systems.`,
              },
            },
            {
              q: `Your PaaS-hosted web app inherits the platform's TLS termination. Which control from the earlier web-application material still belongs to the application and cannot be inherited from the platform, and which platform-level duty genuinely transfers?`,
              o: [
                `Content Security Policy and HSTS response headers are application-owned; certificate lifecycle and cipher selection genuinely transfer to the platform in PaaS`,
                "Input validation transfers to the platform runtime",
                "SQL query parameterization is the platform's duty under PaaS",
                "TLS termination removes the need for application-level header controls",
              ],
              a: 0,
              why: `Headers like CSP and HSTS are emitted by the application or its explicit configuration, and TLS termination does not set them; meanwhile certificate management and cipher suites sit on the platform's side of the PaaS split. Validation and parameterization are application code in every model.`,
              d: {
                1: `Input validation is application code in every service model; platforms sanitize nothing in your code paths on your behalf.`,
                2: `Parameterization lives in the application's data access layer, the classic shared-row mistake in the responsibility matrix.`,
                3: `TLS termination encrypts transport; CSP and HSTS govern browser script execution and downgrade behavior, which termination never touches.`,
              },
            },
          ],
          puzzle: {
            q: `A startup moves its app to SaaS. Six months later, attackers phish an employee's SaaS account and download the customer list. The CTO demands to know how the vendor's patching failed; the vendor's status page shows every SLA green. Whose responsibility actually failed, and which matrix row did the CTO skip?`,
            hint: `In SaaS the CSP runs the platform; the customer still runs identity. Find the row that never transfers.`,
            answer: `The failure is in the customer's rows: identity and access management plus endpoint protection, since the phished credential and the compromised session were customer-side duties in every service model. The vendor's patching of host infrastructure is irrelevant at SaaS, and the CTO skipped the IAM row that the matrix keeps with the customer always.`,
          },
          analogy: {
            model: `The shared responsibility model is renting an apartment: the landlord maintains the building's structure and shared systems, but what you keep inside, who you give keys to, and whether you lock your door are yours.`,
            breaks: `A landlord never claims your stolen TV, yet cloud customers routinely expect a provider SLA to cover breaches that began with a phished password, because liability for data never transfers no matter the service model. And an apartment has one tenant while the cloud is multi-tenant, so your responsibilities execute on shared infrastructure, which is why the matrix, not the lease, decides.`,
          },
          practice: {
            worked: `Read the matrix row physical security left to right: customer on-premises, provider in IaaS, PaaS and SaaS. Reason: physical control transfers the moment infrastructure leaves your building, so the provider's share grows left to right while data classification never does. Narrate the habit: read every row as a handoff question.`,
            step2: `Now the OS row. Finish the drift: who patches the operating system in IaaS, in PaaS, and in SaaS, and which row's drift surprises customers most in PaaS?`,
            step2sol: `IaaS: shared, the customer patches the guest OS. PaaS: largely the provider for the managed runtime, with the customer owning application code and configuration. SaaS: the provider entirely. The surprise row in PaaS is application-level and configuration controls, which customers wrongly assume the platform hardens for them.`,
            step3: `Half done: the team wants SSO enforcement to cloud apps and visibility into unapproved SaaS usage. You know the control is a CASB. Complete the deployment decision: which of the three modes fits remote users on unmanaged devices, and what does each of the other two sacrifice?`,
            step3sol: `Forward proxy at the client edge fits unmanaged and remote users, intercepting traffic client-side, but sees only traffic routed through it. Reverse proxy at the cloud edge covers specific apps on any device but not arbitrary unmanaged SaaS. API integration reads provider-side audit and configuration for supported apps but offers no inline enforcement. Choose by where the control must bite.`,
            blank: `Blank slate: given a five-row responsibility matrix and an incident report, produce an accountability memo: for each contributing factor, the responsible party per the matrix, the control that would have caught it, and the one row whose ownership must be documented before the next SaaS contract is signed.`,
          },
          critique: {
            brief: `This cloud-migration risk entry goes to the steering committee. One line quietly moves a duty that cannot move.`,
            code: `RISK ENTRY - SAAS MIGRATION, CRM DATA
Risk:      customer PII processed by SaaS vendor
Treatment: TRANSFER - the SaaS contract includes full
           liability indemnification and the vendor is
           SOC 2 Type 2 certified, so breach risk is
           now the vendor's.
Residual:  none.   Owner: vendor's DPO`,
            fix: `The unmovable duty: legal and regulatory accountability for the data never transfers to the vendor. Indemnification shifts financial loss, not the obligation to notify regulators and customers, the controller responsibility GDPR keeps with whoever determines purpose and means. Residual none is also false while any exposure remains unmitigated, and the owner must be internal; a vendor's DPO cannot own your risk entry.`,
          },
        },
        {
          id: "arch-embedded",
          title: "Embedded, OT & ICS security",
          mins: 17,
          tag: "SY0-701 6.5-6.6",
          intro: `<p>Embedded and operational technology runs the physical world, and it inverts the security triad: availability and integrity outrank confidentiality. From RTOS constraints to Purdue layers and IEC 62443 zones and conduits, this lesson maps where industrial systems differ from the IT estate.</p>`,
          explain: `<div class="explain">
<h4>Embedded systems and their constraints</h4>
<p>An embedded system is a complete system designed for one dedicated function, from a microcontroller in a small device to the network of controllers managing a water treatment plant. Unlike the dynamic environment of a PC, where users change software and hardware, embedded systems are static environments constrained by processor capability, system memory, persistent storage, cost, battery power, authentication technology, cryptographic identification and network range. Single-board computers such as Raspberry Pi and Arduino are systems on chip, SoC, originally educational tools now used in industry. Where an operation is simple and repetitive, an application-specific integrated circuit performs only those instructions but is expensive and single-purpose, so a field programmable gate array, FPGA, is used instead: its logic is configured after manufacture for the specific application. Many embedded devices run a real-time operating system, RTOS, which guarantees deterministic response timing rather than maximum throughput.</p>
<h4>OT networks and field protocols</h4>
<p>Operational technology networks are cabled industrial networks using serial data protocols or industrial Ethernet optimized for real-time, deterministic transfer. Fieldbus families such as Modbus and DNP3 were designed for reliability on noisy links, not security: many carry no native authentication or encryption, so anyone who reaches the wire can read or inject control commands, and DNP3's secure authentication variant is rarely enabled in legacy deployments. Long-range connectivity rides low-power cellular radio, narrowband IoT, NB-IoT, and LTE machine type communication, LTE-M, with a SIM card identifying the device. The priority inversion defines OT: IT orders confidentiality, integrity, availability, while OT orders availability, integrity, confidentiality, the AIC triad, because stopping a production line or endangering safety costs more than disclosing data.</p>
<h4>ICS components: PLC, DCS, SCADA and HMI</h4>
<p>An industrial control system provides workflow and process automation for critical infrastructure such as power, water, manufacturing and health services. An ICS comprises plant devices and equipment with embedded programmable logic controllers, PLCs, the computers that read sensors and drive actuators. A distributed control system, DCS, spreads control loops across the plant under a central supervisory view, while SCADA takes the place of a server in large-scale, multiple-site systems, gathering data from and managing field devices over wide areas. Operators interact through a human-machine interface, HMI, the panels presenting plant state. The Purdue model layers these components from level 0 field sensors and actuators, through level 1 controllers, level 2 supervision, level 3 site operations, to levels 4 and 5 enterprise IT, with a demilitarized zone between the industrial and business sides.</p>
<h4>Zones, conduits, patching and incidents</h4>
<p>IEC 62443 operationalizes the Purdue hierarchy with zones, groups of assets sharing security requirements, and conduits, the controlled communication channels linking zones; every crossing from an OT zone toward IT is an enforcement point for firewalls and unidirectional gateways. Patching is constrained by maintenance windows because processes run continuously, and legacy controllers may be unsupported or unpatchable, so compensating controls such as isolation, allow-listing and conduit monitoring carry the load. Incidents show the stakes: Stuxnet reprogrammed the PLCs driving uranium centrifuges while feeding operators normal sensor values, and the 2015 attacks on Ukraine's grid used remote access to open breakers at scale. Both exploited the trust assumptions of flat, poorly segmented OT networks, which is exactly what zones and conduits exist to remove.</p>
</div>`,
          simple: {
            title: "OT vs IT priority",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="60" y="30" width="260" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IT: C then I then A</text><rect x="400" y="30" width="260" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="530" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">OT: A then I then C</text><text x="360" y="115" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">OT stops the plant before it hides data</text></svg>`,
          },
          artifact: {
            caption: "Purdue reference model with IEC 62443 zone mapping",
            type: "table",
            body: `PURDUE MODEL LEVELS (IEC 62443 zones in brackets)

L4/L5   enterprise IT: ERP, email, internet      [IT zone]
L3.5    DMZ: historians, patch staging           [conduit terminus]
L3      site operations: MES, domain services    [site zone]
L2      supervision: SCADA servers, HMI          [supervisory zone]
L1      control: PLC, DCS loops, RTU             [control zone]
L0      field: sensors, actuators, drives        [field zone]

RULES: traffic crosses levels only through defined conduits
IT must never reach L0/L1 directly
OT priority: availability &gt; integrity &gt; confidentiality
LEGACY: Modbus and DNP3 serial links carry no native encryption`,
            notes: `<p><span class="an">Read</span>Read the table bottom-up: an attack like Stuxnet had to traverse every level to reach L0 actuators, and each level boundary is a place to enforce a conduit. The priority line explains why OT teams accept weaker confidentiality controls to protect uptime and safety.</p>`,
          },
          diagram: {
            title: "Purdue levels, zones and conduit",
            svg: `<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="300" height="32" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="41" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">L4/L5 enterprise IT</text><rect x="40" y="58" width="300" height="32" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="79" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">L3 site operations</text><rect x="40" y="96" width="300" height="32" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="117" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">L2 supervisory: SCADA, HMI</text><rect x="40" y="134" width="300" height="32" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="155" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">L1 control: PLC, DCS</text><rect x="40" y="172" width="300" height="32" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="193" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">L0 field: sensors, actuators</text><line x1="190" y1="52" x2="190" y2="58" stroke="hsl(217 32% 30%)"/><line x1="190" y1="90" x2="190" y2="96" stroke="hsl(217 32% 30%)"/><line x1="190" y1="128" x2="190" y2="134" stroke="hsl(217 32% 30%)"/><line x1="190" y1="166" x2="190" y2="172" stroke="hsl(217 32% 30%)"/><line x1="420" y1="20" x2="420" y2="204" stroke="hsl(217 32% 30%)" stroke-dasharray="6 4"/><rect x="470" y="90" width="210" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="575" y="112" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">conduit: inspected</text><text x="575" y="130" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">path between zones</text><text x="575" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IT zone</text><text x="575" y="190" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">OT zone</text><text x="360" y="222" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">traffic crosses levels only through defined conduits</text></svg>`,
          },
          recall: `Embedded systems are static and constrained by processor, memory, power and cryptographic capability; FPGAs are configured after manufacture where ASICs are fixed. ICS pairs PLCs and HMIs under DCS or SCADA supervision, and OT inverts the triad to availability first. Purdue layers 0 to 5 with IEC 62443 zones and conduits; Modbus and DNP3 lack native crypto, Stuxnet reprogrammed PLCs, and Ukraine's grid lost breakers to remote access.`,
          quiz: [
            {
              q: `Per the artifact's level map, a workstation in the L4 enterprise zone needs to read a level 0 flow meter. Where must that traffic pass?`,
              o: [
                "Directly over a Modbus TCP route to the sensor",
                "Through a defined conduit, typically via the L3.5 DMZ and lower zone boundaries",
                "Over the cellular NB-IoT backhaul to bypass the plant network",
                "Through the historian's cellular SIM failover channel to the sensor",
              ],
              a: 1,
              why: `The artifact's rules state traffic crosses levels only through defined conduits and IT must never reach L0 or L1 directly, making the DMZ-anchored conduit path the compliant route.`,
              d: {
                0: `Direct Modbus routes are exactly what the artifact forbids: IT must never reach L0 or L1 directly, and the sensor sits behind conduit-controlled boundaries.`,
                2: `The cellular NB-IoT backhaul is field-device connectivity, not a sanctioned path for IT-to-sensor reads, and it would bypass the conduit rules.`,
                3: `The historian's failover channel carries historian data, not interactive reads, and would also violate the conduit-only rule.`,
              },
            },
            {
              q: `A plant's controller must apply the same repetitive logic indefinitely with deterministic timing, and engineers must retarget it as the line changes. Which component fits?`,
              o: [
                "An application-specific integrated circuit fixed at manufacture time",
                "A field programmable gate array configured after manufacture",
                "A general-purpose PC with a dynamic user-changeable environment",
                "A serverless cloud function billed only by execution time",
              ],
              a: 1,
              why: `ASICs are expensive and single-purpose, while an FPGA's logic is configured after manufacture for the specific application; the RTOS-style determinism rules out general-purpose PCs.`,
              d: {
                0: `An ASIC is fixed at manufacture, the opposite of the retargeting requirement, and its inflexibility is exactly why FPGAs exist.`,
                2: `A general-purpose PC's dynamic environment lacks deterministic timing, the requirement the RTOS-style controller exists to meet.`,
                3: `Serverless functions are a cloud billing construct with no presence on a plant-floor controller.`,
              },
            },
            {
              q: `During a mandatory production run, OT staff decline an emergency security patch for a legacy PLC. Which reasoning and compensating control match OT practice?`,
              o: [
                "Patch immediately; confidentiality always comes first in OT",
                "Schedule within maintenance windows; isolate the PLC and monitor its conduit instead",
                "Air-gap the entire plant until the patch is applied",
                "Replace the PLC with an RTOS-based SoC during the run",
              ],
              a: 1,
              why: `OT prioritizes availability, so patching waits for maintenance windows while compensating controls such as isolation and conduit monitoring cover the gap.`,
              d: {
                0: `Confidentiality-first is IT's ordering, and patch immediately ignores the maintenance-window constraint that defines OT practice.`,
                2: `Air-gapping the entire plant is availability suicide and wildly disproportionate; isolating the PLC is the scaled response.`,
                3: `Swapping a controller mid-run contradicts both the maintenance-window practice and the commissioning a deterministic replacement requires.`,
              },
            },
            {
              q: `After suspicious commands appear on an OT historian, the plant manager orders immediate power-cycling of controllers to clear the malware. Which consideration from the earlier forensics material makes this the wrong first move in OT specifically, and what should run first instead?`,
              o: [
                `Power loss destroys volatile evidence like RAM-resident process and connection state, and in OT availability outranks forensic purity: capture live in-band telemetry and conduit traffic while the process keeps running, then acquire at the next window`,
                "Power-cycling is fine as long as a write blocker is attached first",
                "The order of volatility puts disk first, so power-cycle immediately",
                "Chain of custody requires powering off before any documentation",
              ],
              a: 0,
              why: `The order of volatility puts registers, RAM and live network state first, and in OT an outage is itself the incident, since availability outranks everything. Capture what the running system exposes through telemetry and conduit monitoring, and schedule disk acquisition for the maintenance window.`,
              d: {
                1: `A write blocker protects media during imaging; it does nothing for the running process's volatile state or for the production stoppage that availability-first OT cannot afford.`,
                2: `The order of volatility puts volatile memory FIRST, not disk, so power-cycling immediately is the exact inversion of the rule.`,
                3: `Documentation accompanies every acquisition step; powering off is not a custody requirement, custody is the record of hands and hashes.`,
              },
            },
          ],
          puzzle: {
            q: `A water plant's HMI shows perfect sensor values while a centrifuge pump's physical output drifts dangerously. Operators trust the screens. Which historic attack does this exact pattern, lie to the operators rather than the sensors, mirror, and what did that attack reprogram?`,
            hint: `The display is only as honest as the component feeding it. One famous worm rewrote the middle layer.`,
            answer: `Stuxnet: it reprogrammed the PLCs driving uranium centrifuges while feeding the HMI normal sensor values, so operators watched a fiction while the physical process was sabotaged. The design lesson baked into IEC 62443 zones and conduits: never let the control layer and its reporting share one unsegmented trust path.`,
          },
          analogy: {
            model: `An OT network is a ship's engine room: PLCs are the crew at the valves, the HMI is the bridge telegraph, and the Purdue model is the chain of command from bridge to engine room.`,
            breaks: `A ship's crew can be shouted at across decks, but a PLC only speaks its protocol, and protocols like Modbus carry no authentication, so anyone on the wire sounds like the bridge. And the bridge trusts the telegraph absolutely, which is exactly the trust Stuxnet weaponized: hierarchy without verification is theater.`,
          },
          practice: {
            worked: `Identify this component: reads sensors, drives actuators, runs deterministic control loops. Reason: not the HMI, which only presents state, not SCADA, which supervises at scale, so it is a PLC at Purdue level 1 in the control zone. Narrate the method: classify components by loop position, sensor-to-actuator versus presentation versus supervision.`,
            step2: `Now placement: an IT workstation in the L4 enterprise zone must read a level-0 flow meter. Finish the path: which rule in the artifact governs it, and through what structure must the traffic pass?`,
            step2sol: `The rules state traffic crosses levels only through defined conduits and IT must never reach L0 or L1 directly, so the read passes through the L3.5 DMZ's controlled conduit, with the historian or patch staging as the terminus, never a direct Modbus route.`,
            step3: `Half done: a legacy PLC cannot take the vendor's emergency patch mid-run. You know OT schedules patches for maintenance windows and compensates meanwhile. Complete the compensating set and the priority argument that justifies it.`,
            step3sol: `Isolate the PLC in its control zone, allow-list the conduit's permitted commands, monitor the conduit for anomalies, and document the substitution as compensating with a review date. The priority argument: OT orders availability, integrity, confidentiality, so stopping the production run costs more than the temporary exposure, which is why the window, not the advisory, schedules the patch.`,
            blank: `Blank slate: given a plant description with four zones and three inter-zone data flows, produce an IEC 62443 review: zone and conduit assignments, the rule each conduit must enforce, and the one flow you would terminate or move behind a unidirectional gateway first, with the OT-triad justification.`,
          },
          critique: {
            brief: `This OT patch policy adapts an IT standard. One clause quietly inverts the wrong triad, and another contradicts OT practice.`,
            code: `OT PATCH POLICY (adapted from IT standard)
Patches apply within 30 days of release, matching IT
servers. Emergency security patches may be applied
immediately during production runs. Availability is
listed LAST in the priority order to align with
corporate risk appetite.`,
            fix: `The inverted line is the priority order: OT orders availability, integrity, confidentiality, the AIC inversion, precisely because stopping a plant or endangering safety outweighs disclosure, so writing availability last imports IT's CIA ordering wholesale. The second clause contradicts OT's own constraint: maintenance windows exist because continuous processes cannot tolerate live patching. Fix: schedule by maintenance window with compensating conduit controls meanwhile, and state the AIC order explicitly.`,
          },
        },
        {
          id: "arch-iam",
          title: "IAM: Authentication & Authorization",
          mins: 20,
          tag: "SY0-701 Section 4",
          intro: `<p>IAM runs in four phases: identify, authenticate, authorize, audit. The exam tests factors versus attributes, biometric error rates, access control models from DAC to ABAC, and the federation protocols that let one login travel.</p>`,
          explain: `<div class="explain">
<h4>AAA and factors</h4>
<p>IAM covers four phases: identity, supplying identification information; authentication, verifying it; authorization, allowing actions based on the verified identity; and audit, tracking what was done. Authentication factors: something you know such as passwords, passphrases and PINs; something you have such as smart cards, hardware tokens or smartphones; and something you are or do, biometrics using physiological identifiers like fingerprints or behavioral ones like gait. Multifactor means different factor types combined; a PIN plus date of birth is not multifactor because both are knowledge. Attributes are non-unique or non-independent properties: somewhere you are, geolocation used for continuous verification; something you can do; something you exhibit; and someone you know, the web-of-trust vouching model. Identity threats include spoofing, identity theft, keylogging, privilege escalation and information leakage.</p>
<h4>Biometrics and passwords</h4>
<p>Biometric enrollment creates a template compared against each scan. The false rejection rate, type 1 error, rejects legitimate users; the false acceptance rate, type 2 error, accepts impostors; and the crossover error rate is where FRR and FAR meet, with lower CER meaning better technology. Retinal scans read blood-vessel patterns with infrared, accurate but expensive; iris scans image the eye's surface less intrusively; voice, gait, signature and typing dynamics are behavioral. Current NIST password guidance drops complexity rules and forced aging, blocks common passwords, bans hints, and favors password managers, whose risks are weak master passwords, vendor compromise and fill-on-phished-site attacks.</p>
<h4>Authorization models and federation</h4>
<p>DAC puts the resource owner in full control, flexible but easiest to compromise; RBAC grants rights implicitly through roles; MAC uses clearance labels hierarchically; ABAC decides on combinations of subject, object and environment attributes, the most fine-grained; rule-based access means system-enforced policies, an umbrella covering RBAC, ABAC and MAC. Linux permissions read as rwx triples for user, group and other, with chmod 755 setting rwxr-xr-x. Directory services store subjects and objects with a schema; distinguished names read cn=widgetweb,ou=marketing,dc=widget. Federation lets one network trust another's accounts, and modern APIs authorize with OAuth while OpenID Connect layers authentication on top; SAML fills the same federation role for enterprise web SSO. Kerberos provides Windows SSO through a key distribution center, principals and application servers, while RADIUS validates credentials for EAP networks and supports federation meshes.</p>
<h4>Privileged access management</h4>
<p>PAM protects privileged accounts: restrict their number, never share or leave defaults, and administer only from secure administrative workstations with minimal attack surface. JIT permissions replace standing rights with zero standing privileges through temporary elevation like sudo or UAC, password vaulting with check-out and justification, and ephemeral credentials created and destroyed per task. Account controls include lockout versus disablement, time-of-day and impossible-travel policies, geofencing, and usage audits that detect compromised or misused accounts.</p>
</div>`,
          simple: {
            title: "AAA pipeline",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">identify</text><rect x="220" y="46" width="160" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="300" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">authenticate</text><rect x="420" y="46" width="150" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="495" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">authorize</text><rect x="610" y="46" width="90" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="655" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">audit</text></svg>`,
          },
          artifact: {
            caption: "Factor vs attribute quick check",
            type: "table",
            body: `CLAIM                             FACTOR OR ATTRIBUTE?      VERDICT
-------------------------------- ------------------------- -----------
password + PIN                    both knowledge            NOT MFA
smart card + fingerprint          have + are                MFA
GPS location of the device        somewhere you are         attribute
walks with a characteristic gait  something you do          attribute
vouched by an existing user       someone you know          attribute
TOTP app code + passphrase        have + know               MFA

BIOMETRIC ERROR RATES
FRR  type 1  legit user rejected   (frustration cost)
FAR  type 2  impostor accepted     (security cost)
CER  point where FRR = FAR; LOWER is better tech`,
            notes: `<p><span class="an">Read</span>The verdicts column settles the classic trap: two knowledge items never make MFA, while a TOTP code plus passphrase does. The error-rate block pairs each metric with its cost owner: FRR annoys users, FAR admits attackers.</p>`,
          },
          diagram: {
            title: "Kerberos SSO exchange",
            svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="65" width="130" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="95" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">principal</text><rect x="250" y="65" width="200" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="350" y="88" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">KDC: auth service</text><text x="350" y="106" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">issues tickets</text><rect x="540" y="65" width="150" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="615" y="95" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">app server</text><line x1="160" y1="90" x2="242" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="250,90 240,85 240,95" fill="hsl(217 32% 30%)"/><line x1="450" y1="90" x2="532" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="540,90 530,85 530,95" fill="hsl(217 32% 30%)"/><text x="360" y="35" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">1. request</text><text x="500" y="45" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">2. ticket</text><text x="360" y="160" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">one login, SSO across domain services</text></svg>`,
          },
          recall: `MFA needs different factor types; PIN plus birthdate is not MFA. FRR rejects users, FAR admits impostors, lower CER is better. DAC owner-decided, RBAC role-based, MAC label-based, ABAC attribute-based; OAuth authorizes, OIDC and SAML authenticate federation, Kerberos tickets provide Windows SSO, and JIT means zero standing privileges.`,
          quiz: [
            {
              q: `Per the artifact's verdict column, which combination constitutes true multifactor authentication?`,
              o: [
                "Passphrase plus date of birth",
                "TOTP app code plus passphrase",
                "PIN plus security question answer",
                "Password plus password hint",
              ],
              a: 1,
              why: `A TOTP code is something you have and the passphrase something you know, distinct factors; the other rows mix knowledge with knowledge or attributes.`,
              d: {
                0: `Passphrase plus date of birth is knowledge plus knowledge, the artifact's NOT-MFA verdict, and a birthdate is public information.`,
                2: `PIN plus security-question answer is again two knowledge factors, and security questions are the weakest kind of secret.`,
                3: `Password plus password hint is one factor twice, and the hint usually lowers the password's entropy.`,
              },
            },
            {
              q: `A biometric door system frequently rejects legitimate staff while rarely admitting strangers, and management wants the single figure summarizing overall quality. Which metric?`,
              o: [
                "The false rejection rate alone",
                "The crossover error rate where FRR and FAR meet, with lower being better",
                "The false acceptance rate alone",
                "The enrollment throughput rate",
              ],
              a: 1,
              why: `CER is the point where FRR and FAR intersect; the guide states the lower the CER, the more efficient and reliable the technology.`,
              d: {
                0: `FRR alone measures only legit-user rejection, and an absurd scanner could tune FRR to zero while accepting everyone; the metric games itself.`,
                2: `FAR alone has the mirror flaw: tighten acceptance to zero and every legitimate user bounces.`,
                3: "Enrollment throughput is an operations metric, not an accuracy summary.",
              },
            },
            {
              q: `An administrator's account normally has no elevated rights; for a maintenance window the system grants admin membership for two hours, then removes it. Which PAM model is this?`,
              o: [
                "Password vaulting with checked-out credentials",
                "Just-in-time temporary elevation with zero standing privileges",
                "Secure administrative workstation enforcement",
                "Discretionary access control on the admin group",
              ],
              a: 1,
              why: `Temporary elevation for a limited period with rights requested rather than standing is JIT under ZSP, like sudo or UAC.`,
              d: {
                0: `Vaulting checks out stored credentials; the stem describes time-boxed group membership granted and removed, which is elevation, not check-out.`,
                2: `A secure administrative workstation hardens where administration happens; it grants nothing temporarily.`,
                3: `DAC is an authorization model for resources; the scenario is privileged account management, a PAM concern.`,
              },
            },
            {
              q: `Your earlier IAM work applied current password guidance: length over composition, no forced aging, screening against breach lists. An organization keeps 90-day forced rotation and complex twelve-character minimums. Which earlier finding makes the rotation rule counterproductive, and what pairing does current guidance prefer instead?`,
              o: [
                `Forced aging drives predictable increments like Summer2026 becoming Summer2027 and weaker memorized secrets; pair long user-chosen passphrases or manager-generated unique secrets with breach-list screening and MFA`,
                "Forced aging is fine as long as complexity rules remain",
                "The fix is shorter passwords changed more often",
                "Breach screening replaces the need for MFA entirely",
              ],
              a: 0,
              why: `The earlier lesson's core: users game rotation with incrementing passwords, degrading real entropy; current guidance keeps length, drops composition theater and forced aging, and spends the effort on screening plus MFA.`,
              d: {
                1: `Keeping complexity rules repeats the guidance the stem violates; composition adds little once length is enforced, which is why current guidance drops it.`,
                2: `Shorter passwords changed more often is the opposite direction: length drives entropy while frequent forced rotation drives predictability.`,
                3: `Breach screening complements MFA and neither substitutes for the other; screening catches known-compromised secrets while MFA survives their disclosure.`,
              },
            },
          ],
          puzzle: {
            q: `A biometric door system rejects the CFO three times on Monday, though she eventually gets in, and admitted an impostor once in March. Management wants one number to decide whether to buy a better scanner. An intern computes the FRR; the vendor quotes the FAR. Which single metric settles the argument, and what does its direction of improvement mean?`,
            hint: "Two error curves cross somewhere. The crossing point is the quality number.",
            answer: `The crossover error rate, where the false rejection rate and false acceptance rate meet; lower CER means better technology. FRR, the type 1 error, rejects legitimate users, and FAR, the type 2 error, accepts impostors, and either number alone can be made to look good by sliding the other. CER is where the tuning game ends.`,
          },
          analogy: {
            model: `Access control models are restaurant seating policies: DAC lets the diner at the table decide who joins, flexible and chaotic; RBAC seats by uniform color; MAC seats by clearance badge in strict hierarchy; ABAC runs an algorithm weighing who you are, which table and how busy tonight.`,
            breaks: `Restaurant policies assume a host enforces them, and DAC's fatal weakness is that the resource owner is also the weakest link, one careless share defeating the model. ABAC's algorithm needs good attribute data, which real organizations maintain about as well as restaurants maintain reservation lists.`,
          },
          practice: {
            worked: `Classify the artifact rows: password plus PIN is knowledge plus knowledge, so NOT MFA; smart card plus fingerprint is have plus are, so MFA; GPS location is somewhere you are, an attribute. Narrate the interrogation: factors ask what kind of proof, knowledge, possession or inherence, and MFA requires different kinds, not different instances.`,
            step2: `Now judge a proposed control: TOTP app code plus passphrase. Finish: is it MFA, and which attribute-only combination would fool a naive checker?`,
            step2sol: `Yes, MFA: the TOTP code is something you have, the passphrase something you know. The fooling case is two knowledge items, such as a PIN plus a mother's maiden name, which pass a lazy checker while adding no possession, exactly the artifact's first row.`,
            step3: `Half done: a maintenance contractor needs admin rights for one afternoon. You know the model is just-in-time elevation under zero standing privileges. Complete the control set, and name the account-control pair that would have caught last month's impossible-travel compromise.`,
            step3sol: `JIT elevation for the window, password vaulting with check-out and justification, and administration only from a secure administrative workstation. The catching pair: time-of-day and impossible-travel policies plus usage audits, which detect compromised or misused accounts no matter how the access was granted.`,
            blank: `Blank slate: given six access requests, produce an authorization-model decision sheet: the model each maps to, DAC, RBAC, MAC, ABAC or rule-based, the factor set required, and the one request you would defer pending attribute data quality.`,
          },
          critique: {
            brief: `This access-policy clause made it past HR review. One sentence quietly removes the enforcement that makes the model mean anything.`,
            code: `ACCESS POLICY - RBAC ADOPTION
Role 'Finance-Reader' grants read access to all
finance systems. Department heads may assign any role
to any employee at their discretion. Roles are granted
for convenience and reviewed annually.
Separation of duties holds because no single role
grants both read and write.`,
            fix: `The enforcement removal: letting department heads assign any role at their discretion converts RBAC into DAC wearing RBAC's clothes, because the model's meaning is rights granted implicitly through managed roles, not owner whim; assignments need a documented approval path with least privilege and recertification. The separation-of-duties claim is also fragile: role design may be clean, but one approver stacking complementary roles across systems defeats SoD in practice.`,
          },
        },
        {
          id: "arch-resil",
          title: "Resiliency, Backups & Site Strategy",
          mins: 18,
          tag: "SY0-701 Section 7",
          intro: `<p>Resiliency is measured in objectives and rehearsed in exercises: how much data you may lose, how fast you must recover, and which site takes over. Backup types, RAID levels and site classes are pure recall questions if you learn the comparison tables.</p>`,
          explain: `<div class="explain">
<h4>Backup types and storage</h4>
<p>A full backup copies all files and directories. Incremental and differential both consult the archive attribute, which is set whenever a file is modified. Incremental copies new and modified files since the last backup of any type, saving time nightly but forcing restores to replay the last full plus every incremental in order. Differential copies new and modified files since the last full backup, growing through the week but restoring from just two sets. Snapshots capture open files that copy-based backups miss, provided on NTFS by the Volume Shadow Copy Service. Backup media span disk, NAS, cost-effective but slow tape, SAN and cloud. Storage follows the 3-2-1 idea of copies across two media types with one offline and offsite, and distance calculations balance disaster survivability against recovery speed.</p>
<h4>Restoration order and non-persistence</h4>
<p>A data center is reconstituted in a fixed order: power delivery systems first, then switching and routing, then security appliances such as firewalls and IDS, then critical network servers like DHCP, DNS, NTP and directory services, then back-end databases with verified integrity, then front-end applications, then client devices. Non-persistence options include reverting to snapshots, rolling back to known configuration, and live boot media running from read-only storage; provisioning draws from a master gold image or builds from a template.</p>
<h4>Availability metrics and redundancy</h4>
<p>Maximum tolerable downtime expresses how long a business function can be down; scalability means adding resources at similar cost ratios, scaling out adds parallel resources while scaling up increases the power of existing ones, and elasticity adjusts on demand in real time. Fault tolerance comes from redundancy: dual power supplies, PDUs, UPSs bridging the gap until generators start, NIC teaming where four 1 Gbps ports survive one failure with 3 Gbps remaining, multiple network paths, and load balancing switches or clusters. RAID 1 mirrors with 50 percent efficiency, RAID 5 stripes with parity across three or more disks surviving one failure, RAID 6 adds double parity surviving two, and nested arrays like 1+0 improve both. Replication is synchronous, writing to all replicas simultaneously for consistency, or asynchronous, copying on a schedule with divergence risk.</p>
<h4>Sites and deception</h4>
<p>A hot site fails over almost immediately, a warm site needs the latest data loaded first, and a cold site is space and arrangement awaiting equipment. Reliability math uses MTBF for repairable systems, total time divided by failures, MTTF for non-repairable ones, and MTTR for repair time feeding the RTO. Deception and disruption tools include honeypots, decoy systems often in a DMZ or isolated segments, honeynets, and honeyfiles of convincingly useful fake data, plus DNS sinkholes and bogus DNS entries. Physical security applies the same authentication, authorization and accounting triad to doors, fences, badges, alarms and CCTV.</p>
</div>`,
          simple: {
            title: "Backup types",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="130" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">full: everything</text><rect x="270" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">incr: since last</text><rect x="520" y="46" width="170" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="605" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">diff: since full</text></svg>`,
          },
          artifact: {
            caption: "Backup strategy comparison board",
            type: "table",
            body: `TYPE          COPIES SINCE       RESTORE NEEDS       NIGHTLY COST
------------  -----------------  ------------------  ------------
Full          --                 one set             highest
Incremental   last backup (any)  full + chain of ALL incrementals, in order
Differential  last FULL backup   full + latest differential only

ARCHIVE ATTRIBUTE: set on modify; incremental and differential
both read it to decide what to copy. full ignores it.
SNAPSHOTS: capture OPEN files (VSS on NTFS)
3-2-1: multiple copies, two media types, one offline+offsite

SITE LADDER
cold  -> space + arrangement, longest setup
warm  -> equipment ready, load latest data
hot   -> near-instant failover`,
            notes: `<p><span class="an">Read</span>The board is the recall table: incremental saves nightly time but restores the whole chain, differential pays growing nightly cost for a two-set restore. The archive attribute drives both, snapshots handle open files, and the site ladder orders cold, warm, hot by readiness.</p>`,
          },
          diagram: {
            title: "Restore chain: incremental vs differential",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="35" width="110" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="80" y="62" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">full Sun</text><rect x="175" y="35" width="100" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="225" y="62" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">i Mon</text><rect x="315" y="35" width="100" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="365" y="62" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">i Tue</text><rect x="455" y="35" width="100" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="505" y="62" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">d Wed</text><rect x="595" y="35" width="100" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="645" y="62" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">restore</text><line x1="135" y1="57" x2="167" y2="57" stroke="hsl(217 32% 30%)"/><line x1="275" y1="57" x2="307" y2="57" stroke="hsl(217 32% 30%)"/><line x1="415" y1="57" x2="447" y2="57" stroke="hsl(217 32% 30%)"/><line x1="555" y1="57" x2="587" y2="57" stroke="hsl(217 32% 30%)"/><text x="360" y="120" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">incremental: full + i Mon + i Tue + ... every link</text><text x="360" y="150" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">differential: full + latest differential only</text></svg>`,
          },
          recall: `Incremental copies since the last backup of any kind and restores the full chain; differential copies since the last full and restores two sets; both read the archive attribute. RAID 5 survives one disk, RAID 6 two; hot, warm, cold sites rank by readiness; MTTR feeds RTO and RPO caps data loss.`,
          quiz: [
            {
              q: `A team backs up nightly: a full on Sunday, incrementals Monday through Wednesday. The server fails Thursday morning. What must be restored?`,
              o: [
                "Only Wednesday's incremental",
                "Sunday's full plus Wednesday's incremental",
                "Sunday's full plus Monday, Tuesday and Wednesday incrementals in order",
                "Wednesday's incremental plus Tuesday's differential",
              ],
              a: 2,
              why: `Incremental restores replay the last full then every incremental since, in order, exactly the chain the artifact's restore rule describes.`,
              d: {
                0: `Only Wednesday's incremental omits Sunday's full and the Monday and Tuesday links; incremental restores replay the entire chain.`,
                1: `Full plus Wednesday alone is the differential restore; with incrementals, every intermediate night is required.`,
                3: `No differential exists in an incremental schedule, and mixing the two types in one restore chain is the classic wrong answer.`,
              },
            },
            {
              q: "Per the artifact, which backup type ignores the archive attribute?",
              o: [
                "Incremental, which reads it to select changed files",
                "Differential, which reads it since the last full",
                "Full, which copies everything regardless",
                "Snapshot, which reads it for open files",
              ],
              a: 2,
              why: `The board states full copies all files and directories and ignores the archive attribute that incremental and differential consult.`,
              d: {
                0: `Incremental exists precisely because it reads the archive attribute to select files changed since the last backup of any type.`,
                1: `Differential reads the same attribute but measures from the last full backup; it does not ignore it.`,
                3: `Snapshots capture open files through VSS as a separate mechanism; they do not consult the archive attribute for copy selection, which makes the open-files clause the distractor.`,
              },
            },
            {
              q: `An organization requires near-instant failover for its order-processing platform but can accept loading the latest data set for its reporting site. Which site pair matches?`,
              o: [
                "Cold site for processing, hot site for reporting",
                "Hot site for processing, warm site for reporting",
                "Warm site for processing, cold site for reporting",
                "Cold site for both, with daily tape restores",
              ],
              a: 1,
              why: `Hot sites fail over almost immediately while warm sites need the latest data loaded first, matching the required pair.`,
              d: {
                0: `A cold site for near-instant failover contradicts the site ladder, since cold is space and arrangement awaiting equipment.`,
                2: `A warm site needs the latest data loaded before serving, which is the reporting-site profile, not the order platform's.`,
                3: `Daily tape restores at a cold site is the slowest option on the board, the opposite of near-instant.`,
              },
            },
            {
              q: `Your cloud design uses geo-redundant storage replication between regions. At exam depth: which fact from the earlier cloud material caps how tight an asynchronous geo-replication RPO can be, and which storage-tier choice trades restore speed against cost?`,
              o: [
                `The inter-region copy schedule and WAN latency bound asynchronous divergence, so RPO equals the lag and a five-minute RPO needs a faster or synchronous path; hot storage restores quickly and costs more than cold`,
                "Geo-replication is always synchronous across regions",
                "Cold storage restores faster because it is archived",
                "Region choice has no effect on RPO",
              ],
              a: 0,
              why: `Asynchronous copies diverge by the schedule and the pipe between regions, and the earlier replication ladder of local, regional and geo-redundant applies directly: tighter RPO demands faster or synchronous paths, and hot versus cold is precisely the speed-versus-cost dial.`,
              d: {
                1: `Synchronous writes demand proximity, and cross-region synchronous links are latency-bound and often impractical; always synchronous is the false absolute.`,
                2: `Cold and archival storage are slower to restore by design, with rehydration and retrieval queues; cheapness is the point, not speed.`,
                3: `Region distance sets the latency and legal constraints that shape the replication schedule, so it directly bounds the achievable RPO.`,
              },
            },
          ],
          puzzle: {
            q: `A team's schedule: full backup Sunday, incrementals Monday through Saturday, all stored on a NAS in the same rack as the server. Ransomware encrypts server and NAS together on Saturday. The stated RPO was one day; the actual loss was the whole week. Which design rule did the single-rack NAS violate, and which restore-math fact made every missing nightly fatal?`,
            hint: "Two failures shared one rack. And count the pieces of the restore chain.",
            answer: `The 3-2-1 rule: multiple copies, two media types, one offline and offsite. The NAS failed the offline and offsite legs, so encryption took everything at once. The restore math: incremental restores need the full plus every incremental in order, so each surviving-or-not nightly is a serial link, and one missing link destroys the whole week regardless of the stated RPO.`,
          },
          analogy: {
            model: `Resiliency planning is packing for a long hike: redundancy is the spare pair of socks, RAID means your laces are not tied together, and the hot site is a fully packed duplicate bag already in the car, while the cold site is an empty bag at home.`,
            breaks: `The spare-sock model fails for synchronized disasters: if both bags ride in the same car, one crash ruins both, which is exactly what backups sharing a rack with the server do. And hiking gear degrades slowly, while recovery objectives are hard clocks that start at failure, not at your convenience.`,
          },
          practice: {
            worked: `Compute the restore for the artifact schedule: full on Sunday, incrementals Monday through Wednesday, failure Thursday morning. Reason: incremental copies since the last backup of any type, so restore Sunday's full, then Monday, Tuesday and Wednesday's incrementals in order. Narrate the rule: the chain is serial, and every link matters.`,
            step2: `Now the same schedule switches to differentials. Finish: what restores on Thursday morning, and what grows through the week that incrementals avoid?`,
            step2sol: `Sunday's full plus the latest differential only, because differential copies everything since the last full, so Wednesday's set contains the whole week. What grows: each differential gets larger and slower through the week, while incrementals stay small but demand the complete chain.`,
            step3: `Half done: an organization needs an RTO of two hours and an RPO of fifteen minutes for the order database. You know the replication modes. Complete the design: which replication mode, the geographic constraint it carries, and the site class implied by a two-hour RTO.`,
            step3sol: `Synchronous replication, writing to all replicas simultaneously, meets a fifteen-minute RPO exactly but demands proximity because latency bounds distance, so the replica is regional. Asynchronous tolerates geography but diverges by the copy schedule. A two-hour RTO with loaded data implies at least a warm site, since hot fails over almost immediately and warm needs the latest data loaded first.`,
            blank: `Blank slate: given a backup schedule, a replication mode and a site class, produce a resilience scorecard: achievable RPO, achievable RTO, the restore-chain walkthrough for a Wednesday failure, and the single design change that most improves each number.`,
          },
          critique: {
            brief: `This DR policy clause reads prudent. One number quietly promises what the architecture cannot deliver, and the testing clause agrees with it.`,
            code: `DR POLICY EXCERPT
RPO: 5 minutes, achieved via nightly full backups to
a NAS in the same rack (snapshots cover open files).
RTO: 1 hour, achieved by restoring from the NAS.
Testing: tabletop exercise annually; the restore path
has never been exercised with real data.`,
            fix: `The impossible number: nightly backups give an RPO of up to twenty-four hours, not five minutes; only near-continuous replication, synchronous or on a short asynchronous schedule, can underwrite that figure, and a NAS in the same rack shares the failure domain the RPO is supposed to survive. Second flaw: tabletop-only testing cannot validate a restore path, so the one-hour RTO is asserted, not demonstrated; exercises must climb to walkthroughs and simulations with actual restores.`,
          },
        },
      ],
      challenge: [
        {
          q: `An e-commerce firm must survive one failed disk in its database array with better storage efficiency than mirroring, and tolerate a second failure during rebuilds. Which RAID choice fits both?`,
          o: [
            "RAID 1 mirroring across two disks",
            "RAID 5 striping with parity across three disks",
            "RAID 6 double parity across four or more disks",
            "RAID 0 striping without parity",
          ],
          a: 2,
          why: `RAID 5 survives one failure efficiently but RAID 6's double parity survives two, which the rebuild-window scenario demands.`,
          d: {
            0: `RAID 1 mirroring survives one failure but at 50 percent storage efficiency, the exact cost the scenario says must be beaten.`,
            1: `RAID 5 survives one disk efficiently, but the scenario explicitly demands tolerance for a SECOND failure during rebuild, which single parity cannot deliver.`,
            3: `RAID 0 striping has no parity at all; any single disk failure loses the array, failing both requirements.`,
          },
        },
        {
          q: `Per the shared responsibility model, which duty remains with the cloud customer in every service model?`,
          o: [
            "Physical security of the data center",
            "Hypervisor patching",
            "Data classification and access decisions",
            "Network backbone availability",
          ],
          a: 2,
          why: `The matrix keeps data classification, endpoint protection and IAM with the customer across IaaS, PaaS and SaaS; physical security transfers immediately.`,
          d: {
            0: `Physical security of the data center transfers to the provider in every cloud model, which is the mirror image of what the question asks.`,
            1: `Hypervisor patching is provider infrastructure work; the matrix moves it to the provider's column outside on-premises deployments.`,
            3: `Network backbone availability is the provider's infrastructure duty; the customer's unchanging duties are the data, endpoint and identity rows.`,
          },
        },
        {
          q: `A firewall pair is configured so that a device failure blocks all traffic into the cardholder zone rather than passing it unfiltered. This deployment mode is:`,
          o: [
            "Fail-open, preserving availability",
            "Fail-closed, prioritizing confidentiality and integrity",
            "Inline passive monitoring",
            "SPAN-based detection",
          ],
          a: 1,
          why: `Fail-closed blocks access on failure and prioritizes confidentiality and integrity over availability.`,
          d: {
            0: `Fail-open preserves availability by passing traffic when the device fails, which is the opposite of the blocking behavior described.`,
            2: `Passive monitoring describes a detection posture that cannot block anything, so it cannot be the mode that blocks all traffic on failure.`,
            3: `SPAN-based monitoring copies frames for analysis; like passive monitoring it is a detection placement, not an enforcement fail mode.`,
          },
        },
        {
          q: `An application authenticates users once against a directory and issues assertions that partner web apps accept for sign-on, with authorization delegated separately by token. Which pairing describes the pieces?`,
          o: [
            "Kerberos for partner federation, LDAP for tokens",
            "SAML or OIDC for federated authentication with OAuth for delegated authorization",
            "RADIUS for web assertions, TACACS for tokens",
            "EAP-TLS for browsers, PEAP for APIs",
          ],
          a: 1,
          why: `SAML and OIDC carry federated authentication assertions while OAuth authorizes delegated API access; Kerberos stays inside the Windows domain.`,
          d: {
            0: `Kerberos issues tickets inside a Windows domain through a KDC and does not federate to partners, and LDAP is a directory protocol, not a token format.`,
            2: `RADIUS validates credentials for network access and TACACS+ does device administration; neither issues the web SSO assertions the scenario describes.`,
            3: `EAP-TLS and PEAP are network authentication methods for 802.1X, not browser SSO or API authorization frameworks.`,
          },
        },
        {
          q: `Which deception mechanism plants a convincingly useful but fake document on a file server to flag insider snooping?`,
          o: [
            "A honeynet spanning an isolated segment",
            "A honeyfile such as a fake payroll spreadsheet",
            "A DNS sinkhole for malware domains",
            "A honeypot in the DMZ running decoy services",
          ],
          a: 1,
          why: `A honeyfile is convincingly useful but fake data, used to detect internal snooping; honeynets and honeypots are whole systems or networks.`,
          d: {
            0: `A honeynet is a network of decoy systems, typically isolated, built to study attacker behavior at scale; it is far heavier than a single planted document.`,
            2: `A DNS sinkhole redirects queries to malicious domains away from real infrastructure; it monitors and blocks name resolution, not file access.`,
            3: `A honeypot is a decoy system often in the DMZ running fake services; the scenario plants one convincingly useful FILE, which is the honeyfile definition.`,
          },
        },
      ],
    },
    {
      id: "sec-ops",
      title: "Security Operations",
      code: "OP5",
      skill: `Given an SY0-701 scenario, operate the right network or endpoint control, follow the incident response lifecycle, and read the indicator as IoC or IoA.`,
      blurb: `Network security capabilities, endpoint and application hardening, incident response, and indicators of malicious activity.`,
      tags: `nac 802.1x eap ids ips siem malware ir playbook forensics ioc ioa ransomware injection csrf`,
      subs: [
        {
          id: "ops-netsec",
          title: "Network Security Capabilities",
          mins: 18,
          tag: "SY0-701 Section 9",
          intro: `<p>Network defense stacks benchmarks and hardening on the bottom, wireless AAA in the middle, and detection appliances on top. NAC decides who gets on the network at all, which makes it the exam's favorite gatekeeper scenario.</p>`,
          explain: `<div class="explain">
<h4>Benchmarks and hardening</h4>
<p>Frameworks stay high-level, so deployment follows benchmarks and secure configuration guides: CIS publishes critical security controls plus product benchmarks for Windows, macOS, web and email servers; the DoD Cyber Exchange provides STIG hardening guides; NIST's National Checklist Program offers OS checklists; OWASP publishes the Top 10 application risks. Hardening means changing default configurations because defaults ship with well-documented credentials, simple password policies and insecure protocols. For switches and routers: change default credentials, disable unnecessary services and interfaces, use SSH and HTTPS instead of Telnet and HTTP, apply ACLs, configure port security and enforce strong passwords. For servers: patch, disable unused services, add firewalls and IDS, enable logging, run anti-malware and enforce physical security.</p>
<h4>Wireless authentication</h4>
<p>Wi-Fi authentication is open, personal or enterprise. Open networks pair with captive portals for secondary web authentication. Personal uses a pre-shared key: WPA2 PSK converts an 8 to 63 character passphrase into a 256-bit HMAC, while WPA3 replaces it with SAE using password-authenticated key exchange to resist offline guessing. Enterprise uses IEEE 802.1X: the supplicant's credentials pass to an AAA server on the wired network, and EAP provides the framework for the methods inside it, with PEAP establishing a tunnel needing only a server-side certificate, EAP-TTLS similar, and EAP-FAST using a protected access credential instead of a certificate. RADIUS federation meshes multiple organizations' servers so one another's users get access. WPS's 8-digit PIN is brute-forceable and replaced by Easy Connect QR enrollment in WPA3. Rogue access points and evil twins masquerade as legitimate networks; disassociation attacks spoof unencrypted management frames; jamming overpowers the radio, defeated by locating the source or boosting signal.</p>
<h4>Network access control</h4>
<p>NAC authenticates users and devices before granting access and enforces compliance, evaluating OS version, patch level and antivirus status against a health policy. It can restrict access by user profile, device type and location, and quarantines noncompliant devices. NAC integrates with VLANs through dynamic VLAN assignment driven by identity, device type, location or health results. Agent-based NAC installs software offering detailed status and automatic remediation; agentless NAC evaluates through port-based access control, DHCP fingerprinting or network scans.</p>
<h4>Detection appliances and filtering</h4>
<p>An IDS raises alerts on signature matches without blocking; an IPS responds actively by shunning addresses, throttling bandwidth and applying filters. HIDS watches a single host's logs and file integrity monitoring verifies system files. NGFW combines application-aware and user-based filtering with IPS; UTM centralizes firewall, antimalware, spam and VPN in one appliance at the cost of a single point of failure and latency. WAFs protect web applications from injection and DoS with application-aware rules, and web filtering runs centralized through proxies with URL scanning, content categorization, block rules and reputation, or agent-based on devices.</p>
</div>`,
          simple: {
            title: "802.1X handshake",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="120" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">supplicant</text><rect x="270" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="350" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">authenticator</text><rect x="490" y="46" width="200" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">AAA / RADIUS</text></svg>`,
          },
          artifact: {
            caption: "Network Access Control.txt — reference artifact excerpt",
            type: "policy",
            body: `NETWORK ACCESS CONTROL (course reference artifact, excerpt)

"Network Access Control (NAC) not only authenticates users and devices
before allowing them access to the network but also checks and enforces
compliance with established security policies. By evaluating the operating
system version, patch level, antivirus status, or the presence of specific
security software, NAC ensures that devices meet a minimum set of security
standards before being granted network access."

"Dynamic VLAN assignment is a NAC feature that assigns a VLAN to a device
based on the user's identity attributes, device type, device location, or
health check results."

"An agent-based NAC implementation can enable features such as automatic
remediation, where the NAC agent can perform actions like updating software
or disabling specific settings... agentless NAC may use DHCP fingerprinting
to identify the type and configuration of a device."`,
            notes: `<p><span class="an">Read</span>The artifact supplies the exam's NAC definition with its four evaluation inputs and the dynamic VLAN triggers: identity, device type, location, health. Agent-based buys automatic remediation; agentless fingerprints with DHCP and scans.</p>`,
          },
          diagram: {
            title: "Detection stack placement",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="75" width="120" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="90" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">internet</text><rect x="190" y="75" width="130" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="255" y="98" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">NGFW / IPS</text><text x="255" y="116" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">inline, blocks</text><rect x="360" y="75" width="130" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="425" y="98" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IDS sensor</text><text x="425" y="116" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">SPAN/TAP, alerts</text><rect x="530" y="75" width="160" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="610" y="98" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">HIDS + FIM</text><text x="610" y="116" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">on the host</text><line x1="150" y1="100" x2="182" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="190,100 180,95 180,105" fill="hsl(217 32% 30%)"/><line x1="320" y1="100" x2="352" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="360,100 350,95 350,105" fill="hsl(217 32% 30%)"/><line x1="490" y1="100" x2="522" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="530,100 520,95 520,105" fill="hsl(217 32% 30%)"/><text x="360" y="170" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">defense in depth: block, detect, watch the host</text></svg>`,
          },
          recall: `Hardening changes defaults: SSH over Telnet, patched and logged servers. 802.1X sends the supplicant's credentials to AAA with EAP variants PEAP, TTLS, FAST; WPA3 SAE replaces PSK offline cracking. NAC gates on health and assigns dynamic VLANs; IDS alerts, IPS blocks, NGFW and UTM combine, WAF guards web apps.`,
          quiz: [
            {
              q: `Per the artifact, a NAC system places a BYOD laptop into a restricted VLAN based on its failed patch-level check. Which feature and trigger are at work?`,
              o: [
                "Port security triggered by MAC limiting",
                "Dynamic VLAN assignment driven by health check results",
                "DHCP snooping triggered by rogue offers",
                "Captive portal assignment driven by location",
              ],
              a: 1,
              why: `The artifact lists health check results, alongside identity, device type and location, as dynamic VLAN assignment triggers.`,
              d: {
                0: `Port security and MAC limiting are switch-layer controls; the trigger in the stem is a failed patch-level health check evaluated by NAC, not a MAC count.`,
                2: "DHCP snooping counters rogue DHCP offers; it plays no role in health-based VLAN placement.",
                3: `Captive portals gate web access after association; the patch failure has nothing to do with location.`,
              },
            },
            {
              q: `Which EAP variant avoids deploying a server-side certificate by instead distributing a protected access credential derived from the server's master key?`,
              o: [
                "PEAP with its TLS tunnel",
                "EAP-FAST using a PAC",
                "EAP-TTLS with inner client authentication",
                "EAP-TLS with mutual certificates",
              ],
              a: 1,
              why: `EAP-FAST is similar to PEAP but substitutes a protected access credential for the server-side public key certificate.`,
              d: {
                0: `PEAP requires the server-side certificate the stem explicitly avoids; its tunnel is exactly what EAP-FAST achieves with a PAC instead.`,
                2: `EAP-TTLS also builds its outer tunnel on a server TLS certificate, the same infrastructure problem.`,
                3: `EAP-TLS uses mutual certificates on both sides, the heaviest infrastructure of all, not a PAC.`,
              },
            },
            {
              q: `A security appliance must inspect application payloads and drop non-HTTP traffic sent to port 80, while tracking every session's handshake state. Which firewall capability set applies?`,
              o: [
                "Stateless packet filtering by ACL alone",
                "Stateful inspection at transport and application layers",
                "Passive IDS signature matching",
                "Content categorization via secure web gateway",
              ],
              a: 1,
              why: `Stateful inspection tracks sessions and, at the application layer, verifies the protocol matches the port, exactly the two behaviors named.`,
              d: {
                0: `Stateless ACLs match headers only and never inspect application payloads; the question demands both session tracking and protocol-to-port verification.`,
                2: `An IDS matches signatures and alerts; it does not track session handshakes as an enforcement capability.`,
                3: `Content categorization is web-filtering behavior for user browsing, not session-state inspection at the firewall.`,
              },
            },
            {
              q: `Your earlier segmentation work used ACL-controlled VLAN boundaries checked statically. At exam depth: which NAC mechanism enforces that segmentation dynamically per identity rather than per port, and which static-rule weakness does it fix?`,
              o: [
                `Dynamic VLAN assignment driven by identity, device type, location or health results; it fixes the static assumption that a wall port's VLAN is fixed regardless of who or what authenticates through it`,
                "DHCP snooping, which blocks rogue DHCP offers",
                "Port security MAC limiting, which caps addresses per port",
                "Captive portals, which replace boundary ACLs entirely",
              ],
              a: 0,
              why: `Dynamic VLAN assignment moves the placement decision into AAA: the same wall port yields a guest, corporate or quarantine VLAN depending on the authenticated result, which no static ACL can know.`,
              d: {
                1: `DHCP snooping validates the legitimacy of DHCP servers; it never assigns network placement based on identity.`,
                2: `MAC limiting caps addresses per port, an anti-flooding control; it is not identity-driven segmentation.`,
                3: `Captive portals gate web access after association; they do not place devices into VLANs or replace boundary ACLs.`,
              },
            },
          ],
          puzzle: {
            q: `A NAC quarantines a laptop into the remediation VLAN, the technician patches it, and the laptop pops back onto the corporate VLAN carrying the same malware, because the health check only verified that an antivirus product was installed, not when it last scanned. Which NAC gap is this, and which health-check design closes it?`,
            hint: "Presence of a control is not currency of a control.",
            answer: `The health policy gated on the wrong signal: installed-software presence instead of compliance currency. Gating on definition recency, last-scan time and current patch level, the attributes the artifact lists as OS version, patch level and antivirus status, closes it, because a stale engine is noncompliant even while installed.`,
          },
          analogy: {
            model: `NAC is the club doorman: 802.1X checks your name is on the list, and the health check is the dress code, no sneakers, no entry, with a side room for people sent home to change.`,
            breaks: `Doormen inspect once at the door, and NAC's real gap is the same: compliance drifts after entry, since a patched laptop goes unpatched the next day, so periodic re-evaluation or continuous monitoring is needed. The analogy also breaks for agentless checks: the doorman can only see what you carry, not what you know, which is why agent-based NAC reports deeper health.`,
          },
          practice: {
            worked: `Classify the 802.1X handshake roles: the supplicant, the laptop, proves identity; the authenticator, the switch or access point, relays and enforces; the AAA server decides. Reason: the switch never interprets credentials, it only enforces the AAA verdict, which is why the artifact's diagram shows credentials passing through to the wired AAA server. Narrate the three-role pattern: who proves, who relays, who decides.`,
            step2: `Now pick the EAP variant for an organization with no server-certificate infrastructure: distribute a protected access credential derived from the server's master key instead. Finish: which variant, and what does its tunnel protect?`,
            step2sol: `EAP-FAST: it substitutes a PAC for PEAP's server-side certificate, and the resulting tunnel protects the inner authentication exchange from credential theft. PEAP and TTLS would demand exactly the certificate infrastructure the stem lacks.`,
            step3: `Half done: a rogue access point appears in the parking lot broadcasting your corporate SSID. You know this is the evil-twin pattern. Complete the response: which tool class detects it, and which two design choices make clients immune to auto-join capture?`,
            step3sol: `Detection: Wi-Fi analyzers such as inSSIder and Kismet reveal duplicate SSIDs and their characteristics. Immunity: 802.1X enterprise authentication so there is no shared PSK to harvest, and disabling auto-join to open networks while treating unknown captive portals as hostile. Disassociation attacks additionally call for protected management frames.`,
            blank: `Blank slate: given a switch configuration excerpt and a health-policy draft, produce a NAC design review: the attributes the health check should gate on with their currency signals, the dynamic-VLAN mapping per verdict, and the one agentless limitation that forces an agent where automatic remediation is required.`,
          },
          critique: {
            brief: "This wireless hardening memo closes one hole and quietly opens two others.",
            code: `WIRELESS HARDENING MEMO
- Migrate guest SSID from WPA2-PSK to open with a
  captive portal (easier onboarding)
- Corporate SSID stays WPA2-PSK; the passphrase is
  rotated quarterly and given to all staff
- WPS remains enabled for printer onboarding`,
            fix: `The quiet openers: WPA2-PSK with one passphrase shared by all staff means any departing or phished employee holds the network key until rotation, and PSK invites offline passphrase cracking, so corporate wireless belongs on 802.1X enterprise with per-user credentials. And WPS's eight-digit PIN is brute-forceable, the exact weakness WPA3 replaced with Easy Connect; keeping it for convenience undoes the memo's purpose. The guest move itself is defensible with a portal, but the corporate SSID lines are the finding.`,
          },
        },
        {
          id: "ops-endpoint",
          title: "Endpoint & Application Security",
          mins: 18,
          tag: "SY0-701 Sections 10-11",
          intro: `<p>Endpoint defense is least functionality plus patching plus layered agents; application defense is input validation, output encoding and secure protocols. The exam also expects mobile deployment models and the service port map cold.</p>`,
          explain: `<div class="explain">
<h4>Endpoint controls</h4>
<p>Hardening puts an OS or application in a secure configuration balanced against usability, with least functionality as the core principle: run only required protocols and services, disable unused interfaces and ports. Patching uses Windows Update or Linux unattended upgrades, with risks of incompatibility and infected repositories. Anti-malware remains necessary but signature-based detection alone is insufficient against modern threats. HIDS and HIPS monitor logs, file systems, ports and interfaces; an endpoint protection platform is a single agent combining malware defense, firewall, web filtering and encryption; sandboxing isolates untrusted apps in a segregated test environment; and file integrity monitoring audits key system files against known-good versions. Mobile deployment models run BYOD, hardest to secure, COBO corporate-owned business only, COPE corporate-owned personally enabled, and CYOD chosen from a list; MDM sets device policies with remote wipe, MAM controls corporate-data apps, and containerization separates work from personal data. Context-aware authentication re-challenges users outside trusted locations, and Bluetooth risks include bluejacking spam and bluesnarfing data theft.</p>
<h4>Hardening the enterprise</h4>
<p>Network equipment and operating systems ship with defaults balancing ease of use against security, but those defaults carry well-documented credentials, weak password rules and insecure protocols, which is why hardening exists. On switches and routers the checklist is default credentials, disabled services and interfaces, SSH and HTTPS management, ACLs, port security and strong passwords; on servers it is default credentials, disabled services, patches, firewalls and IDS, secure configuration, logging, anti-malware and physical controls. DNS hardening restricts recursion to local hosts and blocks zone transfers, DNSSEC validates responses, and NTP runs on UDP 123, with SNMP agents exposing MIB statistics and traps.</p>
<h4>Secure application protocols</h4>
<p>The port map is pure recall: LDAP 389 and LDAPS 636, SMTP relay 25, submission 587, implicit-TLS SMTPS 465, SFTP over SSH 22, implicit FTPS 990, NTP 123. Email authentication stacks SPF, which verifies sender IP against DNS-published authorized addresses, DKIM, which signs mail verified via a DNS record, and DMARC, which applies policy to the results. S/MIME adds per-message signing and encryption; TLS 1.3 removed downgrade-prone legacy algorithms and shortened cipher suites.</p>
<h4>Secure coding</h4>
<p>Input validation rejects anything malformed; normalization strips illegal characters into the accepted set and output encoding re-encodes for context. Client-side validation is convenience only, since malware interferes with it; server-side validation is the control. Response headers do their part: HSTS forces HTTPS and defeats SSL stripping, CSP mitigates script injection and clickjacking, and cache control protects shared devices. Dead code executes without effect and unreachable code never executes; static analysis scans source before packaging, dynamic analysis tests the running application, and fuzzing floods input routines with invalid data to find crashes. Error handling must never reveal platform or code internals.</p>
</div>`,
          simple: {
            title: "Endpoint stack",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">least functionality</text><rect x="280" y="20" width="180" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">EPP single agent</text><rect x="500" y="20" width="190" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="595" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">FIM on key files</text><rect x="120" y="80" width="480" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">patch | sandbox | MDM container | validate input</text></svg>`,
          },
          artifact: {
            caption: "Hardening Concepts.txt — reference artifact excerpt",
            type: "policy",
            body: `HARDENING CONCEPTS (course reference artifact, excerpt)

"Network equipment, software, and operating systems use default settings
from the developer or manufacturer which attempt to balance ease of use with
security. Unfortunately these default configurations are an attractive
target for attackers as they usually include well-documented credentials,
allow simple passwords and use insecure protocols..."

Switches & Routers
- Change default credentials
- Disable unnecessary services and interfaces
- Use secure management protocols such as SSH and HTTPS instead of Telnet
  or HTTP
- Implement Access Control Lists / Configure port security

Server Hardware and Operating Systems
- Change default credentials / Disable unnecessary services
- Apply security patches and updates
- Use firewalls and intrusion detection systems
- Enable logging and monitoring / Use Antivirus and Antimalware
- Enforce physical security`,
            notes: `<p><span class="an">Read</span>The artifact gives both hardening checklists verbatim, and the reasoning line is exam gold: defaults attract attackers because credentials are documented, passwords weak, protocols insecure. Every hardening control answers one of those three weaknesses.</p>`,
          },
          diagram: {
            title: "SPF, DKIM, DMARC pipeline",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="70" width="150" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="93" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SPF: IP check</text><text x="105" y="111" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">DNS TXT record</text><rect x="230" y="70" width="150" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="305" y="93" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">DKIM: signature</text><text x="305" y="111" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">integrity verified</text><rect x="430" y="70" width="130" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="495" y="93" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">DMARC: policy</text><text x="495" y="111" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">quarantine/reject</text><rect x="600" y="70" width="90" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="645" y="100" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">inbox</text><line x1="180" y1="95" x2="222" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="230,95 220,90 220,100" fill="hsl(217 32% 30%)"/><line x1="380" y1="95" x2="422" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="430,95 420,90 420,100" fill="hsl(217 32% 30%)"/><line x1="560" y1="95" x2="592" y2="95" stroke="hsl(217 32% 30%)"/><polygon points="600,95 590,90 590,100" fill="hsl(217 32% 30%)"/><text x="360" y="170" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">ports: SMTP 25/587/465 - SFTP 22 - LDAPS 636 - NTP 123</text></svg>`,
          },
          recall: `Least functionality disables everything unneeded; EPP is one agent doing many jobs, MDM wipes devices, MAM guards apps. Ports: LDAP 389/LDAPS 636, SMTP 25/587/465, SFTP 22, FTPS 990, NTP 123. SPF checks sender IPs, DKIM signs, DMARC sets policy; HSTS blocks SSL stripping, CSP blocks script injection.`,
          quiz: [
            {
              q: `Per the artifact's reasoning line, a router still answering on Telnet with vendor-default credentials exhibits which weaknesses exactly?`,
              o: [
                "Missing physical security and no antivirus",
                "Documented default credentials and an insecure management protocol",
                "Open permissions and weak encryption key derivation",
                "Missing logging and absent FIM",
              ],
              a: 1,
              why: `The artifact names well-documented default credentials and insecure protocols like Telnet as the two of the three default weaknesses this violates.`,
              d: {
                0: `Missing physical security and antivirus are real server-hardening items but appear nowhere in the stem; the artifact's reasoning line is about documented credentials and insecure protocols.`,
                2: `Open permissions and weak key derivation are separate weakness families; the stem names credentials and a protocol, not permissions or cryptography.`,
                3: `Logging and file-integrity monitoring are detection measures; the stem's failures are authentication and transport, which precede detection.`,
              },
            },
            {
              q: `A receiving mail server verifies the sending IP against the domain's DNS TXT records, then validates a signed header, then applies a quarantine policy from a third record. Which sequence is this?`,
              o: [
                "DKIM then SPF then DMARC, in arrival order",
                "SPF then DKIM then DMARC, the guide's authentication stack",
                "DMARC then DKIM then S/MIME",
                "S/MIME then SPF then DKIM",
              ],
              a: 1,
              why: `SPF verifies sender IP against DNS, DKIM verifies the digital signature, and DMARC applies handling rules to both results.`,
              d: {
                0: `That ordering inverts the second and third layers: the signed header is DKIM and the policy record is DMARC, so DKIM then SPF reverses the actual stack.`,
                2: `DMARC comes last, after both verifications, and S/MIME is per-message end-to-end protection, not the receiver's gateway stack.`,
                3: `S/MIME first is wrong for gateway processing, and the described final record applying policy is unmistakably DMARC.`,
              },
            },
            {
              q: "Which header prevents a browser downgrade to HTTP and thereby defeats SSL stripping?",
              o: [
                "Content Security Policy",
                "HTTP Strict Transport Security",
                "Cache-Control: no-store",
                "X-Frame-Options: DENY alone",
              ],
              a: 1,
              why: `HSTS forces the browser to connect using HTTPS only, mitigating downgrade attacks such as SSL stripping; CSP targets injection and clickjacking instead.`,
              d: {
                0: "CSP mitigates script injection and clickjacking; it does not force transport security.",
                2: "Cache-Control protects shared-device data residue; it says nothing about HTTP downgrades.",
                3: "X-Frame-Options alone blocks framing for clickjacking; it never forces HTTPS.",
              },
            },
            {
              q: `Your earlier web-application work catalogued the OWASP injection family. At exam depth: an application builds LDAP search filters by concatenating raw form input, and an attacker submits filter metacharacters that bypass the password check. Which earlier-webapp principle names the root cause and the fix pair, and why is encrypting the directory connection with LDAPS not the answer?`,
              o: [
                `Improper input handling is the root cause; validate and normalize input before constructing the query, and LDAPS only encrypts transport, leaving the injected filter semantics untouched`,
                "The root cause is weak cipher selection; enforce TLS 1.3 suites",
                "The root cause is authentication design; move to SAML federation",
                "The root cause is verbose errors; suppress error messages",
              ],
              a: 0,
              why: `LDAP injection thrives on unsanitized input reaching query syntax, exactly the improper-input-handling class; the guide's remedy is validation plus normalization before query construction. LDAPS protects the wire, not the query, so it changes nothing about the injection.`,
              d: {
                1: `The ordering inverts the second and third layers: the signed header is DKIM and the policy record is DMARC, so DKIM-then-SPF reverses the actual stack.`,
                2: `DMARC comes last, after both verifications, and S/MIME is per-message end-to-end protection rather than the receiving gateway's stack.`,
                3: `S/MIME first is wrong for gateway processing, and the final record applying policy is unmistakably DMARC.`,
              },
            },
          ],
          puzzle: {
            q: `An email-gateway upgrade is celebrated: SPF, DKIM and DMARC all show green checks in the vendor console. The next week, a supplier's legitimate invoices start vanishing into quarantine, and a spoofed invoice from an unrelated domain sails through. Which record's policy did the green check actually misrepresent, and what does a passing check mean for that record?`,
            hint: "Two of the three records verify; only one of them decides.",
            answer: `DMARC: SPF and DKIM results are verification inputs, while DMARC is the policy layer that decides what happens to mail failing them, and a green DMARC check only proves the policy record parses, not that its handling is right. The vanishing invoices are an over-strict quarantine policy and the spoofed mail is likely failing alignment the policy does not yet enforce, so tune DMARC gradually from monitoring to quarantine to reject.`,
          },
          analogy: {
            model: `Email authentication is airport security for messages: SPF checks the sender's badge against the airline's staff list, DKIM is a tamper-evident seal stamped at the gate, and DMARC is the supervisor deciding what to do with anyone whose badge or seal fails.`,
            breaks: `Badges and seals do not testify about each other, but SPF and DKIM pass independently of DMARC's decisions, so green lights everywhere can still coexist with bad policy. And airport checks are continuous; mail policies apply per message with alignment subtleties, which is why forwarding legitimately breaks SPF and the exam expects you to know the stack's seams.`,
          },
          practice: {
            worked: `Classify the hardening gap from the artifact: a router answering Telnet with vendor-default credentials. Reason through the artifact's three named default weaknesses: well-documented credentials, simple password policies, insecure protocols. This hits two of the three, so the fix list is change default credentials and use SSH over Telnet. Narrate: map every hardening checklist item to the weakness it retires.`,
            step2: `Now the mail server: a message arrives, the receiver checks the sending IP against DNS records, validates a signed header, then applies a quarantine decision from a third record. Finish the sequence: name the three layers in order and what each contributes.`,
            step2sol: `SPF verifies the sending IP against the domain's DNS-published authorized addresses; DKIM validates the digital signature carried in the header via its DNS record; DMARC applies the policy, monitor, quarantine or reject, to both results. The order in the stem is exactly the guide's stack order.`,
            step3: `Half done: a colleague proposes defending against SSL stripping by enabling HTTPS on the login page. You know the header that actually forces the browser. Complete the defense: name the header, what it changes in the browser, and the one sibling header that mitigates script injection and clickjacking instead.`,
            step3sol: `HSTS, HTTP Strict Transport Security: it forces the browser to connect over HTTPS only, defeating downgrade and SSL-stripping attempts. The sibling is Content Security Policy, which constrains script sources and framing to mitigate injection and clickjacking. HTTPS alone still permits a first-connection downgrade, which is the gap HSTS closes.`,
            blank: `Blank slate: given a server hardening checklist with ten line items, produce a two-column audit sheet: the default-configuration weakness each item retires, and the one verification command or evidence artifact that proves the item is actually enforced rather than documented.`,
          },
          critique: {
            brief: `This secure-coding guideline sentence sounds like best practice. It quietly inverts where the control lives.`,
            code: `CODING GUIDELINE, section 3.1
All form inputs shall be validated client-side with
JavaScript before submission, which constitutes our
input validation control. Server-side code may trust
inputs that passed client validation to reduce load.`,
            fix: `The inversion: client-side validation is convenience only, since malware and crafted requests interfere with or bypass it entirely, and the guide is explicit that server-side validation is the control. Trusting pre-validated inputs hands injection attacks a free path via any tool that posts directly to the endpoint. Fix: make server-side validation with normalization the control, and reposition client-side checks as user-experience feedback that carries no security weight.`,
          },
        },
        {
          id: "ops-mobile",
          title: "Mobile & specialized endpoint security",
          mins: 17,
          tag: "SY0-701 10.4",
          intro: `<p>Mobile defense begins with who owns the device: BYOD, COPE and CYOD each shift the control split, and MDM, MAM and containers enforce it. The second half is the wireless menagerie of PAN links and their attacks, from bluejacking to evil twins.</p>`,
          explain: `<div class="explain">
<h4>Deployment models and management planes</h4>
<p>Deployment models set ownership and control. Bring your own device, BYOD, leaves the device employee-owned; it is the most common model but poses the most difficulties for security managers. Corporate owned business only, COBO, restricts a company device to company work; corporate owned personally enabled, COPE, permits personal email, social media and some browsing; and choose your own device, CYOD, lets the employee pick from an approved list. Enterprise mobility management, EMM, is the software class applying security policies to enterprise mobile devices and apps. Within it, mobile device management sets device-wide policies for authentication, camera and microphone use and connectivity, and can reset or remotely wipe the device; mobile application management sets policies for apps that process corporate data and prevents transfer to personal apps; and containerization separates the work profile from personal data with storage segmentation, so the employer manages only the corporate-facing portion. Unified endpoint management extends the same policy plane to laptops and tablets.</p>
<h4>Mobile hardening baseline</h4>
<p>The guide's hardening rationale applies verbatim to phones: default configurations are attractive targets because they ship well-documented credentials, simple passwords and insecure protocols. The baseline therefore runs screen lock with password, PIN or biometric plus a lockout policy after failed attempts; full device encryption, where on iOS the deleted key is what makes a remote wipe irreversible; context-aware authentication, which re-challenges the user to reach the corporate workspace even on an unlocked device outside trusted locations; remote wipe triggered by theft or repeated failures; and geofencing, virtual boundaries based on real-world geography that control camera use or force stricter authentication. GPS tagging metadata is sensitive personal data and must be governed. Rooting Android with custom firmware or jailbreaking iOS with a patched kernel subverts these controls and permanently disables security features, and sideloading apps outside the store bypasses vetting entirely.</p>
<h4>PAN and connection methods</h4>
<p>Personal area networks connect a phone to peripherals and to each other. Ad hoc Wi-Fi and Wi-Fi Direct establish peer-to-peer links without an access point, one station serving as a soft access point; tethering shares a phone's internet over USB or Bluetooth, and a hotspot shares it over Wi-Fi. Corporate security generally disables peer-to-peer functions. Infrared survives as IR blasters and as proximity and health sensors; RFID encodes data into passive tags read by contactless readers. Microwave radio backhauls cell towers to the provider either point-to-point, hard to eavesdrop because an intercepting antenna must sit in the direct path, or point-to-multipoint over sector antennas.</p>
<h4>Connection attacks</h4>
<p>Discoverable Bluetooth devices invite bluejacking, unsolicited messages sent to the device, and bluesnarfing, exploiting Bluetooth to steal information from someone else's phone, with the simple pairing passkey as the weak gate. RFID skimming uses a fraudulent reader against contactless cards. On Wi-Fi, a rogue access point is an unauthorized AP installed on the network, and an evil twin masquerades as a legitimate one, using a similar SSID or a denial-of-service technique against the real AP; Wi-Fi analyzers such as inSSIder and Kismet detect them. The design response is 802.1X enterprise authentication, no auto-join to open networks, and treating unknown captive portals as hostile.</p>
</div>`,
          simple: {
            title: "Deployment control split",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="40" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="68" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">BYOD: riskiest</text><rect x="210" y="40" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="290" y="68" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">CYOD: chosen list</text><rect x="395" y="40" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="475" y="68" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">COPE: some personal</text><rect x="580" y="40" width="115" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="637" y="68" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">COBO: strict</text><text x="360" y="118" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">MDM device + MAM apps + container for work data</text></svg>`,
          },
          artifact: {
            caption: `Mobile deployment matrix with hardening baseline (matrix per guide; rationale quoted from Hardening Concepts.txt)`,
            type: "table",
            body: `MODEL   OWNER               PERSONAL USE           SECURITY CONTROL
BYOD    employee            full                   hardest to secure; MAM + container only
CYOD    employee (chosen)   some                   MDM enrollment at issue
COPE    company             email, social, browse  MDM + work container
COBO    company             none                   strict MDM profile; least risk

HARDENING RATIONALE (Hardening Concepts.txt)
"these default configurations are an attractive target for attackers
as they usually include well-documented credentials, allow simple
passwords and use insecure protocols"

BASELINE: screen lock + lockout | full encryption | remote wipe
context-aware auth | geofencing | no sideloading
no rooting / jailbreaking | peer-to-peer links disabled`,
            notes: `<p><span class="an">Read</span>The owner column predicts the exam answer: the less personal use, the stronger the enforceable profile, with COBO lowest risk and BYOD highest. The quoted default-settings rationale is why every baseline row exists, and why rooted or jailbroken devices are often excluded from corporate mail entirely.</p>`,
          },
          recall: `BYOD is employee-owned and hardest to secure; COBO is company-only and safest; COPE and CYOD sit between. MDM wipes devices, MAM guards corporate apps, containers segment work data. Bluejacking spams, bluesnarfing steals, evil twins imitate legitimate APs, rooting and jailbreaking permanently weaken security; geofencing draws virtual boundaries for camera and authentication policy.`,
          quiz: [
            {
              q: `Per the artifact's matrix, a firm wants staff to pick their own handset while keeping an enforceable corporate profile. Which row and control level match?`,
              o: [
                "COBO, company device with a strict profile and no personal use",
                "CYOD, choice from a list with MDM enrollment at issue",
                "BYOD, employee-owned device controlled only through a work container",
                "COPE, company device with limited email and social personal use",
              ],
              a: 1,
              why: `CYOD is like COPE except the employee chooses the device from a list, and the matrix ties it to MDM enrollment at issue rather than container-only control.`,
              d: {
                0: `COBO is the company device with no personal use and the strictest profile; the scenario wants employee choice, which is CYOD's definition.`,
                2: `BYOD gives the employer no enrollment at issue and only container-level control, the opposite of an enforceable corporate profile.`,
                3: "COPE is company-issued with limited personal use; the employee never chooses the handset.",
              },
            },
            {
              q: `An attacker in an airport sends unsolicited contact-card messages to passengers' discoverable phones, and separately copies a victim's contact list over the same radio. Which pair names the attacks?`,
              o: [
                "Bluejacking sends unsolicited messages while bluesnarfing steals data over Bluetooth",
                "Skimming reads contactless cards while evil twinning clones a wireless access point",
                "Jamming overpowers the radio while disassociation spoofs management frames",
                "Tethering shares a connection while hotspot hijacking captures Wi-Fi clients",
              ],
              a: 0,
              why: `Bluejacking is unsolicited messaging to discoverable Bluetooth devices and bluesnarfing exploits Bluetooth to steal information from another's phone.`,
              d: {
                1: `Skimming and evil twins are contactless-card and Wi-Fi attacks; the stem describes two attacks over one Bluetooth radio.`,
                2: `Jamming and disassociation are availability attacks on the radio; neither matches unsolicited messages followed by data theft.`,
                3: `Tethering and hotspot hijacking concern connection sharing; the stem's pair is messaging plus data theft.`,
              },
            },
            {
              q: `A stolen corporate phone must become unrecoverable data-wise even if the thief keeps it offline. Which baseline combination and mechanism fit?`,
              o: [
                "Screen lock with swipe pattern and GPS tagging",
                "Full device encryption plus remote wipe that deletes the decryption key",
                "Context-aware authentication plus geofenced camera and authentication controls",
                "Containerization with storage segmentation and mobile application management",
              ],
              a: 1,
              why: `On iOS all user data is always encrypted with the key stored on the device, and remote wipe deletes that key so the data stays inaccessible even offline.`,
              d: {
                0: `A swipe pattern and GPS tagging neither encrypt data nor survive an offline thief; GPS is a location attribute, not protection.`,
                2: `Context-aware authentication and geofencing gate access to the workspace; they do nothing to the data at rest once the device is gone.`,
                3: `Containerization and MAM separate work from personal data but leave device-local keys intact unless the wipe deletes them.`,
              },
            },
            {
              q: `Your earlier IAM material treated geolocation as an attribute used for continuous verification. At exam depth: a corporate app re-prompts for authentication whenever the device leaves trusted locations, and management calls it an MFA failure. Which earlier distinction corrects them, and which mobile hardening feature is this behavior an instance of?`,
              o: [
                `Location is an attribute, not an authentication factor, so this is not MFA at all; the behavior is context-aware authentication re-challenging the user outside trusted locations`,
                "It is MFA because geography adds a fourth factor",
                "It is a geofencing camera policy, not an authentication control",
                "It is impossible-travel detection, which replaces authentication entirely",
              ],
              a: 0,
              why: `The earlier material files somewhere you are under attributes, non-unique and non-independent properties, so re-challenging on location change is context-aware authentication, a policy trigger, not a second factor; MFA still requires distinct factor types.`,
              d: {
                1: `Skimming and evil twins are contactless-card and Wi-Fi attacks; the stem describes two attacks over one Bluetooth radio.`,
                2: `Jamming and disassociation are availability attacks on the radio itself; neither matches unsolicited messages followed by data theft.`,
                3: `Tethering and hotspot hijacking concern connection sharing; the stem's pair is messaging plus data theft over Bluetooth.`,
              },
            },
          ],
          puzzle: {
            q: `A stolen corporate iPhone must become unrecoverable data-wise even if the thief keeps it offline forever. The security team debates: remote wipe requires connectivity, GPS tagging requires signal, containerization requires the MDM channel. Which two-part baseline combination works entirely offline, and what single deleted artifact makes it irreversible?`,
            hint: "The data was always encrypted. The question is who holds the key.",
            answer: `Full device encryption plus remote wipe: on iOS all user data is encrypted with a key stored on the device, and the wipe deletes that key, so the data stays ciphertext forever with no connectivity required. The deleted artifact is the decryption key itself; GPS, containers and connectivity-based wipes are all secondary to that mechanism.`,
          },
          analogy: {
            model: `Mobile ownership models are car policies: BYOD is driving your own car on company errands, CYOD is picking from the company fleet list, COPE is a company car you may use on weekends, and COBO is the delivery van that never leaves the route.`,
            breaks: `Cars degrade identically regardless of owner, but phones diverge: personal devices resist full control, which is why BYOD gets containers and MAM instead of device-wide MDM. And unlike a car, a phone's work and personal halves can share one radio and one clipboard, so segmentation is logical, not physical, and leaks across the boundary are the model's permanent tax.`,
          },
          practice: {
            worked: `Classify the artifact rows: BYOD is employee-owned with only MAM and a work container to control corporate data, the hardest to secure; COBO is company-owned with no personal use and the least risk. Narrate the axis: ownership sets the control ceiling, and personal-use permission sets the leak surface between them.`,
            step2: `Now a COPE phone: the user reports the employer can see personal photos. Finish the control fix: which mechanism separates the profiles, and what can MDM still legitimately reach?`,
            step2sol: `Containerization with storage segmentation splits the work profile from personal data, so the employer manages and wipes only the corporate-facing portion. MDM legitimately still enforces device-wide baselines such as screen lock, encryption and jailbreak detection, but not personal content inspection, which is where the policy overreach occurred.`,
            step3: `Half done: an airport attacker sends unsolicited contact cards to discoverable phones and separately copies one victim's contacts. You know the pair is bluejacking versus bluesnarfing. Complete the hardening: the two device settings that close each, and the Wi-Fi sibling attack that pairs with them in the same exam question.`,
            step3sol: `Bluejacking closes by disabling discoverability or rejecting unsolicited messages; bluesnarfing closes by removing simple pairing passkeys and requiring secure pairing. The Wi-Fi sibling is the evil twin, the masquerading access point, which pairs with rogue AP detection in the same exam cluster.`,
            blank: `Blank slate: given four employee scenarios and the deployment matrix, produce a control-assignment sheet: the model per scenario, the MDM, MAM and container decisions, and the one scenario where you would deny the request outright with the risk justification.`,
          },
          critique: {
            brief: "This BYOD policy clause reassures employees and quietly removes the only control BYOD has.",
            code: `BYOD POLICY EXCERPT
Employees may use personal devices for corporate
email and files. To respect privacy, the company
will NOT deploy any management agent, container, or
app-level policy on personal devices. Remote wipe is
considered an invasion of privacy and is disabled.`,
            fix: `The removed control is the whole control set: BYOD's security rests entirely on MAM plus containerization, since the employer owns neither the device nor its baseline, and disabling remote wipe removes the last containment for a lost or exiting device. The privacy concern is real but is answered by container-scoped wipes that touch only corporate data. Fix: require MAM enrollment with a work container, restore container-scoped wipe, and document precisely what the employer can and cannot reach.`,
          },
        },
        {
          id: "ops-ir",
          title: "Incident Response & Monitoring",
          mins: 20,
          tag: "SY0-701 Section 12",
          intro: `<p>The incident response lifecycle is seven named stages, drilled through tabletops and simulations and logged through a SIEM. Forensics adds its own discipline: order of volatility, chain of custody and write blockers.</p>`,
          explain: `<div class="explain">
<h4>The response lifecycle</h4>
<p>The incident response lifecycle runs preparation, identification, containment, eradication, recovery and lessons learned. Preparation makes systems resilient: hardening, policies, procedures and response resources, including defining and categorizing incident types. Identification determines whether an incident occurred, assesses severity and notifies the right personnel. Containment limits scope and magnitude while securing data. Eradication removes the vulnerability or issue and restores affected systems to a secure state. Recovery reintegrates systems into the business process. Lessons learned analyzes the response and documents everything for improvement. Major incidents pull in legal for compliance review, HR for employment matters and marketing for public communications, with status details circulated need-to-know on a call list.</p>
<h4>Playbooks, exercises and frameworks</h4>
<p>Playbooks are data-driven standard operating procedures helping junior analysts respond to specific scenarios. Prioritization weighs data integrity above all, then downtime, economic and publicity effects, scope, detection time and recovery time. Exercises climb from tabletop, the least costly with flashcards instead of systems, through walkthroughs where responders demonstrate actions, to simulations with red team attacking, blue team defending and white team moderating. Frameworks structure analysis: the cyber kill chain stages an attack, MITRE ATT&CK tags known TTPs with IDs across tactics like initial access and persistence, and the Diamond Model relates adversary, capability, infrastructure and victim. Recovery planning separates the disaster recovery plan for short-term events from the business continuity plan keeping processes running, with COOP the government variant, all supported by retention policies that keep evidence findable months later.</p>
<h4>Monitoring and log sources</h4>
<p>SIEM correlation rules use logical expressions, for example more than three logon failures for one account inside ten minutes, and tuning against false positives is the operational challenge; trend analysis watches frequency and volume baselines and statistical deviations. Syslog ships messages with PRI code, header and body over UDP 514, with rsyslog and syslog-ng adding TCP and secure transport, while Linux journald stores binary logs read with journalctl. Windows event logs split into application, security, setup, system and forwarded events. Web status codes cluster 4xx as client errors and 5xx as server errors, with 403 hinting at authorization probing and 502 at upstream failure. NetFlow and IPFIX collect flow metadata, and SIEM, SOAR, UEBA and TIP are the automation quartet: capture and correlate, respond with remediation, model behavior baselines, and merge threat feeds.</p>
<h4>Forensics</h4>
<p>Digital forensics collects evidence to court standard. Acquisition follows the order of volatility: CPU registers and cache, then RAM contents, then persistent storage, then remote logging data, then physical configuration, then archival media. Write blockers prevent any alteration of source media, evidence is bagged and tagged with a documented chain of custody, legal holds preserve relevant data, and live, static shutdown and pull-the-plug acquisition each trade evidence completeness against integrity. E-discovery de-duplicates, searches, tags and discloses evidence, and analysis must be unbiased and repeatable, with timestamps normalized to UTC.</p>
</div>`,
          simple: {
            title: "IR lifecycle",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="46" width="130" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="90" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">prepare</text><rect x="185" y="46" width="130" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="250" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">identify</text><rect x="345" y="46" width="140" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="415" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">contain</text><rect x="515" y="46" width="180" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="605" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">eradicate, recover</text></svg>`,
          },
          artifact: {
            caption: "SIEM correlation ruleset (excerpt)",
            type: "log",
            body: `RULE 1  BRUTE FORCE
  error.logonfailure > 3 AND logonfailure.alice AND duration < 10 minutes
  criticality: medium  -> notify soc-tier1

RULE 2  IMPOSSIBLE TRAVEL
  geo.login.countryA AND geo.login.countryB within 45 minutes
  criticality: high    -> page on-call

RULE 3  EGRESS VOLUME
  bytes.out.host > 5GB/hour AND host.tag = "db-prod"
  criticality: medium  -> open ticket, attach netflow

TUNING LEDGER (week 41)
rule 1 fired 412x, 408 false positives -> raise threshold, group by source
rule 3 fired 11x, 2 true (backup misconfig caught)

NOTE: >50% of breaches are found weeks late; retention keeps evidence.`,
            notes: `<p><span class="an">Read</span>Rule 1 is the guide's exact example shape, a threshold with logical operators, and the tuning ledger shows the SIEM's real battle: false positives, fixed by tuning sensitivity. The retention note ties monitoring to forensics evidence availability.</p>`,
          },
          diagram: {
            title: "Order of volatility",
            svg: `<svg viewBox="0 0 720 210" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="20" width="300" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="180" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">1. CPU registers + cache</text><rect x="30" y="70" width="300" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="180" y="95" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">2. RAM, routing table, ARP</text><rect x="30" y="120" width="300" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="180" y="145" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">3. disk / persistent storage</text><rect x="30" y="170" width="300" height="36" fill="none" stroke="hsl(217 32% 30%)"/><text x="180" y="193" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">4. remote logs - 5. topology - 6. archive</text><rect x="380" y="20" width="310" height="186" fill="none" stroke="hsl(217 32% 30%)"/><text x="535" y="60" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">capture most volatile FIRST</text><text x="535" y="95" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">write blocker on source media</text><text x="535" y="125" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">chain of custody documents every hand</text><text x="535" y="155" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">timestamps normalized to UTC</text></svg>`,
          },
          recall: `Run preparation, identification, containment, eradication, recovery, lessons learned; tabletop to walkthrough to simulation. Syslog rides UDP 514, Windows logs split application, security, setup, system, forwarded. Capture forensics by order of volatility with a write blocker and an unbroken chain of custody.`,
          quiz: [
            {
              q: `In the artifact, rule 1 fires when one account exceeds three logon failures within ten minutes. This correlation rule is primarily designed to detect:`,
              o: [
                "Data exfiltration over DNS tunneling",
                "Password brute force or spraying against a single account",
                "A rogue access point joining the network",
                "Ransomware encryption behavior on a file share",
              ],
              a: 1,
              why: `Repeated failed logons for one account in a short window is the classic brute-force signature the guide uses as its correlation example.`,
              d: {
                0: `DNS tunneling is exfiltration over name queries; failed logons against one account say nothing about DNS volume or patterns.`,
                2: `Rogue access points appear in wireless logs, not authentication failure counts on a single account.`,
                3: `Ransomware encryption shows as mass file modification and shadow-copy deletion, not as repeated logon failures.`,
              },
            },
            {
              q: `Responders secure a compromised server. Which capture order follows the order of volatility?`,
              o: [
                "Disk image, then RAM dump, then CPU cache",
                "CPU registers and cache, then RAM, then persistent storage",
                "Remote logs first because they are easiest, then RAM, then disk",
                "Archival media first, then topology, then RAM",
              ],
              a: 1,
              why: `Volatile sources die first: registers and cache, then RAM contents including routing and ARP tables, then persistent storage, then logs and archives.`,
              d: {
                0: `Disk imaging before RAM destruction inverts the order of volatility, which is the exact trap the question sets.`,
                2: `Ease of acquisition is not the ordering principle; volatility is, and remote logs rank fifth on the ISOC list.`,
                3: "Archival media is the least volatile source on the list, the opposite end of the ordering.",
              },
            },
            {
              q: `A web server log shows repeated requests returning 403 followed by 502 responses from an upstream application server. What does the guide's status-code guidance suggest?`,
              o: [
                "Both codes indicate client-side input errors",
                `403 shows rejected unauthorized access attempts; 502 indicates the upstream server is down or blocked`,
                "403 proves the firewall dropped the packets; 502 proves DNS failure",
                "Both codes are informational and can be ignored",
              ],
              a: 1,
              why: `403 signals the server rejecting access to unauthorized resources, and 502 bad gateway points to the upstream server being down or communication blocked.`,
              d: {
                0: `403 is a client-side authorization rejection from the server, and calling both codes client errors ignores that 502 is a server-side gateway failure.`,
                2: `403 is generated by the application's authorization decision, not the firewall, and 502 is an upstream application failure, not DNS.`,
                3: `Both codes carry diagnostic weight; 403 patterns reveal probing and 502 bursts reveal upstream outages, so ignoring them hides the attack timeline.`,
              },
            },
            {
              q: `Your earlier forensics work built chain-of-custody records for evidence moving from collection to presentation. At exam depth: an IR team contains an incident by reimaging three hosts, then the legal team asks whether any of it is usable as evidence. Which earlier-forensics artifact decides that question, and which single logging habit during the response makes or breaks it?`,
              o: [
                `The chain-of-custody record decides admissibility, and it survives only if every handler, transfer and hash was documented at the time, from first containment action through reimaging`,
                "The SIEM correlation rules decide admissibility",
                "The backup verification report decides admissibility",
                "The post-incident lessons-learned memo decides admissibility",
              ],
              a: 0,
              why: `The earlier material's rule: chain of custody documents every hand from collection through analysis to presentation, and hashes prove images unchanged; admissibility lives or dies on contemporaneous documentation, not on post-hoc memos or monitoring rules.`,
              d: {
                1: `SIEM correlation rules are detection logic that fires alerts; they constitute no record of evidence handling, which is what admissibility actually turns on.`,
                2: `Backup verification proves the data was restorable, not that evidence was handled cleanly; a clean restore is silent on custody.`,
                3: `A lessons-learned memo is written after the incident for improvement; admissibility requires contemporaneous documentation, and a retrospective memo proves nothing about the evidence's journey.`,
              },
            },
          ],
          puzzle: {
            q: `During an incident, a responder restores a compromised server from Tuesday's backup within containment, and business resumes. Two weeks later the same attacker is back inside. The restore was clean, the backup verified. Which lifecycle stage did the team skip, and what does the skipped stage exist to remove?`,
            hint: `Restoring is recovery. Something between containment and recovery makes the restore permanent.`,
            answer: `The team skipped eradication: removing the vulnerability, persistence mechanisms and attacker access and restoring systems to a secure state BEFORE recovery reintegrates them. Recovery rebuilt the service but reattached it to the attacker's foothold, and the skipped stage exists to remove exactly that persistence, which is why the guide orders containment, then eradication, then recovery.`,
          },
          analogy: {
            model: `The incident response lifecycle is an emergency-room pathway: preparation is the hospital's standing readiness, identification is triage, containment is isolation, eradication is surgery removing the infection, recovery is rehabilitation, and lessons learned is the mortality-and-morbidity review.`,
            breaks: `Surgery removes the patient's infection once; a network's attacker may hold multiple footholds, so eradication must sweep persistence everywhere, not just where the alert fired. And the ER never asks why the patient got sick, while lessons learned is the stage that feeds preparation, making the loop circular rather than linear.`,
          },
          practice: {
            worked: `Read the artifact's rule 1: more than three logon failures for one account inside ten minutes. Reason: repeated failed authentication against a single principal is the brute-force and spraying signature, so the rule detects password attacks, and its criticality is medium because the attack has not yet succeeded. Narrate the correlation pattern: field, threshold, window, principal.`,
            step2: `Now rule 2 fires: logins from two countries within forty-five minutes. Finish the classification: which prioritization factors apply, and what single data-quality prerequisite makes the rule meaningful at all?`,
            step2sol: `Impossible travel weighs detection time and scope, and its criticality is high because a valid credential is likely compromised, meaning an incident may be in progress. The prerequisite: synchronized clocks across sources, since a forty-five-minute window is meaningless if sources disagree on time, which is the NTP dependency.`,
            step3: `Half done: responders secure a compromised server that is still running. You know the order of volatility. Complete the acquisition plan for the first three sources with the tool class for each, and state why the SIEM export is both row four and a special case.`,
            step3sol: `Row one: CPU registers and cache via a live agent snapshot, immediately. Row two: RAM via a memory-analysis framework before shutdown, capturing processes, connections and keys. Row three: persistent storage imaged behind a write blocker. The SIEM export is row four but special because remote logs exist independently of the host and can be pulled without touching it, so they are often secured first in practice even though volatility ranks them later.`,
            blank: `Blank slate: given an incident timeline and the artifact's ruleset, produce a response brief: the lifecycle stage for each action taken, the correlation rules that should have fired earlier, and the one tuning change that would have caught the incident a week sooner without flooding the SOC.`,
          },
          critique: {
            brief: `This containment runbook step will be used by junior analysts. One instruction quietly destroys evidence and one mislabels a stage.`,
            code: `CONTAINMENT RUNBOOK, step 4
Upon confirming compromise: (a) power off affected
hosts immediately to stop the attacker; (b) restore
from last night's backup and return hosts to service;
(c) label this entire procedure ERADICATION.`,
            fix: `Two errors: powering off first destroys the volatile evidence the order of volatility says to capture first, RAM and live state, so containment should isolate at the network level while volatile data is acquired; and restoring before removing persistence is recovery performed during eradication, which is how reinfections happen. Labeling it eradication compounds the confusion. Fix: isolate, capture volatile evidence, image, eradicate persistence, then restore, with each step named for the stage it actually is.`,
          },
        },
        {
          id: "ops-forensics",
          title: "Forensic concepts",
          mins: 17,
          tag: "SY0-701 12.4",
          intro: `<p>Forensics is evidence handling under court rules: document the scene, acquire in volatility order, prove nothing changed, and analyze without bias. Hashes, write blockers and chain of custody are what turn raw disks into admissible exhibits.</p>`,
          explain: `<div class="explain">
<h4>Recording the scene and interviews</h4>
<p>The first response period after detection is critical: staff must not panic or act in ways that compromise the investigation. The first phase is to document the scene by taking photographs and ideally audio and video, and to interview witnesses about what they were doing and whether they observed suspicious behavior or activity. A legal hold preserves information that may be relevant to a court case, which can mean taking computer systems as evidence with all the disruption that entails. Digital evidence is latent: like DNA or fingerprints it cannot be seen with the naked eye and must be interpreted using a machine or process, and due process requires conviction only after the fair application of the laws of the land.</p>
<h4>Acquisition and order of volatility</h4>
<p>Acquisition produces a forensically clean copy of data from a device held as evidence; seizing a device the organization does not own, such as BYOD hardware, can be challenged legally. Capture follows the order of volatility from most to least volatile, per the ISOC list: CPU registers and cache, then RAM including routing table, ARP cache and kernel statistics, then persistent mass storage, then remote logging and monitoring data, then physical configuration and network topology, then archival media and printed documents. Live acquisition copies data while the host runs, capturing more evidence, but may not be legally acceptable because disks keep changing; static acquisition by shutting down risks anti-forensics malware removing its traces; pulling the plug preserves storage cleanly but risks corrupting data. Memory dumps reveal running processes, temporary file systems, registry data and network connections and can expose data encrypted at rest; network evidence comes from packet captures and flow records, and carving recovers deleted file fragments from disks.</p>
<h4>Forensic integrity</h4>
<p>Integrity is proven, not assumed. A write blocker prevents any alteration of source media by filtering write commands, so imaging a drive never changes it. Evidence is labeled, bagged and sealed in tamper-evident bags with anti-static shielding against electrostatic discharge, and stored in a secure facility. Hashing acquired images lets any later copy be verified against the original, and recording the whole process establishes the evidence's provenance as deriving directly from the crime scene. Chain of custody documentation reinforces proper handling from collection, to analysis, to storage, to presentation, protecting the organization against accusations that evidence was tampered with at trial. Timestamps must be normalized to UTC with each system's local offset recorded, because NTFS stores UTC internally while many file systems record local time.</p>
<h4>Analysis, eDiscovery and provenance</h4>
<p>Analysis ties events to specific times to build a consistent, verifiable narrative, the timeline, correlating log, disk and network artifacts across hosts. It must be performed without bias, forming conclusions only from direct evidence, and methods must be repeatable by third parties with access to the same evidence. E-discovery filters the relevant evidence from everything gathered: identifying and de-duplicating files and metadata, searching, applying standardized tags, proving evidence was stored and transmitted without tampering, and disclosing it to both plaintiff and defendant. A forensic report summarizes the data's significant contents and the investigator's conclusions. Provenance, the documented origin and handling history of each artifact, is what makes a SIEM record or packet capture admissible, and the intelligence gained feeds both counterintelligence on adversary TTPs and strategic risk decisions.</p>
</div>`,
          simple: {
            title: "Evidence lifecycle",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">document scene</text><rect x="215" y="46" width="170" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="300" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">acquire: volatile 1st</text><rect x="415" y="46" width="150" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="490" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">hash + custody</text><rect x="595" y="46" width="100" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="645" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">analyze</text></svg>`,
          },
          artifact: {
            caption: "Acquisition worksheet: order of volatility (ISOC list) with capture actions",
            type: "table",
            body: `ORDER  SOURCE                          CAPTURE ACTION         TOOL CLASS
1      CPU registers + cache           snapshot immediately   live agent
2      RAM: routing table, ARP cache,  memory dump before     memory analysis
       kernel statistics               shutdown               framework
3      persistent storage: HDD/SSD/USB image behind a           disk imaging
                                       write blocker          suite
4      remote logging + monitoring     pull from SIEM first   SIEM export
5      physical config, topology       photograph + export    diagrams
6      archival media, printed docs    bag and tag            manual

INTEGRITY: hash each image at acquisition; re-verify before analysis
CHAIN OF CUSTODY: every handler, time and purpose recorded`,
            notes: `<p><span class="an">Read</span>The order column is the exam's favorite list, but the action column is the practice: memory dies in minutes, logs rotate, disks persist. Hash at acquisition and re-verify before analysis, because a chain of custody without integrity checks is only paperwork.</p>`,
          },
          diagram: {
            title: "Chain of custody pipeline",
            svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="60" width="150" height="56" fill="none" stroke="hsl(217 32% 30%)"/><text x="100" y="84" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">scene: photos,</text><text x="100" y="102" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">video, interviews</text><rect x="205" y="60" width="170" height="56" fill="none" stroke="hsl(217 32% 30%)"/><text x="290" y="84" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">bag and tag</text><text x="290" y="102" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">tamper-evident, anti-static</text><rect x="405" y="60" width="170" height="56" fill="none" stroke="hsl(142 76% 36%)"/><text x="490" y="84" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">write-blocked image</text><text x="490" y="102" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">+ hash at acquisition</text><rect x="605" y="60" width="90" height="56" fill="none" stroke="hsl(217 32% 30%)"/><text x="650" y="84" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">analysis</text><text x="650" y="102" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">repeatable</text><line x1="175" y1="88" x2="197" y2="88" stroke="hsl(217 32% 30%)"/><polygon points="205,88 195,83 195,93" fill="hsl(217 32% 30%)"/><line x1="375" y1="88" x2="397" y2="88" stroke="hsl(217 32% 30%)"/><polygon points="405,88 395,83 395,93" fill="hsl(217 32% 30%)"/><line x1="575" y1="88" x2="597" y2="88" stroke="hsl(217 32% 30%)"/><polygon points="605,88 595,83 595,93" fill="hsl(217 32% 30%)"/><text x="360" y="160" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">custody log records every handler, time and purpose</text></svg>`,
          },
          recall: `Document the scene with photos, video and witness interviews; capture by order of volatility: registers, RAM, disk, logs, topology, archive. Write blockers prevent alteration, hashes prove images unchanged, chain of custody covers every hand, timestamps normalize to UTC. E-discovery de-duplicates, searches, tags and discloses; analysis must be unbiased and repeatable by third parties.`,
          quiz: [
            {
              q: `Per the artifact's worksheet, responders reach a running compromised server. Which acquisition sequence matches both the volatility order and the tool column?`,
              o: [
                "Pull the plug at the wall, then image the disk, then dump memory",
                `Dump RAM with a memory analysis tool, then image the disk behind a write blocker, then export SIEM logs`,
                "Export SIEM logs, then image the disk, then dump RAM",
                "Photograph the topology, then dump RAM, then pull the plug",
              ],
              a: 1,
              why: `The worksheet orders RAM in row 2 before disk in row 3 and logs in row 4, pairing memory with a memory analysis framework and disk with a write-blocked imaging suite.`,
              d: {
                0: `Pulling the plug first destroys RAM evidence and inverts the worksheet's ordering, which is the trap the stem sets.`,
                2: `Exporting SIEM logs before RAM and disk inverts rows four, three and two; ease of access is not the volatility order.`,
                3: `Photographing topology is row five, nearly last; putting it first abandons the most volatile data.`,
              },
            },
            {
              q: `A defense attorney argues a seized drive's contents were altered between seizure and trial. Which combination rebuts the claim?`,
              o: [
                "A forensic report plus an e-discovery tag alone",
                "Hashes matching at acquisition and analysis plus an unbroken chain of custody",
                "A legal hold plus tamper-evident anti-static bags alone",
                "UTC-normalized timestamps plus recorded witness interviews from the scene",
              ],
              a: 1,
              why: `Matching hashes prove the image is byte-identical to the original and the custody log documents every hand between collection and presentation; bags and holds alone prove nothing.`,
              d: {
                0: `A report plus an e-discovery tag summarize and label evidence; neither proves the bytes between seizure and trial are unchanged.`,
                2: `Bags and holds demonstrate care and preservation scope, but without recorded hashes and custody entries they rebut nothing about content.`,
                3: `UTC normalization keeps timelines consistent and witness interviews document the scene; neither addresses whether the drive's bytes changed.`,
              },
            },
            {
              q: `An investigator must analyze evidence so third parties can reach the same conclusions from the same data. Which property pair is required?`,
              o: [
                "Latent evidence interpretation plus due process trial guarantees",
                "Unbiased analysis methods that repeatable third parties can reproduce",
                "Live acquisition plus strong resistance to anti-forensics techniques",
                "Carving deleted file fragments plus de-duplicating collected evidence files",
              ],
              a: 1,
              why: `The guide's report rules require analysis without bias, based only on direct evidence, and methods repeatable by third parties with access to the same evidence.`,
              d: {
                0: `Latent-evidence interpretation and due process describe the evidentiary landscape, not the analyst's method discipline.`,
                2: `Live acquisition trades integrity for completeness and anti-forensics resistance is a malware property, not an analysis method property.`,
                3: `Carving and de-duplication are processing techniques; the question asks what makes conclusions reproducible by third parties.`,
              },
            },
            {
              q: `Your earlier crypto work made SHA-256 the integrity primitive. At exam depth: a forensic imager computes one SHA-256 value at acquisition and a second at analysis. Which earlier-crypto property makes the pair probative, and which attack class would a collision-vulnerable hash have enabled here?`,
              o: [
                `Hashing is one-way and collision-resistant enough that two different images producing one digest is computationally infeasible; a collision-vulnerable hash like MD5 would have enabled birthday-style substitution of a doctored image with a matching digest`,
                "Encryption with the analyst's key proves the image is unchanged",
                "The hash pair proves provenance even if never recorded at acquisition time",
                "Salting the image hash prevents tampering",
              ],
              a: 0,
              why: `The probative force is collision resistance plus the one-way property: nobody can craft an altered image matching the recorded digest. That is the same birthday-attack lesson from the earlier material, scaled from documents to disk images, and it is why MD5 fell out of forensic favor.`,
              d: {
                1: `Encryption with the analyst's key protects confidentiality of the image; it does not prove the bytes are unchanged, and key management adds risk rather than proof.`,
                2: `A hash computed after the fact proves nothing about the intervening period; the pair is probative only because the first value was recorded at acquisition time.`,
                3: `Salting defeats precomputation for small input spaces like passwords; it adds nothing to the integrity proof for a disk image.`,
              },
            },
          ],
          puzzle: {
            q: `A defense attorney argues that a seized drive's contents were altered between seizure and trial. The investigator produces: photos of the scene, anti-static tamper-evident bags, a legal hold notice, and a sticky note reading disk imaged same day. Which single missing artifact loses the case, and what two properties must it demonstrate?`,
            hint: "Bags and holds prove care. Only one thing proves the bytes are the same bytes.",
            answer: `The missing artifact is the hash record plus the unbroken chain of custody: hashes taken at acquisition and re-verified at analysis prove the image is byte-identical to the original, and the custody log documents every hand between collection and presentation. Bags show care, holds show scope; only matching hashes and documented custody rebut tampering.`,
          },
          analogy: {
            model: `Forensic integrity is a nightclub's bottle-service chain: every bottle is sealed at delivery, each person who touches it signs for it, and the seal is checked in front of the customer before pouring.`,
            breaks: `A broken seal is obvious to the eye, but digital evidence has no visible seal, so the seal is a hash value that must be recorded and recomputed; without the recorded number, the check is theater. And a nightclub hands one bottle to one server, while a disk image is copied endlessly, so every copy needs its own verification, not just the original.`,
          },
          practice: {
            worked: `Sequence the artifact worksheet for a running compromised server: RAM dumped by a memory-analysis framework first, then the disk imaged behind a write blocker, then SIEM logs exported. Reason from the ISOC list: registers and cache, RAM, persistent storage, remote logs. Narrate the rule: capture most-volatile-first, pairing each source with its tool class.`,
            step2: `Now the advocate demands proof the image was never modified. Finish the rebuttal: which two artifacts are produced, and which one detail makes the hash pair meaningful?`,
            step2sol: `The acquisition-time hash and the analysis-time re-hash, matching, plus the chain-of-custody log covering every transfer. The detail: the hash must have been recorded at acquisition time and the algorithm documented, because a hash computed later proves nothing about the intervening period.`,
            step3: `Half done: the investigation will face third-party review. You know analysis must be unbiased and repeatable. Complete the standard: state the two properties the method must have, and the one timestamp practice that keeps the timeline verifiable across hosts.`,
            step3sol: `Conclusions drawn only from direct evidence without bias, and methods repeatable by third parties with access to the same evidence. Timestamps normalized to UTC with each system's local offset recorded, because mixed local-time sources silently corrupt cross-host timelines.`,
            blank: `Blank slate: given an evidence-handling narrative with six steps, produce a custody audit: for each step, whether it preserves admissibility, the artifact it must generate, and the one step you would redo before the evidence reaches a courtroom.`,
          },
          critique: {
            brief: `This acquisition note will be Exhibit A's provenance record. One sentence quietly legitimizes a legally challengeable act.`,
            code: `ACQUISITION NOTE - HR INVESTIGATION
Employee suspected of exfiltration. To preserve
evidence, the investigator seized the employee's
personally owned BYOD laptop from the office desk,
imaged it on scene, and returned it the same day.
Hashes were taken before and after imaging.`,
            fix: `The challengeable sentence is the seizure itself: acquiring a device the organization does not own, such as BYOD hardware, can be challenged legally, since imaging someone's personal device without proper authority or consent taints everything downstream regardless of hash hygiene. Fix: obtain the device via the BYOD agreement's consent clause or a formal legal process, and record that authority in the note, because provenance includes the right to acquire, not just the right to handle.`,
          },
        },
        {
          id: "ops-logdesign",
          title: "Logging fundamentals & design",
          mins: 15,
          tag: "SY0-701 9.1-9.3",
          intro: `<p>Detection is only as good as the logs feeding it: endpoints, servers, network gear, applications and cloud all emit in different formats toward one collector. Design the pipeline, keep clocks synchronized, retain and encrypt the evidence, and the SIEM can correlate.</p>`,
          explain: `<div class="explain">
<h4>What to log</h4>
<p>Log every tier. Endpoints contribute security audit events, application crashes and process or USB activity; servers add service logs such as web error and access logs and DNS server event logs; network devices from routers, switches and firewalls emit authentication attempts, ACL matches and session state, and access points log associations. Applications and databases log transactions and privileged use, cloud platforms provide audit trails of API calls, and containers emit stdout streams that a runtime must ship out before the container dies. Host authentication attempts typically land in the security log, and web servers log HTTP traffic that errors or matches a rule set, with the status code revealing client faults in the 400 range and server faults in the 500 range. The design rule: every log source must reach the aggregator, because an unlogged host is an unmonitored one.</p>
<h4>Formats: structured versus unstructured</h4>
<p>Syslog is the open workhorse: a message comprises a PRI code combining facility and severity, a header with timestamp and hostname, and a message part, carried classically over UDP 514. Rsyslog keeps syslog's configuration syntax but adds TCP and secure transport; syslog-ng uses its own syntax and adds advanced message filtering. Linux journald writes a binary journal read with journalctl and forwards to syslog. Windows event logs split into five categories: application, security, setup, system and forwarded events. Structured formats such as JSON and XML wrap each event in named fields a parser queries directly, while unstructured text lines need regex and pattern parsing; structured logs cost more to produce but correlate far faster. The guide's correlation example, error.logonfailure &gt; 3 and logonfailure.alice and duration &lt; 10 minutes, presumes fielded data.</p>
<h4>Collectors, relays and time synchronization</h4>
<p>A SIEM aggregates log data either by installing a local agent on each host or by receiving forwarded streams from a relay, the agentless path; rsyslog or syslog-ng servers act as relays and collectors, buffering and batching toward the SIEM. Time synchronization is a logging prerequisite: every source runs NTP on UDP 123 against the same hierarchy, because correlation windows such as ten minutes are meaningless when clocks skew, and forensic timelines collapse if timestamps disagree. Normalize events to UTC and record each source's offset. Encrypt logs in transit with TLS or a secure syslog variant and encrypt at rest in the SIEM, since logs carry credentials, session tokens and sensitive payload excerpts.</p>
<h4>Retention, legal duties and detection value</h4>
<p>A retention policy sets how long historic logs and data captures are kept, and it is what makes breach indicators discoverable months later; legal holds suspend deletion for litigation. Retention balances storage cost against regulatory requirements and investigative value, with tiered storage keeping hot search fast and cold archive cheap. Centralized logging underpins every detection control: SIEM correlation rules match conditions across sources, frequency and volume trend analysis needs continuous history, and statistical deviation baselines only work if the data was collected. Logs are also forensic evidence, so captured records must demonstrate accuracy and integrity if they will be tested in court.</p>
</div>`,
          simple: {
            title: "Log pipeline",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="25" y="46" width="170" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="110" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">sources: all tiers</text><rect x="235" y="46" width="160" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="315" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">agent / relay</text><rect x="435" y="46" width="130" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="500" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">collector</text><rect x="605" y="46" width="90" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="650" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SIEM</text></svg>`,
          },
          artifact: {
            caption: "One failed logon, four log formats",
            type: "log",
            body: `EVENT: user alice, 3rd failed logon, host ws-441, 2026-12-24 08:14:02Z

SYSLOG (UDP 514):
  &lt;34&gt;Dec 24 08:14:02 ws-441 sshd[2211]: Failed password for alice
  from 10.1.0.192 port 51444
  PRI 34 = facility 4 (auth) + severity 2 (critical)

JSON (structured):
  {"ts":"2026-12-24T08:14:02Z","host":"ws-441","app":"sshd",
   "user":"alice","result":"fail","src":"10.1.0.192","count":3}

XML (structured):
  &lt;event ts="2026-12-24T08:14:02Z" host="ws-441"&gt;
    &lt;app&gt;sshd&lt;/app&gt;&lt;user&gt;alice&lt;/user&gt;
    &lt;result&gt;fail&lt;/result&gt;&lt;count&gt;3&lt;/count&gt;
  &lt;/event&gt;

WINDOWS EVENT LOG:
  Log Name: Security    Event ID: 4625
  Time: 2026-12-24T08:14:02.000Z    Computer: WS-441

CORRELATION: error.logonfailure &gt; 3 AND logonfailure.alice
             AND duration &lt; 10 minutes  -&gt;  alert soc-tier1`,
            notes: `<p><span class="an">Read</span>Same event, four encodings: the syslog PRI packs facility and severity into one number, the JSON and XML rows carry queryable fields, and the Windows security log speaks in event IDs like 4625. The correlation rule at the bottom only works because every source delivered matching timestamps and field values to the same collector.</p>`,
          },
          diagram: {
            title: "Centralized logging pipeline",
            svg: `<svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="25" width="180" height="34" fill="none" stroke="hsl(217 32% 30%)"/><text x="120" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">endpoints: sec log</text><rect x="30" y="69" width="180" height="34" fill="none" stroke="hsl(217 32% 30%)"/><text x="120" y="91" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">servers: app, DNS</text><rect x="30" y="113" width="180" height="34" fill="none" stroke="hsl(217 32% 30%)"/><text x="120" y="135" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">fw, routers, APs</text><rect x="30" y="157" width="180" height="34" fill="none" stroke="hsl(217 32% 30%)"/><text x="120" y="179" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">cloud + containers</text><rect x="290" y="95" width="160" height="56" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="118" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">relay / collector</text><text x="370" y="136" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">rsyslog, syslog-ng</text><rect x="560" y="95" width="130" height="56" fill="none" stroke="hsl(142 76% 36%)"/><text x="625" y="128" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SIEM</text><line x1="210" y1="42" x2="282" y2="105" stroke="hsl(217 32% 30%)"/><line x1="210" y1="86" x2="282" y2="115" stroke="hsl(217 32% 30%)"/><line x1="210" y1="130" x2="282" y2="132" stroke="hsl(217 32% 30%)"/><line x1="210" y1="174" x2="282" y2="145" stroke="hsl(217 32% 30%)"/><line x1="450" y1="123" x2="552" y2="123" stroke="hsl(217 32% 30%)"/><polygon points="560,123 550,118 550,128" fill="hsl(217 32% 30%)"/><rect x="290" y="20" width="160" height="34" fill="none" stroke="hsl(217 32% 30%)"/><text x="370" y="42" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">NTP: UDP 123</text><line x1="300" y1="54" x2="140" y2="69" stroke="hsl(217 32% 30%)" stroke-dasharray="5 4"/><line x1="440" y1="54" x2="600" y2="95" stroke="hsl(217 32% 30%)" stroke-dasharray="5 4"/><text x="360" y="215" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">clock skew breaks correlation windows and timelines</text></svg>`,
          },
          recall: `Log endpoints, servers, network devices, apps, cloud and containers; syslog rides UDP 514 with PRI, header and message, rsyslog adds TCP and TLS, journald is binary, Windows logs split five ways. Agents or relays feed the SIEM, NTP on UDP 123 kills clock skew, retention policy plus legal holds keep evidence, and encrypted centralized logs make correlation possible.`,
          quiz: [
            {
              q: "In the artifact's syslog line, the PRI value 34 encodes which facility and severity pair?",
              o: [
                "Facility 4, auth, paired with severity 2, critical",
                "Facility 2, daemon, paired with severity 4, warning",
                "Facility 34, local use, paired with severity 0, emergency",
                "Facility 3, system, paired with severity 4, warning",
              ],
              a: 0,
              why: `PRI equals facility times eight plus severity, so 34 = 4 x 8 + 2: facility 4, the auth facility, at severity 2, critical, exactly as the artifact annotates.`,
              d: {
                1: `Facility 2 with severity 4 would encode as PRI 20, not 34; the arithmetic is facility times eight plus severity.`,
                2: `PRI 34 cannot mean facility 34, since PRI packs two small integers into one number via the times-eight rule.`,
                3: `Facility 3 at severity 4 encodes PRI 28; the artifact's own annotation confirms facility 4, severity 2.`,
              },
            },
            {
              q: `A SIEM rule requires three failed logons within ten minutes for the same account, but alerts arrive hours apart for events that happened together. Which design gap is most likely?`,
              o: [
                "Logs are encrypted at rest inside the SIEM",
                "Sources are not synchronized to the same NTP hierarchy",
                "The collector is a relay instead of an agent",
                "Windows events use event ID 4625 for failures",
              ],
              a: 1,
              why: `Correlation windows are meaningless when clocks skew; every source must run NTP against the same hierarchy so timestamps align before duration-based rules can match.`,
              d: {
                0: `Encryption at rest protects stored logs; it does nothing about timestamps recorded at the source, which is where correlation windows break.`,
                2: "Relay versus agent changes how logs arrive, not when the source thinks events happened.",
                3: `Windows event IDs are the failure record's identity, unrelated to the hours-apart arrival of correlated events.`,
              },
            },
            {
              q: `An investigator must ensure a SIEM-captured log will be usable in court months from now. Which retention feature and integrity duty apply?`,
              o: [
                "Hot storage tiering with JSON structured fielded formats",
                "Retention policy with legal hold, and demonstrable accuracy and integrity",
                "Agent-based collection with TLS protection while in transit",
                "Structured log formats plus recorded UTC offsets per source",
              ],
              a: 1,
              why: `The retention policy keeps historic logs until indicators are discovered months later, legal holds suspend deletion for litigation, and captured records must demonstrate accuracy and integrity to be admissible.`,
              d: {
                0: `Tiering and structured formats serve search speed; the question asks what keeps records usable in court months later.`,
                2: `Agent-based collection and TLS protect the pipeline while logs flow; admissibility rests on retention, integrity and legal hold.`,
                3: `UTC normalization and structured formats improve analysis; they neither retain records nor demonstrate integrity to a court.`,
              },
            },
            {
              q: `Your earlier Linux work read authentication events from journald and auth logs. At exam depth: a journald-only host's binary journal is unreadable by the SIEM's text parser after the host died. Which earlier-lesson mechanism should have shipped those events out while the host lived, and which two syslog extensions make the shipment reliable and confidential?`,
              o: [
                `Forwarding from journald to a relay such as rsyslog, which adds TCP transport for reliability and TLS or a secure syslog variant for confidentiality`,
                "Compressing the journal files and shipping them manually",
                "Increasing the journal's disk quota so nothing is lost",
                "Converting journald output to JSON after the fact",
              ],
              a: 0,
              why: `The earlier lesson's rule: an unlogged host is an unmonitored one, and a container or dead host's local journal is evidence that dies with it, so events must ship via a relay while the host lives; rsyslog adds TCP and secure transport over plain UDP 514.`,
              d: {
                1: `Compressing and manually shipping journals is an after-the-fact copy of evidence that dies with the host; the pipeline must stream events while the host lives.`,
                2: `A larger journal quota delays the loss but still strands the evidence when the host dies, and it does nothing about confidentiality or reliability in transit.`,
                3: `Converting after the host died relies on the same stranded local journal; the conversion adds nothing to availability of the events.`,
              },
            },
          ],
          puzzle: {
            q: `A SIEM rule requires three failed logons within ten minutes for one account. In testing it fired perfectly. In production, matched events arrive hours apart. The rule, the thresholds and the collector are all correct. Which single infrastructure prerequisite is broken, and what does its absence specifically corrupt?`,
            hint: "The rule measures a window. Ask what defines a window's endpoints.",
            answer: `Time synchronization: sources not running NTP against the same hierarchy produce timestamps that disagree, so events that happened together record hours apart and correlation windows misfire. Its absence corrupts exactly the duration-based correlation the rule performs, and forensic timelines likewise, which is why NTP on UDP 123 is a logging prerequisite rather than an option.`,
          },
          analogy: {
            model: `Centralized logging is an orchestra: every section ships its part to one conductor, the SIEM, who combines them into the symphony, and the relay is the concertmaster collecting parts before the podium.`,
            breaks: `Orchestras share one hall's acoustics and one clock, while log sources live on hosts whose clocks drift independently, so the conductor receives parts recorded at different tempos, which is the NTP problem. And a symphony is scored in advance, while correlation rules are written after the fact against formats nobody standardized, which is why structured logging exists.`,
          },
          practice: {
            worked: `Decode the artifact's syslog PRI: 34 equals facility times eight plus severity, so 34 is facility 4, the auth facility, at severity 2, critical. Reason: PRI is a single packed integer, never read as facility 34. Narrate the decomposition: divide by eight for facility, remainder is severity, and the artifact's annotation confirms.`,
            step2: `Now the JSON line in the artifact: ts, host, app, user, result, src, count. Finish the comparison: what makes this structured format correlate faster than the syslog line, and what does that speed cost at generation time?`,
            step2sol: `Named fields are queried directly by correlation engines, no regex over free text, which is why the guide's correlation example presumes fielded data. The cost is more expensive to produce: applications must emit structured events with schemas, and unstructured sources still need parsers at the collector.`,
            step3: `Half done: an investigator must prove a SIEM-captured log is trustworthy in court months from now. You know the retention and legal-hold pair. Complete the integrity side: which two properties must the captured records demonstrate, and which transport and storage controls support them?`,
            step3sol: `Accuracy and integrity: the records must be demonstrably complete and unmodified. Supporting controls: TLS or a secure syslog variant in transit, encryption at rest in the SIEM, and retention with legal holds so the evidence survives deletion cycles until the case resolves.`,
            blank: `Blank slate: given four log sources with their native formats, produce a pipeline design: the collector path, agent or relay, for each, the normalization decision to UTC, and the one source whose container lifetime forces shipping before it dies.`,
          },
          critique: {
            brief: `This logging-policy clause looks like cost discipline. It quietly deletes the property that makes logs evidence.`,
            code: `LOGGING POLICY, section 2
To control storage cost, log entries older than 30
days are purged. Legal holds are exempt. Logs in the
SIEM are encrypted at rest with the SIEM's built-in
key management. Sources may set their clocks from
any reachable NTP server for redundancy.`,
            fix: `The quiet deletion is the last line: letting sources sync from any reachable NTP server defeats the same-hierarchy requirement, so correlation windows and forensic timelines disagree in ways encryption cannot reveal; clock sources must be one controlled hierarchy. The 30-day purge is also aggressive for the guide's premise that retention is what makes breach indicators discoverable months later, so the default needs an investigative-value review, with legal holds as the exception rather than the design.`,
          },
        },
        {
          id: "ops-ioc",
          title: "Indicators of Malicious Activity",
          mins: 18,
          tag: "SY0-701 Section 13",
          intro: `<p>Indicators split into evidence of successful compromise, IoCs, and evidence of attacks in progress, IoAs. The section is a catalog: malware classes, password attacks, web application attacks and the privilege escalation they enable.</p>`,
          explain: `<div class="explain">
<h4>Malware taxonomy</h4>
<p>Vector-based classes: viruses infect host executables, with memory-resident, boot-sector, script and macro variants, multipartite meaning multiple vectors and polymorphic meaning self-modifying code; worms replicate over networks without user action by exploiting vulnerabilities; trojans hide inside legitimate-looking installers; PUPs or grayware ride along with chosen software, present but not necessarily malicious. Payload-based classes: spyware monitors activity and devices, keyloggers record keystrokes, rootkits hide privileged access, with ring 0 the most privileged kernel level and ring 3 user mode, ransomware extorts via encryption, remote access trojans operate as covert backdoors, botnets are herded groups of bots, and logic bombs trigger on conditions like an account being disabled. Fileless malware runs memory-resident, changes registry values for persistence, uses shellcode and lives off the land through legitimate tools like PowerShell.</p>
<h4>Password attacks</h4>
<p>Plaintext attacks exploit unencrypted storage or protocols like HTTP, PAP and Telnet. Online attacks interact with the authentication service, throttled by lockout policies and strong passwords; password spraying is horizontal, trying one common password across many usernames. Offline attacks work on captured hash databases such as the SAM or NTDS.dit: brute force tries every combination, dictionary attacks hash common words, hybrid combines both, and rainbow tables use precomputed hash chains, which salting defeats.</p>
<h4>TTPs, IoCs and IoAs</h4>
<p>A TTP states adversary behavior at tactic, technique and procedure granularity. An indicator of compromise is residual evidence that an asset was successfully attacked: unauthorized software or files, suspicious emails, registry and file system changes, unknown port and protocol usage, excessive bandwidth, rogue hardware, defacement and unauthorized account usage. An indicator of attack instead evidences an intrusion attempt in progress. Privilege escalation divides into vertical, gaining functionality above your level, and horizontal, accessing another user's data or features. Improper input handling and verbose error handling feed most application attacks.</p>
<h4>Web application attacks</h4>
<p>Injection attacks target query languages: XML and LDAP injection smuggle filter syntax, directory traversal uses ../ sequences possibly disguised by canonicalization to escape the web root, and SSRF makes the server itself issue requests to internal services. CSRF, the confused deputy attack, abuses the victim's valid session cookie to submit forged actions like password changes; clickjacking overlays invisible frames to hijack clicks, mitigated by frame-blocking headers; SSL stripping downgrades HTTPS via an ARP-poisoning MITM; replay attacks re-submit sniffed session tokens; and API attacks exploit unvalidated parameters, leaked keys and verbose errors. Percent encoding hides control characters and delimiters in URLs, a favorite obfuscation for all of the above.</p>
</div>`,
          simple: {
            title: "IoC vs IoA",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="300" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="190" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IoC: breach already happened</text><rect x="380" y="46" width="300" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="530" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">IoA: attack in progress</text></svg>`,
          },
          artifact: {
            caption: "IOC triage queue with classification",
            type: "log",
            body: `IOC QUEUE (SIEM export, excerpt)
TIME     HOST      OBSERVATION                            CLASS
08:14    ws-441    powershell.exe spawned from winword     IoA
08:14    ws-441    encoded command, outbound 443 to new IP IoA
09:02    db-prod1  4.7GB egress, unknown UDP/8443 flow     IoC
09:02    db-prod1  new local admin "svc_backup2" created   IoC
11:30    ws-118    registry run key added, no installer    IoC
11:30    ws-118    sally@corp replied to credential phish   IoC

ESCALATION NOTES
ws-441: behavior matches fileless, living-off-the-land pattern
ws-118: phish reply + persistence = likely compromise, isolate
ring check: rootkit suspects need ring0 (kernel) inspection`,
            notes: `<p><span class="an">Read</span>The queue demonstrates the split: an encoded PowerShell child of Word is an attack in progress, IoA, while the new admin account and egress spike are residual evidence, IoC. The escalation notes tie observations to fileless, living-off-the-land behavior.</p>`,
          },
          diagram: {
            title: "Injection attack paths",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="75" width="130" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="95" y="98" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">user input</text><text x="95" y="116" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">unvalidated</text><rect x="250" y="20" width="200" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="350" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">LDAP / XML filter</text><rect x="250" y="78" width="200" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="350" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">../ directory escape</text><rect x="250" y="136" width="200" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="350" y="163" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SSRF: server requests</text><line x1="160" y1="95" x2="242" y2="45" stroke="hsl(217 32% 30%)"/><line x1="160" y1="100" x2="242" y2="100" stroke="hsl(217 32% 30%)"/><line x1="160" y1="105" x2="242" y2="155" stroke="hsl(217 32% 30%)"/><text x="560" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">fix: validate + normalize</text></svg>`,
          },
          recall: `Viruses need hosts, worms self-replicate, trojans disguise, fileless lives in memory off PowerShell. IoC proves a successful breach, IoA an attempt in progress; vertical escalation exceeds your level, horizontal takes another user's data. CSRF abuses session cookies, SSRF makes the server call out, salting kills rainbow tables.`,
          quiz: [
            {
              q: `In the artifact's queue, powershell.exe spawned by winword.exe with an encoded command is classified IoA rather than IoC because:`,
              o: [
                "It involves a legitimate signed binary",
                "It is evidence of an intrusion attempt in progress rather than residual proof of success",
                "The host is a workstation, not a server",
                "Encoded commands cannot be attributed to any actor",
              ],
              a: 1,
              why: `The IoA covers evidence of an intrusion attempt in progress; IoCs are residual signs that an attack already succeeded, like the new admin account rows.`,
              d: {
                0: `Legitimate signed binaries are precisely what living-off-the-land abuses; using a signed binary is the mechanism, not the reason for the classification.`,
                2: `Host type, workstation versus server, never determines IoA versus IoC; the classification follows the evidence's temporal position in the attack.`,
                3: `Encoded commands are routinely attributed in investigations; and attribution was never the IoA-IoC dividing line.`,
              },
            },
            {
              q: `An attacker tries the password Summer2026! against 500 harvested usernames before moving to the next candidate. Which attack pattern is this?`,
              o: [
                "Offline brute force against a captured SAM database",
                "Password spraying, a horizontal brute force attack",
                "A hybrid dictionary-plus-mask attack",
                "A rainbow table lookup against unsalted hashes",
              ],
              a: 1,
              why: `Trying one common password across many usernames is exactly the guide's horizontal password spraying definition.`,
              d: {
                0: `Offline brute force works a captured database without touching the authentication service; the stem describes live attempts against 500 usernames.`,
                2: `A hybrid attack combines dictionary words with mask rules for one account space; the stem's one-password-many-accounts pattern is spraying.`,
                3: `Rainbow tables require precomputed chains against unsalted hashes; the stem describes trying a live password against many accounts.`,
              },
            },
            {
              q: `A URL parameter contains %0d%0a sequences and doubled ../ fragments that evade naive filters. Which techniques are combined?`,
              o: [
                "DNS canonization and homoglyph substitution",
                "Percent encoding with directory traversal, potentially canonicalization-assisted",
                "Cookie poisoning with session replay",
                "CSRF token reuse with clickjacking",
              ],
              a: 1,
              why: `Percent encoding hides unsafe characters and traversal sequences escape the web root, with canonicalization able to disguise the malicious input further.`,
              d: {
                0: `There is no DNS canonization attack in the taxonomy, and homoglyphs are lookalike-character tricks, not traversal encoding.`,
                2: `Cookie poisoning and session replay target session state; the stem's URL payload is path traversal material.`,
                3: `CSRF abuses the victim's session for forged actions and clickjacking overlays frames; neither matches percent-encoded traversal in a URL parameter.`,
              },
            },
            {
              q: `Your earlier forensics work ranked RAM above disk in the order of volatility. At exam depth: fileless malware leaves no disk artifacts, so which earlier-forensics source class becomes the primary evidence repository for it, and which registry detail from the taxonomy still lands on disk?`,
              o: [
                `Memory forensics, the RAM capture near the top of the volatility order, holds the injected code and live execution state; the registry-value persistence mechanism is the disk-resident detail that remains`,
                "Network packet captures alone, since fileless means nothing is stored",
                "The file system's recycle bin artifacts",
                "Cloud audit trails, because fileless malware is a cloud technique",
              ],
              a: 0,
              why: `Fileless malware runs memory-resident and lives off the land, so RAM capture is where the shellcode, injected code and live connections survive, per the volatility order; its registry-value persistence writes to disk, which is the one thread disk forensics still pulls.`,
              d: {
                1: `Packet captures help, but fileless execution state, injected code and in-memory configuration live in RAM, the source the volatility order ranks near the top.`,
                2: `Recycle-bin artifacts are disk residue, and fileless malware by definition leaves minimal file system traces.`,
                3: `Fileless malware is a host technique, not inherently a cloud one; cloud audit trails would only matter for cloud-hosted workloads.`,
              },
            },
          ],
          puzzle: {
            q: `A triage queue shows two rows for the same host: powershell.exe spawned by winword.exe with an encoded command, and a brand-new local admin account named svc_backup2. The junior analyst labels both IoC. One is an IoA. Which is which, and what single word in the guide's definitions separates them?`,
            hint: "One row is evidence that an attack is happening. The other is residue after success.",
            answer: `The PowerShell-spawned-from-WinWord row is the IoA, evidence of an intrusion attempt in progress, since document-spawning-script with an encoded command is the fileless pattern mid-execution. The new admin account is the IoC, residual proof the compromise already succeeded. The separating word is progress: IoAs evidence attempts in progress, IoCs are residual evidence of completed compromise.`,
          },
          analogy: {
            model: `IoCs and IoAs are the difference between finding mud inside the house and watching someone climb through the window: mud proves a visit happened, the climbing figure tells you it is happening now and you can still act.`,
            breaks: `Mud never climbs back out the window, but indicators age: C2 domains rotate and hashes change, so IoCs decay quickly and feed detection content, not investigations alone. And watching the climber is not proof they entered, which is why IoAs trigger response while IoCs anchor scope and timeline.`,
          },
          practice: {
            worked: `Classify the attack pattern: one common password tried against five hundred harvested usernames before moving to the next candidate. Reason: many usernames, one password, horizontal, so password spraying; and because it runs against a live authentication service it is an online attack, throttled by lockout policies. Narrate the two-axis classification: direction of brute force, and online versus offline.`,
            step2: `Now the offline variant: an attacker holds a captured NTDS database. Finish the taxonomy: which three attack classes apply against the captured hashes, and which single defense measure named in the material defeats the precomputation class?`,
            step2sol: `Offline brute force, dictionary attacks and rainbow tables all work against the captured hash database. The defense is salting, because unique per-user salts force recomputation and defeat precomputed hash chains, exactly the mechanism from the salting material.`,
            step3: `Half done: a URL parameter contains percent-encoded control characters and doubled traversal fragments. You know the techniques are percent encoding with directory traversal. Complete the analysis: what canonicalization does to the detection problem, and which privilege-escalation axis a successful exploitation typically feeds next?`,
            step3sol: `Canonicalization can disguise traversal sequences so naive filters that match raw strings miss the decoded attack, which is why normalization belongs at the application layer before filtering. A successful directory traversal that lands code execution typically feeds vertical privilege escalation, gaining functionality above the process's level.`,
            blank: `Blank slate: given a triage queue of ten observations, produce a classification sheet: IoA or IoC per row with the definitional word that decides it, the malware class or attack technique each suggests, and the one row you would escalate first with the reason.`,
          },
          critique: {
            brief: `This detection-engineering note will tune the SIEM. One sentence quietly swaps two indicators in a way that misdirects response.`,
            code: `DETECTION NOTE, beacons
Observed: host beaconing to a known C2 domain at
regular 60-second intervals, right now.
Classification: IoC, because the C2 domain is a
known indicator from the threat feed.
Action: backfill the IoC list and review next week.`,
            fix: `The swap: active beaconing is evidence of an attack in progress, an IoA, not residual evidence of completed compromise, and the action follows the classification. Treating it as an IoC produces backfill-and-review-next-week while the attacker is operating now; the right response is immediate containment and scoping. The feed-match detail is the tempter: matching a known indicator does not convert an in-progress event into residue.`,
          },
        },
      ],
      challenge: [
        {
          q: `A NAC solution must automatically patch a noncompliant laptop and disable its risky settings without user action. Which deployment and capability match?`,
          o: [
            "Agentless NAC with DHCP fingerprinting",
            "Agent-based NAC with automatic remediation",
            "Captive portal with a health questionnaire",
            "Dynamic VLAN assignment by device type",
          ],
          a: 1,
          why: `Agent-based NAC enables automatic remediation where the agent updates software or disables settings; agentless relies on scans and fingerprinting.`,
          d: {
            0: `Agentless NAC relies on scans, DHCP fingerprinting and port-based checks; it observes but cannot push patches or change settings, which the scenario demands.`,
            2: `A captive portal collects a self-reported health questionnaire over the web; questionnaires do not remediate anything automatically.`,
            3: `Dynamic VLAN assignment places the device in a matching network segment based on results; it segregates but never fixes the noncompliance.`,
          },
        },
        {
          q: `During eradication, responders must remove the attacker's persistence and restore systems to a secure state before reintegrating them. Which lifecycle stages bound this work?`,
          o: [
            "Containment and lessons learned",
            "Identification and recovery",
            "Preparation and identification",
            "Eradication between containment and recovery",
          ],
          a: 3,
          why: `Eradication removes the issue and restores secure state after containment and before recovery reintegrates systems into business processes.`,
          d: {
            0: `Containment precedes eradication and limits scope; lessons learned follows recovery and analyzes the response, so neither bounds eradication from either side.`,
            1: `Identification determines whether an incident occurred, long before eradication; recovery is the stage AFTER, not a bound in the option's pairing.`,
            2: `Preparation builds readiness before any incident and identification starts the response; neither brackets the removal-and-restore work described.`,
          },
        },
        {
          q: `Which malware class writes no files to disk, persists via registry values, and executes through legitimate tools like PowerShell?`,
          o: [
            "A polymorphic boot-sector virus",
            "Fileless malware living off the land",
            "A PUP installed as grayware",
            "A macro virus in a document template",
          ],
          a: 1,
          why: `Fileless malware stays memory-resident, uses registry persistence and shellcode, and uses legitimate system scripting tools to avoid detection.`,
          d: {
            0: `A polymorphic boot-sector virus self-modifies but lives in boot sectors and writes itself to disk; fileless persistence via registry values is a different class entirely.`,
            2: `A PUP or grayware rides along with chosen software and is present but not necessarily malicious; the registry-persistence and PowerShell execution pattern is the fileless signature.`,
            3: `A macro virus infects document templates and executes when the document opens; it does not match the memory-resident, registry-persisting behavior described.`,
          },
        },
        {
          q: `A junior analyst receives an alert that a host is beaconing to a command-and-control domain right now. The alert is best labeled:`,
          o: [
            "An IoC, since the C2 domain is a known indicator",
            "An IoA, since it evidences an intrusion attempt in progress",
            "A false positive until malware is confirmed",
            "A TTP entry in the kill chain",
          ],
          a: 1,
          why: `Active beaconing is evidence of an attack in progress, IoA; IoCs are residual evidence of completed compromise.`,
          d: {
            0: `The C2 domain being a known indicator is what makes the alert actionable, but it does not change the classification: beaconing right now is evidence of an attempt in progress, an IoA.`,
            2: `A false positive requires evidence the alert is wrong; active beaconing to a known C2 is positive evidence, and confirmation of malware is not a prerequisite for labeling the indicator class.`,
            3: `A TTP entry describes adversary behavior at tactic-technique-procedure granularity for intelligence; it is not a label for a live detection alert.`,
          },
        },
        {
          q: `An application builds LDAP queries by concatenating raw form input, and an attacker submits a filter string that bypasses the password check. The fix pairing is:`,
          o: [
            "Encrypt the LDAP connection with LDAPS",
            "Input validation with normalization before query construction",
            "Move authentication to SAML federation",
            "Enable HSTS on the login page",
          ],
          a: 1,
          why: `LDAP injection thrives on unsanitized input; validating and normalizing input before constructing the query is the guide's remedy.`,
          d: {
            0: `LDAPS encrypts the LDAP transport so credentials and queries are not readable on the wire; the injected filter still parses identically over the encrypted channel.`,
            2: `SAML federation changes where authentication happens; the vulnerable application still constructs LDAP queries from input somewhere, so the injection survives.`,
            3: `HSTS forces browser HTTPS transport on the web tier; it touches nothing about how the application builds its LDAP filter strings.`,
          },
        },
      ],
    },
    {
      id: "sec-grc",
      title: "Governance, Risk & Compliance",
      code: "GC6",
      skill: `Given an SY0-701 scenario, compute the risk figures, name the governing regulation or data role, and pick the correct compliance artifact.`,
      blurb: `Governance frameworks and regulations, quantitative risk, data protection roles and lifecycle, and compliance with notifications.`,
      tags: `gdpr hipaa sox iso 27001 ale sle rpo dpo controller processor dlp compliance breach notification`,
      subs: [
        {
          id: "grc-gov",
          title: "Governance, Regulations & Standards",
          mins: 17,
          tag: "SY0-701 Section 14",
          intro: `<p>Governance turns strategy into documents with teeth: policies at the top, standards and baselines beneath, procedures at the bottom. Around them sit the regulations every scenario names, from SOX and GDPR to SOC 2 reports.</p>`,
          explain: `<div class="explain">
<h4>Regulations and legislation</h4>
<p>Due diligence means responsible persons have not been negligent in their duties. SOX mandates risk assessments, internal controls and audit procedures for financial reporting. FISMA governs security of data processed by federal agencies; the older Computer Security Act required federal security policies. GLBA covers financial services and HIPAA protects health information in the US. GDPR focuses on personal data privacy: data cannot be collected, processed or retained without informed consent, and it applies to any company handling the personal data of people in EU countries regardless of where the company sits.</p>
<h4>Frameworks and attestation</h4>
<p>ISO 27001, part of the 27k series purchased rather than free like NIST's framework, certifies an ISMS; 27002 details security controls, 27017 and 27018 cover cloud security and privacy, 27701 extends to personal data, and ISO 31k frames enterprise risk management beyond cybersecurity. The Cloud Security Alliance publishes security guidance, the enterprise reference architecture and the cloud controls matrix. SSAE 18 attestation audits produce SOC reports: SOC 1 covers controls relevant to financial statements, SOC 2 evaluates internal controls against trust services criteria, with Type 1 assessing design and Type 2 assessing operating effectiveness over 6 to 12 months, and SOC 3 is the freely distributable summary.</p>
<h4>Governance structure and documents</h4>
<p>The board determines the desired future state, provides funding, exercises due care and holds fiduciary duty; executive management makes strategic decisions and manages risk to acceptable levels; the steering committee aligns security with business objectives; the CISO is ultimately responsible for the program, supported by privacy, compliance and physical security officers plus internal audit. Documents cascade: policies are high-level requirements approved by the highest governing body; standards are mandatory specifications; baselines aggregate standards per platform; guidelines are non-mandatory advice; procedures are step-by-step instructions. An AUP defines acceptable and prohibited behavior and is signed before access; an NDA protects information disclosure.</p>
<h4>Change and configuration management</h4>
<p>Change types run standard, frequent and low risk with a pre-established procedure such as patching; normal, approved by a change control board; major, high risk with multi-level approval; and emergency, implemented without prior authorization to resolve a major incident, tracked so the rate never trends upward. Configuration management keeps configuration items in a known, trusted state against approved baselines. Automated provisioning demands idempotence, immutable systems that are replaced rather than fixed, and infrastructure as code; automation repeats a single task while orchestration coordinates multiple systems into a workflow.</p>
</div>`,
          simple: {
            title: "Document hierarchy",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="200" height="40" fill="none" stroke="hsl(142 76% 36%)"/><text x="140" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">policy: high-level</text><rect x="280" y="20" width="200" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="380" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">standard: mandatory</text><rect x="520" y="20" width="170" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="605" y="45" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">guideline: advice</text><rect x="120" y="80" width="480" height="40" fill="none" stroke="hsl(217 32% 30%)"/><text x="360" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">baseline: aggregate | procedure: step-by-step</text></svg>`,
          },
          artifact: {
            caption: "Regulation and attestation quick map",
            type: "table",
            body: `INSTRUMENT      SCOPE                          KEY OBLIGATION
--------------  -----------------------------  --------------------------------
SOX             public company financials      risk assessment, internal controls, audit
FISMA           US federal agencies            govern security of federal data
GLBA            financial services             protect customer financial data
HIPAA           health information             safeguard PHI
GDPR            EU personal data               informed consent, 72h breach notice
ISO 27001       certifiable ISMS (purchased)   manage security per 27k series
SOC 2 Type 1    service org, trust criteria    design of controls assessed
SOC 2 Type 2    service org, trust criteria    effectiveness over 6-12 months
SOC 3           public distribution            summary, no testing detail

TRAP: SOC 2 reports are detailed and RESTRICTED; SOC 3 is the
freely shareable cousin with the same certification claim.`,
            notes: `<p><span class="an">Read</span>The map pairs each scenario keyword with its instrument, and the trap line settles the SOC question that appears on nearly every exam: Type 2 proves operation over time, SOC 3 is the public summary, SOC 2 itself is restricted.</p>`,
          },
          recall: `SOX audits controls, FISMA governs federal data, GLBA finance, HIPAA health, GDPR demands consent and applies extraterritorially. Policies over standards over guidelines, procedures execute, AUP signed before access. Change runs standard, normal, major, emergency; SOC 2 Type 2 proves effectiveness over 6-12 months.`,
          quiz: [
            {
              q: `Per the artifact's trap line, a vendor emails you its 'SOC 2 certification' PDF for public posting on your procurement portal. What is the correct response?`,
              o: [
                "Post it, since SOC 2 reports are public",
                "Request the SOC 3 report instead, because SOC 2 reports are detailed and restricted",
                "Ask for SOC 1, which is the distribution copy",
                "Refuse both, since no attestation may be shared",
              ],
              a: 1,
              why: `SOC 2 reports are highly detailed and designed to be restricted; SOC 3 is the freely distributable report certifying SOC 2 compliance.`,
              d: {
                0: `SOC 2 reports are exactly the detailed, restricted reports the watermark signals; posting one publicly contradicts its design.`,
                2: `SOC 1 covers controls relevant to financial statements; it is not a distribution copy of anything.`,
                3: `Attestations exist precisely to be shared in the right form; refusing both throws away the distributable SOC 3.`,
              },
            },
            {
              q: `A US SaaS startup with no EU offices signs EU customers and processes their personal data. What does the guide say about GDPR's reach?`,
              o: [
                "GDPR does not apply to American companies",
                `GDPR applies because the company collects or processes personal data of people in EU countries`,
                "GDPR applies only if data is stored inside the EU",
                "Only the EU customers' own national law applies",
              ],
              a: 1,
              why: `GDPR does not apply to American data subjects but does apply to American companies collecting or processing EU residents' personal data.`,
              d: {
                0: `GDPR explicitly does apply to American companies collecting or processing personal data of people in EU countries; the guide's extraterritorial reach is the point.`,
                2: `Storage location is not the trigger; processing EU residents' data is, wherever the servers sit.`,
                3: `GDPR sits above national law for its subject matter; customer nationality alone does not exempt the processor.`,
              },
            },
            {
              q: `A critical vulnerability forces the team to switch to the backup server immediately, without prior approval, documenting afterward. Which change type is this?`,
              o: [
                "Standard change with pre-established procedure",
                "Normal change approved by the change control board",
                "Major change with multi-level approval",
                "Emergency change assessed and implemented without prior authorization",
              ],
              a: 3,
              why: `Emergency changes exist to resolve major incidents without prior authorization, per the guide's change taxonomy.`,
              d: {
                0: `Standard changes are frequent, low-risk and run on a pre-established procedure; an emergency cutover without prior approval is the other end of the taxonomy.`,
                1: `Normal changes are approved by the change control board BEFORE implementation; the stem says none occurred.`,
                2: `Major changes involve high risk and multi-level approval arranged in advance, not implemented first and documented after.`,
              },
            },
            {
              q: `Your earlier risk material treated a risk register as the artifact that makes risk decisions defensible. At exam depth: an auditor asks how SOX compliance demonstrates due diligence over financial-reporting controls. Which earlier-register fields map directly onto the SOX obligation, and which governance document gives those fields their authority?`,
              o: [
                `The register's risk assessment, owner and treatment fields demonstrate the required risk assessments and internal-control accountability, and the security policy is the artifact that gives every control below it its authority`,
                "The register's CVSS scores demonstrate SOX compliance directly",
                "The AUP demonstrates due diligence because staff sign it",
                "An NDA satisfies the internal-control obligation",
              ],
              a: 0,
              why: `SOX mandates risk assessment, internal controls and audit procedures; a maintained register with named owners and recorded treatments is the standing evidence, and it is the policy, the formalized statement of how security is implemented, that gives those controls authority.`,
              d: {
                1: `CVSS scores a vulnerability's severity in isolation; SOX obligations concern internal control over financial reporting, which a vulnerability score cannot evidence.`,
                2: `An AUP evidences that staff accepted behavioral rules; it demonstrates nothing about risk assessment or internal-control accountability over reporting.`,
                3: `An NDA protects information disclosure; it satisfies no internal-control or audit obligation under SOX.`,
              },
            },
          ],
          puzzle: {
            q: `A vendor emails its SOC 2 Type 2 report as a PDF titled 'Our Certification' for you to post publicly on your procurement portal. You notice a confidential watermark on page 3. Which document should you request instead, and what single word in the report family's naming is the trap?`,
            hint: "One member of the SOC family is freely distributable. The other two are not.",
            answer: `Request the SOC 3, the freely distributable summary that certifies SOC 2 compliance; SOC 2 reports are detailed and designed to be restricted, and SOC 1 covers financial-statement controls, not security. The trap is the word certification: SOC reports are attestations, and only the SOC 3 is meant to leave the building.`,
          },
          analogy: {
            model: `The governance document stack is building code: the policy is the law saying buildings must be safe, standards are the mandatory specifications for wiring and stairs, baselines bundle them per building type, guidelines are the architect's non-binding advice, and procedures are the step-by-step the crew follows.`,
            breaks: `Building code is universal; a policy's authority stops at the organization's front door, which is why contracts and regulations extend it outward. And code enforcement is continuous inspection, while most policies are audited annually, so the stack's real teeth are the review cadence, not the documents themselves.`,
          },
          practice: {
            worked: `Map the instrument from the artifact: SOX applies to public-company financial reporting and mandates risk assessments, internal controls and audit procedures. Reason: the trigger is who you are, a public company, not what data you hold, and that is the pattern for every row in the map. Narrate the identification: sector first, obligation second.`,
            step2: `Now the trigger is data, not sector: a company processes EU residents' personal data with no EU offices. Finish: which regulation applies, what it demands at collection, and the one clock it starts at breach discovery?`,
            step2sol: `GDPR applies to any company collecting or processing the personal data of people in EU countries, regardless of where the company sits. It demands informed consent before collection, processing or retention, and it starts the seventy-two-hour clock for notifying affected individuals once a breach becomes known.`,
            step3: `Half done: a critical vulnerability forces a cutover to the backup server with no prior approval, documented afterward. You know the change type is emergency. Complete the governance loop: which body normally approves such changes, what the emergency path must still produce, and which trend metric signals the process is being abused?`,
            step3sol: `Normally the change control board approves normal changes, with major changes taking multi-level approval. The emergency path must still produce retrospective assessment and documentation, tracked as a change record. The abuse signal is the emergency-change rate trending upward, which indicates planning failures being laundered through the emergency lane.`,
            blank: `Blank slate: given six organizational changes, produce a change-desk decision sheet: type per change, standard, normal, major or emergency, the approving body, and the one retrospective artifact each emergency change owes the next audit.`,
          },
          critique: {
            brief: `This governance charter clause will be ratified by the board. One sentence quietly grants away the body's own authority.`,
            code: `GOVERNANCE CHARTER, article 4
The board determines the desired future state and
holds fiduciary duty. To ensure agility, individual
policies may be approved and amended by any vice
president without board review. Guidelines are
mandatory for all staff and supersede conflicting
procedures.`,
            fix: `The quiet grant: policies are high-level requirements approved by the highest governing body, so letting any vice president approve or amend them severs policies from board authority and dissolves the document hierarchy's top. The guidelines sentence inverts the cascade too: guidelines are non-mandatory advice and never supersede procedures that implement approved standards. Fix: keep policy approval at the top, delegate only procedures within approved standards, and restore the hierarchy's direction.`,
          },
        },
        {
          id: "grc-risk",
          title: "Risk Management & Analysis",
          mins: 18,
          tag: "SY0-701 Section 15",
          intro: `<p>Risk management quantifies first: SLE equals asset value times exposure factor, ALE multiplies in the annual rate of occurrence. Then it chooses a response, mitigate, avoid, transfer or accept, and validates everything through audits.</p>`,
          explain: `<div class="explain">
<h4>The risk process and types</h4>
<p>Risk management spans assessment through handling: identify assets including people and data, identify vulnerabilities like weak passwords and unpatched systems, identify exploits and threats from hackers to natural disasters, determine safeguards and countermeasures, and decide which risks are acceptable. Enterprise risk management institutionalizes this under frameworks like the NIST RMF. Risk types include external, internal, multiparty such as supply chain attacks, intellectual property theft, software compliance and licensing, and legacy systems.</p>
<h4>Quantitative and qualitative assessment</h4>
<p>Quantitative assessment assigns concrete values. The single loss expectancy is the cost of one occurrence, calculated as asset value times exposure factor, the percentage of value lost in that event. The annualized loss expectancy multiplies the SLE by the annualized rate of occurrence, how often per year the event is expected; an ALE of 40,000 dollars justifies a control costing meaningfully less. Asset value includes reputational and business damage, not just purchase price. Qualitative assessment gathers opinions, ranking assets high, medium or low and probability critical to low, feeding heat maps when numbers are unavailable.</p>
<h4>Response strategies and registers</h4>
<p>Mitigation, the most common response, reduces likelihood with countermeasures. Avoidance eliminates the activity or risk entirely when the cost is too high. Transference outsources the risk to another entity, classically cyber insurance or contract terms. Acceptance applies when mitigation costs more than the loss or no better solution exists; risk acceptance is single-system scoped while risk appetite is institution-wide and constrained by regulation. Inherent risk exists before controls, residual risk remains after them, and control risk measures how much a control has decayed over time, antivirus being the canonical example. A risk register documents assessments in a comprehensible format for tracking.</p>
<h4>BIA, third parties and audits</h4>
<p>The business impact analysis assesses losses across threat scenarios and identifies mission essential functions that cannot be deferred, feeding MTD, RTO with WRT for reintegration work, and RPO for tolerable data loss. Reliability math: MTBF divides total time by failures for repairable assets, MTTF measures non-repairable ones, MTTR measures repair time and feeds RTO. Third-party analysis distinguishes vendors from business partners, tracks EOL and EOSL for unsupported systems, and documents obligations in MOU, informal intent, BPA, partnership terms, NDA, confidentiality, SLA, service levels, and MSA for measurement robustness. Audits gain assurance through examination, interviews and inspection, and testing under conditions; opinions run unqualified for clean results, qualified for minor deviations, adverse for non-conformance, and disclaimer when no opinion can be rendered. Penetration tests follow a lifecycle from reconnaissance through persistence, privilege escalation, lateral movement and pivoting to actions on objectives and cleanup.</p>
</div>`,
          simple: {
            title: "ALE math",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="190" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="135" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">AV x EF = SLE</text><rect x="280" y="46" width="170" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="365" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">SLE x ARO</text><rect x="500" y="46" width="180" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">= ALE / year</text></svg>`,
          },
          artifact: {
            caption: "Quantitative risk worksheet",
            type: "table",
            body: `ASSET                    VALUE     EF    SLE      ARO   ALE
-----------------------  --------  ----  -------  ----  --------
Customer DB (ransomware) $500,000  40%   $200,000  0.5   $100,000
Email gateway (flood)    $80,000   25%   $20,000   2.0   $40,000
Legacy file server       $30,000   100%  $30,000   0.1   $3,000

DECISIONS
DMS/backup service quote: $35,000/yr vs DB ALE $100,000 -> MITIGATE, buys down risk
Flood mitigation quote: $120,000 one-time vs $40,000/yr -> borderline, compare TCO
Legacy server: patch + isolate (compensating), cost under ALE

VOCAB LOCK-IN
AV asset value | EF exposure factor | SLE single occurrence
ARO annual rate of occurrence | ALE = SLE x ARO`,
            notes: `<p><span class="an">Read</span>Work the worksheet left to right: 500,000 times 40 percent gives a 200,000 SLE, halved by an ARO of 0.5 for a 100,000 ALE. Control spend is then judged against ALE, which is how the exam phrases mitigate versus accept decisions.</p>`,
          },
          diagram: {
            title: "Risk response decision",
            svg: `<svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="75" width="150" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="105" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">identified risk</text><rect x="240" y="20" width="180" height="44" fill="none" stroke="hsl(142 76% 36%)"/><text x="330" y="47" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">mitigate: controls</text><rect x="240" y="78" width="180" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="330" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">avoid: stop activity</text><rect x="240" y="136" width="180" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="330" y="163" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">transfer: insure/contract</text><rect x="480" y="78" width="200" height="44" fill="none" stroke="hsl(217 32% 30%)"/><text x="580" y="105" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">accept: cost exceeds loss</text><line x1="180" y1="95" x2="232" y2="45" stroke="hsl(217 32% 30%)"/><line x1="180" y1="100" x2="232" y2="100" stroke="hsl(217 32% 30%)"/><line x1="180" y1="105" x2="232" y2="155" stroke="hsl(217 32% 30%)"/><line x1="420" y1="100" x2="472" y2="100" stroke="hsl(217 32% 30%)"/><polygon points="480,100 470,95 470,105" fill="hsl(217 32% 30%)"/><text x="580" y="60" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">residual risk remains after controls</text></svg>`,
          },
          recall: `SLE is asset value times exposure factor; ALE is SLE times ARO. Mitigate, avoid, transfer or accept; inherent precedes controls, residual follows, control risk measures decay. BIA sets MTD, RTO, RPO and MEFs; audit opinions run unqualified, qualified, adverse, disclaimer.`,
          quiz: [
            {
              q: `Using the artifact's worksheet, a warehouse fire would destroy 60 percent of a $250,000 inventory system, expected once every four years. What is the ALE?`,
              o: [
                "$150,000, the raw loss estimate",
                "$37,500, SLE of 150,000 times an ARO of 0.25",
                "$62,500, dividing the asset value by four",
                "$10,000, quarterly loss averaged over a year",
              ],
              a: 1,
              why: `SLE is 250,000 times 0.60, or 150,000; once in four years means ARO 0.25, so ALE equals 37,500.`,
              d: {
                0: `150,000 is the SLE, the raw loss estimate; the question asks for the annualized figure, which requires the ARO step.`,
                2: `Dividing the asset value by four ignores the exposure factor and misreads ARO as a divisor of value rather than of SLE.`,
                3: `Quarterly averaging is invented arithmetic; the formula chain is AV times EF, then times ARO.`,
              },
            },
            {
              q: `A control's antivirus coverage has degraded as new malware families appeared, and leadership asks for the term describing this decay. Which metric applies?`,
              o: [
                "Residual risk, what remains after controls",
                "Control risk, how much less effective the control has become over time",
                "Inherent risk, before any controls",
                "Risk appetite, the institution-wide threshold",
              ],
              a: 1,
              why: `Control risk is explicitly the measure of how much less effective a security control has become over time, antivirus being the guide's example.`,
              d: {
                0: `Residual risk is what remains after controls, a different axis than effectiveness decay; the antivirus example is the guide's control-risk case.`,
                2: `Inherent risk exists before any controls are applied; decay over time is the opposite direction.`,
                3: `Risk appetite is the institution-wide threshold for how much risk leadership tolerates, not a measure of a control's decline.`,
              },
            },
            {
              q: `An audit finds minor deviations and scope limitations but overall conformance, and the auditor issues its report. Which opinion type was rendered?`,
              o: [
                "Unqualified, a clean report",
                "Qualified, due to minor deviations or scope limitations",
                "Adverse, signaling non-conformance",
                "Disclaimer, refusing to opine",
              ],
              a: 1,
              why: `Qualified opinions are rendered for minor deviations or scope limitations; adverse indicates actual non-conformance with control objectives.`,
              d: {
                0: `Unqualified is the clean report; minor deviations and scope limitations are precisely what qualifies an opinion.`,
                2: `Adverse signals actual non-conformance with control objectives, a much stronger finding than minor deviations.`,
                3: `Disclaimer is rendered when the auditor cannot obtain sufficient evidence to opine, not when minor issues are found.`,
              },
            },
            {
              q: `Your earlier foundations material insisted severity is not risk: a critical CVSS on an isolated host can rank below a medium on the internet edge. At exam depth: a vulnerability team ranks its queue purely by CVSS. Which earlier lesson does that repeat, and which single register field forces exposure into the ranking?`,
              o: [
                `It repeats the severity-versus-risk confusion; the asset's exposure or reachability field forces context into the ranking, converting CVSS severity into environmental likelihood`,
                "It repeats the difference between qualitative and quantitative ranking",
                "It repeats control risk decay, which CVSS corrects",
                "It repeats the inherent-versus-residual distinction, which CVSS measures",
              ],
              a: 0,
              why: `The earlier lesson: CVSS scores a vulnerability in isolation, and risk needs likelihood-in-context, which exposure and reachability supply; a register field recording exposure is what turns a severity sort into a risk ranking.`,
              d: {
                1: `Qualitative ranking uses opinion scales rather than computed figures; the repeated error here is scoring severity as if it were contextual risk.`,
                2: `Control risk decay describes a control losing effectiveness over time; CVSS has no relationship to control decay and corrects nothing.`,
                3: `Inherent versus residual describes risk before and after controls; CVSS measures neither, it scores a vulnerability.`,
              },
            },
          ],
          puzzle: {
            q: `A control quote arrives at 25,000 dollars per year to protect an asset whose ALE is 18,000 dollars. The CFO rejects it as unjustified. The security manager notes the same control also reduces a second risk whose ALE is 20,000, and buys it. What quantitative rule did the CFO apply, and which BIA concept let the manager justify the spend?`,
            hint: "ALE math is per-risk. Controls rarely are.",
            answer: `The CFO applied the classic rule that a control must cost meaningfully less than the ALE of the single risk it addresses. The manager's justification is the BIA's broader lens: controls often buy down multiple risks at once, and mission-essential function protection can justify spend that single-risk arithmetic rejects, provided the combined benefit is documented against total cost.`,
          },
          analogy: {
            model: `Quantitative risk analysis is actuarial pricing for your own bad luck: asset value times exposure factor prices one bad day, and multiplying by how often that day arrives per year turns it into an annual budget line.`,
            breaks: `Insurance actuaries have centuries of fleet data; your ARO for a novel attack is a guess wearing a decimal point, so the arithmetic is precise but the inputs are opinions. And insurance prices one peril, while a control protects against many at once, which is why per-risk ALE comparisons systematically understate a good control's value.`,
          },
          practice: {
            worked: `Compute from the artifact's worksheet: customer database, asset value 500,000, exposure factor 40 percent, ARO 0.5. Reason: SLE is 500,000 times 0.40, or 200,000; ALE is 200,000 times 0.5, or 100,000 per year. Narrate the chain: price one occurrence, then multiply by annual frequency, then compare control cost against the annual figure.`,
            step2: `Now the warehouse-fire scenario: asset 250,000, exposure 60 percent, expected once every four years. Finish the two-step arithmetic and state the ARO conversion explicitly.`,
            step2sol: `SLE is 250,000 times 0.60, or 150,000. Once in four years is an ARO of 0.25, so ALE is 150,000 times 0.25, or 37,500 per year. The explicit conversion step is where most exam errors happen: never divide the asset value by four, and never leave the ARO as 4.`,
            step3: `Half done: an audit renders its opinion with minor deviations and scope limitations noted. You know this is a qualified opinion. Complete the four-opinion ladder: state what each of the other three signals, and which one an organization should treat as a red alert requiring immediate remediation planning.`,
            step3sol: `Unqualified means clean conformance; adverse signals actual non-conformance and is the red alert demanding immediate remediation planning, because it states the controls do not meet objectives; disclaimer means the auditor could not obtain sufficient evidence to opine at all, which is its own kind of failure. Qualified sits between clean and adverse for minor deviations.`,
            blank: `Blank slate: given three assets with value, exposure factor and ARO, produce a one-page risk memo: SLE and ALE per asset, the recommended response strategy per asset from mitigate, avoid, transfer or accept with justification, and the register fields each recommendation must carry.`,
          },
          critique: {
            brief: `This risk-acceptance memo will be filed in the register. One sentence quietly converts a decision into neglect.`,
            code: `RISK ACCEPTANCE MEMO - R-077
Risk: legacy OS on build server, no vendor patches
Decision: ACCEPT
Justification: mitigation would cost more than the
loss; no better solution exists.
Review date: none - accepted risks do not need
re-review since nothing will change.`,
            fix: `The neglect sentence is the last one: acceptance is a conscious, documented, single-system-scoped decision with a signature and a review date, because control risk decays, the antivirus example, and the environment changes around an unchanging risk. A dated re-review is what distinguishes acceptance from hope. Fix: add an owner with authority to accept, a review date tied to control-risk decay, and the residual-risk statement that acceptance always implies.`,
          },
        },
        {
          id: "grc-data",
          title: "Data Protection & Privacy",
          mins: 17,
          tag: "SY0-701 16.1-16.3",
          intro: `<p>Data protection questions live and die on roles: owner decides, steward keeps quality, custodian operates systems, controller determines purpose, processor executes. Add the three data states and the DLP toolbox and the sub is complete.</p>`,
          explain: `<div class="explain">
<h4>Data roles</h4>
<p>The data owner is a senior executive with ultimate responsibility for maintaining CIA of the information asset, choosing the steward and custodian and setting the control budget. The data steward is primarily responsible for data quality: labeling, metadata and secure storage format. The data custodian manages the system on which data assets are stored, enforcing access control, encryption and backups. The data privacy officer oversees PII assets. In regulatory contexts the data controller determines why and how data is collected, stored and used and bears ultimate, non-transferable responsibility for privacy breaches, while the data processor is engaged by the controller to perform technical collection, storage or analysis, following the controller's instructions.</p>
<h4>Classifications and types</h4>
<p>Classification by confidentiality runs public or unclassified with no restrictions, confidential or secret for authorized eyes and NDA-bound trusted parties, and critical or top secret for severely restricted viewing. Classification by kind covers proprietary or IP, private or personal data, and sensitive data whose leak causes serious harm, including health, tax and similar personal categories. Data types include PII such as social security numbers and even IP addresses, customer data, financial information governed by PCI DSS for cardholder data, and government data under strict sharing agreements. The information life cycle runs creation and collection, distribution and use, retention, and disposal.</p>
<h4>Data states and exfiltration</h4>
<p>Data exists in three states: at rest in persistent storage, protected by encryption and ACLs; in transit over networks, protected by TLS or IPsec; and in use in volatile memory, protected by trusted execution environments such as Intel SGX that encrypt memory contents. Exfiltration paths include removable media, network protocols like FTP, HTTP and email, and even oral or text transmission. Protections: encrypt sensitive data at rest, maintain offsite backups, enforce access controls on storing and transmitting systems, restrict outbound channels, and train users. DLP products automate discovery, classification and enforcement through a policy server, endpoint agents that work offline, and network agents scanning at borders; remediation actions run alert only, block, quarantine, and tombstone, where the file is replaced by a note explaining the violation.</p>
<h4>Sovereignty and de-identification</h4>
<p>Data sovereignty means a jurisdiction restricts processing or storage to systems physically inside it, so cloud customers must choose data center regions carefully, and constraint-based access controls validate user geography. De-identification toolkit: data masking redacts field contents, tokenization replaces values with random tokens held in a separate vault, aggregation generalizes values into bands, and hashing plus salting protects identifiers; pseudo-anonymization stays reversible through a separately held mapping, while true anonymization cannot be traced back. GDPR's notification rule requires affected individuals be informed within 72 hours of a breach becoming known.</p>
</div>`,
          simple: {
            title: "Data states",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">at rest: encrypt</text><rect x="280" y="46" width="170" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="365" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">in transit: TLS</text><rect x="490" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="590" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">in use: TEE / SGX</text></svg>`,
          },
          artifact: {
            caption: "Data role assignment sheet",
            type: "table",
            body: `ROLE          QUESTION THEY ANSWER              EXAMPLE
------------  --------------------------------  ------------------------------
Owner         why does this data exist, budget? CFO owns financial data
Steward       is the data quality good, labeled? data governance analyst
Custodian     how is the system run, backed up? DBA enforcing ACLs + backups
DPO           is PII handled lawfully?          privacy officer
Controller    why and how is data processed?    the company itself (GDPR term)
Processor     executes processing on contract   cloud analytics vendor

GDPR ANGLE
controller keeps ultimate, NON-TRANSFERABLE breach responsibility
processor follows controller instructions only
breach notice: 72 hours to affected individuals`,
            notes: `<p><span class="an">Read</span>Each role is pinned to its question, which is how exam scenarios encode them: budgets point to the owner, backup enforcement to the custodian, and the GDPR block stresses that the controller cannot transfer breach accountability to the processor.</p>`,
          },
          diagram: {
            title: "DLP enforcement points",
            svg: `<svg viewBox="0 0 720 190" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="65" width="170" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="115" y="88" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">endpoint agent</text><text x="115" y="106" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">works offline</text><rect x="260" y="65" width="180" height="50" fill="none" stroke="hsl(142 76% 36%)"/><text x="350" y="88" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">policy server</text><text x="350" y="106" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">rules, logs, reports</text><rect x="500" y="65" width="190" height="50" fill="none" stroke="hsl(217 32% 30%)"/><text x="595" y="88" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">network agent</text><text x="595" y="106" text-anchor="middle" font-family="monospace" font-size="12" fill="hsl(215 20% 65%)">scans at borders</text><line x1="200" y1="90" x2="252" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="260,90 250,85 250,95" fill="hsl(217 32% 30%)"/><line x1="440" y1="90" x2="492" y2="90" stroke="hsl(217 32% 30%)"/><polygon points="500,90 490,85 490,95" fill="hsl(217 32% 30%)"/><text x="360" y="160" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">remediation: alert | block | quarantine | tombstone</text></svg>`,
          },
          recall: `Owner decides and funds, steward keeps quality and labels, custodian runs the system and backups, controller determines purpose and holds non-transferable breach responsibility, processor executes. Encrypt at rest, TLS in transit, TEE in use; DLP remediates by alert, block, quarantine or tombstone, and GDPR allows 72 hours for breach notification.`,
          quiz: [
            {
              q: `Per the artifact, after a processor-caused breach, which party must answer to regulators and cannot delegate that duty?`,
              o: [
                "The data processor, as the technical operator",
                "The data controller, holding ultimate non-transferable breach responsibility",
                "The data custodian, who runs the storage system",
                "The data steward, who owns data quality",
              ],
              a: 1,
              why: `The artifact's GDPR block states the controller keeps ultimate, non-transferable responsibility for privacy breaches regardless of processor fault.`,
              d: {
                0: `The processor executes processing on contract; answering to regulators is the controller's non-transferable duty, which the artifact's GDPR block states outright.`,
                2: `The custodian runs the storage system and its controls; breach accountability to regulators is not a custodial duty.`,
                3: `The steward owns data quality and labeling; regulatory breach accountability belongs to the controller.`,
              },
            },
            {
              q: `A hospital runs analytics on patient records while they sit in RAM, and wants the memory contents unreadable if the host is compromised. Which protection state and technology applies?`,
              o: [
                "Data at rest with full-disk encryption",
                "Data in transit protected by TLS 1.3",
                "Data in use protected by a trusted execution environment such as Intel SGX",
                "Data archived with 3-2-1 backups",
              ],
              a: 2,
              why: `Volatile-memory processing is the in-use state, and TEE mechanisms encrypt data as it exists in memory.`,
              d: {
                0: `Full-disk encryption protects data at rest; the analytics operate on records in volatile memory, a different state entirely.`,
                1: "TLS protects data in transit between systems; the records here never leave the host's RAM.",
                3: "Archival backups address durability and disaster recovery, not runtime memory protection.",
              },
            },
            {
              q: `A DLP system intercepts an attempted copy of a flagged customer list and replaces the file with a stub explaining the violation and how to request release. Which remediation action is this?`,
              o: [
                "Alert only, logging without user impact",
                "Block, denying the copy while retaining access",
                "Quarantine, denying access to the original",
                "Tombstone, quarantining and replacing with a violation notice",
              ],
              a: 3,
              why: `Tombstoning quarantines the original and replaces it with a file describing the violation and the release path, exactly the stub behavior.`,
              d: {
                0: `Alert-only logs the event without user impact; the stub behavior described is a stronger action by definition.`,
                1: `Block denies the copy while retaining access to the file; the stem's file is replaced by a notice, which is one step further.`,
                2: `Quarantine denies access to the original but does not replace it with a violation notice and release path.`,
              },
            },
            {
              q: `Your earlier crypto work showed hashing with salt defeating precomputation on passwords. At exam depth: a de-identification design stores salted hashes of email addresses as join keys. Which earlier property carries over, which earlier contrast does the design lean on, and what must the salt policy be for the pseudonymization to hold?`,
              o: [
                `One-way hashing carries over, leaning on the hash-versus-encryption contrast, and the salt must be unique per data set and held separately, or attackers precompute candidate addresses against the known salt and reverse the pseudonyms`,
                "Encryption carries over; the emails must be encrypted with the partner's public key",
                "Salting prevents all re-identification regardless of where the salt is stored",
                "Hashing proves integrity of the emails, which is its purpose here",
              ],
              a: 0,
              why: `Salted hashing is one-way and defeats precomputation, the earlier lesson directly; the contrast is that integrity was never the goal, pseudonymization is. If the salt is public or reused across datasets, attackers hash candidate email lists once and re-identify, so uniqueness and separate custody of the salt are the design's whole strength.`,
              d: {
                1: `Encrypting with the partner's public key protects confidentiality of the shared data, but it does not de-identify it, and the requirement is anonymization before sharing.`,
                2: `Salting prevents precomputation-based reversal only when the salt is unique per dataset and held separately; a public or co-located salt lets attackers re-identify at will.`,
                3: `Hashing here serves pseudonymization of identifiers; integrity of the email values was never the requirement.`,
              },
            },
          ],
          puzzle: {
            q: `After a processor-caused breach, the cloud analytics vendor offers to handle all regulator notifications so the hospital can stay focused on care. Legal declines and takes the notifications itself. Which data role's non-transferable duty did the vendor just offer to absorb, and which artifact sheet in the lesson names the pair?`,
            hint: "One role determines why and how data is processed. Another merely executes.",
            answer: `The controller's duty: the controller determines why and how data is collected, stored and used and holds ultimate, non-transferable responsibility for privacy breaches, even when the processor caused the breach. The artifact's role-assignment sheet names the controller-processor pair, with the processor executing on contract under the controller's instructions.`,
          },
          analogy: {
            model: `The data-role set is a restaurant: the owner decides the menu and the budget, the steward is the chef guaranteeing ingredient quality and labeling, the custodian runs the kitchen and its equipment, the privacy officer answers for food safety, and the controller-processor pair is the restaurant and its catering contractor.`,
            breaks: `A restaurant can fire a bad supplier and buy elsewhere, but the controller's accountability follows the data like a debt, surviving every contract; outsourcing changes who does the work, never who answers for it. And the kitchen's physical separation does real work, while data's separation is only policy and encryption, which is why the custodian's controls are audited rather than inspected.`,
          },
          practice: {
            worked: `Assign the role: who decides why customer analytics exist and funds the controls? Reason: ultimate responsibility for the information asset's CIA sits with a senior executive, so the data owner, who chooses the steward and custodian and sets the control budget. Narrate the question each role answers: why and budget, quality and labels, system operation, lawful PII handling.`,
            step2: `Now a hospital runs analytics on patient records while they sit in RAM. Finish the states: which state is this, which technology protects it, and which two states bookend it with their protections?`,
            step2sol: `Data in use, protected by a trusted execution environment such as Intel SGX that encrypts memory contents. The bookends: at rest in persistent storage, protected by encryption and ACLs, and in transit over networks, protected by TLS or IPsec.`,
            step3: `Half done: a DLP system catches a flagged customer list being copied. You know the remediation actions run alert, block, quarantine, tombstone. Complete the severity ladder: which action suits a first-time low-risk event, which suits an active exfiltration attempt, and what exactly a tombstone leaves behind?`,
            step3sol: `Alert-only suits the first-time low-risk event, preserving user flow while building a baseline. Block or quarantine suits an active exfiltration attempt. Tombstone quarantines the original and replaces it with a stub explaining the violation and the release path, so the user self-serves without the data leaving. The ladder is escalation by risk, not by seniority of the user.`,
            blank: `Blank slate: given an organization chart and three data sets, produce a role-assignment sheet: owner, steward, custodian and DPO per data set by name or title, plus the controller-processor designation where a vendor is involved, and the one duty that never transfers in any of the assignments.`,
          },
          critique: {
            brief: `This data-handling runbook step sounds efficient. It quietly substitutes a reversible technique where the requirement demands the irreversible one.`,
            code: `RUNBOOK - SHARING DATASET WITH RESEARCH PARTNER
Requirement: dataset must be anonymized before
sharing, per the data sharing agreement.
Implementation: apply pseudo-anonymization, replacing
names with tokens; keep the mapping table in the
same database for convenience and fast re-linking
when the partner requests follow-up analysis.`,
            fix: `The substitution: pseudo-anonymization stays reversible through a separately held mapping, while true anonymization severs traceability entirely, and the requirement says anonymized. Keeping the mapping in the same database makes re-identification trivial for anyone with query access, which is exactly the risk that data sharing and use agreements proscribe. Fix: anonymize irreversibly, or if pseudo-anonymization is negotiated, hold the mapping separately with its own access controls and say so in the agreement.`,
          },
        },
        {
          id: "grc-compliance",
          title: "Compliance, Assessments & Notifications",
          mins: 15,
          tag: "SY0-701 16.4-end",
          intro: `<p>Compliance means acting within applicable laws, regulations and contracts, proven through monitoring and assessments, with breach notification on a legal clock. Personnel policies and SETA training close the loop.</p>`,
          explain: `<div class="explain">
<h4>Privacy principles</h4>
<p>Privacy is the individual's right to control the use of their personal information, operationalized by data minimization: collect and process only what the stated purpose requires, and track retention against legitimate need. A privacy statement discloses how an organization collects, uses, shares and protects personal information. The right to be forgotten lets individuals demand removal of their data from platforms and search results, balanced against freedom of expression, public interest and legal obligations rather than applied absolutely. Privacy-enhancing technologies include masking with deidentified stand-ins, tokenization replacing values with unrelated same-format tokens, anonymization severing traceability, and pseudo-anonymization, which remains reversible through a separate mapping. A privacy program bundles the statement, data mapping tools, executive sponsorship and privacy impact assessments, with operations covering consent mechanisms and incident response defining notification triggers.</p>
<h4>Compliance monitoring</h4>
<p>Compliance is acting in accordance with laws, regulations, policies and contractual obligations, and jurisdiction is the legal authority a body exercises over persons, subjects or territory. Non-compliance consequences run fines and sanctions, loss of license, reputational damage, contractual impact and resource drain. Compliance monitoring actively evaluates activities and behaviors to verify conformance and detect deviations, using manual inspections, audits, data analysis, automated systems and specialized tools; automated monitoring analyzes large volumes in real time and alerts on thresholds. Assessment regimes echo the gap-analysis pattern: score against the framework, list missing or poorly configured controls, and recommend remediation, with third-party specialists common because regulatory complexity exceeds internal capacity.</p>
<h4>Notifications and escalation</h4>
<p>Breach response must notify the right personnel immediately, with first responders handling minor events and escalation to senior managers for serious ones. Time limits apply by regulation: GDPR requires informing all affected individuals within 72 hours of the breach being identified. Data sharing is governed contractually through SLAs defining service terms, interconnection security agreements committing both parties to security controls and risk awareness, NDAs protecting information, and data sharing and use agreements that proscribe re-identification of deidentified data sets, the risk that combining sources restores personal identity.</p>
<h4>Training and personnel policies</h4>
<p>Security education, training and awareness builds insight, knowledge and behavior in rising depth: education through discussion and seminars, training through lectures and hands-on cases, awareness through videos, posters and games. Delivery techniques include phishing campaigns with tracked failure rates, capture-the-flag competitions, computer-based training and gamification. Personnel policies cover the AUP, code of conduct and social media rules, personally owned device use, and the clean desk policy, with role-based training covering policies, data handling, password management and phishing awareness for end users, technical staff and executives alike.</p>
</div>`,
          simple: {
            title: "Compliance loop",
            svg: `<svg viewBox="0 0 720 140" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="46" width="200" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="140" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">monitor + audit</text><rect x="290" y="46" width="170" height="46" fill="none" stroke="hsl(217 32% 30%)"/><text x="375" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">find deviations</text><rect x="510" y="46" width="170" height="46" fill="none" stroke="hsl(142 76% 36%)"/><text x="595" y="74" text-anchor="middle" font-family="monospace" font-size="14" fill="hsl(215 20% 65%)">remediate + report</text></svg>`,
          },
          artifact: {
            caption: "Gap Analysis.txt — reference artifact excerpt (assessment reuse)",
            type: "policy",
            body: `GAP ANALYSIS (course reference artifact, excerpt - assessment context)

"Gap analysis is a process that identifies how an organization's security
systems deviate from those required or recommended by a framework. This
will be performed when first adopting a framework or when meeting a new
industry or legal compliance requirement. The analysis might be repeated
every few years to meet compliance requirements or to validate any changes."

"While some or all work involved in gap analysis could be performed by the
internal security team, a gap analysis is likely to involve third-party
consultants. Frameworks and compliance requirements from regulations and
legislation can be complex enough to require a specialist."

REPORT SHAPE: overall score per framework section,
missing/poorly configured controls list, remediation recommendations`,
            notes: `<p><span class="an">Read</span>In the compliance context the artifact's key line is cadence: repeated every few years to meet compliance requirements or validate changes. The third-party justification, regulatory complexity, is the exam's standard rationale for external assessors.</p>`,
          },
          recall: `Data minimization limits collection to purpose; the right to be forgotten is balanced, not absolute. Non-compliance costs fines, licenses, reputation and contracts; GDPR allows 72 hours to notify affected individuals. SETA layers awareness, training and education; AUP, clean desk and acceptable-device policies bind personnel.`,
          quiz: [
            {
              q: `Per the artifact's cadence line, when is a gap analysis repeated after initial framework adoption?`,
              o: [
                "Only after a confirmed data breach",
                "Every few years to meet compliance requirements or validate changes",
                "Annually by law in every jurisdiction",
                "Never; it is a one-time adoption exercise",
              ],
              a: 1,
              why: `The artifact states the analysis might be repeated every few years to meet compliance requirements or to validate changes.`,
              d: {
                0: `A confirmed breach is one trigger for re-running an assessment, but the artifact's cadence line is periodic repetition every few years, not event-only.`,
                2: `Annual repetition is not mandated by law in every jurisdiction; the artifact says might be repeated every few years to meet compliance or validate changes.`,
                3: `The artifact explicitly contemplates repetition, so calling it one-time contradicts the cadence line.`,
              },
            },
            {
              q: `A European regulator finds a company discovered a personal-data breach but notified affected users nine days later. Against which requirement does this fail?`,
              o: [
                "PCI DSS cardholder storage rules",
                "GDPR's 72-hour notification window for affected individuals",
                "SOX internal control attestation",
                "ISO 27701 certification maintenance",
              ],
              a: 1,
              why: `GDPR requires informing all affected individuals within 72 hours of the breach; nine days misses the window by a wide margin.`,
              d: {
                0: `PCI DSS governs cardholder data storage and processing; the breach described involves personal data and a notification clock, which is GDPR territory.`,
                2: `SOX attests internal controls over financial reporting; it sets no breach-notification deadline for affected individuals.`,
                3: `ISO 27701 extends privacy management certification; missing a notification window is a regulatory failure, not a certification-maintenance one.`,
              },
            },
            {
              q: `A data sharing agreement forbids partners from combining a deidentified dataset with external sources to recover identities. Which risk does this target?`,
              o: [
                "Data sovereignty violations in foreign processing",
                "Re-identification of pseudo-anonymized or deidentified data",
                "Tombstoning by DLP endpoint agents",
                "Control risk decay in antivirus coverage",
              ],
              a: 1,
              why: `Combining deidentified data with other sources can restore personal identity, the re-identification risk that data sharing and use agreements proscribe.`,
              d: {
                0: `Data sovereignty concerns where data is processed and stored geographically; combining datasets to recover identities is a different risk entirely.`,
                2: `Tombstoning is a DLP remediation action on endpoints; it has no relationship to dataset combination.`,
                3: `Control risk decay describes a control's effectiveness declining over time; the sharing clause targets re-identification.`,
              },
            },
            {
              q: `Your earlier forensics material made retention policy the thing that keeps evidence findable months later. At exam depth: a breach investigation must support both the seventy-two-hour notification and litigation a year later. Which earlier-forensics mechanism suspends deletion for the litigation, and which evidence property must the retained logs demonstrate to be usable in court?`,
              o: [
                `A legal hold suspends retention-based deletion, and the logs must demonstrate accuracy and integrity to be admissible`,
                "A chain-of-custody form replaces the retention policy",
                "E-discovery tagging exempts logs from deletion automatically",
                "Data sovereignty rules determine admissibility",
              ],
              a: 0,
              why: `The earlier material pairs retention policy with legal holds: the hold suspends deletion for litigation while the policy governs the normal cycle, and admissibility requires demonstrable accuracy and integrity of the captured records, which is also why logs are encrypted and centrally retained.`,
              d: {
                1: `A chain-of-custody form documents evidence handling; it does not suspend the retention schedule, which is the legal hold's specific job.`,
                2: `E-discovery tagging organizes and de-duplicates collected evidence; deletion still proceeds under the retention policy unless a hold suspends it.`,
                3: `Data sovereignty governs where data may be processed and stored; admissibility rests on accuracy and integrity of the records.`,
              },
            },
          ],
          puzzle: {
            q: `A company discovers a personal-data breach on a Friday, contains it by Saturday, and notifies affected users the following Sunday, nine days later, citing containment effort. The regulator fines it anyway. Which specific requirement was missed, from what moment does its clock actually run, and which artifact would have proven a good-faith attempt?`,
            hint: "The clock does not wait for the cleanup to finish.",
            answer: `GDPR's seventy-two-hour notification window: affected individuals must be informed within seventy-two hours of the breach becoming known, not after containment completes. The clock runs from discovery, which makes the Friday-to-next-Sunday notice a miss by six days. The artifact that proves good faith is the documented incident record showing discovery time, assessment and the notification decision trail.`,
          },
          analogy: {
            model: `Compliance is food-safety law for data: inspections, temperature logs and mandatory recall notices, all proving you operated within the rules rather than merely intended to.`,
            breaks: `A kitchen can see its own mold; data breaches are discovered through monitoring, so the compliance burden begins with detection capability itself, which is why automated monitoring is a control and not just an efficiency. And recalls are voluntary reputation plays in some industries, while breach notification is a legal clock with fines attached, so the analogy understates the teeth.`,
          },
          practice: {
            worked: `Classify the artifact line: a gap analysis repeated every few years to meet compliance requirements or validate changes. Reason: the cadence line matters because frameworks and regulations evolve, so compliance monitoring is continuous but formal assessment recurs; the artifact's assessment pattern, score, list missing controls, recommend remediation, echoes gap analysis. Narrate the pairing: monitoring finds deviations continuously, assessments formalize them periodically.`,
            step2: `Now the notification: a breach is discovered Monday 09:00. Finish the clock: when must affected individuals be informed, what starts the clock, and which two contractual instruments govern what may be shared with the affected partners?`,
            step2sol: `Within seventy-two hours of the breach being identified, so by Thursday 09:00; discovery starts the clock, not containment or confirmation of scope. SLAs govern service terms and interconnection security agreements commit both parties to security controls, while data sharing and use agreements proscribe re-identification of shared deidentified sets.`,
            step3: `Half done: the training program ships one phishing e-learning module annually. You know SETA builds insight, knowledge and behavior in rising depth. Complete the redesign: the three layers with their delivery methods, and the one technique whose failure-rate tracking makes it a measurable control.`,
            step3sol: `Awareness through videos, posters and games; training through lectures and hands-on cases; education through discussion and seminars, each deeper than the last. Phishing campaigns with tracked failure rates are the measurable control, since the click rate is a before-and-after metric per population, which is what turns awareness spending into evidence.`,
            blank: `Blank slate: given a compliance calendar and three regulations, produce a monitoring plan: the control evidence each regulation demands, the recurring assessment cadence, the notification clocks with their trigger events, and the one manual inspection you would automate first with the justification.`,
          },
          critique: {
            brief: `This breach-notification runbook step will be followed by the duty manager at 3 a.m. One clause quietly delays a legal clock.`,
            code: `BREACH RESPONSE RUNBOOK, step 2
Upon suspected breach: assemble full facts before any
notification; notify affected individuals only after
the investigation confirms data was actually accessed,
to avoid unnecessary alarm. Target: complete
notification within 30 days of confirmation.`,
            fix: `The delaying clause: GDPR's seventy-two-hour window for informing affected individuals runs from the breach being identified, not from confirmed access or completed investigation, so a 30-day target is sixfold out of compliance and the wait-for-certainty instruction manufactures the delay. Fix: notify within the legal window based on what is known, supplementing as facts develop, and reserve the investigation-first posture for internal scoping that runs parallel to, never instead of, the clock.`,
          },
        },
      ],
      challenge: [
        {
          q: `A database asset is valued at 600,000 dollars, a breach would cause a 30 percent loss, and the event is expected once per decade. A control costs 25,000 dollars per year. What is the ALE, and is the control cost justified?`,
          o: [
            "ALE 180,000; justified because it is far below the SLE",
            "ALE 18,000; not justified because 25,000 per year exceeds the annualized loss",
            "ALE 180,000; not justified because the ARO is unknown",
            "ALE 60,000; justified at a 4:1 ratio",
          ],
          a: 1,
          why: `SLE is 600,000 times 0.30, or 180,000, and an ARO of 0.1 gives an ALE of 18,000 per year, so a 25,000 dollar annual control costs more than the expected loss.`,
          d: {
            0: `180,000 is the SLE, the cost of one occurrence; the annualized figure must still multiply by the ARO of 0.1, and justification compares against ALE, not SLE.`,
            2: `The ARO is given in the stem, once per decade, or 0.1; it is not unknown, and the arithmetic needs no further input.`,
            3: `ALE 60,000 would require an ARO of one occurrence every three years; with once-per-decade the annualized loss is 18,000.`,
          },
        },
        {
          q: `Which role is primarily responsible for data quality, labeling and metadata under the governance model?`,
          o: [
            "The data owner setting the budget",
            "The data steward",
            "The data custodian running the system",
            "The data processor executing analysis",
          ],
          a: 1,
          why: `The steward is primarily responsible for data quality, ensuring labeling, metadata and secure storage format; the custodian operates the system instead.`,
          d: {
            0: `The data owner is a senior executive who sets budgets and chooses the steward and custodian; data quality and labeling are delegated downward, not owned there.`,
            2: `The custodian manages the system storing the data, enforcing access control, encryption and backups; quality and metadata belong to the steward.`,
            3: `The data processor executes processing on contract under the controller's instructions; it holds no quality or labeling responsibility for your data.`,
          },
        },
        {
          q: `A SaaS vendor's customer demands proof that controls operated effectively over the past year, distributable only under NDA. Which artifact fits?`,
          o: [
            "SOC 3 summary report",
            "SOC 2 Type 2 report",
            "Unqualified internal audit memo",
            "CIS benchmark scorecard",
          ],
          a: 1,
          why: `SOC 2 Type 2 assesses operating effectiveness over 6 to 12 months and is detailed and restricted, matching both requirements.`,
          d: {
            0: `A SOC 3 is the freely distributable summary; it cannot satisfy a demand for detailed evidence of operating effectiveness over time, which is exactly what Type 2 provides.`,
            2: `An internal audit memo is not a third-party attestation and an unqualified internal opinion carries no external assurance weight for the customer.`,
            3: `A CIS benchmark scorecard shows configuration compliance against a hardening baseline at a point in time, not operating effectiveness over six to twelve months.`,
          },
        },
        {
          q: `An organization cannot eliminate the risk of a supplier outage, so it purchases insurance and writes penalty clauses into the contract. Which response strategy pair is this?`,
          o: [
            "Mitigation and acceptance",
            "Transference with contractual risk sharing",
            "Avoidance and mitigation",
            "Acceptance with control risk tracking",
          ],
          a: 1,
          why: `Transference assigns the risk to another entity through insurance or contract terms; the penalty clauses shift part of the loss.`,
          d: {
            0: `Mitigation reduces likelihood with countermeasures and acceptance formally retains the risk; neither assigns the loss to another party, which is the defining move here.`,
            2: `Avoidance eliminates the activity entirely; the organization kept the supplier relationship, so nothing was avoided.`,
            3: `Acceptance retains the risk knowingly, with a signature and review date; insurance and penalty clauses push the loss outward instead.`,
          },
        },
        {
          q: "GDPR applies to which of the following, per the guide?",
          o: [
            "Only organizations physically located in the EU",
            "Any company processing the personal data of people in EU countries, including US companies",
            "Only EU government agencies",
            "Only companies with more than 500 employees",
          ],
          a: 1,
          why: `GDPR does not apply to American data subjects but does apply to American companies that collect or process personal data of people in EU countries.`,
          d: {
            0: `Physical location in the EU is irrelevant to GDPR's reach; the trigger is processing the personal data of people in EU countries, wherever the company sits.`,
            2: `GDPR is not limited to EU government agencies; it binds any organization processing EU residents' personal data.`,
            3: `Employee count is not a GDPR criterion; the data-protection trigger applies to companies of any size.`,
          },
        },
      ],
    },
  ],
});
