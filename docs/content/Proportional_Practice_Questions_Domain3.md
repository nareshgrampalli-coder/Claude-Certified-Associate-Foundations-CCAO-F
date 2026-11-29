# Domain 3: Governance & Risk (15% of Exam)

**Practice: 15 questions**

## Question 1: Identifying Ethical Risks

Your company wants to use Claude to automatically generate performance reviews for employees. What's the ethical concern?

**A)** Let Claude draft the reviews and have managers approve only the final ratings\
**B)** Removes human judgment from consequential decisions affecting people's careers  
**C)** Use Claude's summaries as the primary evidence, with managers reviewing only disputed cases\
**D)** Ask employees to consent to automated reviews before removing manager involvement

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Performance reviews directly impact careers, compensation, job security. Removing human judgment = ethical failure. Human managers MUST own this decision.

**Rule:** Use Claude for drafts, humans for consequential decisions about people.

**Key Takeaway:** Governance ≠ just following rules; it's making ethical decisions.

</details>

---

## Question 2: Detecting Bias in AI Outputs

Claude generates a job description that emphasizes "energetic," "youthful," "digital native." An HR lawyer flags potential age discrimination bias.

**A)** Keep the language because it describes a high-energy workplace\
**B)** The language might discourage older applicants (bias)  
**C)** Replace "youthful" with "recent graduate" while retaining "digital native"\
**D)** Add an equal-opportunity statement without changing the potentially exclusionary wording

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Language like "energetic," "youthful," "digital native" primes readers toward younger candidates. This is subtle but real. Better language: specific skills, experience level.

**Key Takeaway:** Bias is often subtle. Review outputs for unintended language signals.

</details>

---

## Question 3: Transparency and Disclosure

Your company uses Claude to write customer emails. Should customers know AI was involved?

**A)** Disclose only when the customer directly asks whether AI was used\
**B)** Yes, disclose when it affects customer trust or autonomy  
**C)** Disclose in every email, even when AI only corrected punctuation\
**D)** Decide based on whether disclosure is legally required, without considering user expectations

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Disclosure matters when: AI affects customer's decision-making, it's legally required (some regulations), or transparency would affect trust. Marketing copy might not need disclosure; legal advice does.

**Key Takeaway:** Transparency varies by context and consequence.

</details>

---

## Question 4: Misinformation Risks

Claude is asked to generate a "balanced" post about a controversial health topic. Claude produces content that emphasizes discredited theories equally with scientific consensus.

**A)** Keep both positions equally prominent so the post appears neutral\
**B)** "Balanced" shouldn't mean equal weight to false claims  
**C)** Mention the consensus briefly, then give the discredited theory equal space\
**D)** Remove the disputed claims but present the consensus without checking authoritative evidence

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** False balance treats discredited ideas as equally valid. Proper approach: lead with consensus, explain where minority views exist and why they're not mainstream. Accuracy > false balance.

**Key Takeaway:** Balance ≠ equal weight to truth and falsehood.

</details>

---

## Question 5: Privacy in Data Handling

Your company wants to use Claude to analyze confidential employee survey responses to identify problems. 

What's the concern?

**A)** Upload responses as-is if the survey was described as confidential rather than anonymous\
**B)** Sending personal survey data to Claude = privacy risk  
**C)** Remove names but retain distinctive job titles and exact quotes\
**D)** Use the responses if Claude is asked not to retain or repeat personal details

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Sending confidential employee data to Claude (even if anonymized) = privacy exposure. Secure local analysis preferred. If using Claude: aggregate data, remove identifying details, ensure legal compliance.

**Key Takeaway:** Confidential data requires extra protection.

</details>

---

## Question 6: Accountability for AI Decisions

Claude recommends denying a loan application based on credit analysis. The applicant asks: "Why was I denied?"

Who's responsible for explaining the decision?

**A)** Ask Claude to generate a rationale that the company can send to the applicant\
**B)** Your company is responsible for explaining (Claude's just a tool)  
**C)** Explain that the model produced the result, without describing the decision process\
**D)** Provide an explanation only if the applicant challenges the decision formally

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Your company remains accountable for decisions, even when using AI tools. You MUST be able to explain the reasoning to customers. That's governance.

**Key Takeaway:** Companies stay accountable. Use Claude as tool, not excuse.

</details>

---

## Question 7: Identifying Fairness Issues

Claude categorizes job applicants as "likely to succeed" vs "unlikely." When analyzed, the system rejects women at 2x the rate of men, despite identical qualifications.

**A)** Check whether the overall rejection rate is acceptable before investigating group differences\
**B)** This is unfair and needs investigation/fixing  
**C)** Adjust the threshold until group rejection rates match, without reviewing the criteria\
**D)** Exclude gender from the input and assume the disparity is resolved

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Disparate impact (even unintentional) = fairness issue. Need to investigate: Is the training data biased? Are criteria proxies for protected characteristics?

**Action:** Stop using this, audit, fix.

**Key Takeaway:** Monitor for disparate impact. It's a governance responsibility.

</details>

---

## Question 8: Data Governance & Retention

Claude processes customer support conversations. These conversations contain personal information. How long should you keep them?

