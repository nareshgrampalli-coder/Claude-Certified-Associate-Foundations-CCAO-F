# CCAO-F Practice Questions - Domains 2-7

## Domain 2: Prompting & Task Execution (14%)

### Question 1: Prompt Structure
**Scenario**: You're trying to get Claude to write a summary. Your first attempt:
"Summarize this for me."

Claude produces a vague, generic summary. What's the most likely issue?

**A)** Claude can't summarize  
**B)** You didn't provide the text to summarize  
**C)** Your prompt lacks clarity on what, how, and for whom  
**D)** Claude needs more examples  

**Correct Answer**: **C**

**Explanation**: The prompt is missing essential context: What specifically should be summarized? What format? Who is the audience? What length? Better: "Summarize the attached quarterly earnings report in 3-5 bullet points, highlighting revenue, profit margins, and outlook for executives who don't need technical details."

**Key Takeaway**: Clear prompts include: task, audience, format, length, constraints.

---

### Question 2: Giving Context
**Scenario**: You ask Claude: "Should we hire this person?"

What information is missing that Claude needs to give good advice?

**A)** Claude can't make hiring decisions  
**B)** You need to provide: the job requirements, the candidate's background/skills, company culture priorities, interview performance, any red flags  
**C)** Claude should ask you questions first  
**D)** You should hire a recruiter instead  

**Correct Answer**: **B**

**Explanation**: This is a vague prompt. Claude needs context to provide value: job description, candidate credentials, what matters most to your company, specific concerns. Good version: "Here's the job description for Senior Engineer [desc]. Here's the candidate's resume [resume]. What are the gaps? How critical are they? What questions should we ask in the next interview?"

**Key Takeaway**: Background and source material matter more than clever wording.

---

### Question 3: Show, Don't Tell
**Scenario**: You ask Claude: "Write a professional but friendly email to a client."

The output is good but not quite the tone you want. What's the most effective correction?

**A)** "Make it more professional"  
**B)** "Make it sound friendlier"  
**C)** Show Claude 1-2 examples of emails you DO want: "Here's an email we sent that hit the right tone. Use this as a reference for style and voice."  
**D)** Ask Claude to guess your preference  

**Correct Answer**: **C**

**Explanation**: Showing examples (few-shot prompting) is more effective than describing. When Claude sees a good example, it can replicate the pattern. Describing "more friendly" is vague; an example email shows exactly what you mean.

**Key Takeaway**: "Show, don't tell" beats description.

---

### Question 4: Specific Feedback for Iteration
**Scenario**: Claude produces a report summary. It's good, but you want it improved. Which feedback is most effective for getting the fix you want?

**A)** "Make it better"  
**B)** "More detail please"  
**C)** "Add specific examples from Section 3, reduce technical jargon, lead with the main recommendation, and add a risk assessment"  
**D)** "Start over"  

**Correct Answer**: **C**

**Explanation**: Specific feedback (what to add, what to remove, what to prioritize) is way more effective than vague feedback. Claude can then make targeted improvements. Option A and B lack specificity. Option D wastes the good work already done.

**Key Takeaway**: "Shorter, more formal, lead with the recommendation" beats "Make it better."

---

### Question 5: Ask for Reasoning First
**Scenario**: You need Claude to analyze whether to approve a large budget request. What's the best approach?

**A)** Ask directly: "Should we approve this $500K budget?"  
**B)** First ask: "Walk me through the pros and cons of this $500K investment in X. What risks should we consider? What's your reasoning?" Then ask: "Given this analysis, should we approve it?"  
**C)** Trust Claude's gut recommendation  
**D)** Don't use Claude for financial decisions  

**Correct Answer**: **B**

**Explanation**: For complex decisions, asking Claude to "think first" (show its reasoning) produces better outputs than jumping to a recommendation. You get to see the analysis and potentially catch issues. Then the recommendation has backing.

**Key Takeaway**: For complex analysis, ask for reasoning before the answer.

---

## Domain 3: Product & Model Selection (12%)

### Question 6: Choosing Between Claude Products
**Scenario**: Your marketing team needs to build a reusable workflow where:
- They upload brand guidelines every session
- They ask Claude to review marketing copy against those guidelines
- They need Claude to remember the brand voice across multiple conversations
- They want to avoid re-uploading guidelines each time

