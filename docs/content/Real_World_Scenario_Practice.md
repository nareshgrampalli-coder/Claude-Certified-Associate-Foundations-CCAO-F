# CCAO-F Real-World Scenario Practice

**Goal**: Practice thinking like the exam requires—practical, professional judgment in realistic situations.

---

## Scenario Set 1: Evaluating Claude Output (Domain 1)

### Scenario 1A: Customer Testimonial
**Situation**: You're building a case study for your website. Claude generates this customer testimonial:

> "Using your platform transformed our operations. We saw a 300% increase in productivity within 3 months. The ROI was incredible—we paid back the investment in 2 weeks. Every company should use this product."

You didn't provide any customer quotes, data, or case study material to Claude. You need this testimonial on your website by tomorrow.

**Questions to Consider**:
1. What evaluation issue should you identify?
2. Can you use this testimonial as-is?
3. What's your first step?
4. How critical is verification for this use case?

**Answer & Explanation**:
- **Issue**: This is a **hallucination**—Claude generated specific numbers and quotes without source material
- **Can you use it?**: NO—the specific figures (300%, 2 weeks) could be false
- **First step**: Verify these claims with actual customers OR ask Claude to generate general sentiment (without specific numbers) that you can verify
- **Criticality**: HIGH—customer testimonials are marketing content; false claims damage credibility and could be fraud

**Better Approach**:
- Ask: "Can you help me structure a customer case study? Here's the actual customer's email saying... [real quote]. Based on ONLY what they said, write a testimonial."
- Verify numbers against actual data before publication
- Get customer approval before publishing

---

### Scenario 1B: Product Comparison
**Situation**: You ask Claude: "Compare Salesforce vs. HubSpot. Which is better?"

Claude produces a detailed comparison favoring HubSpot, saying Salesforce is "overpriced, inflexible, and declining in market share." You're a mid-market company considering both.

**Questions**:
1. Is the information accurate?
2. What bias might this output have?
3. How should you verify this?
4. How should you use this output for decision-making?

**Answer & Explanation**:
- **Accuracy**: Mixed—may contain some facts but assertions are strong
- **Bias**: VERY BIASED—this sounds like it favors HubSpot. Claude might have learned training data favoring one or the other
- **Verification**: Check market research, Gartner reports, talk to current users, verify specific claims
- **Use**: This is a starting point for discussion, NOT a final recommendation

**Better Approach**:
- Ask Claude: "Compare Salesforce vs. HubSpot objectively. For each, list 3 strengths and 3 weaknesses. Don't favor one over the other. Here's what matters to us [your priorities]. Based on that, what questions should we ask vendors?"
- Then verify claims independently
- Talk to real users (reference customers)
- Request demos and trials

---

### Scenario 1C: Financial Analysis
**Situation**: Claude produces this analysis:

> "Company ABC's stock price is likely to increase 25% this quarter based on their Q2 earnings trend. I recommend buying their stock."

Your aunt asks for your investment advice based on this analysis. You have $50,000 to invest.

**Questions**:
1. What's the fundamental problem with using this output?
2. What evaluation issues exist?
3. Can Claude make investment recommendations?
4. What should you do?

**Answer & Explanation**:
- **Fundamental Problem**: This is financial advice. Claude shouldn't be your only source for investment decisions—this is high-stakes with real money
- **Issues**: 
  - No citations for where the 25% projection comes from
  - Claude can't predict stock prices reliably
  - This could be harmful advice
- **Can Claude make recommendations?**: Claude can analyze financial data, but final investment decisions need professional financial advisor review
- **What to do**: 
  - Tell your aunt: "Claude generated this, but I need to verify with an actual financial advisor first"
  - Consult a financial advisor (fiduciary responsibility)
  - Use Claude for data analysis (earnings trends), not for final recommendations

**Key Takeaway**: Financial, medical, and legal outputs require expert human review.

---

## Scenario Set 2: Prompting & Workflow (Domains 2 & 4)

### Scenario 2A: Weak Prompt → Poor Output
**Situation**: You ask Claude: "Write a sales email."

Claude produces a generic email that's okay but doesn't match your company's voice or the specific deal. You need better results.

**What to do**:
1. How should you iterate?
2. What context is missing from your original prompt?
3. Write a better prompt

**Answer**:

**What's missing from original prompt**:
- Who is the audience? (Decision-maker, end user, champion?)
- What's the goal? (Schedule demo, get budget approval, build interest?)
- What's your company voice? (Formal, casual, technical, friendly?)
- What's your value proposition for THIS customer?
- What's the specific deal/product?

