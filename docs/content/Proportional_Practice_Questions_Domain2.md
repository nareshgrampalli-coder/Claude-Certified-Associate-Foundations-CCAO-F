# Domain 2: Workflow Design and Integration (18% of Exam)

**Practice: 19 questions**

**AI Fluency connection:** Delegation: decide what Claude should do, what people should do, and how work passes between them.

---

## Question 1: Choosing Workflow Pattern

**Format: Select two**

Your marketing team creates customer case studies from interview notes. Customers approve drafts, a manager edits for brand consistency, and legal reviews claims. Which TWO workflow choices demonstrate Delegation while preserving effective human oversight?

**A)** Have Claude draft from approved notes, with the customer, manager, and legal reviewer retaining their review steps\
**B)** Let Claude approve claims after legal reviews only the initial prompt\
**C)** Define the handoff criteria for each reviewer and use their feedback to improve the workflow\
**D)** Automate delivery after a manager checks a small sample of cases\
**E)** Remove customer approval once the team has reviewed several earlier drafts

<details>
<summary>Show Answer</summary>

**Correct Answers: A, C**

**Explanation:** Delegation assigns Claude the drafting work while people retain customer approval, brand consistency, and claims review. Clear handoffs and reviewer feedback support a reliable workflow. This is augmentation, not end-to-end automation.

**Key Takeaway:** Augmentation = Claude handles routine parts, humans maintain control.

</details>

---

## Question 2: Identifying Workflow Risks

**Format: Sequence**

Claude categorizes support tickets, and the team wants to improve the workflow after noticing occasional misroutes. Arrange these steps from diagnosis through follow-up:

1. Define routing quality measures and identify high-impact ticket types.
2. Review a representative sample of classifications and misroutes.
3. Determine whether errors stem from categories, context, or instructions.
4. Update the workflow and add review or escalation where needed.
5. Monitor results and adjust using new evidence.

Which sequence is appropriate?

**A)** 2 → 1 → 4 → 3 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 5 → 2 → 4\
**D)** 3 → 2 → 1 → 5 → 4\
**E)** 2 → 4 → 1 → 3 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Establish measures, examine representative results, diagnose causes, make targeted changes, and then monitor whether those changes work. Changing prompts before understanding the failure can introduce new errors.

**Fix:** Add review appropriate to the stakes and error rate; increase oversight for consequential cases.

**Key Takeaway:** Always build in verification points, especially at scale.

</details>

---

## Question 3: Workflow Context Management

**Format: Select two**

Your team repeatedly supplies the same background, goals, constraints, and policies in chats for a long-running project. Which TWO changes could improve consistency and reduce repetition?

**A)** Evaluate a Claude Project for approved recurring context across conversations\
**B)** Keep pasting the same background without standardizing or reviewing it\
**C)** Assume a Project automatically synchronizes every document and policy update\
**D)** Create a reviewed context checklist and assign an owner for keeping it current\
**E)** Treat conversation history as a shared source of truth for the entire team

<details>
<summary>Show Answer</summary>

**Correct Answers: A, D**

**Explanation:** A Project may support reusable context, while an owned checklist helps keep recurring information accurate. Project knowledge does not automatically stay synchronized with every source.

**Solution:** Use Claude Projects. Upload context once.

**Key Takeaway:** For recurring work with consistent context, use Projects.

</details>

---

## Question 4: Detecting Workflow Optimization Opportunities

**Format: Sequence**

Your team spends most of its time reformatting Claude's responses. Arrange steps to improve the workflow without skipping quality checks:

1. Document the required structure and acceptance criteria.
2. Add the structure and constraints to a reusable prompt or workflow.
3. Test it on representative documents.
4. Review the output for formatting and content accuracy.
5. Refine the workflow and monitor time saved and error rates.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 5 → 4\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 4 → 2 → 5\
**D)** 3 → 2 → 5 → 1 → 4\
**E)** 2 → 3 → 1 → 4 → 5

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Define the target, configure the workflow, test it, review both format and accuracy, then refine and measure. A correctly formatted but inaccurate response is not a successful optimization.

**Key Takeaway:** Identify manual steps in workflows—these are optimization opportunities.

</details>

---

## Question 5: Workflow Handoff Points

**Format: Select two**

Your workflow passes a draft from Claude to a reviewer, then back to Claude for revision, then to an approver. Which TWO controls can reduce handoff risk?

