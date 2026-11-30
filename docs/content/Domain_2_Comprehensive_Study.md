# Domain 2: Workflow Design and Integration (18% of Exam)

> **AI Fluency connection: Delegation.** Decide which steps Claude can perform, which need collaboration, and which require human judgment.

## Version 1.1 Blueprint Focus

- Decompose complex work into sequenced tasks, prompts, and review points.
- Choose appropriate automation or human-AI collaboration for each step.
- Build repeatable templates, Projects, and clear handoffs for team consistency.
- Use feedback loops to diagnose degraded outputs and changing requirements.

## 🎯 Why This Matters: Building Claude Into Your Work

Domain 2 tests whether you can design workflows where Claude fits naturally and effectively. It's about understanding:
- When Claude is the right tool
- How Claude works best in a workflow
- Different roles Claude can play
- How to handle Claude's limitations in workflows

This is about strategic integration, not just technical implementation.

---

## Core Principle: Claude Fits Best When Used as a Draft-Writing Tool

Claude excels at generating drafts, suggestions, and analysis that humans then refine. Claude struggles when you need:
- Real-time interaction (Claude has response latency)
- Reliably recalling all context across conversations without appropriate configuration
- Guaranteed correctness (requires human verification)
- Final authority on decisions (needs human approval)

**The key insight:** Workflows that work best are those where:
1. Humans frame the problem clearly
2. Claude generates options/drafts/analysis
3. Humans evaluate and decide
4. Claude iterates based on feedback

---

## Three Workflow Patterns

### Pattern 1: The Draft-and-Refine Loop

**What it is:** You give Claude instructions, Claude generates a draft, you refine it, Claude revises.

**Best for:**
- Writing (emails, reports, documentation, marketing copy)
- Code (prototyping, bug fixing, refactoring)
- Analysis (summarizing, categorizing, brainstorming)
- Planning (outlining, structuring, organizing)

**Why it works:**
- Claude generates options faster than you could start from scratch
- You apply domain expertise and preferences to refine
- Claude learns from feedback and improves iterations

**Example:**
```
1. You: "Write an email to our client about project delays"
2. Claude: [Generates professional draft]
3. You: "More apologetic, less technical details"
4. Claude: [Refines based on feedback]
5. You: "Perfect, I'll send this"
```

