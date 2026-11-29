# Domain 4: Prompting & Task Execution (14% of Exam)

**Practice: 14 questions**

## Question 1: Clarity in Instructions

You ask Claude: "Write something about our product." Claude provides generic marketing copy.

**A)** Claude didn't try hard enough  
**B)** Your instruction lacked specificity; clarify audience, tone, length, purpose  
**C)** Claude doesn't understand writing  
**D)** This is perfect output  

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

**A)** Claude will figure it out  
**B)** Outputs might not match your style/standards  
**C)** Context doesn't matter  
**D)** Claude always gets tone right  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without examples, Claude guesses at your style. With examples: Claude learns your tone, standards, and company voice. Examples are powerful.

**Key Takeaway:** Provide examples to guide output quality.

</details>

---

## Question 3: Handling Ambiguous Requests

You ask Claude: "Analyze our Q3 sales data and tell me what matters." Claude provides surface-level observations.

**A)** Claude didn't analyze properly  
**B)** Your request is ambiguous; specify what you're looking for  
**C)** Sales analysis should be obvious  
**D)** Claude should have asked for clarification  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** "What matters" is subjective. Better: "Identify: (1) top 3 revenue drivers, (2) underperforming segments, (3) emerging trends, with supporting data."

**Key Takeaway:** Specific questions get better answers.

</details>

---

## Question 4: Role-Playing and Perspectives

You need Claude to generate ideas from multiple viewpoints but ask in a generic way.

**A)** Claude will naturally provide multiple perspectives  
**B)** Assign Claude a role: "You're the VP of Sales. What would you prioritize?"  
**C)** Perspectives aren't important  
**D)** Claude can't do this  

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

**A)** Claude will improve it automatically  
**B)** Specific feedback is more likely to guide a useful revision\
**C)** This is an effective refinement process  
**D)** Iteration is unnecessary  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Vague "Better?" doesn't guide improvement. Specific feedback: "I like the email section but the event section misses our budget constraints" guides Claude to fix exactly what matters.

**Key Takeaway:** Specific feedback → better iteration.

</details>

---

## Question 6: Constraint-Based Prompting

You ask Claude to "write email content" with no constraints. Claude produces 2000-word email.

**A)** Claude didn't follow instructions  
**B)** You need to specify: length (100-150 words), tone, call-to-action  
**C)** This is a perfect email  
**D)** Length doesn't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without constraints, Claude guesses at appropriate length. With constraints: "Write a 120-word promotional email, friendly tone, one clear CTA" produces focused content.

**Key Takeaway:** Constraints improve output quality.

</details>

---

## Question 7: Prompting for Output Variety

You need Claude to generate 10 different product taglines. What approach works?

**A)** Ask for just one tagline and assume it covers every approach\
**B)** Ask for ten options with distinct approaches, such as benefit-led and emotional\
**C)** Ask repeatedly without specifying what should differ\
**D)** Claude can't do this  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Asking once might generate similar variations. Better: "Generate 10 completely different taglines. I want variety in approach: some focus on benefit, some on emotion, some on uniqueness."

**Key Takeaway:** Explicit emphasis on variety improves output diversity.

</details>

---

## Question 8: Handling Hallucinations Through Prompting

You ask Claude for facts about a competitor. Claude might hallucinate. How can you reduce that risk?

**A)** There's no way  
**B)** Ask Claude to cite sources; provide documents with correct information  
**C)** Claude never hallucinates  
**D)** Don't use Claude for facts  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Provide source documents and ask Claude to cite them: "Based on the attached document, what are the competitor's features?" This reduces risk but does not eliminate errors; verify the citations and claims.

**Key Takeaway:** Source documents anchor Claude to facts.

</details>

---

## Question 9: Defining Output Format

You ask Claude for analysis in "clear format" but don't specify structure. Claude uses narrative paragraphs.

**A)** This is clear  
**B)** Request specific format: bullet points, table, numbered list  
**C)** Claude should know the right format  
**D)** Format doesn't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different formats serve different purposes. Specify: "Provide analysis as: (1) Executive summary (3 sentences), (2) Key findings (bullets), (3) Data table."

**Key Takeaway:** Specify format in prompts.

</details>

---

## Question 10: Evidence-Based Decision Support

You ask Claude: "Should we hire this candidate?" Claude responds: "Yes" with minimal explanation.

**A)** This is sufficient  
**B)** Ask for a comparison against job-related criteria with evidence, then have a human decide\
**C)** Yes/no is perfect  
**D)** Reasoning doesn't matter  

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

**A)** Accept the failures  
**B)** Add edge case examples to your prompt  
**C)** Edge cases are impossible  
**D)** Use a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Include examples of edge cases in your prompt: "Usually it's structured like X. But here's how to handle these edge cases: [examples]."

**Key Takeaway:** Anticipate and address edge cases in prompts.

</details>

---

## Question 12: Testing Prompts Before Deployment

You write a prompt to auto-generate customer emails, test it once, then deploy to all customers.

**A)** One test is sufficient  
**B)** Test with diverse inputs: edge cases, different customer types, various scenarios  
**C)** Testing wastes time  
**D)** Deploy and see what happens  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** One test might miss problems. Test with: different customer industries, unusual requests, edge cases, various tone variations. Catch failures before deployment.

**Key Takeaway:** Thorough testing before deployment saves problems.

</details>

---

## Question 13: Persistent Instructions vs Task Requests

A team repeatedly drafts meeting summaries with the same style, but each meeting has different notes. How should they provide the instructions?

**A)** Expect Claude to infer both the style and the meeting notes\
**B)** Put reusable style guidance in project instructions and provide each meeting's notes with the task\
**C)** Put unrelated meeting notes in the Project title\
**D)** Omit the notes and trust Claude to invent them

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Reusable instructions guide the recurring format, while the task request supplies the current meeting's content. Review each summary against the notes.

**Key Takeaway:** Separate recurring guidance from task-specific context.

</details>

---

## Question 14: Measuring Prompt Effectiveness

You have two versions of a prompt. How do you know which works better?

**A)** Guess which one is better  
**B)** Define metrics: quality score, accuracy, speed, user satisfaction  
**C)** Either works  
**D)** You can't measure this  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Define what "better" means for your context. Test both versions on a representative set of examples and compare relevant criteria such as accuracy, speed, cost, and reviewer satisfaction.

**Key Takeaway:** Measure prompt performance to optimize.

</details>

---
