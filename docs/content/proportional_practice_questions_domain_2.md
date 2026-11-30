# Domain 2: Workflow Design and Integration (18% of Exam)

**Practice: 19 questions**

**AI Fluency connection:** Delegation: decide what Claude should do, what people should do, and how work passes between them.

---

## Question 1: Choosing Workflow Pattern

**Format: Select two**

Your marketing team creates customer case studies from interview notes. Customers approve drafts, a manager edits for brand consistency, and legal reviews claims. Which TWO workflow choices demonstrate Delegation while preserving effective human oversight?

**A)** Have Claude draft from approved notes, with the customer, manager, and legal reviewer retaining their review steps\
**B)** Have Claude prepare a claims checklist and let the manager treat it as the legal review\
**C)** Define the handoff criteria for each reviewer and use their feedback to improve the workflow\
**D)** Automate delivery after legal approves a representative sample, without checking each case's claims\
**E)** Make customer approval optional for revisions that appear consistent with earlier approved drafts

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

1. Determine whether errors stem from categories, context, or instructions.
2. Update the workflow and add review or escalation where needed.
3. Define routing quality measures and identify high-impact ticket types.
4. Monitor results and adjust using new evidence.
5. Review a representative sample of classifications and misroutes.

Which sequence is appropriate?

**A)** 3 → 1 → 5 → 2 → 4\
**B)** 1 → 5 → 3 → 4 → 2\
**C)** 3 → 5 → 1 → 2 → 4\
**D)** 3 → 1 → 4 → 5 → 2\
**E)** 5 → 3 → 2 → 1 → 4

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Establish measures, examine representative results, diagnose causes, make targeted changes, and then monitor whether those changes work. Changing prompts before understanding the failure can introduce new errors.

**Fix:** Add review appropriate to the stakes and error rate; increase oversight for consequential cases.

**Key Takeaway:** Always build in verification points, especially at scale.

</details>

---

## Question 3: Workflow Context Management

**Format: Select two**

Your team repeatedly supplies the same background, goals, constraints, and policies in chats for a long-running project. Which TWO changes could improve consistency and reduce repetition?

**A)** Evaluate a Claude Project for approved recurring context across conversations\
**B)** Maintain separate copy-paste notes for each team member without checking them against a shared source\
**C)** Assume a Project automatically reflects document and policy updates\
**D)** Create a reviewed context checklist and assign an owner for keeping it current\
**E)** Treat a shared conversation history as the canonical source across separate conversations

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
2. Review the output for formatting and content accuracy.
3. Add the structure and constraints to a reusable prompt or workflow.
4. Refine the workflow and monitor time saved and error rates.
5. Test it on representative documents.

Which sequence is appropriate?

**A)** 1 → 3 → 2 → 5 → 4\
**B)** 1 → 5 → 2 → 3 → 4\
**C)** 3 → 5 → 1 → 2 → 4\
**D)** 1 → 3 → 5 → 2 → 4\
**E)** 5 → 3 → 4 → 1 → 2

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** Define the target, configure the workflow, test it, review both format and accuracy, then refine and measure. A correctly formatted but inaccurate response is not a successful optimization.

**Key Takeaway:** Identify manual steps in workflows—these are optimization opportunities.

</details>

---

## Question 5: Workflow Handoff Points

**Format: Select two**

Your workflow passes a draft from Claude to a reviewer, then back to Claude for revision, then to an approver. Which TWO controls can reduce handoff risk?

**A)** Rely on the approver to catch issues from earlier handoffs without confirming what each stage reviewed\
**B)** Define clear acceptance criteria and required feedback at each transition\
**C)** Use a standard template as the main control for preserving meaning between stages\
**D)** Check the final deliverable rather than confirming what each stage reviewed\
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

1. Confirm organizational policy and approved integration permissions.
2. Exclude unnecessary sensitive fields before data reaches Claude.
3. Monitor operation and review failures or permission changes.
4. Test with representative cases and verify access boundaries.
5. Define the task and the minimum customer context it requires.

Which sequence is appropriate?

**A)** 5 → 2 → 1 → 3 → 4\
**B)** 1 → 2 → 5 → 4 → 3\
**C)** 2 → 5 → 4 → 1 → 3\
**D)** 1 → 5 → 2 → 3 → 4\
**E)** 5 → 1 → 2 → 4 → 3

