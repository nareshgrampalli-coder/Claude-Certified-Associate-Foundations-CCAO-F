# Domain 7: Troubleshooting & Optimization (10% of Exam)

> **Historical reference:** This guide belongs to the previous seven-domain blueprint. Its topics have been redistributed across the six current Version 1.1 domains; use the current guides linked from the [home page](../../index.html).

## 🎯 Why This Matters: When Claude Doesn't Work as Expected

Domain 7 is about diagnosing and fixing problems when Claude isn't performing well. It's about understanding what went wrong and how to improve results.

---

## Core Principle: Claude Failures Are Usually Fixable

When Claude gives bad results, it's rarely "Claude is broken." Usually it's:
- Unclear instructions
- Missing context
- Wrong tool/approach
- Unrealistic expectations
- Configuration issue

---

## Common Problems & Solutions

### Problem 1: Claude Gives Wrong/Hallucinated Information

**Symptoms:**
- Claude states facts confidently that are incorrect
- Numbers, dates, or quotes don't check out
- Claude makes up information not in provided context

**Root causes:**
- No source document provided (Claude has to guess)
- Claude doesn't have required context
- Task is outside Claude's reliable knowledge

**Solutions:**
- **Provide source material:** "Here's the Q3 report. Summarize these specific figures..."
- **Be specific:** "What information do you have about [specific topic]? Don't guess."
- **Verify:** Always fact-check important claims
- **Ask Claude:** "What's the source for this claim?"

**Example:**
```
❌ PROBLEM: You ask "What was the company's revenue in 2023?"
           Claude: "I believe it was around $500M"
           You: Checks filing, actual was $750M

✅ SOLUTION: "Here's our 2023 10-K filing. What was our total revenue 
            in 2023?" Claude: "According to your 10-K filing, $750M."
```

---

### Problem 2: Claude Output is Vague or Incomplete

**Symptoms:**
- Claude gives generic advice instead of specific help
- Important details are missing
- Output doesn't match what you asked for

**Root causes:**
- Instructions were too vague
- Claude doesn't understand what you need
- Task was too broad/open-ended
- Claude doesn't have enough context

**Solutions:**
- **Be more specific:** Instead of "help me write an email" say "write a 150-word apology email to [specific customer] about [specific issue]"
- **Provide examples:** Show Claude what good output looks like
- **Add context:** Tell Claude about your situation, audience, constraints
- **Be direct:** "Here's what I need you to do..."

**Example:**
```
❌ PROBLEM: "Write a summary of our strategy"
           Claude: [Generic business advice]
           You: This isn't what I needed

✅ SOLUTION: "Write a one-page summary of our 2024 growth strategy 
            for board members who aren't technical. 
            Focus on: revenue targets, new markets, tech investments.
            Format: 3-4 paragraphs, plain language, no jargon."
           Claude: [Specific, relevant summary]
```

---

### Problem 3: Claude Keeps Making the Same Mistake

**Symptoms:**
- You correct Claude, but it makes the same mistake next time
- Claude forgets your previous feedback
- Each conversation starts from zero

**Root causes:**
- Each new conversation, Claude doesn't see previous feedback
- Instructions aren't clear enough to prevent the mistake
- Context isn't being carried forward

**Solutions:**
- **Use Claude Projects:** Upload guidance so Claude always has it
- **Write system instructions:** Explicitly tell Claude what to avoid
- **Be specific in feedback:** "This is wrong because X. Instead do Y."
- **Iterate in same conversation:** Provide feedback and have Claude revise

**Example:**
```
❌ PROBLEM:
Conversation 1: You tell Claude "Our brand voice is casual and friendly"
Conversation 2: Claude writes formal, stiff content
You: "I already told you our voice is casual!"

✅ SOLUTION:
1. Create Claude Project
2. Upload "Brand Voice Guide: Casual, friendly, conversational"
3. Set system instruction: "Match our brand voice: casual, friendly, 
   conversational. See attached brand guide."
4. Next time Claude writes, it already knows

OR in same conversation:
You: Claude generates formal email
You: "Make this more casual and friendly. Here's an example of our tone:"
Claude: [Revises to match your feedback in same conversation]
```

---

### Problem 4: Claude Doesn't Understand Your Domain

**Symptoms:**
- Claude gives generic advice that doesn't apply to your situation
- Claude suggests things that won't work for you
- Outputs miss important domain-specific nuance

**Root causes:**
- Claude doesn't have context about your industry/situation
- You haven't explained unique aspects of your business
- Claude is assuming standard approach

**Solutions:**
- **Provide deep context:** Explain your specific situation, constraints, industry
- **Share background:** Industry trends, company history, market positioning
- **Give examples:** Show Claude how your business is different
- **Use Claude Projects:** Upload your business documentation

**Example:**
```
❌ PROBLEM: 
You: "How should we handle customer refunds?"
Claude: [Generic best practices]
You: "That's not right for our business model"

✅ SOLUTION:
You: "We're a subscription SaaS business with $500/month plans. 
Most churn happens in first 60 days. When customers request refunds 
early (< 30 days), we lose $500. After 30 days, they rarely ask.
Given this dynamic, how should we handle refund requests?"
Claude: [Business-model-specific advice]
```

---

### Problem 5: Claude Tells You It Can't Do Something It Can Do

**Symptoms:**
- Claude says "I can't help with that"
- Claude declines a reasonable request
- Claude is being overly cautious