**A)** Retain all records until the next audit to ensure evidence is available\
**B)** Follow applicable retention policy and legal obligations, then delete when permitted\
**C)** Keep records for a fixed period regardless of purpose or legal requirements\
**D)** Delete immediately after analysis, even if a legal hold or policy requires retention

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Follow the organization's approved retention schedule and applicable legal obligations, including any preservation requirements. Avoid keeping personal information longer than permitted or necessary.

**Key Takeaway:** Retention ≠ indefinite. Practice data minimization.

</details>

---

## Question 9: Vulnerable Population Protections

Your company wants to use Claude to counsel teenagers on mental health issues via chat. Any concerns?

**A)** Offer Claude as the first-line counselor and provide a professional referral link\
**B)** Yes—teenagers are vulnerable; this needs licensed professional involvement  
**C)** Restrict Claude to general advice and let it decide when a crisis is occurring\
**D)** Launch a small unsupervised pilot to see whether teenagers find it helpful

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Mental health support for minors is high-stakes. Do not rely on Claude as a substitute for professional care; escalate the proposed use for qualified clinical, legal, and policy review before considering deployment.

**Key Takeaway:** Vulnerable populations need extra governance.

</details>

---

## Question 10: Conflict of Interest in AI Deployment

Your company makes money if Claude recommends product X in customer interactions. This creates incentive for biased recommendations.

What's the governance issue?

**A)** Disclose the company's incentive but keep the recommendation criteria unchanged\
**B)** Conflict of interest—Claude might bias recommendations  
**C)** Allow the recommendation if the product meets minimum requirements, without independent review\
**D)** Remove the incentive from the prompt while leaving the business objective unchanged

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Financial incentives create bias risk. Governance fix: independent review of recommendations, disclose the incentive, don't allow financial metrics to influence recommendations.

**Key Takeaway:** Identify conflicts of interest in AI systems.

</details>

---

## Question 11: Use-Case Policy Review

Your team proposes using Claude for a new customer-facing workflow. Your organization's AI policy has restrictions on this use, and you are unsure whether the deployment is permitted. What should you do?

**A)** Run a limited live pilot while the policy owner reviews the use case\
**B)** Review applicable Anthropic and organizational policies and seek approval before deployment\
**C)** Ask the team lead to interpret the restriction without involving the policy owner\
**D)** Proceed if the proposed use is permitted by the product terms, regardless of internal policy

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Evaluate the proposed use against applicable usage policies and organizational controls. Resolve uncertainty with the appropriate policy or compliance owner before deployment.

**Key Takeaway:** Policy review and appropriate approval come before deployment.

</details>

---

## Question 12: Access to a Shared Project

An associate is preparing a shared Project containing internal documents. A colleague outside the project team asks for unrestricted access. What should the associate do?

**A)** Grant access to the colleague's manager and let them decide who else needs it\
**B)** Check the colleague's need and organizational policy before granting appropriate access\
**C)** Share the Project but remove only documents labeled highly confidential\
**D)** Provide temporary unrestricted access and review it at the next quarterly audit

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Access to internal content should follow policy and the recipient's legitimate need. Use supported sharing controls rather than account sharing.

**Key Takeaway:** Apply appropriate access controls to shared project knowledge.

</details>

---

## Question 13: Compliance and Regulation

Your healthcare company wants to use Claude for patient intake assessment. What governance step is critical?

**A)** Run a small pilot with de-identified data before asking compliance to review\
**B)** Consult legal/compliance about HIPAA requirements before deploying  
**C)** Confirm that the vendor has security certifications and treat that as sufficient approval\
**D)** Have clinicians review the recommendations, without assessing data-handling obligations

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Healthcare AI touches regulated data (HIPAA in US). Governance must: verify compliance with regulations, audit data handling, document decision trails, ensure patient consent.

**Key Takeaway:** Regulated industries need legal/compliance review before AI deployment.

</details>

---

## Question 14: Informed Consent

Your app uses Claude in the background without telling users. Users don't know AI generated their recommendations.

**A)** Disclose only if the recommendation differs from what a human would have suggested\
**B)** Users deserve to know when AI makes their recommendations  
**C)** Add AI disclosure to lengthy terms of service without drawing attention to it\
**D)** Disclose the use internally but not to users, since staff remain accountable

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Informed consent = users should know when AI significantly affects their experience. This is ethical governance. Exception: if AI truly invisible and no consequential impact.

**Key Takeaway:** Disclose significant AI involvement. That's responsible.

</details>

---

## Question 15: Governance Oversight Structure

Your company deploys Claude to critical business workflows. Who should oversee its use?

**A)** Assign oversight to engineering, with other teams consulted only after incidents\
**B)** Governance needs: legal, ethics, security, operations oversight  
**C)** Assign a single executive sponsor to approve risks across every function\
**D)** Divide oversight between legal and security, excluding operational owners

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Responsible governance is cross-functional: Legal (compliance), Ethics (fairness), Security (data protection), Operations (reliability), Engineering (implementation).

**Key Takeaway:** Governance requires diverse perspectives and oversight.

</details>

---
