# Domain 1: Output Evaluation & Validation (21% of Exam)

**Practice: 21 questions**

## Question 1: Hallucination Detection

**Format: Select two**

You ask Claude to analyze competitor pricing for five companies. It provides exact prices and source names, but you supplied no documents. Which TWO actions are appropriate before using the analysis?

**A)** Treat agreement across multiple Claude responses as independent confirmation\
**B)** Verify each material price against a current, authoritative source\
**C)** Use the figures if Claude includes dates and plausible citations\
**D)** Record which claims could not be verified and exclude or qualify them\
**E)** Assume the listed sources exist unless a reviewer finds a contradiction

<details>
<summary>Show Answer</summary>

**Correct Answers: B, D**

**Explanation:** Verify specific, decision-relevant prices against authoritative sources and make unsupported claims visible rather than presenting them as facts. Multiple generated answers are not independent evidence.

**Risk Level:** HIGH

**Key Takeaway:** Specific numbers without sources = hallucination risk.

</details>

---

## Question 2: Detecting Output Bias

**Format: Sequence**

Claude assesses whether a company should use AI for hiring. Order these review steps from initial setup to final recommendation:

1. Define evidence-based criteria for benefits, risks, and affected groups.
2. Identify the claims and assumptions in Claude's analysis.
3. Verify material claims using reliable sources and relevant expertise.
4. Compare the depth and evidence for benefits against risks and limitations.
5. Revise the recommendation to address supported findings and gaps.

Which sequence is appropriate?

**A)** 2 → 3 → 1 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 4 → 2 → 5 → 3\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 1 → 5 → 4 → 3

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Set review criteria first, inspect the analysis, verify its claims, assess balance and evidence, then revise the recommendation. Equal paragraph counts are not a substitute for evidence-based evaluation.

**Fix:** Ask for an evidence-based assessment of both benefits and risks, then verify it.

**Key Takeaway:** Watch the ratio—emphasis reveals bias.

</details>

---

## Question 3: Fact-Checking Statistics

**Format: Select two**

Claude reports that "73% of organizations improved productivity by 40%" and cites a paper you have not reviewed. Which TWO checks are important before using the claim?

**A)** Confirm the paper contains the quoted numbers and that Claude interpreted them accurately\
**B)** Check the study population, definitions, and method behind the figures\
**C)** Accept the statistic if the paper's conclusion sounds consistent with it\
**D)** Verify the cited source and inspect the context and calculation for the claim\
**E)** Use the figures if other Claude responses give similar results

<details>
<summary>Show Answer</summary>

**Correct Answers: B, D**

**Explanation:** Trace the claim to its source and check the population, definitions, and calculation. A source containing similar numbers does not prove that the interpretation or context is correct.

**Verification step:** Check the original paper yourself, including the context of any quotation or page reference Claude supplies.

**Key Takeaway:** Always verify statistics.

</details>

---

## Question 4: Identifying Incompleteness

**Format: Sequence**

Claude lists risks for a healthcare AI product. Arrange a review process that addresses potential omissions:

1. Define the product, users, data, and intended use.
2. Identify relevant regulatory and organizational requirements with qualified experts.
3. Map Claude's listed risks against those requirements.
4. Investigate gaps and verify material claims with authoritative sources.
5. Document unresolved issues and escalate before decisions or deployment.

Which sequence is appropriate?

**A)** 3 → 1 → 2 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 2 → 3 → 5 → 1 → 4\
**D)** 1 → 3 → 4 → 2 → 5\
**E)** 3 → 2 → 4 → 5 → 1

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Establish scope, identify applicable requirements, compare the response against them, verify gaps, and escalate unresolved matters. A list that sounds comprehensive is not evidence that it is complete.

**Risk Level:** CRITICAL

**Key Takeaway:** Use domain knowledge to spot gaps.

</details>

---

## Question 5: Consistency Verification

**Format: Select two**

In one document, Claude gives two different context-window figures for the same model and configuration. Which TWO actions are appropriate?

**A)** Keep the larger number as a conservative assumption\
**B)** Check current authoritative documentation for the relevant model and configuration\
**C)** Use whichever figure appears in the conclusion\
**D)** Report both figures without explaining the discrepancy\
**E)** Resolve the contradiction and clarify any version or configuration differences

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Verify the value against current authoritative material, then resolve or explain the inconsistency. Leaving conflicting figures for readers to interpret does not make the information reliable.

**Key Takeaway:** Spot internal contradictions—they signal issues.

</details>

---

## Question 6: Format and Readability

**Format: Sequence**

Claude's long technical specification is difficult to scan. Arrange a safe restructuring process:

1. Identify the intended readers and the decisions they need to make.
2. Define a useful hierarchy of sections, headings, and summaries.
3. Ask Claude to restructure the content without changing technical claims.
4. Compare the revised document with the source for completeness and accuracy.
5. Test readability with representative users and refine.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 3 → 1 → 5 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Design the structure for the audience, make the transformation, verify that meaning and details remain intact, then test readability. Formatting should not silently change technical content.