**Red flags (this pattern won't work for):**
- When you need guaranteed accuracy (medical, legal, financial facts)
- When you can't quickly evaluate quality
- When the task requires expertise you don't have

---

### Pattern 2: The Expert-Guided Workflow

**What it is:** You provide deep expertise about your domain, Claude provides suggestions/analysis, you decide.

**Best for:**
- Domain-specific analysis (you're the expert)
- Validating Claude's output (you know what's right)
- Generating options for your decision
- Technical problem-solving (you can verify solutions)

**Why it works:**
- You can quickly spot errors (you're the expert)
- Claude generates ideas you might not think of alone
- You maintain final authority

**Example:**
```
1. You: "Here's our customer churn data for the last 2 years. 
   We use dynamic pricing. Sales team thinks competitors are undercutting us."
2. Claude: "Here are possible causes of churn: [analysis]"
3. You: "Actually, cause #3 doesn't apply; we fixed that in January.
   #1 and #2 seem right based on what I'm seeing."
4. Claude: "Given that, here are recommendations..."
5. You: "I'll test recommendation #2 and report back"
```

**Red flags (this pattern won't work for):**
- When you're NOT the domain expert
- When Claude's output is hard to verify
- When mistakes are expensive

---

### Pattern 3: The Augmentation Workflow

**What it is:** Claude handles a specific task within a larger human-driven process.

**Best for:**
- Repeating tasks (summarizing meeting notes, categorizing emails)
- Preparatory work (research, brainstorming, outlining)
- Scaling human expertise (templated analysis for multiple cases)
- Augmenting human judgment (generating options for human review)

**Why it works:**
- Frees humans for high-value work
- Claude handles repetitive parts
- Humans maintain control and oversight

**Example (Customer Support):**
```
1. Customer emails support with issue
2. Claude: Categorizes issue, drafts initial response options
3. Human: Reads options, selects best fit, personalizes if needed
4. Human: Sends response
5. If customer replies, Claude: Summarizes conversation, suggests next steps
```

**Red flags (this pattern won't work for):**
- When quality is hard to verify at scale
- When errors accumulate (bias, hallucinations)
- When you need real-time response (Claude has latency)

---

## Workflow Considerations: The 5 Key Questions

When designing a workflow using Claude, ask yourself:

### 1. Can a human quickly verify Claude's output?
- **If YES:** Easier integration, Claude can be more autonomous
- **If NO:** Need more human oversight and verification

**Example:**
- "Categorize these support tickets" → Easy to verify → Can automate more
- "Predict which customers will churn" → Hard to verify → Need human in loop

### 2. What's the cost of Claude being wrong?
- **If LOW:** More freedom to let Claude work independently
- **If HIGH:** More human checkpoints needed

**Example:**
- "Brainstorm marketing taglines" → Cost of error is low → Minimal verification
- "Summarize legal contract" → Cost of error is high → Thorough human review needed

### 3. Does Claude need to remember context across conversations?
- **If NO:** Use Claude Chat normally
- **If YES:** Need a workflow that provides context (Projects, file uploads, background knowledge)

**Example:**
- "Help me write this report" → No cross-conversation context needed
- "Review all our customer feedback over time" → Needs persistent context → Use Claude Projects

### 4. Can the task be framed clearly enough for Claude?
- **If YES:** Claude can likely handle it
- **If NO:** Need to break it into smaller, clearer subtasks

**Example:**
- "Summarize this meeting transcript" → Clear → Claude can do it
- "Identify the most important issues from all our customer data" → Vague → Need to frame better

### 5. Is real-time response required?
- **If NO:** Claude Chat works fine
- **If YES:** Might need Claude API for faster/integrated response

**Example:**
- "Generate a report by tomorrow" → No real-time needed → Claude Chat works
- "Reply to customers within 1 second" → Real-time needed → Consider API

---

## Common Workflow Mistakes to Avoid

### ❌ Mistake 1: Treating Claude Output As Final

**The trap:** Using Claude's output directly without verification

**Why it fails:** Claude can hallucinate, bias, or miss important context

**The fix:** Always build in a human review step, especially for:
- Customer-facing content
- Decisions with high stakes
- Factual claims
- Novel applications

---

### ❌ Mistake 2: Expecting Claude to Remember Across Conversations

**The trap:** Starting a new conversation expecting Claude to remember previous context

**Why it fails:** Available memory and its scope depend on the product, settings, and workspace. Do not assume a new conversation has all the context it needs.

**The fix:** Use Claude Projects for ongoing work, or provide context manually in each conversation

**Example of what doesn't work:**
```
Conversation 1: "I work in healthcare and use a lot of medical terminology"
Conversation 2: "What do you think about my new policy?" [Relevant context may not be available]
```

---

### ❌ Mistake 3: Over-Automating Claude Tasks

**The trap:** Building a workflow where Claude makes decisions autonomously

**Why it fails:** Removes human judgment and accountability

**The fix:** Keep humans in the decision loop:
- Claude generates options → Human chooses
- Claude summarizes → Human decides
- Claude drafts → Human reviews

---

### ❌ Mistake 4: Unclear Task Framing

**The trap:** Giving Claude vague instructions and expecting good output

**Why it fails:** Claude works best with clear context

**The fix:** Frame tasks with:
- What specifically you want
- Who will use it and how
- Any constraints or requirements
- Examples if helpful

**Compare:**
```
❌ "Write about AI" → Vague, broad
✅ "Write a 500-word executive summary of AI risks for 
   non-technical finance teams, focusing on 3-5 concrete risks 
   to our business operations"
```

---

## Workflow by Use Case

### Writing & Content
- **Pattern:** Draft-and-Refine Loop
- **Claude's role:** Generate drafts, refactor, polish
- **Human's role:** Decide tone/message, refine, approve
- **Verification:** Quick read-through (you can usually tell if writing quality is good)
- **Oversight needed:** Medium (some review before publishing)

### Analysis & Research
- **Pattern:** Expert-Guided Workflow
- **Claude's role:** Synthesize information, generate hypotheses
- **Human's role:** Validate findings, interpret, decide
- **Verification:** Cross-check against your domain knowledge
- **Oversight needed:** High (Claude might miss nuance)

### Repetitive Tasks (Email Categorization, Summarization)
- **Pattern:** Augmentation Workflow
- **Claude's role:** Categorize, summarize, extract
- **Human's role:** Spot-check results, intervene on edge cases
- **Verification:** Choose a review rate based on risk, error rates, and the consequences of missed errors
- **Oversight needed:** Medium-High (errors can accumulate)

### Brainstorming & Ideation
- **Pattern:** Brainstorm-and-Filter Loop
- **Claude's role:** Generate ideas
- **Human's role:** Filter, refine, choose best ideas
- **Verification:** None needed (it's brainstorming)
- **Oversight needed:** Low (choose best ideas afterward)

### Technical Problem-Solving
- **Pattern:** Expert-Guided (you're the technical expert)
- **Claude's role:** Suggest solutions, provide code, explain approaches
- **Human's role:** Test solutions, verify correctness, adapt
- **Verification:** Test/run the code
- **Oversight needed:** High (code quality matters)

---

## Integration With Other Tools

### Claude + Projects (For Persistent Context)

**When to use:** When Claude needs to remember information across multiple conversations

**Example:** Customer support using shared guidelines across conversations

**How it works:**
1. Upload customer docs/guidelines to Project
2. Claude can reference them in every conversation
3. No need to repeat context in each message

---

### Claude + Your Tools (APIs, Databases, Software)

**When to use:** When Claude needs to access real-time data or take actions

**Options:** Depending on the product and permissions, use supported connectors or an API integration. Alternatively, a human can provide approved data manually:

**Example workflow:**
1. You: "Summarize today's sales data"
2. Human: Pulls sales data from CRM
3. Human: Provides data to Claude
4. Claude: Summarizes
5. Human: Uses summary to inform decisions

Apply least-privilege access and verify that the integration is permitted by your organization's policies.

---

## Real-World Workflow Examples

### Example 1: Customer Support Augmentation

```
Customer Email → AI Categorization (Claude) 
  → Quality Check (Human 30 seconds) 
  → Draft Response (Claude) 
  → Edit if Needed (Human 2 min) 
  → Send (Human)

Result: Response time improves from 2 hours (fully manual) 
to 10 minutes (Claude-assisted)
```

### Example 2: Document Review Process

```
Legal Document → Claude Summarizes Key Clauses
→ Legal Team Reviews Summary Against Document
→ Legal Team Makes Approval Decision
→ Document Processed

Result: Lawyers spend 15 min reviewing Claude summary + 15 min 
document review = 30 min total (vs 60+ min if fully manual)
```

### Example 3: Marketing Campaign

```
Campaign Brief → Claude Generates Options (copy, angles, 
audience insights) → Marketing Team Reviews → Selects Best 
Concepts → Claude Refines → Final Review → Launch

Result: Campaign created in 2 hours vs 1 week of brainstorming
```

---

## Key Takeaways

1. **Claude is a draft tool:** Works best in iterative loops with human judgment
2. **Verify by risk:** Oversight depth = stakes of output
3. **Context matters:** Provide clear framing and background
4. **Keep humans in loop:** Especially for decisions
5. **Choose the right pattern:** Draft-and-Refine vs. Expert-Guided vs. Augmentation
6. **Know the limitations:** Memory depends on configuration; allow for latency and verify outputs

---

## Self-Assessment: Can You?

- [ ] Identify whether a task is suitable for Claude
- [ ] Choose the right workflow pattern for a use case
- [ ] Design verification steps into workflows
- [ ] Frame tasks clearly for Claude
- [ ] Handle Claude's output limitations
- [ ] Maintain human authority in Claude-assisted workflows
- [ ] Avoid common workflow mistakes

If you can check all these boxes, you've mastered Domain 2.
