# Domain 2: Workflow Integration (16% of Exam)

**Practice: 16 questions**

## Question 1: Choosing Workflow Pattern

Your marketing team needs to create 50 customer case studies. Each requires: Claude drafts from interview notes → customer approves → manager edits → legal reviews.

Which workflow pattern fits?

**A)** Draft-and-Refine Loop  
**B)** Expert-Guided Workflow  
**C)** Augmentation Workflow  
**D)** Full automation  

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

**A)** Claude will get tired  
**B)** Errors accumulate if not caught  
**C)** Customers will know AI was used  
**D)** Process will be too slow  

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

**A)** Chat is slower than Projects  
**B)** Repeating context wastes time and increases errors  
**C)** Chat can't handle long-term projects  
**D)** This is normal and efficient  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Without persistent context, each conversation requires re-uploading. Wastes 10+ min per conversation. Over 6 months with 50 conversations = 500+ wasted minutes.

**Solution:** Use Claude Projects. Upload context once.

**Key Takeaway:** For recurring work with consistent context, use Projects.

</details>

---

## Question 4: Detecting Workflow Optimization Opportunities

Your current workflow: Send document to Claude → Claude provides response → Manually format response → Email to team (each cycle takes 20 min).

Where's the optimization?

**A)** Increase Claude's processing speed  
**B)** Automate formatting step  
**C)** Use Claude Chat instead  
**D)** No optimization possible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Manual formatting is the bottleneck you can automate. Script formatting + email distribution reduces 20-min cycle to 5 minutes.

**Key Takeaway:** Identify manual steps in workflows—these are optimization opportunities.

</details>

---

## Question 5: Workflow Handoff Points

You have 5 sequential workflow steps: Claude drafts → human reviews → Claude refines → human approves → publishes.

Where are the handoff risks?

**A)** Handoffs are always safe  
**B)** Information loss or misunderstanding at human-Claude transitions  
**C)** Only the final step matters  
**D)** Handoffs improve speed  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Each handoff is a risk point. Reviewer feedback might be unclear to Claude. Claude refinements might not address reviewer concerns. Document handoff requirements clearly.

**Key Takeaway:** Handoff points need clear requirements and feedback loops.

</details>

---

## Question 6: Integrating Claude into Existing Systems

You want to add Claude to your existing CRM workflow. The CRM has customer data Claude shouldn't access (passwords, payment info).

**A)** Give Claude read-only access to everything  
**B)** Pass specific customer context to Claude, exclude sensitive data  
**C)** Claude can't be integrated into CRMs  
**D)** Don't worry about data security  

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

**A)** Ignore failed requests  
**B)** Have humans handle failed requests and log error patterns  
**C)** Adjust Claude to handle all 100  
**D)** Stop the workflow  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 95% success is good. Focus on the 5 failures: humans handle them, log why they failed (edge cases, unusual formats). Use patterns to improve Claude prompts.

**Key Takeaway:** Monitor failure patterns to progressively improve workflows.

</details>

---

## Question 8: Workflow Specification Clarity

You write for Claude: "Categorize this customer feedback as positive or negative." Some feedback is neutral or mixed.

**A)** Claude should figure it out  
**B)** Workflow needs clearer specification with 3+ categories  
**C)** This specification is perfect  
**D)** Ambiguity helps Claude  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Binary categories force false choices. Claude might categorize mixed feedback inconsistently. Better: "Categorize as positive/neutral/negative/mixed with confidence score."

**Key Takeaway:** Ambiguous specifications lead to inconsistent results.

</details>

---

## Question 9: Workflow Scaling Considerations

Your Claude workflow works perfectly for 10 requests/day. You want to scale to 10,000 requests/day using an API.

What needs to change?

**A)** Nothing changes  
**B)** Error handling, monitoring, rate limits, and human review sampling  
**C)** Just increase API calls  
**D)** This scaling isn't possible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** At 10,000/day scale, need: robust error handling, real-time monitoring, rate limit management, automated alerts for anomalies, strategic sampling of outputs for quality checks.

