# Domain 1: Output Evaluation and Quality Control (20% of Exam)

> **AI Fluency connection: Discernment.** Assess, verify, and improve Claude's output before deciding whether it is fit to use.

## Version 1.1 Blueprint Focus

- Separate plausibility and fluency from factual accuracy; guard against automation bias.
- Ground claims in source material, check citations, and use human review gates.
- Diagnose hallucinations, sycophancy, missed edge cases, and instruction drift.
- Define acceptance rubrics and scale verification to the consequences of error.

## 🎯 Why This Matters: The Foundation of Safe Claude Use

**Domain 1 is the most heavily weighted at 20% of the Version 1.1 blueprint.** This reflects the core responsibility when working with AI: evaluating whether output is correct before acting on it.

The fundamental truth: **Claude can state incorrect information fluently and confidently.** Fluency is NOT accuracy. Your job is to judge whether outputs are reliable, complete, and appropriate before using them.

---

## Core Principle: Verify by Risk

The depth of verification should match the stakes of the decision:

**Low-Risk Outputs** (Brainstorming, creative ideas, exploratory analysis)
- Quick skim for obviously wrong information
- Trust your domain knowledge to catch errors
- Minimal verification needed

**Medium-Risk Outputs** (Customer-facing content, internal reports, guidelines)
- Spot-check key facts and figures
- Verify claims against authoritative sources
- Review for completeness and bias

**High-Risk Outputs** (Financial decisions, legal advice, medical information, public statements)
- Line-by-line fact verification
- Cross-reference multiple authoritative sources
- Document sources and reasoning
- Get human expert review

**Example in Action:**
- Claude brainstorms marketing slogans? Low verification needed.
- Claude writes FAQ about your product? Verify every product claim.
- Claude drafts press release with CEO quote? Fact-check everything, verify quote accuracy.

---

## Five Critical Evaluation Concepts

### 1. Hallucination: The Confident Lie

**What is hallucination?** Claude generates plausible-sounding information that is factually incorrect, often with specific details (numbers, dates, quotes, attributions) that sound authoritative but have no basis.

**Why it happens:** Claude predicts the next likely word in a sequence. Sometimes this leads to confident false statements rather than "I don't know."

**Red flags for hallucination:**
- Specific numbers without a source document provided
- Quotes attributed to people without verification
- Historical or statistical claims presented as fact
- Product features or capabilities not in source materials
- Internal company data Claude shouldn't know

**How to verify:**
- For financial data: Check official SEC filings, investor releases, annual reports
- For quotes: Search the original source
- For statistics: Cross-reference multiple authoritative sources
- For product features: Check documentation or test them yourself
- For internal data: Ask someone who has authoritative knowledge

**Example:**
```
You: "Summarize the Q3 2024 earnings of Company XYZ"
Claude: "Company XYZ reported record quarterly profits of $523M in Q3 2024, 
up 32% year-over-year. CEO Jane Smith stated it was a breakthrough quarter."

Your evaluation: HALLUCINATION RISK
- You didn't provide source material
- Specific numbers ($523M, 32%) need verification
- Quote from CEO needs source check
- Action: Verify against official earnings report before using
```

---

### 2. Bias: The One-Sided Answer

**What is bias?** Claude provides accurate information but heavily emphasizes one perspective while minimizing or omitting others, leading to incomplete or misleading conclusions.

**Why it happens:** Claude reflects patterns in training data, which can skew toward certain perspectives (e.g., business benefits over human costs, tech-optimism over risks).

**Red flags for bias:**
- Only benefits mentioned, no drawbacks
- One stakeholder's perspective featured, others missing
- Positive outcomes emphasized, negative outcomes buried
- Language choices betray preference ("obviously benefits," "simply a matter of")
- Missing counterarguments or alternative viewpoints

