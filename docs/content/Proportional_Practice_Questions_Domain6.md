# Domain 6: Configuration and Knowledge Management (15% of Exam)

**Practice: 16 questions**

**AI Fluency connection:** Description and Diligence: configure reusable instructions and sources, then maintain and review them.

---

## Question 1: Project Instructions vs Knowledge

**Format: Select two**

A team wants consistent response formatting and access to a reference handbook across conversations in one Project. Which TWO configuration choices apply Description and Diligence?

**A)** Put the handbook in project knowledge and assume it will enforce a response format\
**B)** Put formatting guidance in project instructions\
**C)** Put both in a conversation title so they persist across the Project\
**D)** Put the approved, current handbook in project knowledge as source material\
**E)** Replace the handbook with a short instruction to rely on Claude's general knowledge

<details>
<summary>Show Answer</summary>

**Correct Answers: B, D**

**Explanation:** Description makes the desired behavior explicit in instructions, while Diligence uses an approved, current source and checks that it is used appropriately.

**Key Takeaway:** Separate behavioral instructions from reference material.

</details>

---

## Question 2: Knowledge Base Setup in Projects

**Format: Sequence**

Your team is configuring product documents as Project knowledge. Arrange the steps:

1. Identify the recurring tasks and the information they require.
2. Select relevant, current documents and check access permissions.
3. Add approved material within plan and project limits.
4. Test questions against the sources and verify important answers.
5. Remove or replace outdated material and retest after changes.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 5 → 4\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 2 → 4 → 5\
**D)** 3 → 1 → 5 → 2 → 4\
**E)** 2 → 3 → 5 → 1 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Determine the need and authorization first, then configure the approved sources, test retrieval, and maintain freshness. Uploading everything without checking relevance or currency can undermine grounding.

**Key Takeaway:** Projects enable persistent knowledge bases.

</details>

---

## Question 3: Managing Large Context Files

**Format: Select two**

Your team needs to consult a long operations manual across conversations, and it fits within current Project limits. Which TWO practices are useful?

**A)** Paste the entire manual into every new conversation\
**B)** Add the approved manual to Project knowledge and ask about relevant sections\
**C)** Ask broad questions without identifying the needed information\
**D)** Split the manual arbitrarily and assume every answer will combine the parts\
**E)** Verify important responses against the cited passages in the manual

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Project knowledge can make approved reference material reusable. Ask targeted questions and verify important responses against the source rather than assuming retrieval is complete.

**Key Takeaway:** Use Projects for large knowledge base management.

</details>

---

## Question 4: Configuring Claude for Specific Roles

**Format: Sequence**

Your communications team is configuring a Project to draft consistent event announcements. Arrange the setup and validation steps:

1. Define the audience, task, tone, and required output format.
2. Put stable behavioral guidance in Project instructions.
3. Add approved reference material or examples to Project knowledge.
4. Test with representative event details and edge cases.
5. Review the drafts and refine instructions or sources as needed.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 3 → 1 → 5 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Separate behavioral instructions from reference material, then test and refine the configuration. Review each announcement before publication.

**Key Takeaway:** Projects enable role-specific configurations.

</details>

---

## Question 5: Updating Knowledge Bases

**Format: Select two**

You update a product document that was uploaded as a static file to a Project. Which TWO actions help keep the knowledge current and reliable?

**A)** Upload the new file with the same name and assume the old version is replaced\
**B)** Replace or update the uploaded source and remove conflicting versions\
**C)** Keep both versions and tell Claude to guess which is newer\
**D)** Describe changes in the instructions without updating the source\
**E)** Test important questions against the updated material

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Update the source and remove conflicting copies, then verify that responses use the current version. A successful upload alone does not guarantee accurate retrieval.

**Key Takeaway:** Maintain knowledge bases actively.

</details>

---

## Question 6: Collaboration Settings in Projects

**Format: Sequence**

Your team needs authorized colleagues to use a shared Project. Arrange these collaboration steps:

1. Confirm the plan supports the required sharing features.
2. Identify who needs access and what they should be able to do.
3. Share the Project using supported permissions.
4. Verify that access to knowledge and conversations is appropriate.
5. Review membership and permissions as the team changes.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 2 → 5 → 4\
**D)** 3 → 2 → 4 → 1 → 5\
**E)** 2 → 3 → 5 → 4 → 1

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Confirm the feature, establish intended access, share with appropriate permissions, verify actual access, and review it over time. Sharing credentials or assuming permissions are correct is not an adequate control.