**Root causes:**
- Claude misunderstood the request
- Request phrasing triggered safety concern
- Claude is being unnecessarily cautious

**Solutions:**
- **Reframe the request:** Try asking differently
- **Be clear about your purpose:** Why do you need this?
- **Provide context:** Explain the legitimate use case
- **Be direct:** Sometimes just being explicit works

**Example:**
```
❌ PROBLEM: 
You: "How do I prevent employees from accessing data?"
Claude: "I can't help with security bypassing"

✅ SOLUTION:
You: "I'm an IT director. How do I implement access controls 
so employees only see data relevant to their role?"
Claude: [Security best practices for access control]
```

---

### Problem 6: Claude Response Takes Too Long

**Symptoms:**
- Claude is slower than you'd like
- API responses are slow
- Output quality isn't worth the wait

**Root causes:**
- Complex reasoning taking time (expected)
- Using expensive/slow Claude model
- Large context making processing slower
- Network latency

**Solutions:**
- **Compare available models:** Test latency, quality, and cost for your workload using current model specifications
- **Simplify your request:** Break into smaller tasks
- **Reduce context:** Remove unnecessary files/documents
- **Use Claude.ai for quick answers:** Faster for simple tasks
- **Use Claude API for speed:** Faster than web interface

---

### Problem 7: Claude Output is Too Long/Short

**Symptoms:**
- Claude's response is way longer than needed
- Claude cuts corners and response is too brief
- Format doesn't match what you asked

**Root causes:**
- Length requirements weren't specified
- Claude doesn't know your preferred level of detail
- Format instructions were unclear

**Solutions:**
- **Be specific about length:** "Write 200 words exactly, not 300"
- **Give examples:** Show Claude the format/length you want
- **Use constraints:** "3 bullet points" or "one paragraph"
- **Iterate:** Ask Claude to shorten/expand if needed

**Example:**
```
❌ PROBLEM:
You: "Summarize this article"
Claude: 500-word summary
You: "That's way too long"

✅ SOLUTION:
You: "Summarize this article in exactly 100 words, 3-5 bullet points, 
focusing on the main findings only"
Claude: [Right length, right format]
```

---

## Troubleshooting Workflow

When Claude isn't working:

1. **Identify the problem:** What exactly went wrong?
   - Wrong information? → Need sources
   - Vague output? → Need specificity
   - Forgot feedback? → Need Projects/instructions
   - Doesn't understand context? → Need background

2. **Diagnose the root cause:** Why did it fail?
   - Poor instructions? → Make them clearer
   - Missing context? → Provide background
   - Wrong tool? → Switch to different approach
   - Unrealistic expectations? → Adjust your ask

3. **Implement the fix:**
   - Reframe the prompt
   - Provide more context
   - Add specific constraints
   - Use Claude Projects
   - Try different phrasing

4. **Test the fix:** Did it work?
   - If yes, move forward
   - If no, try another approach

---

## Optimization: Getting Better Results

### Optimization Principle 1: Iterate Ruthlessly

**How:**
- Get Claude's first attempt
- Provide specific feedback
- Have Claude improve
- Repeat until satisfied

**Result:** Better outputs without changing your approach

---

### Optimization Principle 2: Be More Specific

**How:**
- Replace vague instructions with specific ones
- Provide context and constraints
- Use examples of what you want

**Result:** Claude understands and delivers better

---

### Optimization Principle 3: Use the Right Structure

**How:**
- Break complex tasks into steps
- Ask for step-by-step thinking
- Use templates or formats

**Result:** More thorough, organized outputs

---

### Optimization Principle 4: Leverage Persistent Context

**How:**
- Use Claude Projects for recurring work
- Upload relevant documents once
- Write clear system instructions

**Result:** Consistency across conversations

---

## Real-World Troubleshooting Examples

### Example 1: Customer Service Response

**Problem:** Claude's responses to customers are too formal

**Diagnosis:** No context about brand tone

**Fix:** Create Claude Project with:
- Brand voice guide (casual, friendly)
- Example customer emails
- System instruction: "Use our casual, friendly tone"

**Result:** Responses match brand

---

### Example 2: Technical Analysis

**Problem:** Claude's technical recommendations don't match your architecture

**Diagnosis:** Claude doesn't know your system

**Fix:** Upload architecture documentation and system design

**Result:** Recommendations align with your setup

---

### Example 3: Repetitive Task Quality

**Problem:** Claude categorizes support tickets inconsistently

**Diagnosis:** No consistent rules

**Fix:** Create Claude Project with:
- Categorization rules and examples
- System instruction: "Use these exact categories"
- Example categorized tickets

**Result:** Consistent categorization

---

## Key Takeaways

1. **Claude problems are usually fixable:** Identify the root cause
2. **Vagueness is the enemy:** Be specific and provide context
3. **Persistent context helps:** Use Claude Projects for consistency
4. **Iteration improves quality:** Provide feedback and refine
5. **Expectations matter:** Know what Claude is and isn't good at
6. **Learn from failures:** Each failure teaches you how to prompt better

---

## Self-Assessment: Can You?

- [ ] Identify when Claude gives wrong information
- [ ] Diagnose why Claude's output isn't good
- [ ] Provide effective feedback to Claude
- [ ] Use Claude Projects to fix consistency issues
- [ ] Optimize prompts for better results
- [ ] Know when to try a different approach
- [ ] Troubleshoot common Claude problems
