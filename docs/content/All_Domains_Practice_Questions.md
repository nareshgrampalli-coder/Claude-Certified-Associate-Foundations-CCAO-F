# Domains 2-7: Practice Questions
## Domain 2 (16%) - 4 Questions | Domain 3 (15%) - 4 Questions | Domain 4 (14%) - 4 Questions | Domain 5 (12%) - 3 Questions | Domain 6 (12%) - 3 Questions | Domain 7 (10%) - 2 Questions

---

# Domain 2: Workflow Integration - Practice Questions (4 Questions)

## Question 1: Choosing the Right Workflow Pattern

**Scenario**: Your marketing team needs to create 50 customer case studies. Each case study requires:
1. Claude to draft the narrative based on customer interview notes
2. Customer to review and approve
3. Marketing manager to edit for brand consistency
4. Legal to review for claims accuracy

Which workflow pattern best fits this?

**A)** Draft-and-Refine Loop (Claude generates, human refines iteratively)  
**B)** Expert-Guided Workflow (Claude suggests, humans decide)  
**C)** Augmentation Workflow (Claude handles specific task, humans review)  
**D)** Full automation (let Claude handle everything)  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Augmentation Workflow

**Explanation:** This is a perfect example of augmentation:
- Claude handles the initial drafting (task automation)
- Humans handle oversight at different stages (legal, marketing, customer approval)
- Claude speeds up creation while humans maintain quality and control

This is NOT full automation because legal, customer, and marketing all need review points.

**Key Takeaway:** Augmentation workflows work when Claude handles repetitive parts while humans maintain control.

</details>

---

## Question 2: Identifying Workflow Risks

**Scenario**: You're designing a workflow where Claude categorizes incoming customer support tickets automatically, then the support team responds without reviewing Claude's categorization.

What's the primary risk?

**A)** Claude will get tired and perform worse over time  
**B)** Errors in categorization will accumulate if not caught  
**C)** Customers will know AI was used  
**D)** The process will be too slow  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Errors accumulate if not caught

**Explanation:** Without human review of categorization:
- Wrong categories lead to wrong ticket routing
- Errors compound (mislabeled tickets confuse tracking systems)
- Quality degrades invisibly until you notice high error rates

**How to fix:** Add a sampling review step—have humans spot-check 10% of Claude's categorizations daily to catch systemic errors.

**Key Takeaway:** Always build in verification points, especially at scale.

</details>

---

## Question 3: Workflow Context Management

**Scenario**: Your team uses Claude Chat (not Projects) for a 6-month ongoing project. Each conversation, the team has to re-explain:
- Company background
- Project goals
- Key constraints
- Relevant company policies

What's the efficiency problem?

**A)** Claude Chat is slower than Projects  
**B)** Repeating context wastes time and increases errors (Claude might miss context in later conversations)  
**C)** Claude Chat can't handle long-term projects  
**D)** This is normal and efficient  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without persistent context (Claude Projects):
- Each conversation requires re-uploading/restating context
- Wastes 10+ minutes per conversation
- Over 6 months with 50+ conversations, that's 500+ wasted minutes
- Claude might miss context in later conversations, reducing quality

**Solution:** Use Claude Projects instead. Upload context once, available in every conversation.

**Key Takeaway:** For recurring work with consistent context, use Claude Projects.

</details>

---

## Question 4: When NOT to Use Claude in a Workflow

**Scenario**: Your organization needs to approve high-stakes financial decisions ($1M+ investments). Someone suggests: "Have Claude analyze options and recommend which to choose."

What's the core workflow problem?

**A)** Claude can't understand finance  
**B)** Claude shouldn't make final decisions; humans must maintain authority  
**C)** Claude is too expensive for financial analysis  
**D)** Financial decisions shouldn't use technology  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Humans must keep final authority

**Explanation:** Claude can analyze and suggest, but humans must decide on high-stakes choices because:
- Accountability rests with humans, not AI
- Decisions reflect company values/strategy beyond pure analysis
- Humans understand risk tolerance and strategic context
- Legal/fiduciary responsibility belongs to humans

**Better workflow:** Claude analyzes options → Humans review analysis → Humans make final decision