**Key Takeaway:** Projects enable team collaboration.

</details>

---

## Question 7: Connector Permissions

An associate wants to connect a work document source to Claude for an approved task. What should they check first?

**A)** Connect the broadest source first, then remove access if sensitive material appears\
**B)** Check organizational policy, connector permissions, and the data needed for the task\
**C)** Use the associate's existing source permissions and assume they apply to the connector\
**D)** Connect the source and rely on the prompt to limit which records Claude uses

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Confirm that the connector is permitted and grant only appropriate access. Escalate unclear permissions or sensitive-data questions to the responsible team.

**Key Takeaway:** Review connector access and policy before use.

</details>

---

## Question 8: Conflicting Project Instructions

Project instructions say to use a formal tone in one paragraph and an informal tone throughout in another. What should the Project owner do?

**A)** Place the more important tone instruction later so Claude is more likely to follow it\
**B)** Resolve the conflict and test the revised instructions on representative tasks\
**C)** Keep both instructions and ask Claude to choose the one that best fits each task\
**D)** Remove project knowledge, since documents are likely causing the tone conflict

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Conflicting instructions make expected behavior unclear. Replace them with one consistent tone requirement and test it.

**Key Takeaway:** Keep project instructions consistent and testable.

</details>

---

## Question 9: Handling Sensitive Data in Configuration

You want to give Claude access to customer names but NOT credit card numbers. How?

**A)** Provide the full record but instruct Claude not to reveal payment information\
**B)** Filter data before providing to Claude—only include necessary fields  
**C)** Mask card numbers but keep unrelated sensitive fields available\
**D)** Use customer names only and assume no other fields can be inferred or exposed

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Data minimization: pre-filter to include only what Claude needs. Remove sensitive fields (credit cards, passwords). This reduces risk.

**Key Takeaway:** Provide only necessary data to Claude.

</details>

---

## Question 10: Tracking Instruction Changes

Your team revises Project instructions for customer support. How can the owner make changes easier to review and reverse?

**A)** Keep a screenshot of the current instructions but not the reason for the change\
**B)** Keep approved versions and a short record of changes in the team's chosen system\
**C)** Record the change request but overwrite the approved instructions\
**D)** Keep every draft version without identifying which one is active

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Recording the previous instructions, the change, and its purpose makes review and rollback possible if results deteriorate.

**Key Takeaway:** Version prompts systematically.

</details>

---

## Question 11: Testing Configuration Changes

You update a Project's instructions to make responses more concise. How do you verify they still work?

**A)** Review a few outputs from the revised instructions after rollout\
**B)** Test new prompt on representative samples before deploying  
**C)** Compare one typical output against the previous version and deploy if it is shorter\
**D)** Test only short requests, since the instruction change affects response length

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Test configuration changes on representative examples before deployment. Verify: quality maintained, edge cases handled, performance acceptable.

**Key Takeaway:** Test configuration changes before full deployment.

</details>

---

## Question 12: Reviewing Connector Freshness

Your Project uses an approved connector to reference team documents. A document has changed, but Claude's answer appears to use an old version. What should you do?

**A)** Refresh the connector and assume the answer now reflects the latest source\
**B)** Check the source, connector access, and update behavior; verify the answer against the current document\
**C)** Ask Claude to retry and accept the response if it cites the updated document\
**D)** Replace the connected source with an uploaded copy without checking which version is authoritative

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Connected sources and uploaded files can have different update behavior. Confirm access and current source content, and resolve discrepancies before relying on the output.

**Key Takeaway:** Verify source freshness rather than assuming it.

</details>

---

## Question 13: Inefficient Repeated Work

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

## Question 14: Inconsistent Outputs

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

## Question 15: Missing Project Knowledge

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

## Question 16: Matching Configuration Fixes

**Format: Matching**

A team audits a shared Project. Match each finding to the most direct action.

1. An old policy document conflicts with the current one.
2. Team members receive inconsistent response formats.
3. An employee who left the team still has access.
4. Outputs cite a source but misstate its requirements.

**A)** Review permissions and remove unauthorized access\
**B)** Verify claims against the source and test corrections\
**C)** Replace stale knowledge with the approved current version\
**D)** Clarify and test the Project's formatting instructions

<details>
<summary>Show Answer</summary>

**Correct Matches: 1-C, 2-D, 3-A, 4-B**

**Explanation:** Treat source freshness, instructions, access, and output verification as separate configuration concerns.

</details>
