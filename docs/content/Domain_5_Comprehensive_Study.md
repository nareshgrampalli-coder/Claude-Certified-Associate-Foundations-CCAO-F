# Domain 5: Capability, Model, and Context Selection (15% of Exam)

> **AI Fluency connection: Delegation and Description.** Match the task to a suitable capability, model, and context, then give Claude what it needs to succeed.

## Version 1.1 Blueprint Focus

- Select Claude features and model tiers based on task complexity, quality, latency, and cost.
- Decide when higher effort or extended thinking is justified; confirm current availability and limits.
- Manage context budgets, prioritize relevant sources, and avoid burying critical information in long contexts.
- Use deterministic tools such as calculators, databases, or code execution when they are better suited than generated text.

## 🎯 Why This Matters: Choosing the Right Tool

Domain 5 is about knowing which Claude product/tool fits your use case. It's not "Claude vs. competitors" but "which Claude tool is best for this job?"

---

## Core Principle: Match Tool to Task

The right tool depends on:
- Conversation needs (one-off vs. ongoing)
- Context requirements (memory, documents)
- Integration needs (API vs. web)
- Scale and speed (latency requirements)
- Cost considerations

---

## Claude Product Options

Claude.ai includes features such as chat, Projects, and Artifacts; availability
depends on the plan and settings. Chat supports interactive work, Projects
organize recurring context, and Artifacts present outputs such as documents or
interactive content in a separate workspace.

### Option 1: Claude.ai (Web Chat)

**What it is:** Web browser interface to Claude

**Best for:**
- One-off conversations
- Quick questions/brainstorming
- Prototyping ideas before scaling
- Low-tech workflows
- When you don't need integration

**Considerations:**
- Memory, connectors, and other features depend on the plan and settings
- Check permissions and data-handling terms before connecting tools
- For custom programmatic integration, evaluate the Claude API

**Example use case:**
```
Marketing manager asks: "Help me brainstorm campaign angles for Q4"
→ Uses Claude.ai
→ Gets ideas in real-time
→ Shares ideas with team manually
```

---

### Option 2: Claude Projects

**What it is:** Web interface with persistent context (documents, instructions, files)

**Best for:**
- Ongoing work that needs shared instructions and reference material
- Keeping guidelines/docs with Claude
- Collaborative projects (share with team)
- When you need context available every conversation
- Medium-scale workflows

**Key features:**
- Upload files/documents Claude can reference
- Write project instructions that guide responses
- Share projects with team members when supported by the plan
- Conversation history within project

**Example use case:**
```
Legal team has an ongoing contract review project:
1. Upload company policies, compliance guidelines, templates
2. Set instructions: "Always check contracts against these policies"
3. Each conversation, Claude has this context available
4. Team members can share and collaborate on the project
5. Much faster than providing context in each conversation
```

---

### Option 3: Claude API

**What it is:** Programmatic access to Claude for developers

**Best for:**
- Integrating Claude into your applications
- Automating workflows at scale
- Real-time, low-latency requirements
- Building Claude-powered features
- High-volume usage
- Custom systems/platforms

**Key features:**
- API calls from your code/systems
- Programmatic configuration and integration
- Ability to build monitoring and error handling
- Usage-based pricing and rate limits that vary by configuration

**Example use case:**
```
SaaS company wants to offer Claude-powered email categorization:
1. Build API integration
2. Customer support team uses SaaS interface
3. Claude categorizes emails automatically
4. Team reviews and handles each category
5. Scales to 10,000 emails/day without manual work
```

---

## Comparison: Which Tool?

| Need | Claude.ai | Projects | API |
|------|-----------|----------|-----|
| **One-off conversation** | ✅ Perfect | ❌ Overkill | ❌ Overkill |
| **Ongoing context** | Memory and settings vary | Project knowledge and instructions | Application supplies context |
| **Team collaboration** | Depends on plan and sharing settings | Project sharing depends on plan | Application controls access |
| **Integration with tools** | Supported connectors depend on plan | Supported connectors depend on plan | Developer-built integrations |
| **Automation/scale** | Depends on product features | Depends on product features | Programmatic workflows |
| **Low technical skills** | Generally accessible | Generally accessible | Requires development |
| **Cost** | Check plan pricing | Check plan and usage limits | Usage-based; estimate for workload |

