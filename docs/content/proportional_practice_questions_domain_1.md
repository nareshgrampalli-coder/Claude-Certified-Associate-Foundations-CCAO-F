# Domain 1: Output Evaluation and Quality Control (20% of Exam)

**Practice: 21 questions**

**AI Fluency connection:** Discernment: evaluate, challenge, and refine Claude output before relying on it.

---

## Question 1: Hallucination Detection

**Format: Select two**

You ask Claude to analyze competitor pricing for five companies. It provides exact prices and source names, but you supplied no documents. Which TWO actions demonstrate Discernment before using the analysis?

**A)** Compare separate Claude responses and treat agreement as corroboration without checking the underlying sources\
**B)** Verify each material price against a current, authoritative source\
**C)** Accept a price when one cited source reports a similar figure, without checking its date or company\
**D)** Record which claims could not be verified and exclude or qualify them\
**E)** Use Claude's confidence ranking to prioritize claims for verification and leave the rest unchecked

<details>
<summary>Show Answer</summary>

**Correct Answers: B, D**

**Explanation:** Discernment means evaluating the evidence, not the fluency of the response. Verify specific, decision-relevant prices against authoritative sources and make unsupported claims visible rather than presenting them as facts. Multiple generated answers are not independent evidence.

**Risk Level:** HIGH

**Key Takeaway:** Specific numbers without sources = hallucination risk.

</details>

---

## Question 2: Fact-Checking Statistics

**Format: Select three**

Claude reports that "73% of organizations improved productivity by 40%" and cites a paper you have not reviewed. Which THREE checks are important before using the claim?

**A)** Confirm the paper contains the quoted numbers and that Claude interpreted them accurately\
**B)** Check the study population, definitions, and method behind the figures\
**C)** Check the paper's abstract and use the statistic if its conclusion is consistent, without examining the method\
**D)** Verify the cited source and inspect the context and calculation for the claim\
**E)** Confirm the paper is reputable, then use the figures as quoted without checking their context

<details>
<summary>Show Answer</summary>

**Correct Answers: A, B, D**

**Explanation:** Trace the claim to its source and check the population, definitions, and calculation. A source containing similar numbers does not prove that the interpretation or context is correct.

**Verification step:** Check the original paper yourself, including the context of any quotation or page reference Claude supplies.

**Key Takeaway:** Always verify statistics.

</details>

---

## Question 3: Identifying Incompleteness

**Format: Sequence**

Claude lists risks for a healthcare AI product. Arrange a review process that addresses potential omissions:

1. Document unresolved issues and escalate before decisions or deployment.
2. Define the product, users, data, and intended use.
3. Map Claude's listed risks against those requirements.
4. Identify relevant regulatory and organizational requirements with qualified experts.
5. Investigate gaps and verify material claims with authoritative sources.

Which sequence is appropriate?

**A)** 2 → 4 → 3 → 5 → 1\
**B)** 2 → 3 → 4 → 5 → 1\
**C)** 2 → 3 → 5 → 4 → 1\
**D)** 3 → 4 → 5 → 2 → 1\
**E)** 2 → 4 → 3 → 1 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Establish scope, identify applicable requirements, compare the response against them, verify gaps, and escalate unresolved matters. A list that sounds comprehensive is not evidence that it is complete.

**Risk Level:** CRITICAL

**Key Takeaway:** Use domain knowledge to spot gaps.

</details>

---

## Question 4: Consistency Verification

**Format: Select two**

In one document, Claude gives two different context-window figures for the same model and configuration. Which TWO actions are appropriate?

**A)** Use the larger figure as a planning estimate while leaving the discrepancy unresolved\
**B)** Check current authoritative documentation for the relevant model and configuration\
**C)** Prefer the figure stated in the conclusion, since it is likely the final value\
**D)** Report both figures with their locations and leave readers to decide which applies\
**E)** Resolve the contradiction and clarify any version or configuration differences

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Verify the value against current authoritative material, then resolve or explain the inconsistency. Leaving conflicting figures for readers to interpret does not make the information reliable.

