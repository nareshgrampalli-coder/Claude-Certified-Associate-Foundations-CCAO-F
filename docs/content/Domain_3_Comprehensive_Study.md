# Domain 3: Responsible Use, Data Protection, and Governance (17% of Exam)

> **AI Fluency connection: Diligence.** Protect people and information, follow applicable rules, and retain responsibility for outcomes.

## Version 1.1 Blueprint Focus

- Classify data before use; protect PII, confidential information, and regulated data.
- Align work with organizational guardrails, applicable copyright rules, and Anthropic's Acceptable Use Policy.
- Keep humans accountable and disclose AI assistance where policy, law, or context requires it.
- Apply stronger controls to consequential legal, financial, medical, and HR uses.

## 🎯 Why This Matters: Using Claude Responsibly

Domain 3 is about understanding the ethical, legal, and risk dimensions of using Claude. It's not just "can you use Claude?" but "should you use Claude?" and "how do you do it safely?"

---

## Core Principle: Responsible AI Use

Responsible use means:
1. **Data Privacy:** Protecting sensitive information
2. **Bias Awareness:** Knowing when Claude might perpetuate biases
3. **Accuracy Accountability:** You're responsible for Claude's output
4. **Ethical Boundaries:** Knowing what you shouldn't use Claude for
5. **Transparency:** Being honest when you've used AI

---

## Five Key Governance Areas

### 1. Data Privacy & Sensitive Information

**What you must know:**
- Don't share confidential business data with Claude without approval
- Do not share PII (personally identifiable information) or trade secrets unless the use, service, and safeguards are explicitly approved
- Treat Claude conversations as potentially logged/accessible

**Why it matters:**
- Model-training use depends on the product, account settings, and applicable terms. For consumer accounts, check the training preference; commercial products have different default terms and exceptions. Consult Anthropic's [consumer terms update](https://www.anthropic.com/news/updates-to-our-consumer-terms) and [commercial data-use guidance](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).
- Unauthorized disclosure can harm people and expose the organization to legal or contractual consequences
- Regulatory compliance (GDPR, HIPAA, SOX) requires care with sensitive data

**Red flags:**
- Customer PII (names, emails, phone numbers, addresses, SSNs)
- Financial records, account information
- Medical or health data
- Trade secrets, proprietary algorithms
- Confidential emails or internal documents

**How to handle:**
- **Anonymize:** Remove names, specific identifiers, convert to categories
- **Generalize:** "A client in the tech industry" instead of "Acme Corp"
- **Abstract:** Describe the problem without sensitive details
- **Ask permission:** Get approval before sharing confidential data
- **Check controls:** Use only an approved service and configuration, with appropriate permissions, retention, and data-handling terms; a Project alone does not authorize sensitive data.

**Example:**
```
❌ WRONG: "Here's our Q3 earnings data ($125M revenue, 15% margin). 
         What should we do?"
✅ RIGHT: "A B2B SaaS company with $150M ARR and 20% margins wants 
         to expand. What should they consider?"
```

---

### 2. Bias & Fairness

**What you must know:**
- Claude can perpetuate biases present in training data
- Some biases are obvious, others subtle
- It's your responsibility to catch and correct them

**Common sources of bias:**
- Historical data (reflects past discrimination)
- Language patterns (certain groups stereotyped)
- Training data gaps (underrepresented perspectives)
- Task framing (how you phrase the question matters)

**Red flags:**
- Claude produces one-sided analysis without acknowledging alternatives
- Stereotypical characterizations of groups
- Different recommendations based on demographic info
- Missing perspectives from underrepresented groups
- Assumptions that don't apply universally

**How to address:**
- Ask Claude explicitly: "What perspectives might be missing here?"
- Request balanced analysis: "Include viewpoints from X and Y stakeholders"
- Challenge assumptions: "What would critics say about this?"
- Test with different scenarios: Would Claude recommend differently if roles reversed?
- Review with diverse teams before deployment

**Example:**
```
❌ BIASED: "Women are naturally better at collaboration roles, men at 
           technical leadership"
✅ BALANCED: "Research shows diverse teams perform better. When hiring 
            for leadership, consider technical depth + collaboration 
            skills regardless of gender."
```

---

### 3. Accuracy & Accountability

**What you must know:**
- Claude's output is a draft, not authoritative
- If you use Claude's output, you're responsible for its accuracy
- Always verify high-stakes outputs
- Document verification process for compliance

**Accountability framework:**
- **Low stakes:** You can trust your quick judgment
- **Medium stakes:** Spot-check key facts
- **High stakes:** Thorough verification required

**Compliance considerations:**
- Financial statements: Claude might hallucinate numbers
- Legal documents: Can't replace lawyer review
- Medical advice: Can't replace doctor consultation
- Public statements: Need verification before publishing

**How to maintain accountability:**
- Always verify high-stakes outputs
- Document your review process
- Get human expert sign-off when needed
- Be transparent: "Claude helped analyze this, but human expert verified"
- Keep audit trails of verification

---

### 4. Ethical Boundaries

**What you must NOT use Claude for:**
- Weapons development or violence planning
- Illegal activities
- Harassment, discrimination, or hate speech generation
- Deception or fraud
- Circumventing security systems
- Exploitation or abuse
- Copyright infringement

**What you should be cautious about:**
- Generating content that might be used to manipulate
- Automated decision-making without human oversight
- Large-scale surveillance or tracking
- Autonomous systems without safety controls
- Content that could normalize harm

