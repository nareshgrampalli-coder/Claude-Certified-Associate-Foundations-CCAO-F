# CCAO-F Practice Questions: Proportional Distribution (100 Total Questions)

## Domain Distribution
- Domain 1: 21 questions (21%)
- Domain 2: 16 questions (16%)
- Domain 3: 15 questions (15%)
- Domain 4: 14 questions (14%)
- Domain 5: 12 questions (12%)
- Domain 6: 12 questions (12%)
- Domain 7: 10 questions (10%)

---

# Domain 1: Output Evaluation & Validation (21 Questions - 21%)

## Question 1: Hallucination Detection

You ask Claude to analyze competitor pricing for 5 companies. Claude provides specific prices with dates and sources, but you didn't provide any source documents. What should you do?

**A)** Trust Claude's research and use the numbers immediately  
**B)** Verify each price against official sources before using  
**C)** Use Claude's data only for internal brainstorming  
**D)** Assume Claude has access to real-time pricing data  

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

**A)** The analysis is complete and balanced  
**B)** The analysis shows bias toward promoting AI adoption  
**C)** Claude has no bias  
**D)** This properly represents the AI hiring landscape  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Bias is about emphasis and completeness, not false information. Heavy benefits + minimal risks = biased analysis. Claude training reflects patterns emphasizing tech benefits.

**Fix:** Ask for equal weight to risks AND benefits.

**Key Takeaway:** Watch the ratio—emphasis reveals bias.

</details>

---

## Question 3: Fact-Checking Statistics

Claude summarizes: "Recent studies show 73% of organizations improved productivity by 40% after AI implementation." You have the paper but haven't read it.

**A)** The statistic is reliable because Claude read the paper  
**B)** The statistic might be real but needs source verification  
**C)** Claude never makes mistakes with statistics  
**D)** Trust Claude's summary instead of reading the paper  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can misinterpret, misquote, or hallucinate statistics even from provided sources. Two specific numbers = HIGH verification priority.

**Verification step:** Read the paper yourself or ask Claude for exact quote with page number.

**Key Takeaway:** Always verify statistics.

</details>

---

## Question 4: Identifying Incompleteness

You ask Claude to list all major regulatory risks for a healthcare AI product. Claude provides 5 risks. You know healthcare has FDA, HIPAA, and state regulations.

**A)** Claude's answer is complete  
**B)** Claude might have missed important regulatory domains  
**C)** Regulatory risks are too complex for Claude  
**D)** Immediately file for FDA approval  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 5 risks with 3+ regulatory bodies suggests incomplete coverage. Claude might have missed: data privacy, federal requirements, state laws, international regulations, liability.

**Risk Level:** CRITICAL

**Key Takeaway:** Use domain knowledge to spot gaps.

</details>

---

## Question 5: Consistency Verification

Claude writes in one paragraph "Claude has 200k token context window" and later "Claude can process 500k tokens." Same document.

**A)** Both might be correct at different times  
**B)** This is a consistency error that needs resolution  
**C)** Claude never makes internal contradictions  
**D)** Context windows don't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Internal contradictions = quality problem. Claude's training data might be outdated. Contradictions confuse readers and damage credibility.

**Key Takeaway:** Spot internal contradictions—they signal issues.

</details>

---

## Question 6: Format and Readability

Claude generates a 50-page technical specification with no headers, single paragraph format, no visual breaks, dense jargon.

**A)** Format doesn't matter if content is accurate  
**B)** Format issues affect usability and reader comprehension  
**C)** Claude always formats correctly  
**D)** Long documents should be dense  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Poor format = poor usability. Readers lose information in walls of text. Format affects whether people can USE the output.

**Key Takeaway:** Format matters. Unusable outputs need restructuring.

</details>

---

## Question 7: Verification by Risk - Low Stakes

You're using Claude to brainstorm creative ideas for a company outing. Claude suggests renting a yacht from Monaco.

**A)** You must fact-check that yachts exist in Monaco  
**B)** You need to verify the cost is accurate  
**C)** This is low-risk brainstorming; use your judgment  
**D)** Claude has never suggested impossible things  

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Brainstorm ideas are exploratory; perfect accuracy not required. Your judgment filters to what's feasible/budgeted. Verification depth should match stakes.