**Key Takeaway:** Spot internal contradictions—they signal issues.

</details>

---

## Question 5: Format and Readability

**Format: Sequence**

Claude's long technical specification is difficult to scan. Arrange a safe restructuring process:

1. Ask Claude to restructure the content without changing technical claims.
2. Define a useful hierarchy of sections, headings, and summaries.
3. Compare the revised document with the source for completeness and accuracy.
4. Identify the intended readers and the decisions they need to make.
5. Test readability with representative users and refine.

Which sequence is appropriate?

**A)** 4 → 2 → 3 → 1 → 5\
**B)** 4 → 2 → 1 → 3 → 5\
**C)** 4 → 1 → 5 → 2 → 3\
**D)** 4 → 2 → 1 → 5 → 3\
**E)** 2 → 4 → 3 → 1 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Design the structure for the audience, make the transformation, verify that meaning and details remain intact, then test readability. Formatting should not silently change technical content.

**Key Takeaway:** Format matters. Unusable outputs need restructuring.

</details>

---

## Question 6: Verification by Risk - Low Stakes

You're using Claude to brainstorm creative ideas for a company outing. Claude suggests renting a yacht from Monaco.

**A)** This is low-risk brainstorming; use your judgment\
**B)** Verify venue availability and pricing before deciding whether brainstorming ideas are useful\
**C)** Exclude ideas that lack confirmed availability and pricing, even at the brainstorming stage\
**D)** Shortlist venues by budget and location, then assume they are available without checking

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Brainstorm ideas are exploratory; perfect accuracy not required. Your judgment filters to what's feasible/budgeted. Verification depth should match stakes.

**Key Takeaway:** Match verification effort to stakes. Low stakes = quick pass.

</details>

---

## Question 7: Verification by Risk - High Stakes

Claude proposes a legal strategy for a $5M contract dispute. Claude cites: "Smith v. Jones (2019) established NDAs cannot be enforced post-employment."

**A)** Ask another AI system to check Claude's citations, then use the strategy if both agree\
**B)** Hire a lawyer to verify case law\
**C)** Confirm that the case exists and appears relevant, then rely on Claude's interpretation\
**D)** Use the strategy to frame negotiation positions and seek counsel if negotiations stall

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Legal disputes are MAXIMUM risk. Claude can confidently cite fake cases or misinterpret real ones. For highest stakes, use human experts.

**Rule:** Legal/financial/medical outputs need expert verification.

**Key Takeaway:** Verify by risk. For highest stakes, use experts.

</details>

---

## Question 8: Detecting Outdated Information

Claude describes its "latest features" without citing a current product source. The response could be based on older model knowledge.

**A)** Compare the claim with product information saved from last year and assume it is current if unchanged there\
**B)** Check a recent third-party feature roundup without confirming the claim in official documentation\
**C)** Claude's information might be outdated; check documentation\
**D)** Ask Claude how current its information is and use that answer to decide whether to search

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Model knowledge has a cutoff. Depending on the product and settings, Claude may also have access to search or connected sources, but recent claims still need verification against current official information.

**Key Takeaway:** Always verify "latest" claims against official sources.

</details>

---

## Question 9: Identifying When to Request Sources

Claude provides 15 specific competitor capability claims, but gives no verifiable sources. What is the best next step?

**A)** Use Claude's confidence flags to prioritize verification and defer checks on the remaining claims\
**B)** Treat claims as an internal baseline and request sources during final report review\
**C)** Check one representative claim and infer that the remaining detailed claims are similarly reliable\
**D)** Request sources and independently verify the claims before using them

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** Unsourced claims can be correct or incorrect. Ask for supporting sources and check them directly. Search may be available depending on the product and settings, but generated citations still need verification.

**Key Takeaway:** Detail and confidence do not replace source verification.

</details>

---

## Question 10: Detecting Oversimplification