**Key Takeaway:** Keep humans in authority for high-stakes decisions.

</details>

---

# Domain 3: Governance & Risk - Practice Questions (4 Questions)

## Question 1: Data Privacy

**Scenario**: Your company has customer support tickets containing:
- Customer names and email addresses
- Product issues and troubleshooting steps
- Occasional personal information (a customer mentioned their child with the product)

You want to use Claude to automatically categorize and summarize these tickets. What's the data privacy concern?

**A)** Claude might not categorize correctly  
**B)** Customer PII (names, emails) will be sent to Claude, which could be a privacy violation  
**C)** Claude will share customer information publicly  
**D)** There's no privacy concern if the data is old  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Sending customer PII to Claude poses privacy risk

**Explanation:** Sending customer names, emails, and personal details to Claude means:
- Data exits your company's systems
- Claude may use data in model improvements (unless enterprise plan)
- If breached, your company is liable
- Violates privacy principles and possibly regulations (GDPR, CCPA)

**Solution:** Anonymize before sending to Claude:
- Remove names → "Customer123"
- Remove emails → "user@email.com" or omit
- Remove personal details → "customer mentioned family situation"

**Key Takeaway:** Always anonymize PII before sending to Claude.

</details>

---

## Question 2: Identifying Bias

**Scenario**: Claude is helping your recruiting team. When given identical resumes with different names, Claude rates the resume with a traditional "Western" name higher than the identical resume with a traditional "Arabic" name.

What should your team do?

**A)** Accept the recommendation; Claude is objective  
**B)** Only use Claude for initial screening, never final hiring decisions  
**C)** Flag this as bias and implement safeguards (anonymize names before Claude review)  
**D)** Use a different AI tool  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Implement safeguards to remove bias

**Explanation:** This demonstrates that Claude perpetuates training data bias. The solution is:
- **Anonymize resumes before Claude sees them** (remove names, demographic info)
- Keep human experts in the loop
- Test Claude's recommendations for bias patterns
- Document the bias and correction process

This shows responsible AI use: recognize bias, implement safeguards, maintain human authority.

**Key Takeaway:** Test for bias and implement fixes; don't ignore it.

</details>

---

## Question 3: Accuracy Accountability

**Scenario**: You ask Claude to summarize your company's customer satisfaction survey results. Claude provides specific numbers: "72% satisfaction, up 15% from last year. Net Promoter Score: 48."

You later discover Claude hallucinated these numbers. The CEO quoted the numbers in a board meeting. What went wrong?

**A)** Claude can't be trusted  
**B)** You didn't verify the data before sharing it; you're accountable  
**C)** The CEO should have verified  
**D)** Claude should be programmed to always be accurate  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - You didn't verify; you're accountable

**Explanation:** Even though Claude generated the information:
- **You** are responsible for verifying before sharing/using it
- You should have checked actual survey results
- You should have asked Claude "What data are you using for these numbers?"
- If you share unverified Claude output, you own the consequences

**How to prevent:** Always verify high-stakes data before sharing, especially financial/statistical claims.

**Key Takeaway:** Claude outputs are drafts. You're responsible for verification and accuracy.

</details>

---

## Question 4: Transparency & Disclosure

**Scenario**: Your marketing team uses Claude to draft customer emails. When a customer asks "Did a human write this?", what's the right answer?

**A)** "No, an AI wrote it" (full transparency)  
**B)** "Yes, our team wrote it" (doesn't mention AI)  
**C)** "It was drafted by AI but reviewed by our team" (honest about process)  
**D)** It doesn't matter; customers don't need to know  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Honest description of the process

**Explanation:** Responsible disclosure includes:
- Being honest about AI involvement
- Explaining the human review process
- Maintaining customer trust through transparency

This isn't required for routine customer emails, but if asked directly, honesty is best practice.

**Key Takeaway:** Be honest about AI involvement; don't deceive customers or partners.

</details>

---

# Domain 4: Prompting & Task Execution - Practice Questions (4 Questions)

## Question 1: Vague vs. Specific Prompts

**Scenario**: Your team needs Claude to write product documentation. Compare these prompts:

Prompt A: "Write documentation for our API"
Prompt B: "Write a 1500-word REST API guide for developers. Include: authentication (OAuth), rate limits, error codes, and examples in Python and JavaScript. Target audience: intermediate developers. Format: 4-5 sections with code blocks. Use clear, technical language."

Which will produce better results?

**A)** Prompt A—simpler is better  
**B)** Prompt B—more specific leads to better output  
**C)** They'll be identical  
**D)** It depends on the AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Specific prompts produce better output

**Explanation:** Prompt B specifies:
- Length (1500 words)
- Structure (4-5 sections)
- Format (code blocks)
- Audience (intermediate developers)
- Language (technical)
- Examples (Python + JavaScript)

Prompt A leaves all of these to Claude's guessing, likely producing generic documentation.

**Key Takeaway:** Specific prompts beat vague prompts. Tell Claude: what, format, length, audience, examples.

</details>

---

## Question 2: Showing Examples

**Scenario**: You want Claude to write customer support emails. You show Claude:

- 5 example emails you've written to customers
- Highlighting the tone (warm, helpful, professional)
- Showing how you structure responses

Then you ask Claude to write an email responding to a customer complaint.

What technique are you using?

**A)** Role-playing  
**B)** Few-shot prompting (learning by examples)  
**C)** Chain-of-thought  
**D)** Constraint-based prompting  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Few-shot prompting

**Explanation:** "Few-shot prompting" means showing Claude examples of what you want. This is more effective than describing the tone/format because Claude can see the pattern.

Claude learns: "These emails have X tone, Y structure, and Z format. I should replicate this pattern."

**Key Takeaway:** Showing examples is more effective than describing what you want.

</details>

---

## Question 3: Iterating and Refining

**Scenario**: You ask Claude to write a summary of a quarterly business review. Claude provides a 500-word narrative summary. You read it and think: "It's good, but needs more focus on the revenue impact and less on operational details."

What's the best feedback to give Claude?

**A)** "Make it better"  
**B)** "Make it shorter"  
**C)** "Remove operational details (team restructuring, office upgrades). Add a section on revenue impact (growth %, profit margins, forecast). Keep it under 400 words total."  
**D)** "It's not quite right, try again"  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Specific feedback on what to add/remove

**Explanation:** Specific feedback (what to remove, what to add, new length) is way more effective than vague feedback. Claude can then make targeted improvements.

Options A, B, D are too vague. Claude won't know exactly what changes you want.

**Key Takeaway:** Provide specific feedback (what to add, what to remove, what to prioritize).

</details>

---

## Question 4: Breaking Complex Tasks Into Steps

**Scenario**: Your company needs to decide whether to build a new feature in-house or acquire a company that has it.

Which approach will get better Claude analysis?

**A)** "Should we build or acquire the feature?"  
**B)** "Let's analyze this step-by-step: (1) What's the feature and market opportunity? (2) If we build: timeline, cost, risk? (3) If we acquire: cost, integration risk, culture fit? (4) Pro/con comparison. (5) Recommendation based on our strategy."  
**C)** "Build a detailed report comparing build vs. acquire"  
**D)** All approaches are equivalent  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Step-by-step thinking produces better analysis

**Explanation:** Breaking it into steps forces Claude to think through each dimension carefully:
1. Understand what you're deciding
2. Analyze the "build" option thoroughly
3. Analyze the "acquire" option thoroughly
4. Compare directly
5. Make recommendation

This prevents Claude from jumping to conclusions or missing important considerations.

**Key Takeaway:** Complex tasks benefit from step-by-step thinking. It improves thoroughness and logic.

</details>

---

# Domain 5: Product & Model Selection - Practice Questions (3 Questions)

## Question 1: Choosing Claude Products

**Scenario**: Your sales team wants to use Claude to review proposals before sending to clients. This is an ongoing process (10-15 proposals per week) where Claude needs to reference:
- Your company's standard contract terms
- Proposal templates
- Pricing guidelines

Which product is best?

**A)** Claude.ai (web chat)  
**B)** Claude Projects  
**C)** Claude API  
**D)** All are equally good  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Claude Projects