**Key Takeaway:** Match verification effort to stakes. Low stakes = quick pass.

</details>

---

## Question 8: Verification by Risk - High Stakes

Claude proposes a legal strategy for a $5M contract dispute. Claude cites: "Smith v. Jones (2019) established NDAs cannot be enforced post-employment."

**A)** Trust Claude's legal analysis  
**B)** Hire a lawyer to verify case law  
**C)** Use Claude's analysis but mention AI was used  
**D)** Assume Claude has current legal knowledge  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Legal disputes are MAXIMUM risk. Claude can confidently cite fake cases or misinterpret real ones. For highest stakes, use human experts.

**Rule:** Legal/financial/medical outputs need expert verification.

**Key Takeaway:** Verify by risk. For highest stakes, use experts.

</details>

---

## Question 9: Detecting Outdated Information

Claude describes "Claude's latest features" but its training data cutoff is April 2024, it's now November 2024, and Claude doesn't mention this limitation.

**A)** Claude's information is current  
**B)** Claude's information might be outdated; check documentation  
**C)** Claude always knows about recent updates  
**D)** You should ignore Claude's response  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude has a training cutoff and can't access real-time info. Recent features (last 6 months) are especially risky. Claude might not know it doesn't have current information.

**Key Takeaway:** Always verify "latest" claims against official sources.

</details>

---

## Question 10: Identifying When to Request Sources

Claude provides 15 specific competitor capability claims without any source materials provided.

**A)** Claude has conducted research independently  
**B)** You should ask Claude to cite sources for each claim  
**C)** The analysis is likely partially or fully hallucinated  
**D)** Trust the analysis because it's detailed  

<details>
<summary>Show Answer</summary>

**Correct Answer: B & C**

**Explanation:** 15 specific claims without sources = hallucination red flag. Claude can't research independently or access internet. Detail and confidence don't mean accuracy.

**Key Takeaway:** Claims without sources = likely hallucinated.

</details>

---

## Question 11: Detecting Oversimplification

Claude is asked about software engineering productivity factors and answers: "Use better developers and tools. That's it."

**A)** This is a complete answer  
**B)** This answer oversimplifies complex dynamics  
**C)** Only developers and tools matter  
**D)** Claude is perfect at nuance  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Actual factors: team communication, project scope clarity, technical debt, processes, documentation, mentorship, burnout, turnover, organizational support. This misses 80% of real issues.

**Key Takeaway:** Detailed but oversimplified = still wrong.

</details>

---

## Question 12: Format Consistency Issues

Claude generates a customer FAQ with inconsistent formatting:
- Questions 1-5: Bold headings with detailed answers
- Questions 6-10: Plain text with 1-sentence answers
- Questions 11-15: Italicized headings with medium answers

**A)** This shows Claude's versatility  
**B)** This is inconsistent and needs standardization  
**C)** Consistency doesn't matter  
**D)** Different questions need different formats  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Professional FAQs need consistent formatting. Inconsistency suggests quality control issues or copy-paste errors. Users expect consistent experience.

**Key Takeaway:** Consistency matters. Flag format inconsistencies before using.

</details>

---

## Question 13: Recognizing Context Limitations

You ask Claude about "our internal product roadmap priorities" without providing context about which company or product.

**A)** Claude will figure it out from context  
**B)** Claude will make up a plausible but false roadmap  
**C)** Claude cannot access internal information  
**D)** Claude has access to all company roadmaps  

<details>
<summary>Show Answer</summary>

**Correct Answer: B & C**

**Explanation:** Claude has NO access to internal systems or private information. Claude will confidently generate fake company info that sounds real.

**Rule:** Provide all context explicitly.

**Key Takeaway:** Claude can't read your mind or access internals.

</details>

---

## Question 14: Evaluating Nuance Levels

Claude is asked: "Should we use AI in our business?" Claude answers: "Yes, definitely. AI will solve all problems."