<details>
<summary>Show Answer</summary>

**Correct Answer: E**

**Explanation:** Establish data needs and authorization before configuring data minimization, testing, and monitoring. A prompt asking Claude to ignore sensitive data does not prevent the integration from sharing it.

**Key Takeaway:** Principle of least privilege—Claude only gets what it needs.

</details>

---

## Question 7: Workflow Error Handling

Your workflow processes 100 customer requests daily. Claude processes 95 successfully, but 5 fail with errors.

What's the right approach?

**A)** Retry failed requests in the same workflow and close them as resolved without checking the output\
**B)** Pause normal processing while investigating isolated, low-impact failures, even when unaffected requests could continue\
**C)** Retry failed requests automatically without distinguishing transient errors from input-related errors\
**D)** Have humans handle failed requests and log error patterns

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** 95% success is good. Focus on the 5 failures: humans handle them, log why they failed (edge cases, unusual formats). Use patterns to improve Claude prompts.

**Key Takeaway:** Monitor failure patterns to progressively improve workflows.

</details>

---

## Question 8: Workflow Specification Clarity

You write for Claude: "Categorize this customer feedback as positive or negative." Some feedback is neutral or mixed.

**A)** Workflow needs clearer specification with 3+ categories\
**B)** Add neutral and mixed examples to the two labels and ask Claude to select whichever is closer\
**C)** Keep the binary labels and route low-confidence cases for review, leaving confidently mixed feedback in one of the two labels\
**D)** Let each support agent reinterpret the labels based on their experience

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Binary categories force false choices. Claude might categorize mixed feedback inconsistently. Better: "Categorize as positive/neutral/negative/mixed with confidence score."

**Key Takeaway:** Ambiguous specifications lead to inconsistent results.

</details>

---

## Question 9: Preparing Users for a New Workflow

Several teams will start using a Claude-assisted document-review workflow. Some users are unsure when to review an output or ask for help. What should the associate do?

**A)** Ask team leads to explain review responsibilities verbally without a shared reference\
**B)** Provide guidance and examples that explain review responsibilities and escalation paths\
**C)** Use the same review checklist for outputs with different risks and intended uses\
**D)** Demonstrate the tool and leave teams to decide who owns output review

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Clear instructions, examples, ownership, and escalation paths help users understand their responsibilities when adopting a new workflow.

**Key Takeaway:** Support adoption with clear user guidance and responsibilities.

</details>

---

## Question 10: Workflow Data Privacy

Your workflow handles customer support data. Local privacy regulations (GDPR, CCPA) restrict where data can be processed.

**A)** Ask the vendor for a general assurance about privacy without checking processing locations\
**B)** Remove names but transmit remaining fields before checking the region rules\
**C)** Check Claude's data processing locations and compliance status\
**D)** Rely on a generic privacy notice without reviewing the particular processing setup

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** Different regulations restrict data processing by region. Verify Claude's data handling against requirements (Anthropic does have security/privacy info).

**Key Takeaway:** Privacy compliance required—verify vendor capabilities against regulations.

</details>

---

## Question 11: Workflow Monitoring and Improvement

You implement a workflow but don't track metrics. After 3 months, you don't know if it's working.

**A)** Track average response time and compare it with the original workflow\
**B)** Gather user comments and investigate recurring themes after launch, without setting success criteria\
**C)** Track adoption and completion counts as the main indicators of workflow value\
**D)** Track output quality, processing time, error rates, and cost

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** Monitor: quality scores, processing time per request, error rates, cost per request. Use data to identify improvements and ROI.

**Key Takeaway:** Measure workflows to improve them continuously.

</details>

---

## Question 12: Workflow Context Window Limits

Your workflow processes documents, some of which are 50 pages long. The chosen model has a known context limit.

Is this a problem?

**A)** Possibly—depends on how you're using context\
**B)** Split into equal page-count sections and assume the workflow can retrieve across them accurately\
**C)** Estimate from page count alone and assume the model has sufficient room\
**D)** Budget context for the document while leaving instructions and conversation history unaccounted for

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** 50 pages might fit, but if you also include instructions, examples, templates—context fills quickly. Test with real data. Have fallback for documents exceeding limits.