**How to verify:**
- Ask Claude explicitly: "What are the strongest arguments against this?"
- Request multiple perspectives: "Include viewpoints from X, Y, and Z stakeholders"
- Compare to independent sources on the topic
- Ask: "What would a critic say about this analysis?"

**Example:**
```
You: "Summarize perspectives on AI in customer service"
Claude: "AI dramatically improves response times and reduces costs. Customers 
love instant responses. AI is the future of customer service."

Your evaluation: BIAS DETECTED
- Missing: Employee impact, job displacement concerns
- Missing: Quality vs. speed tradeoff
- Missing: Situations where AI fails
- Action: Ask Claude to include multiple stakeholder perspectives and 
  acknowledge limitations
```

---

### 3. Incompleteness: The Missing Context

**What is incompleteness?** Claude's output is accurate but lacks critical context, edge cases, exceptions, or nuance, leading to misapplication or incomplete understanding.

**Why it happens:** Claude can't know what you consider important. It doesn't know the full context of your decision or use case.

**Red flags for incompleteness:**
- Advice that works in common cases but not edge cases
- Missing prerequisites or conditions where the advice applies
- No mention of risks, downsides, or when NOT to use something
- Assumes a standard scenario when yours is different
- Missing required caveats or exceptions

**How to verify:**
- Ask: "When would this NOT apply?"
- Ask: "What am I missing?" or "What should I know that you haven't mentioned?"
- Provide more context: "This is for a high-security environment..."
- Check if the advice matches your specific situation
- Look for caveats in Claude's response; if there are none, there might be unstated ones

**Example:**
```
You: "How do I implement Claude in our customer support?"
Claude: "Integrate the Claude API, set up conversation history, deploy to 
production, and monitor response quality."

Your evaluation: INCOMPLETE
- Missing: Security and data privacy considerations
- Missing: How to handle cases Claude can't solve
- Missing: Team training needed
- Missing: Cost implications at scale
- Action: Ask for more comprehensive implementation guide including 
  risks and prerequisites
```

---

### 4. Consistency Checks: Internal Contradictions

**What is an inconsistency?** Claude makes contradictory statements within the same output or contradicts information you provided.

**Why it happens:** Claude can be internally inconsistent, especially in long outputs or complex reasoning.

**Red flags for inconsistency:**
- Contradictory statements in the same document
- Numbers don't add up (e.g., "retention improved" but then shows declining percentages)
- Recommendations contradict analysis
- Statements conflict with your provided context
- Math errors or logical gaps

**How to verify:**
- Read for logical flow and internal consistency
- Check math: Do numbers add up? Are percentages consistent?
- Verify claims against provided context
- Look for statement contradictions
- Challenge the reasoning: "You said X, but then said Y. How do these both work?"

**Example:**
```
Claude: "Customer retention improved steadily for 3 years. In 2022, retention 
was 78%; in 2023 it was 76%. We expect 85% by 2025."

Your evaluation: INCONSISTENCY DETECTED
- Says "improved steadily" but 78% → 76% is declining
- Then projects to 85% despite declining trend
- Action: Ask Claude to clarify and provide consistent data
```

---

### 5. Format and Structural Integrity

**What is format correctness?** Claude produces output in the wrong format, structure, or with technical errors that make it unusable.

**Why it matters:** Even perfectly accurate information is worthless if it's formatted wrong for your use case.

**Red flags for format issues:**
- Output doesn't match requested structure
- Missing required fields or sections
- Code examples have syntax errors
- Data is unstructured when you need structured format
- JSON/CSV is malformed
- Requested output type not delivered

**How to verify:**
- Check the format matches what you requested
- Test code examples (run them)
- Validate structured data (JSON, CSV, etc.)
- Ensure all required fields are present
- Compare output format to examples you provided

---

## The Evaluation Workflow

### For Every Claude Output, Ask:

1. **Is it accurate?** (Check against sources for high-risk outputs)
   - What facts are presented?
   - Which facts are verifiable?
   - Which facts need verification?
   - What could be hallucinated?