**Key Takeaway:** Scaling requires operational readiness, not just technical capacity.

</details>

---

## Question 10: Workflow Data Privacy

Your workflow handles customer support data. Local privacy regulations (GDPR, CCPA) restrict where data can be processed.

**A)** Send all data to Claude without restrictions  
**B)** Check Claude's data processing locations and compliance status  
**C)** Privacy regulations don't apply to AI  
**D)** Use any AI service  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different regulations restrict data processing by region. Verify Claude's data handling against requirements (Anthropic does have security/privacy info).

**Key Takeaway:** Privacy compliance required—verify vendor capabilities against regulations.

</details>

---

## Question 11: Workflow Monitoring and Improvement

You implement a workflow but don't track metrics. After 3 months, you don't know if it's working.

**A)** Metrics aren't necessary  
**B)** Track output quality, processing time, error rates, and cost  
**C)** Only success matters  
**D)** Monitoring slows workflows  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Monitor: quality scores, processing time per request, error rates, cost per request. Use data to identify improvements and ROI.

**Key Takeaway:** Measure workflows to improve them continuously.

</details>

---

## Question 12: Workflow Context Window Limits

Your workflow processes documents. Some documents are 50 pages. Claude's context window is 200k tokens. 

Is this a problem?

**A)** No, 50 pages fit  
**B)** Possibly—depends on how you're using context  
**C)** Context limits don't apply  
**D)** Split all documents  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 50 pages might fit, but if you also include instructions, examples, templates—context fills quickly. Test with real data. Have fallback for documents exceeding limits.

**Key Takeaway:** Monitor context usage; plan for overflow documents.

</details>

---

## Question 13: Workflow Consistency Requirements

Different team members use Claude different ways, leading to inconsistent outputs for the same task.

**A)** Variation is good—shows flexibility  
**B)** Standardize prompts and workflows across team  
**C)** Each person should use Claude their own way  
**D)** Consistency is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Standardized prompts, templates, and instructions can improve consistency and make results easier to compare. Outputs still need testing and appropriate review.

**Key Takeaway:** Standardize workflows for consistency and reliability.

</details>

---

## Question 14: Workflow Quality Assurance

Your workflow processes low-risk, non-consequential customer feedback. Review shows a low error rate, but checking every item takes 2 hours/day.

**A)** This is necessary  
**B)** Consider risk-based random sampling, with a plan to increase review if errors rise\
**C)** Don't review at all  
**D)** Use a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** For a low-risk task with measured performance, random sampling may reduce review time. Choose the sample based on acceptable risk and error rates; sampling does not guarantee detection. High-stakes decisions may require individual review.

**Key Takeaway:** Use sampling for scalable quality assurance.

</details>

---

## Question 15: Workflow Tool Integration

You need Claude to look up customer data from your internal database automatically.

**A)** Claude can access databases directly  
**B)** Use API integrations to fetch data, pass context to Claude  
**C)** This isn't possible  
**D)** Manual copy-paste only  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** An integration can fetch authorized customer data and provide only the necessary context to Claude. Supported connectors or tools can also provide access when configured and permitted.

**Key Takeaway:** Integrate Claude via APIs and context passing.

</details>

---

## Question 16: Workflow Human-AI Collaboration

Your team tries using Claude but worries "won't it replace us?" What's the healthy approach?

**A)** Claude will definitely replace humans  
**B)** Humans and Claude work together—Claude handles routine tasks, humans handle judgment  
**C)** Use Claude without telling the team  
**D)** Don't use Claude  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Healthy workflows: Claude speeds up routine tasks (summarization, drafting, categorization), humans handle judgment, approval, edge cases, strategy. This amplifies human capability.

**Key Takeaway:** Collaboration mindset—Claude augments humans.

</details>

---