Claude is asked about software engineering productivity factors and answers: "Use better developers and tools. That's it."

**A)** This answer oversimplifies complex dynamics\
**B)** Add several plausible factors to the list without checking which ones affect the question\
**C)** Ask Claude to add examples while keeping the same two-factor conclusion\
**D)** Accept the answer as a concise summary because the question was broad

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Relevant factors can include communication, scope, technical debt, processes, documentation, and organizational support. A two-factor answer misses important context.

**Key Takeaway:** Detailed but oversimplified = still wrong.

</details>

---

## Question 11: Format Consistency Issues

Claude generates a customer FAQ with inconsistent formatting:
- Questions 1-5: Bold headings with detailed answers
- Questions 6-10: Plain text with 1-sentence answers
- Questions 11-15: Italicized headings with medium answers

**A)** Standardize headings and treat the differences in answer depth as an editorial choice\
**B)** This is inconsistent and needs standardization\
**C)** Trim longer answers to match the shortest ones without checking whether key guidance is lost\
**D)** Keep the variation because different answer lengths can help different readers

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Professional FAQs need consistent formatting. Inconsistency suggests quality control issues or copy-paste errors. Users expect consistent experience.

**Key Takeaway:** Consistency matters. Flag format inconsistencies before using.

</details>

---

## Question 12: Recognizing Context Limitations

You ask Claude about "our internal product roadmap priorities" without providing context, and no internal connector is enabled. What should you do?

**A)** Treat the last approved roadmap as current until someone confirms that priorities have changed\
**B)** Use public launches to infer internal priority order without checking with the roadmap owner\
**C)** Provide the relevant approved context or use an authorized connector\
**D)** Ask a colleague to infer internal priorities from public product announcements

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Claude cannot know the private roadmap unless the information is provided or made available through an authorized integration. Without it, Claude may ask for clarification or produce unsupported assumptions.

**Rule:** Provide the necessary approved context and verify the result.

**Key Takeaway:** Internal context must be provided or explicitly connected.

</details>

---

## Question 13: Evaluating Nuance Levels

Claude is asked: "Should we use AI in our business?" Claude answers: "Yes, definitely. AI will solve all problems."

**A)** Recommend adoption if one successful example resembles the business, then evaluate broader fit during rollout\
**B)** Ask Claude for a concise recommendation after listing benefits, leaving costs and risks for a later review\
**C)** Compare projected benefits with implementation costs while deferring operational and fairness risks\
**D)** This lacks nuance and is oversimplified

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** "Definitely" and "solve all problems" = oversimplification and bias. Real answer: "It depends on specific use case, risks, costs, alternatives."

**Key Takeaway:** Good analysis includes tradeoffs.

</details>

---

## Question 14: Spot-Checking Statistics

Claude claims: "90% of AI projects fail in the first year." You're using this stat for a presentation.

**A)** Find the original source for the 90% claim\
**B)** Use a secondary article repeating the figure without tracing it to the original study\
**C)** Cite the report where you encountered the figure and label it an industry estimate\
**D)** Replace the percentage with "most projects" based on Claude's summary

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Specific statistics need source verification. Presenting wrong stats damages credibility. For presentations, cite original sources, not Claude.

**Key Takeaway:** Always source-check statistics before presenting.

</details>

---

## Question 15: Evaluating Expertise Claims

Claude reviews a specialized business forecasting method and provides detailed feedback. The associate is not qualified to validate the underlying methodology.

**A)** Ask a second AI system to critique the review and rely on points where the systems agree\
**B)** Claude might miss technical nuances a human expert would catch\
**C)** Apply feedback that aligns with familiar practice and set aside the rest without expert review\
**D)** Check that the terminology appears in the paper and treat the methodological assessment as reliable

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can help with understanding and structure, but might miss methodological flaws or domain-specific issues. An appropriate subject-matter expert should review consequential conclusions.

**Key Takeaway:** Recognize Claude's limitations.

</details>

---

## Question 16: Information Freshness Check