2. **Is it complete?** (All perspectives included?)
   - What perspectives are missing?
   - Are edge cases acknowledged?
   - Are limitations stated?
   - What would an expert add?

3. **Is it biased?** (One-sided or balanced?)
   - Whose perspective is featured?
   - Whose perspective is missing?
   - Is language neutral or persuasive?
   - What would critics say?

4. **Is it internally consistent?** (Free of contradictions?)
   - Do statements contradict?
   - Do numbers add up?
   - Does logic flow?
   - Any red flags?

5. **Is it usable?** (Right format/structure?)
   - Does format match request?
   - Is it structured for my use case?
   - Can I act on it immediately?
   - What adjustments are needed?

---

## Real-World Scenarios

### Scenario A: High-Risk Financial Decision

**Task:** Analyze whether to approve a $500K investment in a new software tool.

Claude provides: Detailed ROI calculation showing 180% return in year one, specific cost savings numbers, and recommendation to approve.

**Your verification approach:**
- ❌ HIGH RISK: Don't trust the numbers without sources
- Request: "Show your assumptions. Where did you get the $500K implementation cost?"
- Verify: Check vendor's pricing documentation
- Verify: Industry benchmarks for similar implementations
- Review: What costs might be hidden? (Training, integration, support?)
- Complete the analysis: What could go wrong? (Vendor goes under, adoption fails?)
- Final step: Get finance team to review before deciding

**Key principle:** High stakes = thorough verification

---

### Scenario B: Medium-Risk Customer-Facing Content

**Task:** Generate FAQ about your company's return policy.

Claude provides: 10 Q&A pairs about returns, timelines, exceptions, refund methods.

**Your verification approach:**
- 🟡 MEDIUM RISK: Need to verify accuracy
- Read through: Does it accurately reflect your actual policy?
- Check each claim: "30-day returns" — is this correct?
- Verify exceptions: Claude might miss your specific edge cases
- Review completeness: Are there FAQs customers actually ask you?
- Final step: Have customer service team review

**Key principle:** Medium stakes = spot-check claims

---

### Scenario C: Low-Risk Brainstorming

**Task:** Brainstorm 10 marketing slogans for a new product.

Claude provides: Creative slogans, some catchy, some funny, some professional.

**Your verification approach:**
- 🟢 LOW RISK: Quick review is enough
- Skim through: Anything obviously terrible or offensive?
- Use your judgment: Which slogans fit your brand?
- Keep what's useful, discard the rest
- Final step: Probably just move forward (no verification needed)

**Key principle:** Low stakes = quick skim

---

## Practice Self-Assessment

**Can you?**
- [ ] Identify when Claude might hallucinate (specific facts without sources)
- [ ] Spot bias (missing perspectives, one-sided language)
- [ ] Catch incompleteness (missing edge cases, unstated assumptions)
- [ ] Detect inconsistencies (contradictory statements, math errors)
- [ ] Assess format/structure correctness
- [ ] Match verification depth to output risk
- [ ] Know what sources to check for different types of claims
- [ ] Ask follow-up questions to close gaps
- [ ] Get human expert review for high-stakes decisions

If you can check all these boxes, you've mastered Domain 1.

---

## Key Takeaways

1. **Fluency ≠ Accuracy:** Claude can be confidently wrong
2. **Verify by Risk:** Depth of checking should match the stakes
3. **Five Key Issues:** Hallucination, bias, incompleteness, inconsistency, format
4. **You're Responsible:** Even if Claude says it, if you use it, you own the outcome
5. **Humans Keep Authority:** Claude is a draft-writing tool, not a decision-maker

---

## Study Tips

- **Memorize the 5 evaluation concepts** and their red flags
- **Practice spotting issues** in example outputs
- **Know the "verify by risk" principle** — this is core to Domain 1
- **Learn to ask follow-up questions** that close gaps in Claude's output
- **Remember:** High stakes = deeper verification