**Explanation:** Claude Projects fit because:
- Ongoing workflow (10-15 per week)
- Persistent context needed (templates, guidelines)
- Team needs to collaborate (sales team members)
- No deep technical integration needed

Claude.ai would work but would require re-uploading context each time (inefficient).
Claude API is overkill without integration needs.

**Key Takeaway:** Projects are perfect for recurring work with persistent context.

</details>

---

## Question 2: When to Use Claude.ai vs. Projects

**Scenario**: You have two use cases:

Use Case 1: "Quick brainstorming with CEO—help generate ideas for new product features" (one conversation)

Use Case 2: "Ongoing customer success analysis—categorize customer feedback by theme weekly" (weekly, recurring)

Which tool for each?

**A)** Both use Claude.ai  
**B)** Both use Projects  
**C)** Use Case 1: Claude.ai; Use Case 2: Projects  
**D)** Use Case 1: Projects; Use Case 2: Claude.ai  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Case 1: Claude.ai; Case 2: Projects

**Explanation:**
- **Use Case 1 (one-off brainstorm):** Claude.ai is perfect. Quick, easy, no need for persistent context.
- **Use Case 2 (weekly recurring):** Projects are better. Need to reference customer feedback patterns, themes, guidelines each week.

This shows "start simple, scale as needed" principle.

**Key Takeaway:** Match tool to task. One-off → Claude.ai. Recurring with context → Projects.

</details>

---

## Question 3: Claude Model Selection

**Scenario**: Your team is evaluating three tasks for Claude API:

Task 1: Categorize support tickets (simple, quick)
Task 2: Analyze complex customer data for strategy insights
Task 3: Translate documents between 12 languages

For each, which Claude model fits best?

| Task | Haiku | Sonnet | Opus |
|------|-------|--------|------|
| Task 1 | ? | ? | ? |
| Task 2 | ? | ? | ? |
| Task 3 | ? | ? | ? |

**Best approach:**

A) Task 1: Haiku (fastest/cheapest), Task 2: Sonnet (balanced), Task 3: Opus (most capable)  
B) All use Sonnet  
C) All use Opus (most reliable)  
D) Task 1: Haiku, Task 2: Opus, Task 3: Sonnet  

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:**
- **Task 1 (Categorize tickets):** Simple task → Haiku (cheapest, fastest)
- **Task 2 (Complex analysis):** Needs reasoning → Sonnet (best balance)
- **Task 3 (Translations):** Standard task → Sonnet (Opus is overkill)

**General principle:** 
- Simple/fast tasks → Haiku
- Most tasks → Sonnet
- Only complex reasoning → Opus

Option B (all Sonnet) is reasonable default. Option A is most cost-efficient.

**Key Takeaway:** Match model complexity to task difficulty. Sonnet is usually right choice.

</details>

---

# Domain 6: Configuration & Knowledge - Practice Questions (3 Questions)

## Question 1: Setting Up Claude Projects

**Scenario**: You're setting up a Claude Project for your customer support team. What should you upload as files?

**A)** All company documents (org chart, strategic plans, everything)  
**B)** Only customer support-specific materials (FAQs, policies, troubleshooting guides)  
**C)** Customer support materials + product roadmap + financial data  
**D)** No files; just use Claude.ai  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Only support-specific materials

**Explanation:** Upload files that are:
- Directly relevant to the task (customer support)
- Regularly needed in conversations
- Focused and organized

Don't upload:
- Unrelated company documents (adds noise)
- Sensitive financial data
- Future plans support team shouldn't reference

**Key Takeaway:** Focused projects work better than overloaded projects.

</details>

---

## Question 2: Writing System Instructions

**Scenario**: You're writing system instructions for a customer support Claude Project. Compare these:

Option A: "Be helpful"  
Option B: "You are a customer support specialist. When customers contact us, categorize their issue (technical, billing, feature request), provide empathetic response, cite relevant policy from attached FAQ, and escalate to human if unsolved after 2 exchanges."  

Which is better?

**A)** Option A—simpler is better  
**B)** Option B—specific instructions guide behavior  
**C)** They're equivalent  
**D)** Neither works  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Specific instructions guide behavior

