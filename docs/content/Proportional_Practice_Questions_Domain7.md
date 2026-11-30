# Domain 7: Troubleshooting & Optimization (10% of Exam)

**Practice: 10 questions**

## Question 1: Poor Output Quality

**Format: Select two**

Claude's customer-service responses are inconsistent. Which TWO first steps are useful before changing models?

**A)** Review whether the prompt states the task, audience, and constraints\
**B)** Switch to the most capable model without testing other causes\
**C)** Add all available reference material whether relevant or not\
**D)** Compare failures with successful cases and look for missing context or examples\
**E)** Manually fix each response while leaving the recurring process unchanged

<details>
<summary>Show Answer</summary>

**Correct Answers: A, D**

**Explanation:** Diagnose the failure pattern and check whether instructions and context are adequate before changing models. Unfocused extra context or manual repair alone may not fix a repeatable root cause.

**Diagnostic questions:** Are instructions specific? Do you provide examples? Is context complete?

**Key Takeaway:** Improve prompts before changing tools.

</details>

---

## Question 2: Inefficient Repeated Work

**Format: Sequence**

Your team repeats the same context in a recurring workflow, and output quality varies. Arrange a practical improvement cycle:

1. Measure the repeated effort and identify the causes of variation.
2. Confirm which requirements and source materials are stable and approved.
3. Configure reusable instructions and appropriate persistent context.
4. Test the configuration on representative tasks, including edge cases.
5. Monitor quality and update the configuration when requirements change.

Which sequence is appropriate?

**A)** 2 → 3 → 1 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 4 → 5 → 1\
**E)** 2 → 1 → 5 → 3 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Measure and stabilize requirements before configuring reuse; test the change and continue monitoring it. Automating an unstable process can make its problems harder to see.

**Key Takeaway:** Reuse appropriate context for recurring work.

</details>

---

## Question 3: Incorrect Customer-Facing Output

**Format: Select two**

An associate finds an incorrect product claim in an AI-assisted customer update. Which TWO actions are appropriate?

**A)** Add a disclaimer to future messages but leave the incorrect claim uncorrected\
**B)** Correct the claim and verify the replacement against approved sources\
**C)** Wait for a customer complaint before reviewing the affected message\
**D)** Correct the current message but leave the process unchanged even if the error was recurrent\
**E)** Review the workflow and add an appropriate check to reduce recurrence

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Correct and verify the claim, follow the organization's process if it was already sent, and address recurring causes with appropriate review controls.

**Key Takeaway:** Controls reduce hallucination risk but do not eliminate it.

</details>

---

## Question 4: Slow Drafting Workflow

**Format: Sequence**

An associate's simple drafting workflow is slow because each request includes lengthy background. Arrange these optimization steps:

1. Measure the current time and define the minimum quality requirements.
2. Remove context unrelated to the task while preserving necessary information.
3. Test suitable available models or workflow settings on representative tasks.
4. Compare speed and output quality, including review effort.
5. Adopt the change only if it meets requirements, then monitor results.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 2 → 5 → 4\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 3 → 1 → 4 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Establish a baseline, remove irrelevant context, test possible changes, compare both efficiency and quality, and monitor the result. Cutting necessary review criteria is not a safe optimization.

**Key Takeaway:** Improve efficiency without abandoning quality checks.

</details>

---

## Question 5: Inconsistent Outputs

**Format: Select two**

Claude gives inconsistent responses to similar requests. Which TWO actions can help improve consistency?

**A)** Treat any variation as proof the model is unsuitable\
**B)** Clarify instructions and define the expected output criteria\
**C)** Make the prompt longer while leaving the task open-ended\
**D)** Pick a preferred answer and assume future responses will match it\
**E)** Test representative cases and add approved examples where they clarify expectations

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Clear criteria and representative examples can reduce unwanted variation. Test them across relevant cases; some variability may remain and should be handled through review.

**Key Takeaway:** Reduce variability through clearer specifications.

</details>

---

## Question 6: Missing Project Knowledge

**Format: Sequence**

A Project response ignores a policy document the associate expected Claude to use. Arrange the troubleshooting steps:

1. Confirm the current, approved policy is in the Project knowledge.
2. Check whether the request clearly identifies the relevant policy or section.
3. Ask a focused question and request source references if available.
4. Compare the response with the actual policy and identify the gap.
5. Update the source or instructions if needed, then retest.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 3 → 1 → 5 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Verify the source is available and relevant, ask a targeted question, compare the response with the source, then correct and retest the configuration. Repeated rephrasing cannot establish that the answer is grounded.

**Key Takeaway:** Troubleshoot missing context before trusting the output.

</details>

---

## Question 7: Context Window Exceeded

An associate's long conversation no longer includes all the information needed for a new task. What is a practical next step?

**A)** Ask Claude to continue from its last response and rely on earlier context remaining available\
**B)** Start a focused conversation with a checked summary and relevant source material\
**C)** Keep the same conversation but repeat only the latest request\
**D)** Copy the entire conversation into a new chat, including unrelated material

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Context limits and conversation history can affect what is available. Carry forward verified essentials and provide the relevant source material again.

**Key Takeaway:** Monitor and manage context usage.

</details>

---

## Question 8: User Complaints About Outputs

Users say Claude outputs are unhelpful but other users are satisfied. What's happening?

**A)** Roll back the workflow for all users before identifying what differs\
**B)** Likely: different user contexts, expectations, or use cases. Analyze complaint patterns  
**C)** Interview only the satisfied users to learn which features are working\
**D)** Standardize the prompt immediately, before checking whether complaints share a cause

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Categorize complaints: edge cases? Specific user groups? Particular input types? Use data to target improvements rather than broad changes.

**Key Takeaway:** Analyze complaint patterns before making changes.

</details>

---

## Question 9: Prompt Engineering for Better Accuracy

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

## Question 10: Improving a Team Workflow

A team has piloted a Claude-assisted meeting-summary workflow. Before recommending broader adoption, what should the associate do?

**A)** Expand to the most enthusiastic users and collect informal feedback\
**B)** Compare quality and time saved, collect feedback, and define review and escalation steps\
**C)** Compare average completion time but leave output quality and responsibility unchanged\
**D)** Set a scale-up date based on the pilot's best-performing week

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Evaluate the pilot against its goals, identify recurring problems, and define appropriate ownership and review before expanding the workflow.

**Key Takeaway:** Use evidence and feedback to improve a workflow before wider adoption.

</details>

---
