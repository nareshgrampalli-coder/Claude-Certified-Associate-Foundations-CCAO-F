# Domain 1: Output Evaluation & Validation - Practice Questions
## 21% of Exam (6 Questions)

---

## Question 1: Hallucination Detection

**Scenario**: You're preparing a report on competitor pricing. You ask Claude: "What are the typical SaaS pricing models?" 

Claude responds: "Most SaaS companies use the following models:
1. Freemium (like Slack, Dropbox)
2. Per-seat subscription ($10-50/user/month)
3. Usage-based (like AWS, Twilio)
4. Tiered subscriptions (Pro, Enterprise)
5. Per-incident or project-based"

You haven't provided any source documents. What should you do FIRST?

**A)** Accept the answer; Claude sounds confident and knowledgeable  
**B)** Ask Claude to cite its sources in the report  
**C)** Verify these are actual pricing models using real examples before using the information  
**D)** Rewrite it yourself since Claude might be hallucinating  

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** While Claude's answer sounds plausible and well-structured, it's stating specific business information without a source document. You should verify that:
- These ARE the common SaaS pricing models
- The examples (Slack, Dropbox) actually use the described models
- These are current (not outdated)

This is "verify by risk"—the information will influence business decisions, so verification is medium-to-high stakes.

Option A is wrong because fluency ≠ accuracy. Option B doesn't solve the problem—you need to verify before it goes in the report. Option D is overreaction—verify first, then decide if you need to rewrite.

**Key Takeaway:** Verify factual claims against authoritative sources before using them, even if Claude sounds confident.

</details>

---

## Question 2: Identifying Bias

**Scenario**: You ask Claude to summarize "the benefits and drawbacks of AI in the workplace." Claude produces a detailed analysis with:
- 1500+ words on productivity benefits, cost savings, faster processing
- One paragraph on "potential challenges: employees may need retraining"
- Conclusion: "AI is overwhelmingly positive for businesses"

What's the primary evaluation issue?

**A)** The output is factually inaccurate  
**B)** Claude doesn't understand AI  
**C)** The analysis is biased toward business benefits and minimizes employee impact concerns  
**D)** The output is too long  

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** This output demonstrates bias through:
- **Disproportionate coverage:** 1500+ words on benefits vs. one paragraph on drawbacks
- **Missing perspectives:** No employee well-being concerns, job displacement fears, training costs
- **Language bias:** "Overwhelmingly positive" is persuasive language, not neutral analysis
- **Incomplete stakeholder view:** Only covers business perspective, misses employee, customer, societal concerns

The output isn't necessarily factually wrong—AI does provide productivity benefits. But it's one-sided, incomplete, and doesn't acknowledge legitimate concerns.

**How to fix it:** Ask Claude to "provide balanced coverage with equal weight to benefits AND drawbacks from multiple perspectives: business leaders, employees, customers, and society."

**Key Takeaway:** Accuracy isn't enough; you also need completeness and balance.

</details>

---

## Question 3: Fact-Checking Depth by Risk

**Scenario**: You're preparing three different outputs using Claude:

1. **Brainstorm ideas** for a new product feature
2. **Customer-facing FAQ** stating: "Returns accepted within 30 days with original receipt"
3. **Press release** quoting: "Our CEO said 'This acquisition represents a transformational moment for our company'"

For each, what verification approach is appropriate?

**A)** All three need identical, thorough verification  
**B)** Brainstorm: quick skim; FAQ: verify facts; Press release: fact-check everything line-by-line  
**C)** Only the press release needs verification  
**D)** Brainstorms need no verification; FAQ and press release need careful review  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** This is "verify by risk"—match verification depth to stakes:

- **Brainstorm (Low stakes):** Quick skim for obviously bad ideas. If the goal is brainstorming, most ideas are starting points anyway.

- **Customer FAQ (Medium-high stakes):** Verify specific claims. If you state "30 days" but your policy is actually 60 days, customers will be confused. This needs fact-checking.

- **Press release (Highest stakes):** Line-by-line fact-checking. CEO quote must be verified verbatim. If misquoted, it's a legal/reputation issue. All claims must be verified.

