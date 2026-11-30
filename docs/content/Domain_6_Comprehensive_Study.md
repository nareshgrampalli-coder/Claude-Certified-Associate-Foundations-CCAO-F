# Domain 6: Configuration and Knowledge Management (15% of Exam)

> **AI Fluency connection: Description and Diligence.** Configure reusable behavior and maintain the accuracy, authorization, and freshness of its sources.

## Version 1.1 Blueprint Focus

- Set up Projects, custom instructions, shared knowledge, and connector access for a defined use case.
- Use Skills to package repeatable instructions and Artifacts for structured deliverables where appropriate.
- Maintain source ownership, versioning, permissions, and a review schedule.
- Detect stale or conflicting knowledge and configuration sprawl; test changes and monitor for drift.

## 🎯 Why This Matters: Setting Claude Up Right

Domain 6 is about configuring Claude properly for your use case. It includes Claude Projects, system prompts, file uploads, and knowledge bases.

---

## Core Principle: Configuration Shapes Behavior

How you configure Claude affects how it performs. Good configuration makes Claude more helpful; bad configuration leads to frustration.

---

## Claude Projects Configuration

### What is a Claude Project?

A Claude Project is a workspace where you can:
- Keep files and documents
- Store custom instructions
- Collaborate with team members
- Maintain conversation history
- Keep context persistent

### Setting Up a Project

**Step 1: Create the Project**
1. Go to Claude Projects
2. Click "Create a new project"
3. Name it clearly (e.g., "Customer Support Assistant")
4. Add description of its purpose

**Step 2: Add Documents/Files**
1. Upload files Claude should know about:
   - Company guidelines and policies
   - Product documentation
   - FAQ templates
   - Training materials
   - Standard procedures
2. Claude can read: PDFs, text, images, documents
3. Project knowledge is available as context; verify that Claude used the relevant source

**Step 3: Write Custom Instructions**
1. Set project instructions that apply to conversations in the project
2. Example instruction: "You are a customer support specialist. Always cite our policies. Be empathetic. Offer specific solutions."
3. Instructions persist across conversations in this project

**Step 4: Invite Team Members**
1. Share the project with authorized team members when your plan supports sharing
2. Check the permissions for project knowledge, instructions, and individual conversations
3. Share individual conversations separately when appropriate

---

## Project Instructions and System Prompts

### What are System Instructions?

Project instructions provide guidance across conversations in a project. API system prompts provide application-level instructions for an API request. Both guide behavior, but neither guarantees compliance; test and review outputs.

**Example instructions:**

```
"You are a technical documentation writer. 
- Always assume non-technical audience
- Use simple language, avoid jargon
- Structure with clear headings and bullet points
- Include 'why' not just 'how'
- Cite sources for technical claims"
```

### Writing Good Instructions

