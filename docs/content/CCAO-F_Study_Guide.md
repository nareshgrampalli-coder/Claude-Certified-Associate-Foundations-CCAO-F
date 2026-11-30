# Claude Certified Associate – Foundations (CCAO-F) Study Guide

> **Historical reference:** This guide describes the previous seven-domain blueprint and is retained for reference only. For current study, use the six current domain guides linked from the [home page](../../index.html), the [quick-start guide](QUICK_START.md), and the [AI Fluency 4D Framework](AI_Fluency_4D_Framework.md). Confirm the applicable exam version with Anthropic's official certification page.

## Exam Overview
- **Format**: 60-question multiple-choice exam (versions may have 70 questions)
- **Duration**: 120 minutes
- **Passing Score**: 720 out of 1000
- **Target Audience**: Consultants, sellers, delivery leads, and PMs using Claude as a productivity tool
- **Delivery**: Proctored online exam

---

## 7 Core Domains (Weighted by Importance)

### **Domain 1: Output Evaluation & Validation (21%) - MOST IMPORTANT**
**Key Concept**: Claude's output is a draft, not a finished product.

**What You Need to Know:**
- Hallucination detection: Claude can state incorrect information fluently and confidently
- Accuracy vs. Fluency: Fluency is NOT accuracy
- Fact-checking techniques: Verify depth based on output risk
- Identifying bias, inconsistencies, and completeness issues
- When human review is required
- How to edit, adapt, and format outputs for intended audience
- Working with Artifacts and structured data outputs

**Key Principles:**
- Low-stakes outputs (brainstorms): Quick skim for obvious errors
- High-stakes outputs (client deliverables, numbers): Source check everything
- Identify failure types: wrong facts, wrong format, wrong tone, wrong scope, refused task, lost context

**Practice Mindset:**
"Is this output correct, complete, and appropriate before I use it?"

---

### **Domain 2: Prompting & Task Execution (14%)**
**Key Concept**: Clear, specific prompts with context produce better outputs.

**What You Need to Know:**
- Prompt structure: task, audience, format, length, constraints
- Importance of context and source material
- Show vs. tell: Use examples (few-shot) rather than descriptions
- Specific feedback for iteration
- Ask Claude to "think first" for complex tasks
- Context management and preventing information loss
- Prompt improvement techniques

**Key Techniques:**
1. **Be clear and specific**: State the task, audience, format, length, constraints
2. **Give context**: Background, source material, examples matter more than clever wording
3. **Show, don't describe**: 1-2 examples of desired output beat a paragraph
4. **Iterate with specific feedback**: "Shorter, more formal, lead with recommendation"
5. **Ask for reasoning first**: For complex analysis, ask for a plan before the answer

**Practice Mindset:**
"Did I give Claude enough context and clarity to succeed?"

---

### **Domain 3: Product & Model Selection (12%)**
**Key Concept**: Choose the right Claude model and product for the job.

**What You Need to Know:**
- Claude.ai chat: General-purpose assistant for drafting, analysis, Q&A, file uploads, web search
- Claude Projects: Stateful, role-based tool with persistent instructions and knowledge
- Artifacts: For shareable, formatted outputs (code, documents, designs)
- Research capability: Web search and cited source analysis
- Code execution: Data analysis and computation
- Model selection trade-offs:
  - **Claude 3.5 Opus**: Most capable, highest cost, slowest
  - **Claude 3.5 Sonnet**: Best balance of speed, capability, cost
  - **Claude 3.5 Haiku**: Fastest, cheapest, good for simple tasks
- Use case matching: Which product feature fits which scenario?

**Key Decision Matrix:**
- Drafting/Analysis → Claude.ai
- Recurring workflows with context → Projects
- Shareable outputs → Artifacts
- Web research needed → Research
- Data analysis → Code execution

---

### **Domain 4: Workflow Integration & Solution Design (16%)**
**Key Concept**: Design workflows that leverage Claude's strengths appropriately.

