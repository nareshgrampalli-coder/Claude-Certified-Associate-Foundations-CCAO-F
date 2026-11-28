# CCAO-F Quick Reference Cheat Sheet

## The 7 Domains at a Glance

| Domain | Weight | Core Principle | Key Skills |
|--------|--------|-----------------|------------|
| **Output Evaluation** | 21% | Claude's output is a draft | Hallucination detection, fact-checking, bias identification |
| **Workflow Integration** | 16% | Humans keep final authority | Task decomposition, workflow design, human-in-loop |
| **Governance & Risk** | 15% | Use Claude responsibly | Data confidentiality, appropriate use cases, compliance |
| **Prompting** | 14% | Clear context wins | Prompt structure, iteration, specific feedback |
| **Product Selection** | 12% | Right tool for the job | Chat vs. Projects vs. API, model trade-offs |
| **Configuration** | 12% | Set up for success | Instructions vs. Knowledge, Projects, Memory |
| **Troubleshooting** | 10% | Diagnose first | Failure types, root cause analysis |

**Remember**: Domain 1 (Output Evaluation) is 21%—spend most study time here!

---

## Domain 1: Output Evaluation (21%) - THE MOST IMPORTANT

### Key Principle
> Claude's output is a DRAFT, not a finished product.
> Fluency ≠ Accuracy

### 5 Evaluation Issues to Catch

1. **Hallucination**: Confident false information
   - Fix: Verify against authoritative sources
   - Risk Level: HIGH (especially numbers, dates, quotes)

2. **Bias**: One-sided perspective, missing viewpoints
   - Fix: Ask for multiple perspectives, balanced coverage
   - Risk Level: MEDIUM-HIGH (especially in analysis)

3. **Inconsistency**: Output contradicts itself or provided data
   - Fix: Identify contradiction, ask Claude to reconcile
   - Risk Level: HIGH (shows logical error)

4. **Incompleteness**: Missing important information or perspectives
   - Fix: Specify what's missing, ask for addition
   - Risk Level: MEDIUM (depends on use case)

5. **Format Issues**: Output doesn't match required format
   - Fix: Reformat or ask Claude to fix
   - Risk Level: LOW (easy fix) but blocks use

### "Verify by Risk" Matrix

| Situation | Verification Depth | Example |
|-----------|-------------------|---------|
| **Low Risk** | Skim for obvious errors | Brainstorm ideas, creative writing |
| **Medium Risk** | Check key facts | Customer-facing FAQ, internal report |
| **High Risk** | Thorough verification | Financial figures, legal disclaimers, medical info |
| **Critical Risk** | Expert review required | Legal docs, compliance statements, clinical decisions |

### Questions to Ask Yourself
- [ ] Does this output cite its sources?
- [ ] Are specific facts (numbers, dates) verifiable?
- [ ] Does it cover multiple perspectives or just one side?
- [ ] Is the format correct for how it will be used?
- [ ] Does it match the source material I provided?
- [ ] Could this output mislead my audience?
- [ ] Should a human expert review this before use?

---

## Domain 2: Prompting (14%)

### The 5 Pillar Prompt Structure

**Use this structure for 90% of your prompts:**

```
1. TASK: What do you want Claude to do?
   "Summarize the key findings"

2. CONTEXT: What background does Claude need?
   "From this Q3 earnings report..."

3. AUDIENCE: Who will use this output?
   "For CFO (needs financial metrics, not technical details)"

4. FORMAT: How should output be structured?
   "As a 3-5 bullet list"

5. CONSTRAINTS: What to include/exclude?
   "Focus on profitability, don't include regional breakdowns"
```

**Example Bad Prompt**: "Summarize this for me"  
**Example Good Prompt**: "Summarize this Q3 earnings report (focus: revenue and profit) in 5 bullets for the CEO (needs high-level insights, not details) "

### Iteration Principles

| Bad Feedback | Good Feedback |
|--------------|---------------|
| "Make it better" | "Add specific examples, reduce jargon, lead with recommendation" |
| "More professional" | "Use formal tone, remove exclamation marks, cite sources" |
| "I don't like it" | "The order is confusing; put recommendations first" |

### The "Show, Don't Tell" Rule

**❌ This doesn't work:**
"Write an email in a friendly but professional tone"

**✓ This works:**
"Use this email as a reference for tone and style: [example email]. Write a similar email to..."

---

## Domain 3: Product & Model Selection (12%)

### Claude Product Comparison

| Product | Use Case | Key Feature |
|---------|----------|------------|
| **Claude.ai** | One-time analysis, brainstorms, general Q&A | Web search, file upload, artifacts |
| **Projects** | Recurring workflows, team work, persistent context | Instructions + Knowledge + Memory |
| **Artifacts** | Shareable outputs | Formatted code, HTML, documents |
| **API** | Custom integrations, production systems | Developer access, custom deployment |

### Model Comparison

| Model | Speed | Capability | Cost | Best For |
|-------|-------|-----------|------|----------|
| **Opus** | Slowest | Highest | Highest | Complex reasoning, once if needed |
| **Sonnet** | Medium | Very Good | Medium | 90% of tasks (best default) |
| **Haiku** | Fastest | Good | Lowest | Simple tasks, high volume |

**Default Choice**: Sonnet (best balance for almost everything)

### Feature Quick Reference

- **Research**: Needed? → Requires current info or web search
- **Code Execution**: Needed? → Requires data analysis or computation
- **Memory**: Needed? → Personal Projects for recurring work
- **Skills**: Needed? → Special capabilities (web browsing, integrations)

---

## Domain 4: Workflow Integration (16%)

### Core Principle: Humans Keep Final Authority