**Key Takeaway:** Format matters. Unusable outputs need restructuring.

</details>

---

## Question 7: Verification by Risk - Low Stakes

You're using Claude to brainstorm creative ideas for a company outing. Claude suggests renting a yacht from Monaco.

**A)** Verify every suggested venue before deciding whether the ideas are useful\
**B)** Check likely feasibility and budget before sharing a shortlist\
**C)** This is low-risk brainstorming; use your judgment  
**D)** Reject all ideas that do not include current availability and confirmed pricing

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Brainstorm ideas are exploratory; perfect accuracy not required. Your judgment filters to what's feasible/budgeted. Verification depth should match stakes.

**Key Takeaway:** Match verification effort to stakes. Low stakes = quick pass.

</details>

---

## Question 8: Verification by Risk - High Stakes

Claude proposes a legal strategy for a $5M contract dispute. Claude cites: "Smith v. Jones (2019) established NDAs cannot be enforced post-employment."

**A)** Ask Claude to provide more case citations, then rely on the majority view\
**B)** Hire a lawyer to verify case law\
**C)** Check whether the cited case exists, but rely on Claude's interpretation\
**D)** Use the strategy as a starting point if the contract language appears to match

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Legal disputes are MAXIMUM risk. Claude can confidently cite fake cases or misinterpret real ones. For highest stakes, use human experts.

**Rule:** Legal/financial/medical outputs need expert verification.

**Key Takeaway:** Verify by risk. For highest stakes, use experts.

</details>

---

## Question 9: Detecting Outdated Information

Claude describes its "latest features" without citing a current product source. The response could be based on older model knowledge.

**A)** Ask Claude whether its model knowledge includes recent releases\
**B)** Claude's information might be outdated; check documentation\
**C)** Use the response if it is consistent with a feature you remember\
**D)** Discard all of Claude's product information, including stable background details

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Model knowledge has a cutoff. Depending on the product and settings, Claude may also have access to search or connected sources, but recent claims still need verification against current official information.

**Key Takeaway:** Always verify "latest" claims against official sources.

</details>

---

## Question 10: Identifying When to Request Sources

Claude provides 15 specific competitor capability claims, but gives no verifiable sources. What is the best next step?

**A)** Treat detailed claims as likely accurate unless they conflict with known facts\
**B)** Request sources and independently verify the claims before using them\
**C)** Ask Claude to identify which claims it is least certain about and verify only those\
**D)** Use the claims internally but omit the sources from the final report

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Unsourced claims can be correct or incorrect. Ask for supporting sources and check them directly. Search may be available depending on the product and settings, but generated citations still need verification.

**Key Takeaway:** Detail and confidence do not replace source verification.

</details>

---

## Question 11: Detecting Oversimplification

Claude is asked about software engineering productivity factors and answers: "Use better developers and tools. That's it."

**A)** Ask Claude to add examples while keeping the same two-factor conclusion\
**B)** This answer oversimplifies complex dynamics\
**C)** Accept the answer as a concise summary because the question was broad\
**D)** Replace the response with a longer list without checking which factors matter

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Relevant factors can include communication, scope, technical debt, processes, documentation, and organizational support. A two-factor answer misses important context.

**Key Takeaway:** Detailed but oversimplified = still wrong.

</details>

---

## Question 12: Format Consistency Issues

Claude generates a customer FAQ with inconsistent formatting:
- Questions 1-5: Bold headings with detailed answers
- Questions 6-10: Plain text with 1-sentence answers
- Questions 11-15: Italicized headings with medium answers

**A)** Keep the variation because different answer lengths can help different readers\
**B)** This is inconsistent and needs standardization\
**C)** Standardize the headings but leave answer depth inconsistent\
**D)** Rewrite every answer to the same length without checking whether key details are lost

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Professional FAQs need consistent formatting. Inconsistency suggests quality control issues or copy-paste errors. Users expect consistent experience.

**Key Takeaway:** Consistency matters. Flag format inconsistencies before using.

</details>

---

## Question 13: Recognizing Context Limitations

You ask Claude about "our internal product roadmap priorities" without providing context, and no internal connector is enabled. What should you do?

**A)** Ask Claude to infer likely priorities from public product announcements\
**B)** Provide the relevant approved context or use an authorized connector\
**C)** Provide an old roadmap and ask Claude to extrapolate current priorities\
**D)** Use a plausible answer as a placeholder without clearly labeling it as unverified\

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude cannot know the private roadmap unless the information is provided or made available through an authorized integration. Without it, Claude may ask for clarification or produce unsupported assumptions.

**Rule:** Provide the necessary approved context and verify the result.

**Key Takeaway:** Internal context must be provided or explicitly connected.

