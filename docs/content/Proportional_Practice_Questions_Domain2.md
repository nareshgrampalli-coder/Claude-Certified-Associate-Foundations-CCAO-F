# Domain 2: Workflow Integration (16% of Exam)

**Practice: 16 questions**

## Question 1: Choosing Workflow Pattern

Your marketing team needs to create 50 customer case studies. Each requires: Claude drafts from interview notes → customer approves → manager edits → legal reviews.

Which workflow pattern fits?

**A)** Draft-and-Refine Loop, with Claude producing successive versions until the writer approves\
**B)** Expert-Guided Workflow\
**C)** Augmentation Workflow, with Claude drafting and the customer, manager, and legal reviewer retaining their handoffs\
**D)** Full automation after a one-time legal review of the prompt

<details>
<summary>Show Answer</summary>

**Correct Answer: C** - Augmentation Workflow

**Explanation:** Claude handles drafting (repetitive task automation), humans handle oversight at each stage (legal, marketing, customer approval).

**Key Takeaway:** Augmentation = Claude handles routine parts, humans maintain control.

</details>

---

## Question 2: Identifying Workflow Risks

You design a workflow where Claude categorizes incoming support tickets automatically, then support team responds without reviewing Claude's categorization.

What's the primary risk?

**A)** The team may have to correct individual labels, increasing handling time\
**B)** Errors accumulate if not caught\
**C)** The ticket categories may need occasional updates as support themes change\
**D)** A correct categorization may still route a request to the wrong specialist

<details>
<summary>Show Answer</summary>

**Correct Answer: B** - Errors accumulate

**Explanation:** Without human review, wrong categories compound. Quality degrades invisibly until high error rates appear.

**Fix:** Add review appropriate to the stakes and error rate; increase oversight for consequential cases.

**Key Takeaway:** Always build in verification points, especially at scale.

</details>

---

## Question 3: Workflow Context Management

Your team uses Claude Chat (not Projects) for a 6-month project. Each conversation requires re-explaining: company background, project goals, constraints, policies.

What's the problem?

**A)** The team cannot reuse the same context consistently between separate chats\
**B)** Repeating context wastes time and increases errors\
**C)** A Project will automatically keep every conversation synchronized and current\
**D)** The main issue is that the team has not standardized a context checklist

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without persistent context, each conversation requires re-uploading. Wastes 10+ min per conversation. Over 6 months with 50 conversations = 500+ wasted minutes.

**Solution:** Use Claude Projects. Upload context once.

**Key Takeaway:** For recurring work with consistent context, use Projects.

</details>

---

## Question 4: Detecting Workflow Optimization Opportunities

Your current workflow: Send document to Claude → Claude provides response → Manually reformat response → Email to team. The repeated formatting takes most of the time.

Where's the optimization?

**A)** Create a reusable template outside Claude and continue reformatting each response\
**B)** Ask Claude for the required structure and review the formatted result\
**C)** Ask Claude for a shorter answer, then apply the team's formatting manually\
**D)** Batch the emails before specifying the output format

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Specify the desired format in the prompt to reduce repeated manual formatting. Check whether the result meets the team's requirements and actually saves time.

**Key Takeaway:** Identify manual steps in workflows—these are optimization opportunities.

</details>

---

## Question 5: Workflow Handoff Points

You have 5 sequential workflow steps: Claude drafts → human reviews → Claude refines → human approves → publishes.

Where are the handoff risks?

**A)** The human review is the only handoff that needs written acceptance criteria\
**B)** Information loss or misunderstanding at human-Claude transitions\
**C)** The final approval can replace checks at earlier handoffs\
**D)** A consistent template eliminates the need to verify handoff content

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Each handoff is a risk point. Reviewer feedback might be unclear to Claude. Claude refinements might not address reviewer concerns. Document handoff requirements clearly.

**Key Takeaway:** Handoff points need clear requirements and feedback loops.

</details>

---

## Question 6: Integrating Claude into Existing Systems

You want to add Claude to your existing CRM workflow. The CRM has customer data Claude shouldn't access (passwords, payment info).

**A)** Give read-only access to the CRM, then rely on the prompt to exclude sensitive records\
**B)** Pass specific customer context to Claude, exclude sensitive data  
**C)** Include the complete record but ask Claude not to repeat payment details\
**D)** Let each CRM user decide which fields are safe to include

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Carefully control what data Claude sees. Extract only necessary context (customer name, support history, previous interactions), exclude passwords and payment data.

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
