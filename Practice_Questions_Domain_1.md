# CCAO-F Practice Questions - Domain 1: Output Evaluation & Validation (21%)

## Overview
Domain 1 is the **most heavily weighted** at 21% of the exam. It tests your ability to judge whether Claude's output is correct, complete, and appropriate before using it.

**Key Principle**: Claude's output is a draft, not a finished product.

---

## Question 1: Hallucination Detection
**Scenario**: You ask Claude to summarize a company's 2024 financial results. Claude produces a summary with specific revenue figures and states: "Company XYZ reported record quarterly profits in Q3 2024, increasing by 32% year-over-year."

You haven't provided any source document to Claude. What should you do FIRST?

**A)** Accept the output since Claude sounded confident and fluent  
**B)** Verify the financial figures against an authoritative source (10-K filing, investor relations, etc.)  
**C)** Ask Claude to cite its sources in the next prompt  
**D)** Rewrite the summary yourself since Claude might be hallucinating  

**Correct Answer**: **B**

**Explanation**: Claude can state incorrect information fluently and confidently—that's hallucination. Fluency is NOT accuracy. When Claude provides specific facts (especially numbers) without a source document, you MUST verify against authoritative sources before using them. This is especially critical for financial data where accuracy matters. Options A and C miss the core issue (verification needed now), and D is overreaction—you can verify first.

**Key Takeaway**: "Verify by risk"—the depth of verification should match the stakes. Financial figures = high stakes = thorough verification.

---

## Question 2: Identifying Bias and Completeness
**Scenario**: You ask Claude to summarize "perspectives on remote work policies." Claude produces a detailed summary heavily focused on productivity benefits and cost savings but barely mentions:
- Mental health impacts of remote work
- Social isolation concerns for new employees
- Challenges for collaboration-heavy roles

What's the primary issue with this output?

**A)** The output is factually inaccurate  
**B)** The output is biased toward one perspective and incomplete regarding balanced coverage  
**C)** Claude doesn't understand remote work  
**D)** The output is too long  

**Correct Answer**: **B**

**Explanation**: This output isn't necessarily factually wrong, but it's **biased** (favoring management/productivity perspective) and **incomplete** (missing employee well-being and role-specific concerns). This is a classic evaluation issue: even accurate-sounding output can be one-sided. The fix might be: ask Claude to "include perspectives from employees, managers, new hires, and role-specific contexts" and to "identify at least 3 pros and 3 cons."

**Key Takeaway**: Completeness means covering multiple perspectives and considerations, not just accuracy of stated facts.

---

## Question 3: Fact-Checking Depth Based on Risk
**Scenario**: You're preparing three different outputs using Claude:
1. **Brainstorm ideas** for a marketing campaign
2. **Customer-facing FAQ** about your company's products
3. **Press release** quoting your CEO's new initiative

For each, what level of fact-checking is appropriate?

**A)** All three need identical, thorough verification  
**B)** The brainstorm needs spot-checking; FAQ needs verification; press release needs fact-checked line-by-line  
**C)** Only the press release needs verification  
**D)** Brainstorms don't need verification; FAQ and press release need careful review  

**Correct Answer**: **B**

**Explanation**: Verification depth should match output risk:
- **Brainstorm** (low stakes): Quick skim for obviously wrong ideas
- **Customer FAQ** (medium-high stakes): Verify accuracy of product claims
- **Press release** (highest stakes): Line-by-line fact-check; verify quotes, claims, compliance

This is a core principle of Domain 1.

**Key Takeaway**: "Verify by risk" is the operative principle.

---

## Question 4: Detecting Inconsistencies
**Scenario**: Claude produces a report with these statements:
- "Our customer retention rate has improved steadily for three years"
- "In 2022, retention was 78%; in 2023 it was 76%"
- "We expect retention to reach 85% by 2025"

What's the problem?

**A)** The figures might be wrong (hallucinated)  
**B)** There's an internal inconsistency: retention decreased (78% to 76%), contradicting "improved steadily"  
**C)** The forecast is too optimistic  
**D)** There are too many percentages in the report  

**Correct Answer**: **B**

**Explanation**: The first statement says retention "improved steadily" but the data shows it *declined* from 78% to 76%. This is an **internal inconsistency** that needs to be caught and corrected before using the output. This often happens when Claude generates claims without checking them against provided data.

**Key Takeaway**: Compare Claude's summary claims against specific data points provided. Look for contradictions.

---

## Question 5: When to Require Human Review
**Scenario**: Which of these situations should trigger a requirement for human review BEFORE using Claude's output?

**A)** A brainstorm of team names for an internal project  
**B)** A draft email to a friend asking for advice  
**C)** A technical recommendation for a production system affecting 10,000+ customers  
**D)** A list of dog breeds and their characteristics  

**Correct Answer**: **C**

**Explanation**: High-stakes, high-impact decisions (affecting many users, production systems, customer experience, compliance) should always have human review. Options A, B, and D are lower-stakes outputs where Claude can effectively produce the first draft. For C, a subject-matter expert must review the technical recommendation before implementation.

**Key Takeaway**: Human review is required when stakes are high: production decisions, compliance, customer impact, significant resource allocation.

---

## Question 6: Editing and Adapting Output for Audience
**Scenario**: Claude produces this technical explanation of encryption: "RSA is an asymmetric cryptographic algorithm using public-key infrastructure with modular exponentiation of large prime factors to secure data transmission."

Your audience is **business executives with no technical background** who need to understand why encryption matters for data protection.

What's the FIRST thing you should do with this output?

