# Domain 7: Troubleshooting & Optimization (10% of Exam)

**Practice: 10 questions**

## Question 1: Poor Output Quality

Claude is generating mediocre customer service responses. What do you check first?

**A)** Switch to a more capable model before checking whether the prompt has enough context\
**B)** Review and improve your prompt instructions  
**C)** Add more reference material without clarifying the task or desired response\
**D)** Rewrite the final outputs manually while leaving the underlying workflow unchanged

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Most quality issues stem from unclear instructions, missing context, or vague requirements. Before switching tools, optimize your prompts.

**Diagnostic questions:** Are instructions specific? Do you provide examples? Is context complete?

**Key Takeaway:** Improve prompts before changing tools.

</details>

---

## Question 2: Inefficient Repeated Work

Your team repeats the same background and style requirements in every conversation for a recurring task. What should you investigate?

**A)** Create a longer shared prompt and paste it into each conversation\
**B)** Consider a Project with focused instructions and approved reference material\
**C)** Save a reusable prompt but keep reattaching reference files for every task\
**D)** Automate the repeated task before checking whether the requirements are stable

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** A Project can make recurring instructions and reference material available across conversations. Check that the configuration improves consistency and saves time.

**Key Takeaway:** Reuse appropriate context for recurring work.

</details>

---

## Question 3: Incorrect Customer-Facing Output

An associate notices that an AI-assisted customer update contains an incorrect product claim. What should the team do?

**A)** Correct the claim in the message but leave the source prompt and review process unchanged\
**B)** Correct the claim, verify against approved sources, and improve the review step\
**C)** Send a correction only if a customer reports the claim as inaccurate\
**D)** Add a general disclaimer to future updates instead of correcting the source claim

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Correct the affected content and follow the organization's incident process if it was already sent. Use approved sources and an appropriate review step to reduce recurrence.

**Key Takeaway:** Controls reduce hallucination risk but do not eliminate it.

</details>

---

## Question 4: Slow Drafting Workflow

An associate's drafting workflow is slower than expected. The task is simple, but every request includes long, unrelated background. What should they try first?

**A)** Use the most capable model available without changing the amount of context\
**B)** Remove irrelevant context and compare suitable models while checking output quality\
**C)** Shorten the request by removing review criteria along with irrelevant background\
**D)** Split the work into more conversations without checking whether that adds handoff effort

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Excess context can make a workflow inefficient. Test a focused prompt and a suitable available model, and compare the results against the task's quality requirements.

**Key Takeaway:** Improve efficiency without abandoning quality checks.

</details>

---

## Question 5: Inconsistent Outputs

Claude sometimes gives answer A, sometimes B, for the same question. Why?

**A)** Treat the variation as a sign the model is unsuitable, without testing alternative instructions\
**B)** This is expected variability. For consistency, improve instructions or add examples  
**C)** Add a longer prompt but leave the output criteria open-ended\
**D)** Pick the preferred answer from each pair and assume future outputs will match it

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Some variation is normal. For consistency: clarify instructions, add examples of preferred responses, use system prompts to set expectations.

**Key Takeaway:** Reduce variability through clearer specifications.

</details>

---

## Question 6: Missing Project Knowledge

A Project response ignores a policy document the associate expected Claude to use. What should they check first?

**A)** Rephrase the question several times until Claude mentions the policy\
**B)** Check that the correct document is available in the Project and request support from it\
**C)** Upload a second copy of the policy without checking whether it is current\
**D)** Ask Claude to summarize the policy from prior conversations

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Confirm that the correct, current source is available and that the request identifies what to use. Then compare the response against the policy.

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
