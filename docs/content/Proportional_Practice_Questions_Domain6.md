# Domain 6: Configuration & Knowledge (12% of Exam)

**Practice: 12 questions**

## Question 1: Project Instructions vs Knowledge

A team wants consistent response formatting and access to a reference handbook across conversations in one Project. Where should each item go?

**A)** Put both in an unrelated conversation and expect every Project to use them\
**B)** Put formatting guidance in project instructions and the handbook in project knowledge\
**C)** Put the handbook only in the Project title\
**D)** Omit both and expect Claude to know the team's requirements

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Instructions guide how Claude should respond; project knowledge supplies reference material. Test whether the configuration produces useful, grounded responses.

**Key Takeaway:** Separate behavioral instructions from reference material.

</details>

---

## Question 2: Knowledge Base Setup in Projects

You have a set of product documentation PDFs within your plan's project limits. How do you set this up in Claude Projects?

**A)** Copy-paste all PDFs into chat each time  
**B)** Upload once to Project knowledge base, available in all conversations  
**C)** This isn't possible  
**D)** Use separate Claude instances  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Add relevant documents to the project knowledge base so they can be used across conversations. Check plan limits and verify important citations against the source.

**Key Takeaway:** Projects enable persistent knowledge bases.

</details>

---

## Question 3: Managing Large Context Files

Your team has a long operations manual within the Project's supported limits and needs to consult it across conversations. What is a suitable approach?

**A)** Paste it all into the chat  
**B)** Upload to Project knowledge base, ask Claude to reference specific sections  
**C)** Don't use Claude  
**D)** This is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Project knowledge can provide reusable reference material, subject to feature and size limits. Ask for the relevant sections and verify important claims against the manual.

**Key Takeaway:** Use Projects for large knowledge base management.

</details>

---

## Question 4: Configuring Claude for Specific Roles

Your communications team wants Claude to draft consistent event announcements. How do you configure the Project?

**A)** Expect Claude to infer the team's style without guidance\
**B)** Add project instructions describing the audience, tone, and required format\
**C)** This isn't possible  
**D)** Use a different tool  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Focused project instructions and approved examples in project knowledge guide recurring work. Review each announcement before publication.

**Key Takeaway:** Projects enable role-specific configurations.

</details>

---

## Question 5: Updating Knowledge Bases

You update a product document that was uploaded as a static file to a Project. How do you keep the project knowledge current?

**A)** Claude updates automatically  
**B)** You need to manually update files in the Project  
**C)** This isn't necessary  
**D)** Create a new Project  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Replace or update the uploaded file and remove conflicting versions. Verify that responses use the current document; a correct upload does not guarantee a correct answer.

**Key Takeaway:** Maintain knowledge bases actively.

</details>

---

## Question 6: Collaboration Settings in Projects

Your team has five people, and your plan supports project sharing. You need authorized colleagues to use the same Project. How?

**A)** Each person gets their own Project copy  
**B)** Use Project sharing features to give team access  
**C)** Only one person can use Projects  
**D)** This isn't possible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Use supported project sharing and check permissions for the knowledge, instructions, and individual conversations.

**Key Takeaway:** Projects enable team collaboration.

</details>

---

## Question 7: Connector Permissions

An associate wants to connect a work document source to Claude for an approved task. What should they check first?

**A)** Connect every available source without reviewing access\
**B)** Check organizational policy, connector permissions, and the data needed for the task\
**C)** Share a colleague's credentials to save time\
**D)** Assume connecting a source makes its contents public

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Confirm that the connector is permitted and grant only appropriate access. Escalate unclear permissions or sensitive-data questions to the responsible team.

**Key Takeaway:** Review connector access and policy before use.

</details>

---

## Question 8: Conflicting Project Instructions

Project instructions say to use a formal tone in one paragraph and an informal tone throughout in another. What should the Project owner do?

**A)** Add more contradictory instructions\
**B)** Resolve the conflict and test the revised instructions on representative tasks\
**C)** Assume Claude will always choose the intended instruction\
**D)** Remove the Project's reference documents without reviewing the instructions

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Conflicting instructions make expected behavior unclear. Replace them with one consistent tone requirement and test it.

**Key Takeaway:** Keep project instructions consistent and testable.

</details>

---

## Question 9: Handling Sensitive Data in Configuration

You want to give Claude access to customer names but NOT credit card numbers. How?

**A)** Give Claude access to full customer database  
**B)** Filter data before providing to Claude—only include necessary fields  
**C)** Don't use Claude for customer data  
**D)** This is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Data minimization: pre-filter to include only what Claude needs. Remove sensitive fields (credit cards, passwords). This reduces risk.

**Key Takeaway:** Provide only necessary data to Claude.

</details>

---

## Question 10: Tracking Instruction Changes

Your team revises Project instructions for customer support. How can the owner make changes easier to review and reverse?

**A)** Replace instructions without recording the previous version\
**B)** Keep approved versions and a short record of changes in the team's chosen system\
**C)** Let each team member make undocumented changes\
**D)** Assume every revision improves quality

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Recording the previous instructions, the change, and its purpose makes review and rollback possible if results deteriorate.

**Key Takeaway:** Version prompts systematically.

</details>

---

## Question 11: Testing Configuration Changes

You update a Project's instructions to make responses more concise. How do you verify they still work?

**A)** Deploy immediately  
**B)** Test new prompt on representative samples before deploying  
**C)** Testing isn't necessary  
**D)** Assume the new prompt works because it is shorter\

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Test configuration changes on representative examples before deployment. Verify: quality maintained, edge cases handled, performance acceptable.

**Key Takeaway:** Test configuration changes before full deployment.

</details>

---

## Question 12: Reviewing Connector Freshness

Your Project uses an approved connector to reference team documents. A document has changed, but Claude's answer appears to use an old version. What should you do?

**A)** Publish the answer because the connector must always be current\
**B)** Check the source, connector access, and update behavior; verify the answer against the current document\
**C)** Assume Claude has changed the source document\
**D)** Ignore the discrepancy if the response is fluent

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Connected sources and uploaded files can have different update behavior. Confirm access and current source content, and resolve discrepancies before relying on the output.

**Key Takeaway:** Verify source freshness rather than assuming it.

</details>

---