---

## Decision Framework: Which Tool?

**Start with these questions:**

1. **Is this a one-time task or ongoing?**
   - One-time → Claude.ai
   - Ongoing → Projects or API

2. **Will you need context/documents across conversations?**
   - No → Claude.ai
   - Yes → Projects (if manual) or API (if integrated)

3. **Do you need real-time integration with other systems?**
   - No → Claude.ai or Projects
   - Yes → API

4. **What's the scale and operating cost?**
   - Compare usage, plan limits, maintenance, and the cost of building an integration.

5. **Who is the user? Do they need technical skills?**
   - Non-technical → Claude.ai or Projects
   - Technical/Developer → API

**Apply this:**
```
Marketing manager: "I need Claude to help with campaign ideas"
1. One-time or ongoing? → Ongoing (working with team)
2. Need context? → Yes (brand guidelines, past campaigns)
3. Need integration? → No
4. Scale? → Maybe 10-20 times in campaign
5. User skills? → Non-technical

Answer: Claude Projects (upload brand docs, share with team, persistent context)
```

---

## Claude Models

Compare available models on your actual task: quality, latency, cost, context
window, and required capabilities such as vision. Model availability and
specifications change, and a model that works for one task is not necessarily
best for another. Use representative examples to evaluate candidates and check
the current [official model overview](https://platform.claude.com/docs/en/models/overview).

---

## Common Selection Mistakes

### ❌ Mistake 1: Over-Engineering Simple Tasks

**The trap:** Using API or Projects for something Claude.ai handles fine

**Why it fails:** Adds complexity and cost unnecessarily

**The fix:** Start simple (Claude.ai), scale up only if needed

---

### ❌ Mistake 2: Underestimating Context Needs

**The trap:** Starting with Claude.ai, realizing you need recurring context

**Why it fails:** Relevant context may be missing or inconsistent between conversations

**The fix:** Consider a Project when recurring work needs shared reference material and instructions

---

### ❌ Mistake 3: Building API Integration Too Early

**The trap:** Assuming you need to build a system before testing Claude

**Why it fails:** Wastes engineering time

**The fix:** Prototype with Claude.ai or Projects first, then build API if proven worthwhile

---

## Real-World Scenario: Product Selection

### Scenario: Customer Support Company

**Goal:** Use Claude to help support team handle tickets faster

**Exploration (Phase 1):** Claude.ai
```
1. Confirm organizational policy and the approved service and settings.
2. Prototype using synthetic or appropriately de-identified tickets.
3. Measure categorization quality, response accuracy, and time saved with human review.
```

**Scaling (Phase 2):** Claude Projects
```
1. Check authorization and upload current, approved FAQs, policies, and templates
2. Set instructions: "Categorize by type and suggest response"
3. Support team uses Claude Projects for every ticket
4. Much faster than starting fresh each time
```

**Integration (Phase 3):** Claude API
```
1. If the team grows to handle 1000+ tickets/day
2. Business case exists to build automated system
3. Integrate Claude API into support platform
4. API categorizes tickets automatically
5. Apply risk-based review and escalation, monitor misclassifications, and adjust controls as needed
```

**Result:** Started simple, scaled to complex based on actual need

---

## Key Takeaways

1. **Start simple:** Claude.ai for prototyping
2. **Scale thoughtfully:** Use Projects when context is needed
3. **Integrate strategically:** Use API when automated/scalable
4. **Match tool to task:** Don't over-engineer
5. **Consider your team:** Technical vs. non-technical
6. **Think about cost:** Compare actual plan and API costs for the workload

---

## Self-Assessment: Can You?

- [ ] Choose between Claude.ai, Projects, and API
- [ ] Understand when to use each tool
- [ ] Avoid over-engineering simple tasks
- [ ] Recognize when to scale from one tool to another
- [ ] Explain trade-offs of different products
- [ ] Match model selection to task complexity
