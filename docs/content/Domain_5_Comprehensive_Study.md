# Domain 5: Product & Model Selection (12% of Exam)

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

### Option 1: Claude.ai (Web Chat)

**What it is:** Web browser interface to Claude

**Best for:**
- One-off conversations
- Quick questions/brainstorming
- Prototyping ideas before scaling
- Low-tech workflows
- When you don't need integration

**Limitations:**
- No persistent memory between conversations
- No integration with your tools/systems
- Can't automate workflows
- Manual copy-paste for context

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
- Ongoing projects that need memory
- Keeping guidelines/docs with Claude
- Collaborative projects (share with team)
- When you need context available every conversation
- Medium-scale workflows

**Key features:**
- Upload files/documents Claude can reference
- Write custom instructions Claude always follows
- Share projects with team members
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
- Fast response times
- Full customization
- Scale to millions of requests
- Cost-effective at scale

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
| **Ongoing context** | ❌ No memory | ✅ Perfect | ✅ Possible |
| **Team collaboration** | ⚠️ Manual sharing | ✅ Built-in | ⚠️ Needs setup |
| **Integration with tools** | ❌ Manual | ❌ Manual | ✅ Perfect |
| **Automation/scale** | ❌ No | ⚠️ Limited | ✅ Perfect |
| **Low technical skills** | ✅ Easy | ✅ Easy | ❌ Requires dev |
| **Cost-effective scaling** | ❌ Expensive at scale | ⚠️ Medium | ✅ Best |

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

4. **What's the scale? How many times will you use Claude?**
   - <10 times → Claude.ai
   - 10-1000 times → Projects
   - 1000+ times → API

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

## Claude Models (For API Users)

If you're using the API, you need to pick which Claude model:

### Claude 3.5 Sonnet (Current recommendation)
- **Best for:** Most use cases
- **Speed:** Fast
- **Capability:** Strong (handles complex tasks)
- **Cost:** Moderate
- **When to choose:** Most tasks, good balance

### Claude 3 Opus
- **Best for:** Most complex reasoning
- **Speed:** Slower
- **Capability:** Strongest (best for hardest problems)
- **Cost:** Higher
- **When to choose:** Only when Sonnet isn't capable enough

### Claude 3 Haiku
- **Best for:** Simple, fast tasks
- **Speed:** Very fast
- **Capability:** Basic
- **Cost:** Cheapest
- **When to choose:** Only when speed/cost is critical and task is simple

**General guidance:** Use Sonnet unless you have a specific reason not to.

---

## Common Selection Mistakes

### ❌ Mistake 1: Over-Engineering Simple Tasks

**The trap:** Using API or Projects for something Claude.ai handles fine

**Why it fails:** Adds complexity and cost unnecessarily

**The fix:** Start simple (Claude.ai), scale up only if needed

---

### ❌ Mistake 2: Underestimating Context Needs

**The trap:** Starting with Claude.ai, realizing you need recurring context

**Why it fails:** Have to re-upload context each conversation

**The fix:** If you'll use Claude 2+ times with same context → use Projects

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
1. Manager tries Claude.ai with actual tickets
2. Finds Claude can categorize and suggest responses in seconds
3. Verifies this saves significant time
```

**Scaling (Phase 2):** Claude Projects
```
1. Upload company FAQs, policies, ticket templates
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
5. Team only handles edge cases
```

**Result:** Started simple, scaled to complex based on actual need

---

## Key Takeaways

1. **Start simple:** Claude.ai for prototyping
2. **Scale thoughtfully:** Use Projects when context is needed
3. **Integrate strategically:** Use API when automated/scalable
4. **Match tool to task:** Don't over-engineer
5. **Consider your team:** Technical vs. non-technical
6. **Think about cost:** API is cheapest at scale

---

## Self-Assessment: Can You?

- [ ] Choose between Claude.ai, Projects, and API
- [ ] Understand when to use each tool
- [ ] Avoid over-engineering simple tasks
- [ ] Recognize when to scale from one tool to another
- [ ] Explain trade-offs of different products
- [ ] Match model selection to task complexity
