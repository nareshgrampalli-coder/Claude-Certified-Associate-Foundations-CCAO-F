# Domain 7: Troubleshooting & Optimization (10% of Exam)

**Practice: 10 questions**

## Question 1: Poor Output Quality

Claude is generating mediocre customer service responses. What do you check first?

**A)** Replace Claude with another AI  
**B)** Review and improve your prompt instructions  
**C)** Claude has degraded  
**D)** Nothing can be done  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Most quality issues stem from unclear instructions, missing context, or vague requirements. Before switching tools, optimize your prompts.

**Diagnostic questions:** Are instructions specific? Do you provide examples? Is context complete?

**Key Takeaway:** Improve prompts before changing tools.

</details>

---

## Question 2: High API Costs

Your Claude API bill is unexpectedly high. How do you troubleshoot?

**A)** Just pay the bill  
**B)** Analyze: which prompts cost most, which endpoints are expensive, can you use cheaper models/batch API  
**C)** Costs are fixed  
**D)** Stop using Claude  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** High costs come from: using expensive models for simple tasks, long prompts, inefficient API usage. Use monitoring to identify problems. Optimize model choice and prompt length.

**Key Takeaway:** Monitor and optimize to reduce costs.

</details>

---

## Question 3: Hallucination in Production

Your Claude implementation is generating false information that reached customers. How do you fix this?

**A)** It's unavoidable  
**B)** Add human review before customer-facing deployment, source verification steps, monitoring for quality issues  
**C)** Don't use Claude  
**D)** This is acceptable  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Prevent hallucinations through: source-grounded prompts, human verification for high-stakes outputs, automated quality checks, monitoring for user complaints.

**Key Takeaway:** Controls reduce hallucination risk but do not eliminate it.

</details>

---

## Question 4: Slow API Response

Claude API requests are taking 30 seconds, timing out your user requests. What could be wrong?

**A)** Claude is always slow  
**B)** Check: prompt length (longer = slower), model choice (Opus slower than Sonnet), network, rate limiting  
**C)** This is normal  
**D)** Change tools  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Longer prompts slow responses. Using Opus for simple tasks is wasteful. Use Sonnet for routine work. Network issues matter. Rate limiting can cause backlog.

**Key Takeaway:** Optimize prompt length and model choice for speed.

</details>

---

## Question 5: Inconsistent Outputs

Claude sometimes gives answer A, sometimes B, for the same question. Why?

**A)** Claude is unreliable  
**B)** This is expected variability. For consistency, improve instructions or add examples  
**C)** This is acceptable  
**D)** Use different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Some variation is normal. For consistency: clarify instructions, add examples of preferred responses, use system prompts to set expectations.

**Key Takeaway:** Reduce variability through clearer specifications.

</details>

---

## Question 6: API Integration Problems

You're calling Claude API but getting 401 errors. What's most likely?

**A)** Claude is down  
**B)** API key issues: expired, wrong key, not in environment variables  
**C)** This is normal  
**D)** Use Claude.ai instead  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** 401 = authentication error. Check: API key is correct, not expired, properly configured in environment variables, has necessary permissions.

**Key Takeaway:** 401 errors = verify API key configuration.

</details>

---

## Question 7: Context Window Exceeded

Your prompt + user input exceeds Claude's context window. What happens?

**A)** Claude processes it anyway  
**B)** Request fails or gets truncated  
**C)** No problem  
**D)** Auto-extends the context  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Exceeding context window causes failure or truncation. Solution: split large documents, use sampling, prioritize most important content, consider batch processing.

**Key Takeaway:** Monitor and manage context usage.

</details>

---

## Question 8: User Complaints About Outputs

Users say Claude outputs are unhelpful but other users are satisfied. What's happening?

**A)** Claude is broken  
**B)** Likely: different user contexts, expectations, or use cases. Analyze complaint patterns  
**C)** Everyone's wrong  
**D)** Change everything  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Categorize complaints: edge cases? Specific user groups? Particular input types? Use data to target improvements rather than broad changes.

**Key Takeaway:** Analyze complaint patterns before making changes.

</details>

---

## Question 9: Prompt Engineering for Better Accuracy

Your Claude implementation works but misses important details 15% of the time. How do you improve?

**A)** Accept 15% error rate  
**B)** Iterate: add examples, clarify requirements, ask Claude to show reasoning, verify outputs  
**C)** Replace Claude  
**D)** This is unfixable  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Iterative improvement: test changes on representative sample, measure accuracy improvement. Try: better instructions, more examples, chain-of-thought reasoning.

**Key Takeaway:** Iterative prompt improvement reduces errors.

</details>

---

## Question 10: Scaling Successfully

You have a small Claude implementation (100 requests/day). How do you scale to 100,000/day while maintaining quality?

**A)** Just scale the API calls  
**B)** Plan scaling: monitoring setup, error handling, rate limit strategy, QA sampling, cost optimization  
**C)** This is impossible  
**D)** Use a different approach  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Successful scaling requires: robust error handling at scale, monitoring dashboards, strategic QA sampling (can't review 100k/day manually), cost management, gradual rollout to catch issues.

**Key Takeaway:** Scaling requires operational readiness, not just API capacity.

</details>

---