**A)** Use it as-is; it's technically correct  
**B)** Rewrite it for a business audience: explain what encryption does (protects data), why it matters (security, compliance), not how it works (technical details)  
**C)** Add more technical detail  
**D)** Replace it with a diagram  

**Correct Answer**: **B**

**Explanation**: This output is **technically accurate but inappropriate for the audience**. Executives don't need to understand modular exponentiation; they need to understand "encryption scrambles data so only authorized people can read it." This is an example of needing to adapt Claude's output for the intended audience.

**Better version for business audience**: "Encryption is a security technique that scrambles data into a form only authorized users can decode. It's essential for protecting customer information and meeting compliance requirements like GDPR."

**Key Takeaway**: Output evaluation includes checking appropriateness for audience, not just accuracy of content.

---

## Question 7: Working with Artifacts
**Scenario**: Claude produces an HTML artifact showing a data visualization. When you view it, you notice:
- The chart displays data, but the axis labels are cut off
- Some data points seem misaligned
- The color scheme makes it hard to read

What's the appropriate next step?

**A)** Copy the data and create the visualization yourself in a different tool  
**B)** Accept the artifact as-is since Claude generated it  
**C)** Ask Claude to fix specific issues: "Make axis labels fully visible, verify data alignment, use a more readable color scheme"  
**D)** Reject Claude and use a human data visualization specialist  

**Correct Answer**: **C**

**Explanation**: Artifacts (formatted outputs like code, HTML, documents) often need iteration. The key is to give Claude specific feedback about what needs improvement, not to abandon it. Claude can often fix these issues with iterative feedback.

**Key Takeaway**: Artifacts are starting points. Provide specific feedback for improvement rather than accepting them as-is.

---

## Question 8: Identifying When Output is Not Ready for Use
**Scenario**: You ask Claude to write a legal disclaimer for your website. Claude produces this:

"Users agree to the terms. We are not responsible for damages. By using this site, you accept all conditions. Consult a lawyer for details."

What's the critical issue?

**A)** The writing is too casual  
**B)** It's too short  
**C)** This is a legal document that MUST be reviewed by a qualified attorney before use; Claude-generated legal text without legal review can expose the company to liability  
**D)** The tone doesn't match your brand  

**Correct Answer**: **C**

**Explanation**: Legal documents are HIGH-RISK outputs that must have expert human review. Claude should not be your only source for legal disclaimers, terms of service, or compliance language. This is a clear case of "output is not ready for use and requires specialized human review."

**Key Takeaway**: Some output types (legal, medical, compliance) are too risky to use without expert review, even if they look reasonable.

---

## Question 9: Fact-Checking Process
**Scenario**: Claude provides this claim in a research report: "The Great Barrier Reef has experienced 4 major coral bleaching events since 2000, with the most severe in 2016."

You're preparing this for a client presentation. What's the appropriate verification approach?

**A)** Trust Claude since it sounds authoritative  
**B)** Check this claim against reputable sources (NOAA, scientific publications, government reports)  
**C)** Ask Claude if it's certain about the number  
**D)** Assume it's wrong and don't use it  

**Correct Answer**: **B**

**Explanation**: For factual claims, especially in reports, you should verify against primary sources. NOAA and scientific databases have documented coral bleaching events. This is not about distrusting Claude—it's about due diligence. If the claim is correct, verification confirms it. If incorrect, you catch it.

**Key Takeaway**: Fact-checking is standard practice, not an insult to Claude. It's your responsibility as the person presenting information.

---

## Question 10: Identifying Format Issues
**Scenario**: You ask Claude to create a CSV file for importing into your database. Claude produces:

```
Name | Age | Email
John | 25 | john@example.com
Sarah | 28 | sarah@example.com
```

Your database import tool rejects it. What's the issue?

**A)** The data is wrong  
**B)** The format is wrong—CSV uses commas (,) not pipes (|) as delimiters  
**C)** The names should be capitalized  
**D)** There's no issue; the tool is broken  

**Correct Answer**: **B**

**Explanation**: This is a **format problem**—Claude produced a pipe-delimited file when a comma-delimited file (CSV) was needed. The fix is straightforward: ask Claude to "format this as a proper CSV file with comma delimiters" or accept the output and correct the delimiter.

**Key Takeaway**: Format issues are common Claude problems. The evaluation should catch them before the output is used.

---

## Domain 1 Key Principles Summary

✓ **Claude's output is a draft**, not a finished product  
✓ **Hallucination is real**: Fluency ≠ Accuracy  
✓ **Verify by risk**: Depth of checking should match stakes  
✓ **Watch for inconsistencies**: Compare claims against provided data  
✓ **Check for bias**: Ensure balanced perspective and completeness  
✓ **Consider the audience**: Adapt output format/language as needed  
✓ **Know when human review is required**: Legal, medical, compliance, high-stakes decisions  
✓ **Iterate on artifacts**: Use specific feedback to improve formatted outputs  
✓ **Fact-check claims**: Especially numbers, dates, and quotes  

---

## Practice: Self-Assessment

For each scenario below, identify what evaluation issue should be caught:

1. Claude writes a customer testimonial that sounds compelling but you didn't provide any source
2. Claude produces a data analysis that conflicts with numbers in a spreadsheet you provided
3. Claude writes a technical API documentation for C++ developers, but it's written at an introductory level
4. Claude generates a list of "top 10 AI companies" but includes companies that filed for bankruptcy
5. Claude produces an HTML form with submit button that works on desktop but misaligns on mobile

**Answers:**
1. Hallucination/unverified claims
2. Internal inconsistency
3. Inappropriate for audience
4. Factual inaccuracy
5. Format/compatibility issue

---

**Move to Domain 2 when ready**: Prompting & Task Execution (14%)