Which Claude product is best?

**A)** Claude.ai chat  
**B)** Claude API integration  
**C)** Claude Projects  
**D)** Artifacts  

**Correct Answer**: **C**

**Explanation**: Claude Projects is designed for recurring, stateful workflows. You can upload knowledge sources (brand guidelines) once, write system instructions for Claude's behavior, and they persist across sessions. Users don't re-upload files each time. Perfect for this scenario.

- **Chat**: General-purpose but stateless across sessions
- **API**: For developers building integrations
- **Artifacts**: For shareable outputs (not for persistent context)
- **Projects**: ✓ Persistent instructions, knowledge, memory

---

### Question 7: Model Selection Trade-off
**Scenario**: You need to analyze 50 customer support emails to identify common complaints. This is a one-time task. Which model balances speed, capability, and cost best?

**A)** Claude 3.5 Opus (most capable but slowest/most expensive)  
**B)** Claude 3.5 Sonnet (balanced capability/speed/cost)  
**C)** Claude 3.5 Haiku (fastest/cheapest but less capable)  
**D)** It doesn't matter  

**Correct Answer**: **B**

**Explanation**: For a one-time analysis task of medium complexity (50 emails, pattern identification), Sonnet is the best fit:
- **Opus**: Overkill (too expensive for straightforward task)
- **Sonnet**: ✓ Handles analysis well, reasonable cost/speed
- **Haiku**: Could work for simple summaries but might miss nuanced patterns

**Key Takeaway**: Sonnet is usually the best choice for most tasks (best balance).

---

### Question 8: When to Use Research
**Scenario**: You ask Claude: "What are the latest developments in quantum computing in 2024?"

Without external search, Claude might give outdated information (training data cutoff). Which approach is best?

**A)** Use Claude.ai without Research and accept potential outdatedness  
**B)** Use Claude.ai with Research enabled to search the web for current information  
**C)** Don't use Claude for current events  
**D)** Use Opus without Research  

**Correct Answer**: **B**

**Explanation**: Research (web search) is built into Claude.ai and lets Claude find and cite current information. Perfect for questions requiring up-to-date knowledge.

---

## Domain 4: Workflow Integration & Solution Design (16%)

### Question 9: Workflow with Human Judgment
**Scenario**: You're designing a workflow for approving customer refunds (amount > $1000). How should Claude fit in?

**A)** Claude makes the final approval decision  
**B)** Claude analyzes the request (customer history, reason, policy match) and recommends approval or denial; a human makes the final decision  
**C)** Don't use Claude; handle manually  
**D)** Use Claude for all requests under $500; human for rest  

**Correct Answer**: **B**

**Explanation**: This is a high-stakes financial decision requiring human judgment. Claude's role is to provide analysis (flag risk factors, check policy alignment, review customer history) to inform the human decision-maker. The human keeps final authority.

**Pattern**: Claude generates/analyzes → Human judges/decides

---

### Question 10: Task Decomposition
**Scenario**: You need to create a comprehensive market analysis report. What's the best approach?

**A)** Ask Claude: "Create a market analysis report" in one prompt  
**B)** Break it into steps: Research → Analyze findings → Compare competitors → Identify trends → Write recommendations → Synthesize into report  
**C)** Have Claude interview experts  
**D)** Only humans can do market analysis  

**Correct Answer**: **B**

**Explanation**: Complex deliverables benefit from decomposition. Each step builds on the previous one, giving you checkpoints to verify quality before moving forward. This also prevents context loss and allows targeted improvements.

---

## Domain 5: Configuration & Knowledge Management (12%)

### Question 11: Instructions vs. Knowledge Sources
**Scenario**: You're setting up a Claude Project for customer support. You need:
1. Specific style/tone guidelines (be professional but friendly)
2. Company policies on refunds, returns, shipping

Where should each go?

**A)** Both in Instructions  
**B)** Both in Knowledge Sources  
**C)** Instructions: style/tone; Knowledge Sources: policies and reference docs  
**D)** It doesn't matter  

**Correct Answer**: **C**