**What to do:**
- Ask: "Is this ethical and legal?"
- Consider: "Could this cause harm?"
- Get permission: For sensitive use cases, check with leadership
- Transparency: Be honest about AI involvement

---

### 5. Transparency & Disclosure

**When you should disclose Claude use:**
- Customer-facing content generated by Claude
- Internal documents shared with external parties
- Academic or published work
- Decision-making processes
- Content used for external communications

**How to disclose:**
- "AI-assisted" or "Claude-generated"
- Explain the human review process
- Note limitations: "AI-generated draft, verified by team"

**Example disclosures:**
```
"This report was drafted by Claude AI and reviewed by our 
research team for accuracy before publication."

"Customer response generated with AI assistance and edited 
by our support team for accuracy and tone."

"This analysis includes AI-generated suggestions that were 
reviewed and validated by our domain experts."
```

---

## Governance by Use Case

### Customer-Facing Communications
- **Privacy:** Remove internal details, company gossip
- **Bias:** Ensure tone isn't dismissive or stereotyping
- **Accuracy:** Verify product claims, service details
- **Ethics:** Don't use to manipulate or deceive
- **Transparency:** Optional disclosure for email/chat

### Internal Analysis
- **Privacy:** Still protect confidential data
- **Bias:** Still catch one-sided analysis
- **Accuracy:** Match stakes to verification depth
- **Ethics:** Use honestly, not to manipulate teams
- **Transparency:** Note that AI was used in analysis

### Decision-Making
- **Privacy:** Protect sensitive data in analysis
- **Bias:** Ensure Claude isn't perpetuating unfair patterns
- **Accuracy:** This is high-stakes, verify thoroughly
- **Ethics:** Ensure Claude isn't recommending unethical action
- **Transparency:** Be clear about AI's role in the decision

### Public Content
- **Privacy:** High bar, anonymize thoroughly
- **Bias:** High scrutiny for fairness
- **Accuracy:** Maximum verification needed
- **Ethics:** High standards
- **Transparency:** Disclose AI involvement clearly

---

## Real-World Governance Scenarios

### Scenario A: HR Using Claude for Resume Review

**Situation:** HR wants Claude to screen resumes and identify top candidates.

**Governance considerations:**
- **Privacy:** Resumes contain PII (names, addresses, phone numbers)
  - Action: Anonymize identifiers
- **Bias:** Claude might perpetuate hiring biases
  - Action: Test Claude's recommendations for bias (would it recommend differently if names changed?)
  - Action: Use Claude for ranking, but don't automate final decision
- **Accuracy:** Resumes can be misunderstood
  - Action: Human expert still makes final selection
- **Ethics:** Automated hiring can be discriminatory
  - Action: Keep humans in loop, especially for near-misses
- **Transparency:** Candidates should know AI helped screen

**Safe approach:**
```
1. Anonymize resumes (remove names, specific companies)
2. Have Claude identify top candidates based on skills/experience
3. Human screener reviews Claude's picks + their own review
4. Final candidates determined by human judgment
5. Document process for compliance
```

---

### Scenario B: Finance Using Claude for Forecasting

**Situation:** Finance team wants Claude to forecast Q4 revenue.

**Governance considerations:**
- **Privacy:** Financial data is confidential
  - Action: Don't share actual numbers with Claude
- **Bias:** Claude might miss industry factors
  - Action: Provide context about market conditions
- **Accuracy:** Financial forecasts can be very wrong
  - Action: Get finance expert verification
- **Ethics:** Forecasts influence decisions, need accuracy
  - Action: Document assumptions, run sensitivity analyses
- **Transparency:** Note that Claude contributed to forecast

**Safe approach:**
```
1. Provide historical data (anonymized if needed)
2. Explain market context and assumptions
3. Have Claude suggest forecast methodology/model
4. Finance team reviews methodology for soundness
5. Finance team runs forecast with Claude's suggestions
6. Expert validation before using for decisions
```

---

### Scenario C: Marketing Using Claude for Customer Emails

**Situation:** Marketing wants Claude to generate personalized customer emails.

**Governance considerations:**
- **Privacy:** Emails contain customer data
  - Action: Share message template, not actual customer data
- **Bias:** Claude might make assumptions about customers
  - Action: Review generated emails for stereotyping
- **Accuracy:** Emails should be accurate about products
  - Action: Verify product claims
- **Ethics:** Emails shouldn't manipulate or deceive
  - Action: Ensure transparent offers and claims
- **Transparency:** Optional - customers probably don't need to know AI helped draft

**Safe approach:**
```
1. Provide email template (without customer PII)
2. Have Claude generate version and tone options
3. Marketing team chooses best option
4. Marketing team personalizes with customer info
5. Marketing team verifies product claims accuracy
6. Send email
```

---

## Key Takeaways

1. **Privacy first:** Don't share confidential or sensitive data
2. **Check for bias:** Catch stereotypes and one-sided analysis
3. **You're accountable:** Verify high-stakes outputs
4. **Know boundaries:** Don't use Claude for unethical purposes
5. **Be transparent:** Disclose AI use when appropriate
6. **Think systemically:** How could this go wrong? How do we prevent that?

---

## Self-Assessment: Can You?

- [ ] Identify what data should NOT be shared with Claude
- [ ] Spot potential bias in Claude's output
- [ ] Match verification depth to decision stakes
- [ ] Know when use of Claude is unethical
- [ ] Decide when to disclose AI involvement
- [ ] Design safeguards into Claude workflows
- [ ] Address governance concerns in your team
- [ ] Handle high-stakes decisions responsibly