**A)** Rely on final approval to catch any issue from earlier handoffs\
**B)** Define clear acceptance criteria and required feedback at each transition\
**C)** Assume a standard template prevents meaning from being lost\
**D)** Skip checks when Claude passes work between stages\
**E)** Preserve relevant context and confirm that revisions address the review feedback

<details>
<summary>Show Answer</summary>

**Correct Answers: B, E**

**Explanation:** Clear criteria and preserved context help each participant understand what is required. Verify that revisions address the feedback rather than assuming templates or final approval catch every handoff failure.

**Key Takeaway:** Handoff points need clear requirements and feedback loops.

</details>

---

## Question 6: Integrating Claude into Existing Systems

**Format: Sequence**

Your team plans to add Claude to a CRM workflow that contains sensitive fields. Arrange the implementation steps:

1. Define the task and the minimum customer context it requires.
2. Confirm organizational policy and approved integration permissions.
3. Exclude unnecessary sensitive fields before data reaches Claude.
4. Test with representative cases and verify access boundaries.
5. Monitor operation and review failures or permission changes.

Which sequence is appropriate?

**A)** 2 → 1 → 3 → 4 → 5\
**B)** 1 → 2 → 3 → 4 → 5\
**C)** 1 → 3 → 2 → 5 → 4\
**D)** 3 → 1 → 4 → 2 → 5\
**E)** 2 → 3 → 5 → 1 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Establish data needs and authorization before configuring data minimization, testing, and monitoring. A prompt asking Claude to ignore sensitive data does not prevent the integration from sharing it.

**Key Takeaway:** Principle of least privilege—Claude only gets what it needs.

</details>

---

## Question 7: Workflow Error Handling

Your workflow processes 100 customer requests daily. Claude processes 95 successfully, but 5 fail with errors.

What's the right approach?

**A)** Retry all failed requests automatically without checking whether the same input caused the failure\
**B)** Have humans handle failed requests and log error patterns  
**C)** Send the failed requests through the same workflow again with no change\
**D)** Pause the whole workflow until every failure type has been eliminated

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 95% success is good. Focus on the 5 failures: humans handle them, log why they failed (edge cases, unusual formats). Use patterns to improve Claude prompts.

**Key Takeaway:** Monitor failure patterns to progressively improve workflows.

</details>

---

## Question 8: Workflow Specification Clarity

You write for Claude: "Categorize this customer feedback as positive or negative." Some feedback is neutral or mixed.

**A)** Keep two categories but add examples of neutral and mixed feedback to each\
**B)** Workflow needs clearer specification with 3+ categories  
**C)** Ask Claude to choose the closest category and omit uncertain cases\
**D)** Let each support agent reinterpret the labels based on their experience

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Binary categories force false choices. Claude might categorize mixed feedback inconsistently. Better: "Categorize as positive/neutral/negative/mixed with confidence score."

**Key Takeaway:** Ambiguous specifications lead to inconsistent results.

</details>

---

## Question 9: Preparing Users for a New Workflow

Several teams will start using a Claude-assisted document-review workflow. Some users are unsure when to review an output or ask for help. What should the associate do?

**A)** Rely on team leads to explain the process informally\
**B)** Provide guidance and examples that explain review responsibilities and escalation paths\
**C)** Provide a short tool demonstration but leave review ownership unspecified\
**D)** Require users to review every output identically, regardless of risk or task

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Clear instructions, examples, ownership, and escalation paths help users understand their responsibilities when adopting a new workflow.

**Key Takeaway:** Support adoption with clear user guidance and responsibilities.

</details>

---

## Question 10: Workflow Data Privacy

Your workflow handles customer support data. Local privacy regulations (GDPR, CCPA) restrict where data can be processed.

**A)** Remove names but transmit all other fields before checking the region rules\
**B)** Check Claude's data processing locations and compliance status  
**C)** Rely on a generic privacy notice without reviewing the particular processing setup\
**D)** Avoid all AI use, without assessing whether an approved configuration is available

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different regulations restrict data processing by region. Verify Claude's data handling against requirements (Anthropic does have security/privacy info).

**Key Takeaway:** Privacy compliance required—verify vendor capabilities against regulations.

</details>

---

## Question 11: Workflow Monitoring and Improvement

You implement a workflow but don't track metrics. After 3 months, you don't know if it's working.

