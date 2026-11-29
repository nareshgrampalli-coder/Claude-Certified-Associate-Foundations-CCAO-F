# Domain 6: Configuration & Knowledge (12% of Exam)

**Practice: 12 questions**

## Question 1: Project Instructions vs Knowledge

A team wants consistent response formatting and access to a reference handbook across conversations in one Project. Where should each item go?

**A)** Put the handbook in project instructions and formatting rules in the title\
**B)** Put formatting guidance in project instructions and the handbook in project knowledge\
**C)** Put both in project knowledge and expect Claude to infer which is a rule and which is reference\
**D)** Add both to every task prompt, even when they are reused across conversations

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Instructions guide how Claude should respond; project knowledge supplies reference material. Test whether the configuration produces useful, grounded responses.

**Key Takeaway:** Separate behavioral instructions from reference material.

</details>

---

## Question 2: Knowledge Base Setup in Projects

You have a set of product documentation PDFs within your plan's project limits. How do you set this up in Claude Projects?

**A)** Add the PDFs to a single conversation and keep reusing that chat for every project task\
**B)** Upload once to Project knowledge base, available in all conversations  
**C)** Summarize the PDFs manually and upload only the summary, regardless of required detail\
**D)** Upload every PDF to project knowledge without checking relevance or version

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Add relevant documents to the project knowledge base so they can be used across conversations. Check plan limits and verify important citations against the source.

**Key Takeaway:** Projects enable persistent knowledge bases.

</details>

---

## Question 3: Managing Large Context Files

Your team has a long operations manual within the Project's supported limits and needs to consult it across conversations. What is a suitable approach?

**A)** Paste the complete manual into every new conversation to ensure it is included\
**B)** Upload to Project knowledge base, ask Claude to reference specific sections  
**C)** Upload the manual and ask broad questions without pointing to the relevant section\
**D)** Split the manual arbitrarily and assume every answer will combine all sections correctly

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Project knowledge can provide reusable reference material, subject to feature and size limits. Ask for the relevant sections and verify important claims against the manual.

**Key Takeaway:** Use Projects for large knowledge base management.

</details>

---

## Question 4: Configuring Claude for Specific Roles

Your communications team wants Claude to draft consistent event announcements. How do you configure the Project?

**A)** Add several past announcements to knowledge and expect the tone to be inferred consistently\
**B)** Add project instructions describing the audience, tone, and required format\
**C)** Put audience and tone in each request but rely on conversation history for format\
**D)** Add a role title to project instructions without examples or output requirements

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Focused project instructions and approved examples in project knowledge guide recurring work. Review each announcement before publication.

**Key Takeaway:** Projects enable role-specific configurations.

</details>

---

## Question 5: Updating Knowledge Bases

You update a product document that was uploaded as a static file to a Project. How do you keep the project knowledge current?

**A)** Upload the new file with the same name and assume the older version is replaced\
**B)** You need to manually update files in the Project  
**C)** Keep both versions and tell Claude to prefer whichever seems newer\
**D)** Add a note to project instructions describing changes without updating the source

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Replace or update the uploaded file and remove conflicting versions. Verify that responses use the current document; a correct upload does not guarantee a correct answer.

**Key Takeaway:** Maintain knowledge bases actively.

</details>

---

## Question 6: Collaboration Settings in Projects

Your team has five people, and your plan supports project sharing. You need authorized colleagues to use the same Project. How?

**A)** Share exported copies of the reference files and ask each person to maintain them\
**B)** Use Project sharing features to give team access  
**C)** Share one account so all five people see the same Projects\
**D)** Keep one owner and have colleagues request answers instead of access

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Use supported project sharing and check permissions for the knowledge, instructions, and individual conversations.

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
