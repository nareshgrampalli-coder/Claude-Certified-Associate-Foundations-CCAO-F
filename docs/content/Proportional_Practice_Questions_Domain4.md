# Domain 4: Task Definition and Prompting (15% of Exam)

**Practice: 16 questions**

**AI Fluency connection:** Description: clearly communicate the task, context, constraints, and desired output.

---

## Question 1: Clarity in Instructions

**Format: Select two**

You need product copy for a specific audience and placement. Which TWO prompt details best demonstrate Description?

**A)** Ask for the strongest possible claim, even if supporting evidence is not provided\
**B)** Specify the intended audience and what they need to understand\
**C)** Request a persuasive tone without describing the copy's purpose or constraints\
**D)** State the placement, desired length, and required output structure\
**E)** Ask Claude to infer missing product details from the company name

<details>
<summary>Show Answer</summary>

**Correct Answers: B, D**

**Explanation:** Description makes the audience, intended placement, and expected format clear so Claude can tailor the content. Keep factual claims grounded in supplied or verified evidence rather than asking Claude to invent missing product details.

**Key Takeaway:** Specific instructions → better outputs.

</details>

---

## Question 2: Providing Context and Examples

**Format: Sequence**

Your support team wants reusable, on-brand responses grounded in current product information. Arrange these steps to build and validate the prompt:

1. Define the support task, audience, and constraints.
2. Provide approved product facts and relevant policy context.
3. Supply representative examples that demonstrate the desired voice.
4. Test with typical and edge-case requests.
5. Review outputs and refine instructions where they miss the target.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 5 → 4\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 3 → 2 → 4 → 1 → 5\
**D)** 1 → 3 → 5 → 2 → 4\
**E)** 2 → 3 → 1 → 5 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Clarify the task first, supply accurate context and examples, then test and refine. Examples guide style but do not replace current product facts or policy.

**Key Takeaway:** Provide examples to guide output quality.

</details>

---

## Question 3: Handling Ambiguous Requests

**Format: Select two**

You ask Claude to analyze sales data and "tell me what matters." Which TWO changes would make the task clearer?

**A)** Ask for a longer answer without changing the request\
**B)** State which business decision or question the analysis should support\
**C)** Ask Claude to identify every unusual value without defining relevance\
**D)** Reformat the same data and keep the prompt unchanged\
**E)** Specify the desired comparisons, output structure, and supporting evidence

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Define the decision and what evidence and output will help answer it. Reformatting data or asking for more observations does not resolve an unclear objective.

**Key Takeaway:** Specific questions get better answers.

</details>

---

## Question 4: Role-Playing and Perspectives

**Format: Sequence**

You want ideas from sales, operations, and customer-success perspectives. Arrange these prompting and review steps:

1. Define the decision and the shared business context.
2. Name each stakeholder perspective and its relevant priorities.
3. Ask Claude to analyze each perspective separately.
4. Compare trade-offs and identify disagreements or missing evidence.
5. Validate important assumptions with the relevant people or sources.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 1 → 4 → 5\
**E)** 2 → 3 → 4 → 1 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Provide a shared context, specify distinct priorities, compare the resulting trade-offs, and validate assumptions. A role-played answer is a perspective to examine, not evidence of what a stakeholder actually thinks.

**Key Takeaway:** Use role-playing to explore different perspectives.

</details>

---

## Question 5: Iterative Refinement

**Format: Select two**

Claude drafts a marketing strategy, but the first version misses key requirements. Which TWO kinds of feedback are most useful for a targeted revision?

**A)** Ask Claude to make it better without naming a problem\
**B)** Identify what works and what specific requirement is missing\
**C)** Request a more persuasive tone without saying what the strategy needs to achieve\
**D)** Start over without preserving useful parts of the draft\
**E)** Give actionable changes tied to the audience, evidence, or constraints

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Specific feedback should preserve useful work while identifying a gap and a concrete change tied to the task. Vague requests such as "better" or "more persuasive" leave the target unclear.

**Key Takeaway:** Specific feedback → better iteration.

</details>

---

## Question 6: Constraint-Based Prompting

**Format: Sequence**

You need a concise email that asks customers to take a specific action. Arrange the prompt-building and review steps:

1. Define the email's purpose and audience.
2. Set concrete length, tone, and call-to-action constraints.
3. Supply relevant facts and any approved examples.
4. Ask Claude to draft within those constraints.
5. Check factual accuracy, length, tone, and action before sending.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 1 → 4 → 2 → 5\
**E)** 2 → 3 → 4 → 1 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Clarify purpose and audience, provide measurable constraints and context, generate, and verify against the requirements. Review remains necessary even when the prompt is specific.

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

## Question 15: Prompt Engineering for Better Accuracy

An associate's recurring summary misses important details in several reviewed examples. How do they improve the workflow?

**A)** Add more examples based only on the cases already handled correctly\
**B)** Clarify requirements, add examples, request source references, and verify outputs\
**C)** Ask Claude to explain its reasoning and trust the explanation for missing details\
**D)** Ask reviewers to flag omissions without defining what details are required

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Test clearer instructions and examples on representative material and compare the summaries with their sources. Ask for supporting references where useful, but verify them independently.

**Key Takeaway:** Iterative prompt improvement reduces errors.

</details>

---

## Question 16: Matching Prompt Improvements

**Format: Matching**

A team diagnoses recurring prompt failures. Match each problem to the most direct improvement.

1. Responses omit a required section.
2. Claude invents missing product facts.
3. The tone varies between drafts.
4. Sensitive data is included unnecessarily in prompts.

**A)** Supply approved examples showing the desired voice\
**B)** Remove unnecessary sensitive data before prompting\
**C)** Specify the required output structure\
**D)** Supply approved facts and instruct Claude to flag unknowns

<details>
<summary>Show Answer</summary>

**Correct Matches: 1-C, 2-D, 3-A, 4-B**

**Explanation:** Match the fix to the failure: define structure, ground facts, demonstrate tone, and minimize sensitive inputs.

</details>
