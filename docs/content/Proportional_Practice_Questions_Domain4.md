# Domain 4: Prompting & Task Execution (14% of Exam)

**Practice: 14 questions**

## Question 1: Clarity in Instructions

You ask Claude: "Write something about our product." Claude provides generic marketing copy.

**A)** Ask Claude to produce three variations without specifying which customer or placement each serves\
**B)** Your instruction lacked specificity; clarify audience, tone, length, purpose  
**C)** Provide more product features but leave the audience and purpose unspecified\
**D)** Keep the prompt broad and edit the generic copy after each generation

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Vague instructions = unpredictable outputs. Better: "Write a 200-word product description for our website's hero section, targeting small business owners, emphasizing ROI and ease of use."

**Key Takeaway:** Specific instructions → better outputs.

</details>

---

## Question 2: Providing Context and Examples

You ask Claude to generate customer support responses, but don't provide:
- Your company's tone (friendly vs formal)
- Product information
- Example responses you like

What's the result?

**A)** Provide the product information but expect Claude to infer the company's voice\
**B)** Outputs might not match your style/standards  
**C)** Provide a tone label only, assuming it captures support standards and escalation language\
**D)** Include examples from several brands and assume Claude will select the relevant style

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without examples, Claude guesses at your style. With examples: Claude learns your tone, standards, and company voice. Examples are powerful.

**Key Takeaway:** Provide examples to guide output quality.

</details>

---

## Question 3: Handling Ambiguous Requests

You ask Claude: "Analyze our Q3 sales data and tell me what matters." Claude provides surface-level observations.

**A)** Ask for more observations without defining what decision the analysis should support\
**B)** Your request is ambiguous; specify what you're looking for  
**C)** Request a list of unusual numbers, then infer which ones matter\
**D)** Re-run the same request with the data in a different format

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** "What matters" is subjective. Better: "Identify: (1) top 3 revenue drivers, (2) underperforming segments, (3) emerging trends, with supporting data."

**Key Takeaway:** Specific questions get better answers.

</details>

---

## Question 4: Role-Playing and Perspectives

You need Claude to generate ideas from multiple viewpoints but ask in a generic way.

**A)** Ask for a balanced response without naming the stakeholders or their priorities\
**B)** Assign Claude a role: "You're the VP of Sales. What would you prioritize?"  
**C)** Ask one executive to review the ideas and infer the other teams' views\
**D)** Assign Claude a single role, then treat the answer as representative of all viewpoints

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Role-playing guides Claude's perspective. Sales VP prioritizes revenue; Ops VP prioritizes efficiency; Customer Success VP prioritizes retention. Different roles = different insights.

**Key Takeaway:** Use role-playing to explore different perspectives.

</details>

---

## Question 5: Iterative Refinement

You ask Claude for a marketing strategy, get a first draft, then ask: "Better?" Without providing feedback.

What happens?

**A)** Ask "Better?" again, expecting the earlier draft to identify its own weaknesses\
**B)** Specific feedback is more likely to guide a useful revision\
**C)** Ask for a more persuasive version without identifying what was unsatisfactory\
**D)** Start a new conversation and request a full rewrite without carrying over the useful parts

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Vague "Better?" doesn't guide improvement. Specific feedback: "I like the email section but the event section misses our budget constraints" guides Claude to fix exactly what matters.

**Key Takeaway:** Specific feedback → better iteration.

</details>

---

## Question 6: Constraint-Based Prompting

You ask Claude to "write email content" with no constraints. Claude produces 2000-word email.

**A)** Ask Claude to shorten the email after generation, without specifying the intended length or purpose\
**B)** You need to specify: length (100-150 words), tone, call-to-action  
**C)** Provide a sample email but leave the desired audience and action unspecified\
**D)** Ask for a "concise" email and assume that means the same length to every reader

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without constraints, Claude guesses at appropriate length. With constraints: "Write a 120-word promotional email, friendly tone, one clear CTA" produces focused content.

**Key Takeaway:** Constraints improve output quality.

</details>

---

## Question 7: Prompting for Output Variety

You need Claude to generate 10 different product taglines. What approach works?

**A)** Request ten taglines with the same benefit-led wording and choose the strongest\
**B)** Ask for ten options with distinct approaches, such as benefit-led and emotional\
**C)** Ask for ten options, then select the first ten Claude generates\
**D)** Request a tagline and ask Claude to change one adjective for each version

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Asking once might generate similar variations. Better: "Generate 10 completely different taglines. I want variety in approach: some focus on benefit, some on emotion, some on uniqueness."

