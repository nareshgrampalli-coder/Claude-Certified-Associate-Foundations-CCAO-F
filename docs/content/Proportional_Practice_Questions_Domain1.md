# Domain 1: Output Evaluation & Validation (21% of Exam)

**Practice: 21 questions**

## Question 1: Hallucination Detection

You ask Claude to analyze competitor pricing for 5 companies. Claude provides specific prices with dates and sources, but you didn't provide any source documents. What should you do?

**A)** Use the figures as preliminary estimates and add a caveat that they may be outdated\
**B)** Verify each price against official sources before using\
**C)** Ask Claude to compare the cited prices across several responses and use the consensus\
**D)** Treat the dates and source names in the response as sufficient evidence

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can confidently generate plausible-sounding numbers that are completely false (hallucination). Specific pricing without source verification is high-risk. For competitive analysis, verify against official sources.

**Risk Level:** HIGH

**Key Takeaway:** Specific numbers without sources = hallucination risk.

</details>

---

## Question 2: Detecting Output Bias

Claude evaluates whether a company should use AI for hiring. Claude provides 8 paragraphs on efficiency gains, 1 paragraph on cost savings, then 1 sentence mentioning potential bias concerns at the end.

**A)** Ask Claude to add an equal number of paragraphs about risks, regardless of their evidence\
**B)** The analysis shows bias toward promoting AI adoption\
**C)** Treat the risk sentence as adequate because it acknowledges a potential downside\
**D)** Remove the risk paragraph and assess the recommendation only on efficiency and cost

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Bias is about emphasis and completeness, not false information. Heavy benefits + minimal risks = biased analysis. Claude training reflects patterns emphasizing tech benefits.

**Fix:** Ask for an evidence-based assessment of both benefits and risks, then verify it.

**Key Takeaway:** Watch the ratio—emphasis reveals bias.

</details>

---

## Question 3: Fact-Checking Statistics

Claude summarizes: "Recent studies show 73% of organizations improved productivity by 40% after AI implementation." You have the paper but haven't read it.

**A)** Check that the paper contains the numbers, but assume Claude interpreted them correctly\
**B)** The statistic might be real but needs source verification\
**C)** Verify the paper's conclusion but not the population or measurement behind the statistic\
**D)** Cite the paper and use the statistic without checking how it was calculated

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can misinterpret, misquote, or hallucinate statistics even from provided sources. Two specific numbers = HIGH verification priority.

**Verification step:** Check the original paper yourself, including the context of any quotation or page reference Claude supplies.

**Key Takeaway:** Always verify statistics.

</details>

---

## Question 4: Identifying Incompleteness

You ask Claude to list all major regulatory risks for a healthcare AI product. Claude provides 5 risks. You know healthcare has FDA, HIPAA, and state regulations.

**A)** Treat five risks as sufficient unless Claude explicitly says it is uncertain\
**B)** Claude might have missed important regulatory domains\
**C)** Verify only the FDA-related risks because federal rules take precedence\
**D)** Ask Claude to rank its five risks and focus review on the highest-ranked one

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** The number of risks alone does not establish completeness. Compare the output with relevant federal and state requirements and involve qualified regulatory experts to identify missing issues.

**Risk Level:** CRITICAL

**Key Takeaway:** Use domain knowledge to spot gaps.

</details>

---

## Question 5: Consistency Verification

In the same document, Claude describes the same model and configuration as having both a 200k-token and a 500k-token context window. No reason for the difference is given.

**A)** Keep the larger number because it is the more conservative planning assumption\
**B)** This is a consistency error that needs resolution\
**C)** Use the number in the conclusion, assuming it reflects the final analysis\
**D)** Report both figures and let readers decide which one applies

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Internal contradictions = quality problem. Claude's training data might be outdated. Contradictions confuse readers and damage credibility.

**Key Takeaway:** Spot internal contradictions—they signal issues.

</details>

---

## Question 6: Format and Readability

Claude generates a 50-page technical specification with no headers, single paragraph format, no visual breaks, dense jargon.

**A)** Ask Claude to add a summary while leaving the dense specification unchanged\
**B)** Format issues affect usability and reader comprehension\
**C)** Preserve the format because technical readers can search the document\
**D)** Convert the entire document to bullets without checking whether relationships remain clear

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Poor format = poor usability. Readers lose information in walls of text. Format affects whether people can USE the output.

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
