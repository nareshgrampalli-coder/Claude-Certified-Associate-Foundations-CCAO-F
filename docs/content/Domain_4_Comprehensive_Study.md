# Domain 4: Task Definition and Prompting (15% of Exam)

> **AI Fluency connection: Description.** Explain the task, context, constraints, and desired outcome so Claude can respond appropriately.

## Version 1.1 Blueprint Focus

- Structure prompts with roles, objectives, context, steps, and explicit constraints.
- Use XML tags, schemas, and examples when they make instructions easier to follow.
- Diagnose ambiguity and refine prompts based on specific output failures.
- State what Claude should do when information is missing or uncertain, including when to say "I don't know."

## 🎯 Why This Matters: Getting Better Results From Claude

Domain 4 is about prompt engineering—how to structure your instructions so Claude gives you better results. The principle: **good prompts beat hoping for luck.**

---

## Core Principle: Clarity Beats Cleverness

The better your prompt, the better your result. A clear, well-structured prompt consistently beats a clever, complex one.

---

## Five Prompting Principles

### 1. Provide Clear Context

**What it means:** Give Claude the background and framing it needs to understand your request.

**Why it works:** Claude performs better when it understands the full picture.

**How to do it:**
- Explain the situation
- State your role/Claude's role
- Describe the audience or end use
- Provide relevant constraints

**Example:**
```
❌ VAGUE: "Summarize the meeting"
✅ CLEAR: "I'm preparing a summary of yesterday's executive meeting 
         for the board of directors. The audience is non-technical 
         but includes finance experts. Focus on strategic decisions, 
         budget implications, and next steps. Exclude operational 
         details and meeting logistics."
```

---

### 2. Be Specific About What You Want

**What it means:** State exactly what you want—format, structure, length, tone.

**Why it works:** Specific instructions eliminate guesswork.

**How to do it:**
- State format (bullets, paragraphs, table, code)
- State length (brief vs. detailed, word count)
- State tone (formal vs. casual, technical vs. accessible)
- State any constraints or requirements

**Example:**
```
❌ VAGUE: "Write an email"
✅ SPECIFIC: "Write a 150-200 word professional but friendly email 
            to our client explaining a 2-week project delay. 
            Include: apology, reason (new compliance requirement), 
            revised timeline, what we're doing to prevent recurrence. 
            Format: Clear paragraphs, 3-4 sentences each."
```

---

### 3. Show Examples (Few-Shot Prompting)

**What it means:** Provide 1-2 examples of what you want.

**Why it works:** Examples are clearer than descriptions.

**How to do it:**
- Show a good example of the output you want
- Explain what makes it good
- Use it as a template for Claude's output

**Example:**
```
You: "I want to create a customer FAQ entry about returns. 
Here's an example of the style and format I want:

EXAMPLE:
Q: When can I return items?
A: Items can be returned within 30 days of purchase in original 
   condition. Here's what qualifies:
   • Unused, with original tags
   • Original packaging intact
   • No signs of wear
   
   Items NOT eligible: Swimwear, undergarments, clearance items

Now create a FAQ entry about our refund process in this style."

Result: Claude generates entry in the right format with the right level 
of detail because it saw an example.
```

---

### 4. Break Complex Tasks Into Steps

**What it means:** For complex requests, ask Claude to work through it step-by-step.

**Why it works:** Step-by-step thinking reduces errors and produces better outputs.

**How to do it:**
- Break the task into logical steps
- Have Claude execute each step
- Use Claude's output from one step as input to the next

**Example:**
```
❌ COMPLEX (might miss steps): "Analyze whether we should acquire this company"
✅ STEP-BY-STEP: 
"Let's analyze this acquisition in steps:
1. First, summarize what the company does (product, market, revenue)
2. Then, compare to our current offerings - what's new? What overlaps?
3. Then, identify strengths (assets, customers, tech) and weaknesses
4. Then, assess financial: revenue, growth rate, profitability
5. Finally, recommend (acquire/pass) with top 3 reasons pro and con"

Result: Claude thinks through each step, producing more thorough analysis.
```

---

### 5. Iterate and Refine

**What it means:** Use Claude's output to refine and improve.

**Why it works:** First draft isn't always perfect; iteration improves quality.

**How to do it:**
- Get Claude's first response
- Provide specific feedback (not "make it better" but "add X, reduce Y")
- Have Claude revise
- Repeat until satisfied

**Example:**
```
You: "Write a customer support response about a refund"
Claude: [Generates response]
You: "Good, but it's too formal. Make it more apologetic and add 
      what specific action you'll take to prevent this"
Claude: [Revises]
You: "Perfect, one more thing - add how long the refund will take"
Claude: [Adds refund timeline]
```

---

## Common Prompting Mistakes

### ❌ Mistake 1: Being Too Vague

**The trap:** Assuming Claude knows what you mean

**Why it fails:** Claude can't read minds; vague prompts get vague outputs

**The fix:** Be specific about format, tone, length, audience

---

### ❌ Mistake 2: Forgetting Context

**The trap:** Assuming Claude knows your business/situation

**Why it fails:** Claude doesn't know your company, industry, or constraints

**The fix:** Always provide relevant context