**Explanation**:
- **Instructions**: System-level behavior (tone, style, how to respond)
- **Knowledge Sources**: Reference material and data (policies, procedures, documents)

Separating them makes the Project easier to maintain (update policies without changing style instructions).

---

## Domain 6: Governance, Risk & Responsible Use (15%)

### Question 12: Data Confidentiality
**Scenario**: Your company handles HIPAA-regulated patient data. Can you paste patient health records into Claude.ai to ask for a summary?

**A)** Yes, Claude is secure  
**B)** No, unless specifically authorized and you understand data retention; consider API deployment with data privacy agreements  
**C)** Only with patient consent  
**D)** HIPAA doesn't apply to AI  

**Correct Answer**: **B**

**Explanation**: HIPAA-regulated data requires careful handling. While Claude has privacy protections, the safest approach for regulated data is:
- Use Claude API (not consumer Claude.ai)
- Have data processing agreements in place
- Possibly self-host or use private deployment
- Understand data retention policies

Casual pasting into Claude.ai is not compliant.

---

### Question 13: Use Case Appropriateness
**Scenario**: Which use case is INAPPROPRIATE for Claude?

**A)** Brainstorming names for a new product  
**B)** Analyzing financial data to identify trends  
**C)** Making autonomous decisions about layoffs without human review  
**D)** Summarizing documents  

**Correct Answer**: **C**

**Explanation**: Autonomous decisions about employment (layoffs, terminations, hiring without human review) are inappropriate for Claude because they:
- Affect people's livelihoods (high stakes)
- Require human judgment and accountability
- May involve bias or discrimination concerns
- Need regulatory/legal compliance

Claude can support analysis and recommendations, but humans must decide and take responsibility.

---

## Domain 7: Troubleshooting & Optimization (10%)

### Question 14: Identifying Failure Type
**Scenario**: Claude produces a summary that's well-written and clear, but it covers the wrong topic. What type of failure is this?

**A)** Hallucination  
**B)** Wrong scope/misunderstood the task  
**C)** Lost context  
**D)** Insufficient capability  

**Correct Answer**: **B**

**Explanation**: This is a **wrong scope** failure. Claude didn't understand what topic to summarize or prioritized the wrong aspects. The fix: clarify the scope in your prompt. "Summarize only the financial performance section, not the market analysis section."

---

### Question 15: Diagnosis Before Reprompting
**Scenario**: You ask Claude for code and it produces code with bugs. Before you ask Claude to fix it, what should you do?

**A)** Ask Claude to "fix the bugs"  
**B)** Identify the bug type (logic error? syntax error? algorithm issue?) and ask specifically: "There's a logic bug in the loop condition. Fix it to check while count < total_items."  
**C)** Try the code and report failures  
**D)** Accept the buggy code  

**Correct Answer**: **B**

**Explanation**: **Diagnosis before reprompting** is key to troubleshooting. If you just say "fix the bugs," Claude might not identify the same issues. If you describe the specific bug, Claude can fix it accurately.

---

## Quick Practice: Answer These Scenario Questions

1. **Which is highest risk for verification**: A brainstorm of product features / A customer testimonial / A financial forecast / A dog breed list?

2. **For this prompt ("Summarize this"), what's most likely wrong**: Vague instructions / Claude can't summarize / The text wasn't provided / All of the above?

3. **Claude.ai vs. Projects**: Which is better for a one-time analysis vs. a recurring workflow?

4. **Domain most heavily weighted**: Output Evaluation (21%) / Workflow Design (16%) / Governance (15%) / All weighted equally?

5. **Best approach for legal disclaimer**: Ask Claude to write one and use it / Have Claude draft it, then lawyer reviews it / Don't use Claude at all / Ask Claude if it's legal?

---

**Answers:**
1. Financial forecast (highest stakes)
2. All of the above (vague instructions + lack of source text)
3. Claude.ai for one-time / Projects for recurring
4. Output Evaluation (21%)
5. Claude drafts, lawyer reviews

---

**Next Steps**:
1. Review all 7 domains in the main study guide
2. Work through these practice questions carefully
3. Find official practice exams (Udemy, certification site)
4. Take a full 60-70 question practice exam under timed conditions (120 minutes)
5. Review all incorrect answers to understand why you missed them