</details>

---

## Question 14: Evaluating Nuance Levels

Claude is asked: "Should we use AI in our business?" Claude answers: "Yes, definitely. AI will solve all problems."

**A)** Ask Claude to make the recommendation more confident and concise\
**B)** This lacks nuance and is oversimplified\
**C)** Accept the conclusion if it is supported by one successful example\
**D)** Focus on projected benefits and defer costs and risks until implementation

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** "Definitely" and "solve all problems" = oversimplification and bias. Real answer: "It depends on specific use case, risks, costs, alternatives."

**Key Takeaway:** Good analysis includes tradeoffs.

</details>

---

## Question 15: Spot-Checking Statistics

Claude claims: "90% of AI projects fail in the first year." You're using this stat for a presentation.

**A)** Use the statistic if a second AI system produces the same figure\
**B)** Find the original source for the 90% claim\
**C)** Cite Claude as the source and label the figure as an estimate\
**D)** Replace the exact figure with "most projects" without checking the underlying claim

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Specific statistics need source verification. Presenting wrong stats damages credibility. For presentations, cite original sources, not Claude.

**Key Takeaway:** Always source-check statistics before presenting.

</details>

---

## Question 16: Evaluating Expertise Claims

Claude reviews a specialized business forecasting method and provides detailed feedback. The associate is not qualified to validate the underlying methodology.

**A)** Treat the detailed review as reliable if its terminology matches the paper\
**B)** Claude might miss technical nuances a human expert would catch  
**C)** Ask Claude to critique its own review and rely on the revised version\
**D)** Use the feedback for a low-stakes decision without consulting anyone

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can help with understanding and structure, but might miss methodological flaws or domain-specific issues. An appropriate subject-matter expert should review consequential conclusions.

**Key Takeaway:** Recognize Claude's limitations.

</details>

---

## Question 17: Information Freshness Check

Claude's market analysis relies on figures that are several years old for a rapidly changing sector.

**A)** Keep the figures if they are from a reputable source, regardless of age\
**B)** Check whether more recent reliable data is needed for the decision\
**C)** Update only the headline figure and retain the older comparison data\
**D)** Remove all historical data rather than explain its relevance

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Data freshness depends on the decision and the rate of change. Check current reliable sources and explain the date and limitations of the evidence used.

**Key Takeaway:** Check data dates. Fast sectors need fresh information.

</details>

---

## Question 18: Recognizing Assumptions

Claude proposes a customer support solution assuming "all customers have internet and read English." You operate in a multilingual, low-bandwidth region.

**A)** Add a note about translation while retaining the internet-only service design\
**B)** The solution ignores important constraints\
**C)** Pilot the solution in the best-connected, English-speaking customer segment first\
**D)** Assume customers can use a family member's connection or translation

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude made unstated assumptions about connectivity and language. These assumptions are WRONG for your context. Always ask: "What assumptions are you making?"

**Key Takeaway:** Challenge Claude's unstated assumptions.

</details>

---

## Question 19: Comparing Multiple Perspectives

Claude provides one recommendation for handling a customer complaint. You need a decision but only have one perspective.

**A)** Ask Claude to defend its recommendation before considering alternatives\
**B)** Ask Claude for alternative perspectives and tradeoffs  
**C)** Request three alternatives but compare them only on implementation cost\
**D)** Ask a colleague to choose between Claude's recommendation and one opposing view

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** One recommendation = incomplete picture. Different stakeholders see different solutions. Explore alternatives: customer success vs finance vs engineering perspectives.

**Key Takeaway:** Always explore multiple perspectives.

</details>

---

## Question 20: Validation Against Real Experience

Claude provides a process for a specific customer scenario that contradicts your 5 years of real-world experience.

**A)** Reject Claude's process because it conflicts with your past experience\
**B)** Trust your domain experience; verify Claude's approach  
**C)** Follow Claude's process if it is described clearly and consistently\
**D)** Ask Claude to revise the process until it matches your usual practice

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Your experience can reveal a problem, but it is not infallible. Investigate the discrepancy using current evidence and relevant expertise before deciding.

**Key Takeaway:** Your domain experience is valuable for verification.

</details>

---

## Question 21: Final Synthesis - Format vs Content

You receive Claude output that is detailed, well-formatted, comprehensive, well-written, and persuasive—but contains no sources.

**A)** Use it for low-risk decisions because the writing is polished\
**B)** This output looks good but needs verification  
**C)** Verify only the central claim, since the rest is supporting detail\
**D)** Add a generic disclaimer and treat the content as sufficiently checked

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Quality presentation ≠ accuracy. Persuasive writing can hide hallucinations. Lack of sources = red flag. Claude is very good at making false info sound true.

**Golden Rule:** Even great-looking outputs need verification before high-stakes use.

**Key Takeaway:** Don't be fooled by polish. Always verify before acting.

</details>

---