**Key Takeaway:** Monitor context usage; plan for overflow documents.

</details>

---

## Question 13: Workflow Consistency Requirements

Different team members use Claude different ways, leading to inconsistent outputs for the same task.

**A)** Let members customize prompts for their preferences, then reconcile differences at the final stage\
**B)** Standardize prompts and workflows across team\
**C)** Compare a small set of outputs once and retain the current process if no major issue appears\
**D)** Standardize prompt wording while allowing members to vary the information they supply

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Standardized prompts, templates, and instructions can improve consistency and make results easier to compare. Outputs still need testing and appropriate review.

**Key Takeaway:** Standardize workflows for consistency and reliability.

</details>

---

## Question 14: Workflow Quality Assurance

Your workflow processes low-risk, non-consequential customer feedback. Review shows a low error rate, but checking every item takes 2 hours/day.

**A)** Continue full review because low error rates offer no basis for a sampling plan\
**B)** Stop review once the workflow is categorized as low risk, regardless of later changes\
**C)** Consider risk-based random sampling, with a plan to increase review if errors rise\
**D)** Use Claude's uncertainty flags as the basis for deciding which items to review

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

**Explanation:** For a low-risk task with measured performance, random sampling may reduce review time. Choose the sample based on acceptable risk and error rates; sampling does not guarantee detection. High-stakes decisions may require individual review.

**Key Takeaway:** Use sampling for scalable quality assurance.

</details>

---

## Question 15: Workflow Connector Selection

Your team needs Claude to reference approved customer-support documents stored in a supported connected source. What should the associate do?

**A)** Test the connector with customer records while organizational approval is still pending\
**B)** Use an associate's source access and extend it to the team without checking each person's authorization\
**C)** Ask the source owner to enable team-wide access and assume individual permissions are enforced
**D)** Check whether an approved connector is available, review its access, and test with authorized content

<details>
<summary>Show Answer</summary>

**Correct Answer: D**

**Explanation:** Supported connectors can make authorized sources available. Check organizational policy and permissions, then verify important information against the source.

**Key Takeaway:** Use approved connectors with appropriate access and review.

</details>

---

## Question 16: Workflow Human-AI Collaboration

Your team tries using Claude but worries "won't it replace us?" What's the healthy approach?

**A)** Humans and Claude work together—Claude handles routine tasks, humans handle judgment\
**B)** Delay a limited pilot until the team has documented a detailed exception catalog, including cases outside the pilot's scope\
**C)** Keep human review for outputs that users flag as unsatisfactory\
**D)** Automate routine responses first, then decide which cases need review from early feedback

<details>
<summary>Show Answer</summary>

**Correct Answer: A**

**Explanation:** Healthy workflows: Claude speeds up routine tasks (summarization, drafting, categorization), humans handle judgment, approval, edge cases, strategy. This amplifies human capability.

**Key Takeaway:** Collaboration mindset—Claude augments humans.

</details>

---

## Question 17: User Complaints About Outputs

Users say Claude outputs are unhelpful but other users are satisfied. What's happening?

**A)** Tighten the shared prompt before checking whether complaints cluster by task or user\
**B)** Likely: different user contexts, expectations, or use cases. Analyze complaint patterns
**C)** Interview satisfied users about what works, then generalize their needs to other groups\
**D)** Roll back the workflow across teams before comparing the reported issues

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Categorize complaints: edge cases? Specific user groups? Particular input types? Use data to target improvements rather than broad changes.

**Key Takeaway:** Analyze complaint patterns before making changes.

</details>

---

## Question 18: Improving a Team Workflow

A team has piloted a Claude-assisted meeting-summary workflow. Before recommending broader adoption, what should the associate do?

**A)** Set a scale-up date based on one week when quality and speed met the pilot targets, without checking variance\
**B)** Expand to enthusiastic users first and use their informal feedback as the main scale-up signal\
**C)** Compare quality and time saved, collect feedback, and define review and escalation steps\
**D)** Compare average completion time and retain the pilot's existing quality checks without defining ownership for exceptions

<details>
<summary>Show Answer</summary>

**Correct Answer: C**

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