**Key Takeaway:** Explicit emphasis on variety improves output diversity.

</details>

---

## Question 8: Handling Hallucinations Through Prompting

You ask Claude for facts about a competitor. Claude might hallucinate. How can you reduce that risk?

**A)** Ask for confidence ratings and use high-confidence claims without checking them\
**B)** Ask Claude to cite sources; provide documents with correct information  
**C)** Ask Claude to avoid speculation, without supplying evidence or verifying its claims\
**D)** Provide a competitor's marketing page and treat all extracted claims as independently confirmed

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Provide source documents and ask Claude to cite them: "Based on the attached document, what are the competitor's features?" This reduces risk but does not eliminate errors; verify the citations and claims.

**Key Takeaway:** Source documents anchor Claude to facts.

</details>

---

## Question 9: Defining Output Format

You ask Claude for analysis in "clear format" but don't specify structure. Claude uses narrative paragraphs.

**A)** Ask for more detail in the same narrative format, then reorganize it manually\
**B)** Request specific format: bullet points, table, numbered list  
**C)** Specify the headings but not how findings should be grouped or compared\
**D)** Request a table for all content, including points that need explanation or nuance

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different formats serve different purposes. Specify: "Provide analysis as: (1) Executive summary (3 sentences), (2) Key findings (bullets), (3) Data table."

**Key Takeaway:** Specify format in prompts.

</details>

---

## Question 10: Evidence-Based Decision Support

You ask Claude: "Should we hire this candidate?" Claude responds: "Yes" with minimal explanation.

**A)** Ask Claude to rank candidates, then use its ranking as a hiring recommendation\
**B)** Ask for a comparison against job-related criteria with evidence, then have a human decide\
**C)** Request evidence for the recommendation but let Claude make the final selection\
**D)** Ask the candidate to respond to Claude's conclusion before deciding

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** A structured comparison makes the supporting evidence easier to review, but Claude's explanation is not proof of correctness. A qualified human must assess the evidence, fairness, and final decision.

**Key Takeaway:** Request evidence and criteria, then independently review consequential decisions.

</details>

---

## Question 11: Handling Edge Cases

Your prompt works perfectly for 95% of cases but fails on edge cases (unusual formats, rare scenarios).

What's the solution?

**A)** Increase detail in the general instructions without including examples of unusual inputs\
**B)** Add edge case examples to your prompt  
**C)** Route every uncommon input to a human without tracking what causes the failures\
**D)** Tune the prompt against the common cases only, since they account for most volume

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Include examples of edge cases in your prompt: "Usually it's structured like X. But here's how to handle these edge cases: [examples]."

**Key Takeaway:** Anticipate and address edge cases in prompts.

</details>

---

## Question 12: Testing Prompts Before Deployment

You write a prompt to auto-generate customer emails, test it once, then deploy to all customers.

**A)** Test a second typical request and use it as evidence the prompt generalizes\
**B)** Test with diverse inputs: edge cases, different customer types, various scenarios  
**C)** Ask reviewers to inspect the prompt but not outputs from varied inputs\
**D)** Deploy to one customer segment and treat the absence of complaints as validation

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** One test might miss problems. Test with: different customer industries, unusual requests, edge cases, various tone variations. Catch failures before deployment.

**Key Takeaway:** Thorough testing before deployment saves problems.

</details>

---

## Question 13: Persistent Instructions vs Task Requests

A team repeatedly drafts meeting summaries with the same style, but each meeting has different notes. How should they provide the instructions?

**A)** Put both the style instructions and meeting-specific notes in project instructions\
**B)** Put reusable style guidance in project instructions and provide each meeting's notes with the task\
**C)** Save one meeting's notes as project knowledge and ask Claude to reuse them for future meetings\
**D)** Provide the notes each time but rely on conversation history for consistent style

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Reusable instructions guide the recurring format, while the task request supplies the current meeting's content. Review each summary against the notes.

**Key Takeaway:** Separate recurring guidance from task-specific context.

</details>

---

## Question 14: Measuring Prompt Effectiveness

You have two versions of a prompt. How do you know which works better?

**A)** Compare one output from each prompt and choose the one that reads more smoothly\
**B)** Define metrics: quality score, accuracy, speed, user satisfaction  
**C)** Ask the prompt author which version they prefer without independent review\
**D)** Measure only completion time because quality is subjective

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Define what "better" means for your context. Test both versions on a representative set of examples and compare relevant criteria such as accuracy, speed, cost, and reviewer satisfaction.

**Key Takeaway:** Measure prompt performance to optimize.

</details>

---