**Explanation:** Option B specifies:
- Claude's role (customer support specialist)
- Process (categorize → respond → escalate)
- Constraints (2 exchanges before escalate)
- Reference materials (attached FAQ)

This gives Claude clear guidelines. Option A ("be helpful") is too vague—Claude has to guess at tone, process, constraints.

**Key Takeaway:** Clear, specific system instructions lead to consistent, better behavior.

</details>

---

## Question 3: Keeping Knowledge Current

**Scenario**: You uploaded your company's return policy to a Claude Project 6 months ago. Your company just changed the return window from 30 days to 60 days. The document in the Project still says 30 days.

What problem does this create?

**A)** Claude will suggest customers have 30 days, causing customer frustration  
**B)** Claude will naturally figure out the new policy  
**C)** There's no problem; old policies are stored anyway  
**D)** The Project automatically updates policies  

<details>
<summary>Show Answer</summary>

**Correct Answer: A** - Claude will give outdated information

**Explanation:** Claude references the files you've uploaded. If the files are outdated:
- Claude gives outdated advice (30-day window)
- Support team gives customers wrong information
- Customers try to return within 30 days, get rejected
- Customer frustration and complaints

**How to prevent:** Regularly review and update all files. Set a DRI (Directly Responsible Individual) to maintain knowledge base.

**Key Takeaway:** Outdated files = outdated Claude output. Keep files current.

</details>

---

# Domain 7: Troubleshooting & Optimization - Practice Questions (2 Questions)

## Question 1: Diagnosing Claude Problems

**Scenario**: You ask Claude: "What's the best way to implement our company's new data privacy policy?"

Claude responds: "Organizations typically implement privacy policies by:
1. Creating policy documents
2. Communicating to employees
3. Setting up systems to enforce privacy"

The response is generic and doesn't reflect YOUR specific policy or business model. What's the root cause?

**A)** Claude doesn't understand data privacy  
**B)** Claude doesn't have context about your specific situation  
**C)** Claude is broken  
**D)** You should hire a consultant instead  

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Claude lacks context about your situation

**Explanation:** Claude gave generic advice because:
- It doesn't know your policy details
- It doesn't know your industry/business model
- It doesn't know your company size/structure
- It's guessing at "best practice"

**How to fix:**
- Provide your actual privacy policy
- Explain your business model and data flows
- State specific challenges you face
- Ask: "Given our situation, what should we do?"

**Key Takeaway:** Claude problems are usually "not enough context," not "Claude is broken."

</details>

---

## Question 2: Improving Claude Output Through Iteration

**Scenario**: Claude generates a customer email:

"Dear Valued Customer,

Thank you for your business. We appreciate your loyalty. Unfortunately, your recent issue requires further investigation. We will contact you within 3 business days.

Sincerely,  
Customer Support Team"

You read this and think it's too formal and impersonal. What's the best next step?

**A)** Ask Claude: "Make it more friendly"  
**B)** Ask Claude: "Make it less formal"  
**C)** Ask Claude: "Remove 'valued customer' (generic), apologize for the specific issue (mention the problem), tell them you'll personally follow up, change timeline to 24 hours"  
**D)** Write it yourself from scratch  

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Specific feedback on what to change

**Explanation:** Option C gives specific feedback:
- What to remove (generic "valued customer")
- What to add (specific issue, personal follow-up)
- What to change (timeline)

Options A and B are vague ("more friendly," "less formal"—Claude won't know what changes to make).

Option D wastes the starting point—iteration is usually faster than starting over.

**Result of Option C feedback:** Claude revises with specific improvements.

**Key Takeaway:** Specific feedback drives better iterations than vague corrections.

</details>

---

## End of Practice Questions

**You've completed 25 total practice questions:**
- Domain 1 (21%): 6 questions
- Domain 2 (16%): 4 questions  
- Domain 3 (15%): 4 questions
- Domain 4 (14%): 4 questions
- Domain 5 (12%): 3 questions
- Domain 6 (12%): 3 questions
- Domain 7 (10%): 2 questions

**Next steps:** Review any questions you missed, study the corresponding domain material, and try again.