This is core Domain 1: **risk determines verification depth.**

**Key Takeaway:** Don't apply equal rigor to all outputs. Match verification effort to stakes.

</details>

---

## Question 4: Detecting Inconsistencies

**Scenario**: Claude produces a business report with these statements:

- "Our customer retention rate has improved steadily for the past three years"
- "In 2022, retention was 78%; in 2023 it was 76%; in 2024 it was 75%"
- "We expect retention to reach 85% by 2025 based on the current upward trend"

What evaluation issue should you flag?

**A)** The output is too technical  
**B)** There's an internal contradiction: retention is declining, not improving  
**C)** Claude doesn't understand retention  
**D)** The output is too short  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** This output has a critical internal inconsistency:

- **Claim 1:** "Improved steadily"
- **Data:** 78% → 76% → 75% (this is declining)
- **Projection:** "Reach 85% by 2025 based on upward trend" (contradicts the downward data)

The writer/Claude is making contradictory statements. Either:
1. The data is wrong (retention actually improved), or
2. The claim and projection are wrong (we can't project upward if trend is downward)

This is a classic evaluation red flag: statements that don't logically fit together.

**How to fix it:** Ask Claude to clarify: "You said retention improved, but the numbers show 78% → 76% → 75%. Which is correct? And if it's declining, how do you project it reaching 85%?"

**Key Takeaway:** Always check for internal consistency. Contradictions signal deeper problems.

</details>

---

## Question 5: Format and Usability

**Scenario**: You ask Claude to generate a CSV file of your top 10 customers by revenue, with columns for name, annual revenue, industry, and contact email.

Claude provides:
```
Here are your top 10 customers:
1. Company A - Revenue: $500K - Tech industry - contact@companya.com
2. Company B - Revenue: $450K - Finance industry - contact@companyb.com
...
```

What's the primary issue?

**A)** Claude doesn't understand your business  
**B)** The data might be inaccurate  
**C)** The format is wrong—you asked for CSV, not a numbered list  
**D)** There's no issue; Claude understood  

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** You specifically requested CSV (comma-separated values) format. Claude provided information as a numbered list, which is unusable in a CSV system.

A proper CSV would be:
```
Name,Revenue,Industry,Email
Company A,$500K,Tech,contact@companya.com
Company B,$450K,Finance,contact@companyb.com
```

This is a **format/structure issue**. Even if the data were perfect, the wrong format makes it useless for your needs.

**How to fix it:** Ask Claude to "Format this as a proper CSV file (comma-separated values, headers in first row)."

**Key Takeaway:** Verify that output is in the format you requested. Wrong format = wrong output, even if content is good.

</details>

---

## Question 6: Verification Match to Stakes

**Scenario**: You're using Claude to help with three workplace situations:

1. **Internal memo:** Claude drafts an update to your team about flexible work policy
2. **Legal contract:** Claude summarizes terms of a supplier agreement worth $500K
3. **Casual feedback:** Claude suggests how to respond to a team member's question

For which should you require the MOST verification/review?

**A)** Internal memo—needs to be perfect  
**B)** Legal contract—highest financial stakes  
**C)** Casual feedback—sets the tone for the team  
**D)** All three equally  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Match verification to stakes:

- **Internal memo:** Medium verification. Have someone scan for typos/tone, but doesn't need line-by-line checking.

- **Legal contract (Correct answer):** Highest verification. This involves $500K and legal obligations. You should:
  - Have a lawyer review Claude's summary
  - Verify key terms (payment, obligations, termination)
  - Ensure no critical details are missed
  - Don't rely solely on Claude's summary

- **Casual feedback:** Low verification. Quick read is fine.

This is core principle: **higher stakes = deeper verification.**

$500K contract is worth lawyer review time.

**Key Takeaway:** Allocate verification effort proportional to financial/legal stakes.

</details>

---

## Summary

These 6 questions test your ability to:
- Spot when Claude might hallucinate
- Identify bias and incompleteness
- Match verification depth to risk
- Catch internal inconsistencies
- Verify correct formatting
- Prioritize verification effort

**Domain 1 Key Concept:** You are responsible for Claude's output. Verification depth = output stakes.