**A)** Track adoption counts only, since more use indicates greater value\
**B)** Track output quality, processing time, error rates, and cost  
**C)** Track average response time but not quality or failure patterns\
**D)** Collect user comments informally without defining success criteria

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Monitor: quality scores, processing time per request, error rates, cost per request. Use data to identify improvements and ROI.

**Key Takeaway:** Measure workflows to improve them continuously.

</details>

---

## Question 12: Workflow Context Window Limits

Your workflow processes documents, some of which are 50 pages long. The chosen model has a known context limit.

Is this a problem?

**A)** Estimate from page count alone and assume the model has sufficient room\
**B)** Possibly—depends on how you're using context  
**C)** Include only the document and ignore instructions and conversation history\
**D)** Split every document into equal page counts before testing retrieval quality

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 50 pages might fit, but if you also include instructions, examples, templates—context fills quickly. Test with real data. Have fallback for documents exceeding limits.

**Key Takeaway:** Monitor context usage; plan for overflow documents.

</details>

---

## Question 13: Workflow Consistency Requirements

Different team members use Claude different ways, leading to inconsistent outputs for the same task.

**A)** Let each member personalize outputs, then reconcile them only at the final stage\
**B)** Standardize prompts and workflows across team  
**C)** Standardize the wording but allow team members to change input requirements\
**D)** Compare outputs once, then leave the workflow unchanged

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Standardized prompts, templates, and instructions can improve consistency and make results easier to compare. Outputs still need testing and appropriate review.

**Key Takeaway:** Standardize workflows for consistency and reliability.

</details>

---

## Question 14: Workflow Quality Assurance

Your workflow processes low-risk, non-consequential customer feedback. Review shows a low error rate, but checking every item takes 2 hours/day.

**A)** Keep full review indefinitely because low current error rates prove the process is safe\
**B)** Consider risk-based random sampling, with a plan to increase review if errors rise\
**C)** Stop review because the task is currently classified as low risk\
**D)** Review only the items that Claude flags as uncertain

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** For a low-risk task with measured performance, random sampling may reduce review time. Choose the sample based on acceptable risk and error rates; sampling does not guarantee detection. High-stakes decisions may require individual review.

**Key Takeaway:** Use sampling for scalable quality assurance.

</details>

---

## Question 15: Workflow Connector Selection

Your team needs Claude to reference approved customer-support documents stored in a supported connected source. What should the associate do?

**A)** Ask a source owner to enable access first, then confirm the connector respects individual permissions\
**B)** Check whether an approved connector is available, review its access, and test with authorized content\
**C)** Use an associate's existing access and assume it is appropriate for the whole team\
**D)** Test the connector on real customer records before confirming approval

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Supported connectors can make authorized sources available. Check organizational policy and permissions, then verify important information against the source.

**Key Takeaway:** Use approved connectors with appropriate access and review.

</details>

---

## Question 16: Workflow Human-AI Collaboration

Your team tries using Claude but worries "won't it replace us?" What's the healthy approach?

**A)** Automate routine responses first and decide later which decisions need human review\
**B)** Humans and Claude work together—Claude handles routine tasks, humans handle judgment  
**C)** Keep humans involved only when a user complains about an output\
**D)** Avoid the tool until every possible task can be automated safely

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Healthy workflows: Claude speeds up routine tasks (summarization, drafting, categorization), humans handle judgment, approval, edge cases, strategy. This amplifies human capability.

**Key Takeaway:** Collaboration mindset—Claude augments humans.

</details>

---

## Question 17: User Complaints About Outputs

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

## Question 18: Improving a Team Workflow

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

## Question 19: Matching Workflow Responsibilities

**Format: Matching**

A team designs a recurring customer briefing workflow. Match each need to its appropriate action.

1. Draft a summary from approved notes.
2. Decide whether the customer approves publication.
3. Detect repeated omissions after launch.
4. Prevent unnecessary personal data from entering the workflow.

**A)** Collect quality metrics and reviewer feedback\
**B)** Apply data minimization before processing\
**C)** Delegate drafting to Claude with clear instructions\
**D)** Retain a human approval gate

<details>
<summary>Show Answer</summary>

**Correct Matches: 1-C, 2-D, 3-A, 4-B**

**Explanation:** Delegate drafting, keep consequential approvals with people, monitor quality, and minimize sensitive inputs.

</details>