**High-Stakes Decisions Require Human Review:**
- Financial decisions (budgets, investments)
- Legal/compliance decisions
- HR decisions (hiring, termination)
- Medical decisions
- Large resource allocation

**Low-Stakes Decisions Can Be Claude-Driven:**
- Brainstorming
- Drafting
- Summarizing
- Analysis (for human review)

### Workflow Pattern: Research → Analysis → Synthesis

```
Step 1: Research (Claude gathers information)
   ↓
Step 2: Analysis (Claude analyzes, identifies patterns)
   ↓
Step 3: Synthesis (Claude creates actionable recommendations)
   ↓
Step 4: Human Review & Decision (Human decides, takes responsibility)
```

---

## Domain 5: Configuration (12%)

### Instructions vs. Knowledge Sources

| Instructions | Knowledge Sources |
|--------------|-------------------|
| **What**: System-level behavior | **What**: Reference documents/data |
| **Example**: "Be professional but friendly" | **Example**: Company policies, brand guidelines |
| **Updates**: Change behavior | **Updates**: Add/update reference material |
| **When to use**: Style, tone, approach | **When to use**: Facts, procedures, data |

### Project Setup Checklist
- [ ] Clear system instructions (how Claude should behave)
- [ ] Relevant knowledge sources (documents to reference)
- [ ] Optional: Custom skills for extended capabilities
- [ ] Optional: Memory for recurring users

---

## Domain 6: Governance & Risk (15%)

### Data Confidentiality: The Critical Questions

**Before pasting data into Claude.ai:**

1. Is this personally identifiable information (PII)? → Be careful
2. Is this regulated (HIPAA, GDPR, financial)? → Use API, not Chat
3. Would disclosure hurt someone? → Don't share
4. Is this a client secret? → Check permissions first
5. Can I paste this under my company's data policy? → Verify

### Use Case Appropriateness Filter

**RED FLAGS** (Inappropriate for Claude):
- Autonomous employment decisions (layoffs, hiring without review)
- Sole source for medical/legal advice
- Safety-critical systems without human verification
- Explicit content generation
- Deceptive applications

**GREEN FLAGS** (Appropriate for Claude):
- Analysis and recommendations (with human review)
- Content drafting for human editing
- Brainstorming and idea generation
- Data summarization and insights
- Learning and skill development

---

## Domain 7: Troubleshooting (10%)

### Failure Type Diagnosis

**Before reprompting, identify the problem:**

| Failure | Symptom | Fix |
|---------|---------|-----|
| **Hallucination** | False facts stated confidently | Provide source material or verify facts |
| **Wrong Scope** | Good output but wrong topic | Clarify what to focus on |
| **Wrong Format** | Content is right but format is wrong | Specify format (CSV, JSON, bullet list, etc.) |
| **Wrong Tone** | Message but wrong voice/style | Provide example of desired tone |
| **Lost Context** | Refers to info not in conversation | Restate context or provide source |
| **Insufficient Capability** | Task is beyond Claude's ability | Break into simpler subtasks |

### Troubleshooting Framework

```
1. IDENTIFY: What's wrong specifically?
2. DIAGNOSE: What caused it?
3. FIX: Make one targeted change
4. VERIFY: Did it work?
```

**❌ Bad**: "Fix this code"  
**✓ Good**: "Line 15 has a logic error. The loop condition should check `count < limit` not `count <= limit`. Fix that line."

---

## Exam Day Quick Tips

### Time Management
- 2 minutes per question average
- 1-1.5 minutes for easy questions
- 2-2.5 minutes for medium
- Flag hard ones, return at end

### Question Strategy
1. Read scenario carefully
2. Predict answer before looking at options
3. Read all options (some are deceptive)
4. Pick the BEST, not just GOOD
5. Verify reasoning: "Why is this right?"

### Decision Framework for Tough Questions
1. What domain is this testing?
2. What's the risk level of the scenario?
3. Would a responsible professional do X or Y?
4. Which answer best protects quality/ethics?
5. If still unsure, pick the most conservative choice

---

## The 80/20 Principle

**Study Focus for Maximum Impact:**

- **80% of your study**: Domain 1 (Output Evaluation) - 21%
- **15% of your study**: Domains 2, 3, 4 (Prompting, Products, Workflows)
- **5% of your study**: Domains 5, 6, 7 (Technical configuration, governance, troubleshooting)

**Why**: Domain 1 is both the heaviest weight AND the most practical skill you'll use

---

## Final Mindset

**You're not being tested on:**
- Memorizing Claude's exact capabilities
- Knowing advanced technical details
- Becoming a data scientist
- Writing code

**You ARE being tested on:**
- Practical judgment: "Should I use Claude for this?"
- Quality evaluation: "Is this output ready to use?"
- Risk awareness: "What could go wrong?"
- Professional workflow: "How does Claude fit in?"
- Appropriate use: "Is this ethical and responsible?"

**Think like a consultant, not a technician.**

---

## Quick Self-Check Before Exam

Can you answer these?

✓ Define hallucination in Claude's context  
✓ Explain why verification depth should match output risk  
✓ Name 3 evaluation issues you'll check for  
✓ Describe the 5-part prompt structure  
✓ Explain when to use Projects vs. Chat  
✓ Identify when humans must stay in control  
✓ Explain Instructions vs. Knowledge in Projects  
✓ List 2 data confidentiality risks  
✓ Diagnose a Claude failure before fixing it  

**If yes to all**: You're ready!  
**If no to any**: Deep dive that domain before exam

---

## The Winning Attitude

> "Claude is a tool. It's powerful but imperfect. My job is to use it wisely, evaluate its output critically, and know when to bring in human judgment. This exam tests that wisdom."

Go get certified! 🎯

