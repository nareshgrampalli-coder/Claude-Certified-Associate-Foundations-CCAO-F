# Domain 6: Configuration & Knowledge (12% of Exam)

**Practice: 12 questions**

## Question 1: Custom Instructions vs System Prompts

What's the difference between Claude.ai Custom Instructions and system prompts?

**A)** They're the same thing  
**B)** Custom instructions set reusable preferences; an API system prompt guides an application's requests\
**C)** System prompts only  
**D)** Neither matters  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Custom instructions can provide reusable preferences in Claude.ai, while an API system prompt sets application-level guidance. Availability and scope depend on product settings.

**Key Takeaway:** Use Custom Instructions for persistent preferences.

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

You have a 200-page operations manual. What's the best way to give Claude access?

**A)** Paste it all into the chat  
**B)** Upload to Project knowledge base, ask Claude to reference specific sections  
**C)** Don't use Claude  
**D)** This is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Projects can handle large files. Claude can search within them and reference relevant sections. More efficient than pasting everything.

**Key Takeaway:** Use Projects for large knowledge base management.

</details>

---

## Question 4: Configuring Claude for Specific Roles

You want Claude to act as a code reviewer for your engineering team. How do you set this up?

**A)** Ask every conversation "can you review code?"  
**B)** Set up project instructions with code review guidelines in Claude Projects\
**C)** This isn't possible  
**D)** Use a different tool  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Set up a Project with instructions defining the code reviewer role, knowledge containing coding standards, and examples of good reviews.

**Key Takeaway:** Projects enable role-specific configurations.

</details>

---

## Question 5: Updating Knowledge Bases

You update your product documentation. How do you keep Claude's knowledge base current?

**A)** Claude updates automatically  
**B)** You need to manually update files in the Project  
**C)** This isn't necessary  
**D)** Create a new Project  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Upload new versions to replace old files in the Project. Claude then uses updated docs. Manual process but ensures accuracy.

**Key Takeaway:** Maintain knowledge bases actively.

</details>

---

## Question 6: Collaboration Settings in Projects

Your team has 5 people. You need them all to access the same Project. How?

**A)** Each person gets their own Project copy  
**B)** Use Project sharing features to give team access  
**C)** Only one person can use Projects  
**D)** This isn't possible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Projects have sharing/collaboration features. Create one Project, share with team, everyone accesses same knowledge base and configurations.

**Key Takeaway:** Projects enable team collaboration.

</details>

---

## Question 7: API Configuration for Production

You're deploying Claude via API. What do you need to configure?

**A)** Just call the API  
**B)** API key management, rate limits, error handling, logging, authentication for your users  
**C)** Configuration isn't needed  
**D)** Use defaults  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Production deployment needs: secure API key storage (environment variables), rate limit handling, error recovery, usage monitoring, user authentication.

**Key Takeaway:** Production requires careful configuration.

</details>

---

## Question 8: Caching for Repeated Context

You make 100 API calls/day, each including the same 50kb knowledge base. What's inefficient?

**A)** This is fine  
**B)** You're sending 50kb x 100 times. Use prompt caching to cache the knowledge base  
**C)** Caching isn't possible  
**D)** Create 100 Projects  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Prompt caching: cache the knowledge base context. Claude reuses it across calls, saving tokens and cost. Essential for high-volume, repeated-context applications.

**Key Takeaway:** Use caching for high-volume repeated context.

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

## Question 10: Version Control for Prompts

You have multiple versions of a customer service prompt. How do you manage this?

**A)** Use text files  
**B)** Version control in git + documentation of what changed  
**C)** Don't track versions  
**D)** One version only  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Treat prompts like code: version control, track changes, document improvements. Allows rollback if new version performs worse.

**Key Takeaway:** Version prompts systematically.

</details>

---

## Question 11: Testing Configuration Changes

You update Claude's system prompt to be more concise. How do you verify it still works?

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

## Question 12: Monitoring Claude in Production

You deployed Claude to your app. What metrics should you monitor?

**A)** No monitoring needed  
**B)** API latency, error rates, cost/request, output quality, user satisfaction  
**C)** Monitoring is optional  
**D)** Only errors matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Monitor: response time, failure rate, cost trending, quality metrics (via sampling), user satisfaction. Use data to identify problems and optimization opportunities.

**Key Takeaway:** Comprehensive monitoring ensures production reliability.

</details>

---