**Do:**
- Be clear and specific
- State Claude's role
- Explain constraints and rules
- Give examples of desired behavior
- Keep them focused (don't make them too long)

**Don't:**
- Assume Claude knows your domain
- Use vague language ("be better," "make it professional")
- Include contradictory rules
- Make instructions longer than needed

**Example evolution:**

```
❌ WEAK: "Be helpful"
✅ BETTER: "You are a customer support agent"
✅ BEST: "You are a customer support specialist for a B2B SaaS company.
        When customers ask for help:
        1. Understand their specific situation (ask clarifying questions)
        2. Cite relevant documentation
        3. Provide step-by-step solutions
        4. Offer to escalate if unsolved
        Always be empathetic and professional."
```

---

## File Uploads & Knowledge Bases

### What Files Can Claude Access?

Claude can read:
- **Text files** (.txt, .md, .csv)
- **Documents** (.pdf, .docx)
- **Images** (.jpg, .png)
- **Data files** (.json, .xml)
- **Code** (.py, .js, .java, etc.)

### Best Practices for File Uploads

**Organization:**
- Name files clearly ("Brand_Guidelines_2024.pdf" not "doc1.pdf")
- Organize related files together
- Remove outdated versions
- Use consistent naming

**Content:**
- Keep files focused (one topic per file when possible)
- Remove sensitive information
- Use clear structure and headers
- Include table of contents for long documents

**Example Project File Structure:**
```
Company Policies/
  - Return_Policy.pdf
  - Data_Privacy_Policy.pdf
  - Code_of_Conduct.pdf

Product Docs/
  - Feature_Guide_v2.pdf
  - API_Documentation.md
  - Troubleshooting_FAQ.md

Templates/
  - Customer_Email_Template.txt
  - Report_Template.md
```

---

## Knowledge Management

### Connectors and Access

When a supported connector is available, check which sources and actions it
can access, who can authorize it, and whether it meets organizational data
policies. Grant only the access needed and review it when the workflow changes.
Uploaded files and connected sources may have different update behavior; verify
that the information used for a task is current.

### Building a Knowledge Base

A good knowledge base means Claude doesn't have to reinvent the wheel.

**What to include:**
- Company standards and best practices
- Product/service specifications
- Customer-facing policies
- Common questions and answers
- Templates and examples
- Decision frameworks

**What to exclude:**
- Sensitive personal information
- Confidential business data
- Unnecessary historical documents
- Duplicate/conflicting information

### Keeping Knowledge Current

- Review quarterly
- Remove outdated information
- Update policies as they change
- Remove files no longer needed
- Add new information as it's created

---

## Common Configuration Mistakes

### ❌ Mistake 1: Unclear Instructions

**The trap:** Vague or contradictory system instructions

**Why it fails:** Claude doesn't know what you actually want

**Example of wrong:**
```
"Be professional but friendly"
"Use formal language"
"Be concise but detailed"
(Contradictory - can't do all three)
```

**Fix:**
```
"Be professional but warm (like a helpful colleague).
Use plain language, avoid jargon.
Be concise - aim for 2-3 short paragraphs max.
If the topic requires detail, structure it clearly."
```

---

### ❌ Mistake 2: Overloaded Projects

**The trap:** Putting unrelated materials in one project

**Why it fails:** Claude gets confused about what it should focus on

**Example of wrong:**
```
One project with:
- Customer support guidelines
- Product roadmap
- Financial data
- Internal org structure
- Marketing strategy
(Too much; Claude doesn't know what's relevant to what task)
```

**Fix:**
```
Separate projects:
- "Customer Support" (support guidelines only)
- "Product Planning" (roadmap, feature docs)
- "Financial Analysis" (financial data)
(Each project has clear focus)
```

---

### ❌ Mistake 3: Outdated Information

**The trap:** Files that aren't updated

**Why it fails:** Claude gives outdated advice

**Example of wrong:**
```
Uploaded customer FAQ from 2022
Now in 2024, features have changed
Claude still refers to old information
Customers confused
```

**Fix:**
```
Quarterly review of all files
Remove/update outdated content
Version control (note "Current - Updated Nov 2024")
Archive old versions if needed
```

---

## Configuration Examples

### Example 1: Customer Support Project

**Purpose:** Help support team answer questions

**Files to upload:**
- FAQ document
- Product feature guide
- Return/refund policy
- Troubleshooting guide
- Customer communication guidelines

**System instructions:**
```
"You are a helpful customer support specialist.
Your goal: Answer customer questions quickly and accurately.

Before answering:
1. Cite the relevant policy or documentation
2. Be empathetic about their situation
3. Provide clear, step-by-step help
4. If unsure, suggest contacting a human specialist

Always maintain professional but friendly tone."
```

**Usage:**
- Support agent shares customer question
- Claude references uploaded docs
- Provides accurate, documented answer
- Agent reviews and sends to customer

---

### Example 2: Content Creation Project

**Purpose:** Help marketing team create on-brand content

**Files to upload:**
- Brand guidelines
- Tone of voice guide
- Logo usage guide
- Example blog posts
- Product specifications
- Marketing messaging guidelines

**System instructions:**
```
"You are a marketing writer for [Company].
Your goal: Create on-brand content that resonates with our audience.

Style requirements:
- Follow brand guidelines exactly
- Use our tone of voice (friendly, authoritative, transparent)
- Keep messaging consistent with brand values
- Include [specific examples/formats when appropriate]

Always maintain our brand identity."
```

**Usage:**
- Marketer says "Create a blog post about X"
- Claude creates post using uploaded guidelines
- Marketer reviews and publishes

---

### Example 3: Engineering Support Project

**Purpose:** Help engineers solve technical problems

**Files to upload:**
- Architecture documentation
- Code style guide
- Common libraries and tools
- Troubleshooting guide
- Decision framework

**System instructions:**
```
"You are a senior engineer helping the team solve problems.
Your goal: Provide well-reasoned technical solutions.

When helping:
1. Ask clarifying questions if needed
2. Reference our architecture and standards
3. Explain the 'why' not just the 'how'
4. Consider trade-offs and alternatives
5. Cite documentation when relevant

Assume the reader is a competent engineer but might not know our specific system."
```

---

## Best Practices

### For Project Organization
- Use one project per major workflow/team
- Keep files organized and named clearly
- Remove outdated content regularly
- Use version numbers for policies

### For System Instructions
- Keep them focused and clear
- Use examples when helpful
- Explain constraints and rules
- Review and update quarterly

### For Team Usage
- Document how to use the project
- Train team members on best practices
- Establish guidelines for adding files
- Create a DRI (Directly Responsible Individual) for maintenance

---

## Key Takeaways

1. **Projects provide persistent context:** Project knowledge and instructions are available to conversations in the project
2. **Good instructions guide behavior:** Clear instructions = better outputs
3. **Organization matters:** Keep files organized and current
4. **Team sharing works:** Everyone using same, up-to-date info
5. **Configuration takes effort:** Worth it for recurring workflows
6. **Maintenance is key:** Update files and instructions as things change

---

## Self-Assessment: Can You?

- [ ] Set up a Claude Project
- [ ] Upload relevant files for your use case
- [ ] Write clear system instructions
- [ ] Organize files logically
- [ ] Keep knowledge base current
- [ ] Avoid common configuration mistakes
- [ ] Explain benefits of Projects to others