Claude's market analysis relies on figures that are several years old for a rapidly changing sector.

**A)** Retain a reputable historical benchmark as current if recent years showed a similar trend\
**B)** Replace the old figures with the latest available point without checking whether the data are comparable\
**C)** Check whether more recent reliable data is needed for the decision\
**D)** Update the headline figure but retain older comparisons without dates or explanation

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Data freshness depends on the decision and the rate of change. Check current reliable sources and explain the date and limitations of the evidence used.

**Key Takeaway:** Check data dates. Fast sectors need fresh information.

</details>

---

## Question 17: Recognizing Assumptions

Claude proposes a customer support solution assuming "all customers have internet and read English." You operate in a multilingual, low-bandwidth region.

**A)** Pilot the online English service with the best-connected segment and treat the results as representative\
**B)** Offer translated instructions while assuming customers can reliably access the online service\
**C)** Add language support but expect low-bandwidth customers to access the same online service\
**D)** The solution ignores important constraints

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** Claude made unstated assumptions about connectivity and language. These assumptions are WRONG for your context. Always ask: "What assumptions are you making?"

**Key Takeaway:** Challenge Claude's unstated assumptions.

</details>

---

## Question 18: Comparing Multiple Perspectives

Claude provides one recommendation for handling a customer complaint. You need a decision but only have one perspective.

**A)** Ask Claude for alternative perspectives and tradeoffs\
**B)** Ask a colleague to choose between the recommendation and one opposing view without gathering other stakeholder needs\
**C)** Request evidence for the recommendation first, then defer exploring alternatives\
**D)** Request three alternatives and focus the comparison on implementation cost, leaving customer impact for later

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** One recommendation = incomplete picture. Different stakeholders see different solutions. Explore alternatives: customer success vs finance vs engineering perspectives.

**Key Takeaway:** Always explore multiple perspectives.

</details>

---

## Question 19: Validation Against Real Experience

Claude provides a process for a specific customer scenario that contradicts your 5 years of real-world experience.

**A)** Ask Claude to revise the process toward your usual practice and adopt it if the wording is clear\
**B)** Trust your domain experience; verify Claude's approach\
**C)** Check that Claude's process is internally consistent, then use it despite the discrepancy\
**D)** Set aside Claude's process based on past experience without investigating the conflicting evidence

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Your experience can reveal a problem, but it is not infallible. Investigate the discrepancy using current evidence and relevant expertise before deciding.

**Key Takeaway:** Your domain experience is valuable for verification.

</details>

---

## Question 20: Final Synthesis - Format vs Content

You receive Claude output that is detailed, well-formatted, comprehensive, well-written, and persuasive—but contains no sources.

**A)** Verify the central claim and assume supporting details follow from it\
**B)** Use it for an internal recommendation because it will not be published externally\
**C)** This output looks good but needs verification\
**D)** Add a generic disclaimer and treat the content as sufficiently checked

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Quality presentation ≠ accuracy. Persuasive writing can hide hallucinations. Lack of sources = red flag. Claude is very good at making false info sound true.

**Golden Rule:** Even great-looking outputs need verification before high-stakes use.

**Key Takeaway:** Don't be fooled by polish. Always verify before acting.

</details>

---

## Question 21: Matching Evaluation Failures

**Format: Matching**

A reviewer finds four problems in Claude's customer briefing. Match each finding to its failure mode.

1. The source does not support a quoted statistic.
2. The response agrees with an incorrect premise despite contrary evidence.
3. An explicitly requested exception is missing.
4. The response uses an unauthorized confidential record.

**A)** Sycophancy\
**B)** Unsupported claim\
**C)** Data governance violation\
**D)** Incomplete output

<details>
<summary>Show Answer</summary>

**Correct Matches: 1-B, 2-A, 3-D, 4-C**

**Explanation:** Separate evidence failures, agreement with a false premise, omissions, and unauthorized data use so that each receives the appropriate correction and escalation.

</details>
