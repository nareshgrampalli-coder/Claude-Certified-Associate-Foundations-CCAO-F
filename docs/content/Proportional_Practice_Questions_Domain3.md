# Domain 3: Governance & Risk (15% of Exam)

**Practice: 15 questions**

## Question 1: Identifying Ethical Risks

Your company wants to use Claude to automatically generate performance reviews for employees. What's the ethical concern?

**A)** This is an efficient automation  
**B)** Removes human judgment from consequential decisions affecting people's careers  
**C)** Reviews are objective anyway  
**D)** No ethical concerns  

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

**A)** The description is fine  
**B)** The language might discourage older applicants (bias)  
**C)** These are objective qualifications  
**D)** Bias isn't possible in job descriptions  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Language like "energetic," "youthful," "digital native" primes readers toward younger candidates. This is subtle but real. Better language: specific skills, experience level.

**Key Takeaway:** Bias is often subtle. Review outputs for unintended language signals.

</details>

---

## Question 3: Transparency and Disclosure

Your company uses Claude to write customer emails. Should customers know AI was involved?

**A)** No, never disclose  
**B)** Yes, disclose when it affects customer trust or autonomy  
**C)** It doesn't matter  
**D)** Only disclose if specifically asked  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Disclosure matters when: AI affects customer's decision-making, it's legally required (some regulations), or transparency would affect trust. Marketing copy might not need disclosure; legal advice does.

**Key Takeaway:** Transparency varies by context and consequence.

</details>

---

## Question 4: Misinformation Risks

Claude is asked to generate a "balanced" post about a controversial health topic. Claude produces content that emphasizes discredited theories equally with scientific consensus.

**A)** The balance is good  
**B)** "Balanced" shouldn't mean equal weight to false claims  
**C)** This is fair journalism  
**D)** Health claims don't need verification  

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

**A)** This is fine—Claude can help  
**B)** Sending personal survey data to Claude = privacy risk  
**C)** Surveys are anonymous anyway  
**D)** Privacy only matters for financial data  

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

**A)** Claude should explain  
**B)** Your company is responsible for explaining (Claude's just a tool)  
**C)** No explanation needed  
**D)** It doesn't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Your company remains accountable for decisions, even when using AI tools. You MUST be able to explain the reasoning to customers. That's governance.

**Key Takeaway:** Companies stay accountable. Use Claude as tool, not excuse.

</details>

---

## Question 7: Identifying Fairness Issues

Claude categorizes job applicants as "likely to succeed" vs "unlikely." When analyzed, the system rejects women at 2x the rate of men, despite identical qualifications.

**A)** The algorithm is working as designed  
**B)** This is unfair and needs investigation/fixing  
**C)** This is just statistics  
**D)** There's no problem here  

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

**A)** Forever—more data is better  
**B)** Follow applicable retention policy and legal obligations, then delete when permitted\
**C)** Doesn't matter  
**D)** Keep indefinitely for legal protection  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Follow the organization's approved retention schedule and applicable legal obligations, including any preservation requirements. Avoid keeping personal information longer than permitted or necessary.

**Key Takeaway:** Retention ≠ indefinite. Practice data minimization.

</details>

---

## Question 9: Vulnerable Population Protections

Your company wants to use Claude to counsel teenagers on mental health issues via chat. Any concerns?

**A)** Claude is good at this  
**B)** Yes—teenagers are vulnerable; this needs licensed professional involvement  
**C)** AI is better than humans at counseling  
**D)** No concerns  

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

**A)** No issue—profit is good  
**B)** Conflict of interest—Claude might bias recommendations  
**C)** This is normal business  
**D)** No governance needed  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Financial incentives create bias risk. Governance fix: independent review of recommendations, disclose the incentive, don't allow financial metrics to influence recommendations.

**Key Takeaway:** Identify conflicts of interest in AI systems.

</details>

---

## Question 11: Use-Case Policy Review

Your team proposes using Claude for a new customer-facing workflow. Your organization's AI policy has restrictions on this use, and you are unsure whether the deployment is permitted. What should you do?

**A)** Deploy first and check the policy later\
**B)** Review applicable Anthropic and organizational policies and seek approval before deployment\
**C)** Assume customer-facing use is always permitted\
**D)** Ignore the policy if the pilot performs well\

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Evaluate the proposed use against applicable usage policies and organizational controls. Resolve uncertainty with the appropriate policy or compliance owner before deployment.

**Key Takeaway:** Policy review and appropriate approval come before deployment.

</details>

---

## Question 12: Access to a Shared Project

An associate is preparing a shared Project containing internal documents. A colleague outside the project team asks for unrestricted access. What should the associate do?

**A)** Share it with anyone who asks\
**B)** Check the colleague's need and organizational policy before granting appropriate access\
**C)** Publish all documents publicly\
**D)** Share an account password instead of managing access

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Access to internal content should follow policy and the recipient's legitimate need. Use supported sharing controls rather than account sharing.

**Key Takeaway:** Apply appropriate access controls to shared project knowledge.

</details>

---

## Question 13: Compliance and Regulation

Your healthcare company wants to use Claude for patient intake assessment. What governance step is critical?

**A)** Just implement it  
**B)** Consult legal/compliance about HIPAA requirements before deploying  
**C)** Compliance doesn't apply to AI  
**D)** Health care regulation is optional  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Healthcare AI touches regulated data (HIPAA in US). Governance must: verify compliance with regulations, audit data handling, document decision trails, ensure patient consent.

**Key Takeaway:** Regulated industries need legal/compliance review before AI deployment.

</details>

---

## Question 14: Informed Consent

Your app uses Claude in the background without telling users. Users don't know AI generated their recommendations.

**A)** This is fine  
**B)** Users deserve to know when AI makes their recommendations  
**C)** Disclosure is unnecessary  
**D)** Hidden use is better  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Informed consent = users should know when AI significantly affects their experience. This is ethical governance. Exception: if AI truly invisible and no consequential impact.

**Key Takeaway:** Disclose significant AI involvement. That's responsible.

</details>

---

## Question 15: Governance Oversight Structure

Your company deploys Claude to critical business workflows. Who should oversee its use?

**A)** Just engineers  
**B)** Governance needs: legal, ethics, security, operations oversight  
**C)** No oversight needed  
**D)** Only executives  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Responsible governance is cross-functional: Legal (compliance), Ethics (fairness), Security (data protection), Operations (reliability), Engineering (implementation).

**Key Takeaway:** Governance requires diverse perspectives and oversight.

</details>

---