**What You Need to Know:**
- Task decomposition and workflow design
- When to use Claude vs. when humans must stay in the loop
- Research, analysis, and planning workflows
- Using Projects for recurring use cases
- Workflow optimization for efficiency
- Integration patterns with other tools
- When Claude is appropriate vs. inappropriate

**Workflow Patterns:**
1. Research → Analysis → Synthesis → Actionable plan
2. Break complex tasks into smaller steps
3. Use Claude for generation/analysis, humans for judgment/approval
4. Know when delegation to Claude is appropriate

---

### **Domain 5: Configuration & Knowledge Management (12%)**
**Key Concept**: Set up Claude Projects and knowledge sources properly.

**What You Need to Know:**
- Project instructions vs. project knowledge vs. personal preferences
- Knowledge sources: When and how to use them
- Skills: What they are and when to integrate them
- Connectors: Integrating with external tools
- Scoped memory: Keeping work streams isolated
- When to use instructions vs. knowledge sources
- Best practices for organizing recurring workflows

**Key Configurations:**
- **Instructions**: System-level guidance for how Claude should behave
- **Knowledge Sources**: Documents/data Claude references for specific domain knowledge
- **Skills**: Pre-built capabilities for extended functionality
- **Memory**: Persistent context across sessions

---

### **Domain 6: Governance, Risk & Responsible Use (15%)**
**Key Concept**: Use Claude ethically and within organizational guidelines.

**What You Need to Know:**
- Anthropic Usage Policy: Appropriate vs. inappropriate use cases
- Data confidentiality judgment calls: What can be pasted where, under which plan
- GDPR, HIPAA, FedRAMP compliance considerations
- Ethical AI: Bias, fairness, transparency
- Identifying appropriate vs. inappropriate use cases
- Following organizational AI governance policies
- Risk assessment and mitigation
- When third-party Skills/connectors introduce risk

**Key Judgment Calls:**
- Data sensitivity: What information can go into Claude?
- Personal/confidential data: When is it risky to share?
- Use case appropriateness: Is this a suitable Claude application?
- Transparency: Should users know Claude was used?

---

### **Domain 7: Troubleshooting & Optimization (10%)**
**Key Concept**: Diagnose problems and improve performance.

**What You Need to Know:**
- Failure type identification: wrong facts, wrong format, wrong tone, wrong scope, refused task, lost context
- Diagnosis before re-prompting
- Fixing weak outputs: What change to make first
- Workflow optimization for efficiency
- Adjusting approach based on feedback and results
- Debugging LLM system failures
- Performance tuning (speed vs. cost vs. quality)

**Troubleshooting Framework:**
1. **Identify the failure type**: What went wrong specifically?
2. **Diagnose the root cause**: Missing context? Unclear prompt? Wrong model?
3. **Make targeted fix**: Change one thing based on diagnosis
4. **Verify improvement**: Did it work?

---

## Study Strategy & Practice Tips

### **Priority Order (Based on Exam Weighting)**
1. **Output Evaluation & Validation (21%)** ← Start here and spend most time
2. **Workflow Integration & Solution Design (16%)**
3. **Governance & Responsible Use (15%)**
4. **Prompting & Task Execution (14%)**
5. **Product & Model Selection (12%)**
6. **Configuration & Knowledge Management (12%)**
7. **Troubleshooting & Optimization (10%)**

### **Key Testing Mindsets**
✓ **Scenario-based thinking**: Most questions put you in realistic workplace scenarios
✓ **Practical judgment**: Exam tests decision-making, not isolated facts
✓ **Risk-aware**: Consider stakes, compliance, data sensitivity
✓ **Workflow-focused**: Think about end-to-end process, not single prompts
✓ **User-centric**: Consider audience, appropriate tool, output format