**Example of what goes wrong:**
```
❌ You: "Analyze our customer churn"
   Claude: [Generic analysis of churn factors]
   You: "That doesn't apply to us; we're different"

✅ You: "We're a B2B SaaS company with $500/month plans. Our churn 
        is 5% monthly, mostly in first 60 days. Early churn is usually 
        'fit' issues; later churn is usually 'value decay'. Analyze 
        what might reduce early churn specifically."
   Claude: [Targeted analysis relevant to your situation]
```

---

### ❌ Mistake 3: Asking for Too Much At Once

**The trap:** Complex request that could be broken down

**Why it fails:** Quality drops when Claude tries to do too much at once

**The fix:** Break complex tasks into smaller pieces

---

### ❌ Mistake 4: Not Providing Examples

**The trap:** Describing what you want instead of showing

**Why it fails:** "Make it friendlier" means different things to different people

**The fix:** Show Claude an example of what you want

---

## Prompting Techniques

### Technique 1: Role-Playing

**What it is:** Tell Claude to adopt a persona

**When to use:** When you want specific expertise or tone

**Example:**
```
"You're a senior marketing strategist with 15 years at tech companies. 
How would you approach launching a new SaaS product?"

Result: Claude responds with more sophisticated thinking
```

---

### Technique 2: Structured Analysis

**What it is:** Ask Claude to summarize relevant evidence, assumptions, and trade-offs

**When to use:** For complex analysis, decisions, or when you want to understand why

**Example:**
```
"Walk me through your reasoning:
1. What's the core problem here?
2. What would an expert do?
3. What are the pros and cons?
4. What would you recommend?"

Result: You get a structured explanation to review. It is not proof of
correctness or a complete record of the model's internal reasoning; verify
important claims independently.
```

---

### Technique 3: Constraints

**What it is:** Set specific limits or requirements

**When to use:** When you need output in a specific format or length

**Example:**
```
"Write a summary in exactly 100 words, 3 bullet points, 
no jargon, using only common words"

Result: Claude works within constraints, produces focused output
```

---

### Technique 4: Comparison/Contrast

**What it is:** Ask Claude to compare options

**When to use:** When you need to understand trade-offs

**Example:**
```
"Compare these three approaches to customer onboarding:
A) Long guided walkthrough (5 min)
B) Quick start guide (1 min) + interactive help
C) Minimal instructions + documentation

For each, tell me: implementation effort, expected user satisfaction, 
common failure points"

Result: Claude breaks down trade-offs clearly
```

---

## Real-World Prompting Examples

### Example 1: Weak → Strong Prompt Evolution

**Weak attempt:**
```
"Help me write a customer email about our new feature"
```

**Better:**
```
"Write a customer email announcing our new reporting feature. 
The audience is small business owners (not technical). 
Make it clear this solves their #1 pain point: too much time on 
manual reporting. Keep it to 150 words, professional but warm tone."
```

**Strongest:**
```
"Write a customer email announcing our new automated reporting feature. 
Audience: small business owners, non-technical, busy.

Their pain point: Spend ~2 hours/week manually pulling data and creating reports.

Email requirements:
- Length: 150-200 words
- Format: 2-3 short paragraphs
- Tone: Professional but warm (like a trusted advisor, not a salesman)
- Include: Problem (what they deal with), Solution (what this feature does), 
  Benefit (what changes for them), Call to action (try it free)

Here's an example email to match the style:

EXAMPLE:
Hey [Name],
[Problem statement]
[Our solution]
[Why it matters]
[Call to action]

Now write the email for the reporting feature..."
```

Result: Third version gets the best output because it provides complete context and an example.

---

### Example 2: Analyzing a Complex Decision

```
"I need to decide whether to hire a contractor for 6 months or hire 
a new full-time employee. Walk me through the pros and cons of each 
option, considering:
- Cost (salary, benefits, payroll taxes, recruiting)
- Flexibility (can we reduce/end commitment?)
- Culture (how do they integrate with the team?)
- Knowledge (do they know our domain?)
- Risk (what if it doesn't work out?)

Format it as a comparison table so I can see the trade-offs clearly."

Result: Claude provides structured analysis you can use to decide
```

---

## Prompting by Task Type

### Writing Tasks
- Provide context (audience, purpose, tone)
- Show examples of desired style
- Specify format and length
- Iterate on tone and structure

### Analysis Tasks
- Provide data or background
- State your question clearly
- Ask for step-by-step reasoning
- Specify format for output (bullets, table, narrative)

### Creative Tasks
- Provide constraints (not too open-ended)
- Share examples of desired style
- Specify audience and purpose
- Iterate on direction

### Technical Tasks
- Provide requirements and constraints
- Ask for step-by-step approach (not just code)
- Specify language/framework
- Ask Claude to explain the approach

---

## Key Takeaways

1. **Clarity wins:** Specific prompts beat vague ones
2. **Show, don't tell:** Examples are clearer than descriptions
3. **Provide context:** Claude needs background to perform well
4. **Break it down:** Step-by-step beats all-at-once
5. **Iterate:** Refine Claude's output based on your feedback
6. **Match constraints:** Tell Claude length, format, tone

---

## Self-Assessment: Can You?

- [ ] Write clear, specific prompts
- [ ] Provide relevant context to Claude
- [ ] Show examples instead of describing
- [ ] Break complex tasks into steps
- [ ] Iterate and refine Claude's output
- [ ] Use role-playing and constraints effectively
- [ ] Get better results from Claude than others