**A)** This shows confidence in Claude's judgment  
**B)** This lacks nuance and is oversimplified  
**C)** The question deserves a yes/no answer  
**D)** Claude always provides perfect advice  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** "Definitely" and "solve all problems" = oversimplification and bias. Real answer: "It depends on specific use case, risks, costs, alternatives."

**Key Takeaway:** Good analysis includes tradeoffs.

</details>

---

## Question 15: Spot-Checking Statistics

Claude claims: "90% of AI projects fail in the first year." You're using this stat for a presentation.

**A)** Use the stat—it comes from Claude  
**B)** Find the original source for the 90% claim  
**C)** The stat is definitely accurate  
**D)** Don't worry about sources in presentations  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Specific statistics need source verification. Presenting wrong stats damages credibility. For presentations, cite original sources, not Claude.

**Key Takeaway:** Always source-check statistics before presenting.

</details>

---

## Question 16: Evaluating Expertise Claims

Claude reviews a complex machine learning paper and provides detailed technical feedback, but Claude isn't an ML expert system.

**A)** Claude can review any technical paper accurately  
**B)** Claude might miss technical nuances a human expert would catch  
**C)** Claude is better than human experts  
**D)** You should rely entirely on Claude's review  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude can help with understanding and structure, but might miss subtle technical errors, methodology flaws, or domain-specific issues. Claude is a tool, not a replacement for experts.

**Key Takeaway:** Recognize Claude's limitations.

</details>

---

## Question 17: Information Freshness Check

Claude provides market analysis on AI sector growth referencing 2022 data. It's now 2024.

**A)** 2-year-old data is still current  
**B)** This fast-moving segment needs 2024 data  
**C)** Claude's analysis is authoritative  
**D)** Use 2022 data in 2024 presentations  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Fast-moving sectors: data ages quickly. 2022 → 2024 = major changes. Using old data looks unprofessional. Fast sectors need current data (< 1 year).

**Key Takeaway:** Check data dates. Fast sectors need fresh information.

</details>

---

## Question 18: Recognizing Assumptions

Claude proposes a customer support solution assuming "all customers have internet and read English." You operate in a multilingual, low-bandwidth region.

**A)** The solution is universally applicable  
**B)** The solution ignores important constraints  
**C)** Claude considers all geographic contexts  
**D)** Implement without modification  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude made unstated assumptions about connectivity and language. These assumptions are WRONG for your context. Always ask: "What assumptions are you making?"

**Key Takeaway:** Challenge Claude's unstated assumptions.

</details>

---

## Question 19: Comparing Multiple Perspectives

Claude provides one recommendation for handling a customer complaint. You need a decision but only have one perspective.

**A)** The recommendation is correct since Claude made it  
**B)** Ask Claude for alternative perspectives and tradeoffs  
**C)** Take Claude's first recommendation  
**D)** Don't consider alternatives  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** One recommendation = incomplete picture. Different stakeholders see different solutions. Explore alternatives: customer success vs finance vs engineering perspectives.

**Key Takeaway:** Always explore multiple perspectives.

</details>

---

## Question 20: Validation Against Real Experience

Claude provides a process for a specific customer scenario that contradicts your 5 years of real-world experience.

**A)** Claude is more reliable than your experience  
**B)** Trust your domain experience; verify Claude's approach  
**C)** Claude never contradicts real-world practices  
**D)** Ignore your experience  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Your real-world experience = valid ground truth. Claude contradicting this is a red flag. Claude should enhance your expertise, not replace it.

**Key Takeaway:** Your domain experience is valuable for verification.

</details>

---

## Question 21: Final Synthesis - Format vs Content

You receive Claude output that is detailed, well-formatted, comprehensive, well-written, and persuasive—but contains no sources.

**A)** This is high-quality output ready to use  
**B)** This output looks good but needs verification  
**C)** Good formatting means content is accurate  
**D)** Trust the persuasive writing  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Quality presentation ≠ accuracy. Persuasive writing can hide hallucinations. Lack of sources = red flag. Claude is very good at making false info sound true.

**Golden Rule:** Even great-looking outputs need verification before high-stakes use.

**Key Takeaway:** Don't be fooled by polish. Always verify before acting.

</details>

---