### **What This Exam is NOT Testing**
✗ Prompt engineering tricks or clever syntax
✗ Specific API implementation details
✗ Python/coding skills (this is for non-technical roles)
✗ Advanced capability memorization
✗ Marketing or sales techniques

### **Study Recommendations**
1. **Read the official exam guide** (get from Anthropic/certification site)
2. **Practice with realistic scenarios**: Think about how YOU would use Claude
3. **Take multiple full-length practice exams** under timed conditions
4. **Review explanations**: Learn WHY answers are correct/incorrect
5. **Focus on Domain 1**: Output evaluation is 21% of the test
6. **Study use cases**: Real-world applications matter more than theory

---

## Common Question Types to Expect

### Type 1: Output Evaluation
*"Claude produced this output. What issue should you identify first?"*
- Look for: Hallucinations, bias, incompleteness, format problems
- Answer: Identify the most critical issue for the use case

### Type 2: Prompt Improvement
*"Your first prompt produced a weak output. What should you change?"*
- Look for: Missing context, unclear requirements, vague instructions
- Answer: Most direct fix that addresses root cause

### Type 3: Product Selection
*"You need to do X. Which Claude product/model is best?"*
- Look for: Speed, cost, capability, features needed
- Answer: Best fit for stated requirements

### Type 4: Workflow Design
*"You need to build a recurring workflow. What's the best approach?"*
- Look for: Automation opportunities, human judgment points, iteration
- Answer: Most efficient and appropriate design

### Type 5: Governance & Risk
*"Should you use Claude for this use case?"*
- Look for: Data sensitivity, compliance needs, ethical concerns
- Answer: Risk assessment and appropriate safeguards

### Type 6: Troubleshooting
*"Claude's output has a problem. What's the most likely cause?"*
- Look for: Root cause analysis, not just symptoms
- Answer: Diagnosis before re-prompting

---

## Quick Reference: Domain Weights & Focus

| Domain | Weight | Why It Matters |
|--------|--------|----------------|
| Output Evaluation | 21% | Claude's output is a draft; your judgment is critical |
| Workflow Integration | 16% | Design workflows that leverage Claude appropriately |
| Governance & Risk | 15% | Use Claude ethically and within policy |
| Prompting | 14% | Good prompts lead to better outputs |
| Product Selection | 12% | Right tool for the right job |
| Configuration | 12% | Set up Claude correctly for recurring work |
| Troubleshooting | 10% | Diagnose and fix problems efficiently |

---

## Next Steps

1. **Review this guide** and understand each domain
2. **Take a diagnostic exam** (available free online)
3. **Identify weak domains** based on diagnostic results
4. **Deep-dive study**: Focus on highest-weight, lowest-score domains
5. **Practice with realistic scenarios**: Think like a Claude user, not a technician
6. **Take full-length practice exams** under timed conditions (120 minutes)
7. **Review all incorrect answers**: Understand WHY you missed them
8. **Exam day**: Remember—this is testing your judgment, not memorization

---

## Useful Resources

- **Official Exam Guide**: Contact Anthropic or certification provider
- **Claude Documentation**: claude.ai/docs
- **Practice Exams**: Available from exam providers (Udemy, etc.)
- **Study Communities**: Look for CCAO-F study groups online
- **Free Diagnostic**: Most certification sites offer a free diagnostic exam

---

## Final Exam Tips

✓ **Read questions carefully**: Plausible wrong answers are common
✓ **Consider context**: Most questions have real-world scenarios
✓ **Think about risk**: Data sensitivity, compliance, ethical concerns matter
✓ **Identify the BEST answer**: Not just a good one
✓ **Manage time**: 60 questions in 120 minutes = 2 minutes per question
✓ **Flag and return**: Skip hard questions, come back after easier ones
✓ **Verify your reasoning**: Why is your chosen answer correct?

---

**Last Updated**: November 2026
**Exam Status**: CCAO-F v1.1 (70 questions, 120 minutes)