**Better prompt**:
```
Write a sales email to [Name], Director of Operations at ABC Corp.
Goal: Get him to schedule a 20-minute demo.

About the prospect: 
- Currently using [competitor], frustrated with [pain point]
- Responsible for efficiency initiatives
- Prefers direct, ROI-focused communication
- No patience for fluff

About our product:
- Reduces data entry time by 60%
- Integrates with their current system
- ROI typically 6-month payback

About our company voice:
- Professional but approachable
- Focus on results, not features
- Real examples preferred over claims
- Here's an email we sent that worked: [example]

Write an email that acknowledges their challenge, positions our solution, 
and includes a specific call-to-action to schedule a 15-min call.
Keep it under 150 words.
```

**Lesson**: Specific context → better output. Show examples when possible.

---

### Scenario 2B: Workflow Design
**Situation**: You need to build a process for approving customer refunds over $500. Currently your team manually:
1. Reviews customer's purchase history
2. Checks if they're within 30-day refund window
3. Verifies reason for refund
4. Decides approve/deny
5. Processes refund

Where should Claude fit in?

**Questions**:
1. Can Claude make the approval decision?
2. What can Claude automate?
3. Where do humans stay in control?

**Answer & Workflow Design**:

```
Step 1: CLAUDE AUTOMATES
- Pull customer info and purchase history
- Check if within 30-day window
- Identify key facts (reason, customer lifetime value, etc.)
- Generate analysis: "Customer has been with us 3 years, 
  LTV $5000, within window, reason: didn't meet expectations."

Step 2: HUMAN DECIDES
- Read Claude's analysis
- Review customer communication
- Make approval/denial decision
- Take responsibility for decision

Step 3: CLAUDE AUTOMATES
- Send approval/denial email
- Process refund if approved
- Update records

Result: Faster process, human keeps authority, reduced error
```

**Key Points**:
- Claude handles analysis and routine tasks
- Humans make financial decisions and take responsibility
- Each step builds on the previous

---

## Scenario Set 3: Product & Model Selection (Domain 3)

### Scenario 3A: Which Product?
**Situation**: Your marketing team needs Claude to:
- Review all blog posts against brand guidelines
- Remember brand voice across sessions
- Not re-upload guidelines each time
- Work as a team collaboration tool

Which Claude product is best?

**A) Claude.ai**  
**B) Claude Projects**  
**C) Claude API**  
**D) Artifacts**

**Answer: B (Claude Projects)**

**Why**:
- **Persistent context**: Upload guidelines once, they stay available
- **Team collaboration**: All team members use same Project with consistent instructions
- **System instructions**: Define brand voice once
- **Knowledge sources**: Upload brand guidelines as reference docs
- **Efficiency**: Users don't re-upload files each time

**Alternative**: Claude API if they're building their own app, but Projects is easier for team use.

---

### Scenario 3B: Model Selection
**Situation**: You need Claude to:
1. Analyze 100 customer support emails (find patterns)
2. Create a summary of key issues
3. Recommend 5 process improvements

This is a one-time project. Budget is tight. Speed matters but accuracy matters more.

Which model?

**A) Opus (most capable but slow/expensive)**  
**B) Sonnet (balanced)**  
**C) Haiku (fastest/cheapest)**  
**D) Doesn't matter**

**Answer: B (Sonnet)**

**Reasoning**:
- **Complexity**: Medium (pattern detection from 100 emails)
- **Accuracy needed**: High (recommendations must be sound)
- **Budget**: Tight
- **Speed**: Important but not critical (one-time task)
- **Sonnet**: Best balance for this scenario

If this were recurring daily analysis, might use Haiku for cost savings. If this required perfect quality, Opus. But for one-time, medium-complexity task: Sonnet wins.

---

## Scenario Set 4: Governance & Risk (Domain 6)

### Scenario 4A: Data Confidentiality
**Situation**: Your company handles healthcare data covered by HIPAA. A doctor on your team asks:

> "Can I paste a patient's medical records into Claude.ai to get a summary?"

What should you say?

**A) Yes, Claude is secure**  
**B) No, never**  
**C) Only if you anonymize it completely**  
**D) Not in Claude.ai; discuss with legal team about API option**

**Answer: D**

**Explanation**:
- Claude.ai (the web interface) is not suitable for HIPAA data
- Even anonymized, healthcare data needs careful handling
- Options to explore with legal:
  - Claude API with business associate agreement (BAA)
  - Private deployment
  - Self-hosted option
  - Different tool designed for healthcare

---

### Scenario 4B: Use Case Appropriateness
**Situation**: HR asks if they can use Claude to screen resumes and decide who to interview.

Should Claude screen resumes?

**A) Yes, it's efficient**  
**B) Yes, with human review of recommendations**  
**C) No, never use Claude for hiring**  
**D) Yes, but only if candidates consent**

**Answer: B (Yes, with human review)**

**Why**:
- Claude can help: Summarize qualifications, flag key requirements match, identify gaps
- Claude shouldn't: Make final hiring decision alone (bias risk, accountability, legal exposure)
- **Appropriate use**: Claude screens and summarizes → Human recruiters review → Human decision-makers decide

---

## Scenario Set 5: Troubleshooting (Domain 7)

### Scenario 5A: Identifying Failure Type
**Situation**: You ask Claude: "Provide a step-by-step guide for starting a lawn care business."

Claude provides excellent, detailed steps. Everything is well-explained and clear. BUT—you asked for a guide to starting a software consulting business, not lawn care.

What type of failure is this?

**A) Hallucination**  
**B) Wrong scope/misunderstood the task**  
**C) Lost context**  
**D) Wrong format**

**Answer: B (Wrong scope)**

**Why**: Claude understood it got a request but got the topic wrong. The fix is to clarify: "I asked about SOFTWARE CONSULTING, not lawn care. Please provide a step-by-step guide specifically for starting a software consulting business in [location]."

---

### Scenario 5B: Diagnosis Before Reprompting
**Situation**: Claude produces code with a bug. Before you ask for a fix, what should you do?

**A) Ask: "Fix the bug"**  
**B) Ask: "Make the code work"**  
**C) Run the code, see the error, then ask specifically: "Line 23 has a syntax error on the loop condition. Fix it to check while count < total."**  
**D) Rewrite the code yourself**

**Answer: C**

**Why**: **Diagnosis before reprompting**. If you say "fix the bug," Claude might not identify the same issue you found. If you describe the specific problem (line, nature of error), Claude can fix it accurately.

---

## Practice: Self-Scenario Questions

For each scenario, identify what domain(s) it tests and what the right approach is.

### Scenario A: Managing a Project
**Situation**: Your marketing team uses Claude to review ad copy, but they report inconsistency. Sometimes Claude gives feedback matching your brand, sometimes not. They're re-uploading brand guidelines each session.

**What domain(s)**: 
- Configuration & Knowledge Management (how to set up Project)
- Product Selection (Claude.ai vs. Projects)

**What's wrong**: They're using Claude.ai (stateless), need Projects (persistent context)

**Fix**: Create a Project with brand guidelines as knowledge source, system instructions for brand voice, so it's consistent across sessions.

---

### Scenario B: Risk Decision
**Situation**: Legal asks: "Can we use Claude to review contracts before our lawyers review them?"

**What domain**: Governance & Responsible Use

**What's right**: "Yes, as a first-pass analysis tool. Claude can flag potential issues, summarize key terms, etc. But all contracts must have legal review before execution. Claude is a helper, not a replacement for legal review."

**What's wrong**: "No, never use Claude for legal work" (too restrictive) or "Yes, skip the legal review" (too risky)

---

### Scenario C: Output Quality
**Situation**: Claude summarized a competitor analysis and stated: "Competitor X has 45% market share and is growing at 20% annually."

You didn't provide any source data. What do you do?

**What domain**: Output Evaluation

**What's right**: Verify these specific figures against market research, analyst reports, or competitive data before using them

**What's wrong**: Trust them without verification

---

## Final Scenario: The Complete Workflow

**You're a consultant asked to**: "Help our client decide whether to migrate from their current CRM to Salesforce. They're a mid-market company, 150 employees, using a legacy system."

How would you structure this using Claude appropriately?

**Answer Structure**:

**Phase 1 - Research (Claude) **
- Ask Claude: "What are the key factors in evaluating CRM migrations?"
- Claude: Generates checklist (cost, integration, learning curve, features, support, etc.)

**Phase 2 - Analysis (Claude + Client)**
- For each factor, gather real data: What does it cost? How hard is integration?
- Ask Claude: "Here's what we learned about their current system and needs. Here's how Salesforce compares. What are the risks?"

**Phase 3 - Synthesis (Claude)**
- Ask Claude: "Create a decision framework with pros/cons and recommendation"

**Phase 4 - Human Decision (CLIENT)**
- Present Claude's analysis
- Client reviews, discusses, decides
- Client takes responsibility for decision

**Phase 5 - Implementation (Claude + Team)**
- Claude helps with implementation planning, training materials, etc.

**Key Pattern**: Claude informs, humans decide. Perfect workflow.

---

## Practice Scoring

For each scenario set, rate your confidence:

- Scenario Set 1 (Output Evaluation): ___/5
- Scenario Set 2 (Prompting & Workflow): ___/5
- Scenario Set 3 (Product Selection): ___/5
- Scenario Set 4 (Governance & Risk): ___/5
- Scenario Set 5 (Troubleshooting): ___/5

**Goal**: 4-5 on all sets before exam day

---

**Next Step**: Review the domains you're weakest in, then take a full-length practice exam.

Good luck! 🚀
