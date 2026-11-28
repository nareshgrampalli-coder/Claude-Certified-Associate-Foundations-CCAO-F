# Domain 5: Product & Model Selection (12% of Exam)

**Practice: 12 questions**

## Question 1: Claude.ai vs Claude API

You need to integrate Claude into your company's internal app. Should you use Claude.ai?

**A)** Yes, Claude.ai is best for everything  
**B)** Use the Claude API for a custom programmatic integration\
**C)** They're interchangeable  
**D)** Don't use Claude at all  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude.ai is for direct human use (chat). Claude API is for programmatic integration into apps. For company workflows, use API.

**Key Takeaway:** Match tool to use case: chat product vs API.

</details>

---

## Question 2: Claude Projects for Team Collaboration

Your team needs to reference shared documentation across conversations in one recurring project. Your plan supports project sharing. What's ideal?

**A)** Re-upload the same documents in every conversation\
**B)** Use Claude Projects—persistent context across team, conversations  
**C)** Share access to Claude.ai  
**D)** Don't collaborate  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Project knowledge provides reusable context. Share the project with authorized colleagues, check permissions, and verify important claims against the documents.

**Key Takeaway:** Projects = team-friendly, context persistence.

</details>

---

## Question 3: Choosing a Model

You need to choose among available Claude models for a task with quality, latency, and budget constraints.

Which should you pick?

**A)** Always use Opus  
**B)** It depends on task complexity and budget  
**C)** Always use Sonnet  
**D)** Use Haiku  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Compare current model specifications, then test candidates on representative tasks. Model capabilities, pricing, and latency vary by version.

**Key Takeaway:** Choose model based on task needs and constraints.

</details>

---

## Question 4: When to Use Batch API

You need to process 10,000 customer messages through Claude. What's efficient?

**A)** Call API once per message (10,000 individual calls)  
**B)** Consider the Batch API if asynchronous processing meets the deadline\
**C)** Don't use Claude  
**D)** This is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Batch processing can reduce cost for workloads that tolerate asynchronous completion. Check current pricing and turnaround expectations; it is not a guarantee of faster individual responses.

**Key Takeaway:** Batch API = efficient for high-volume processing.

</details>

---

## Question 5: Vision Capabilities

You have 100 product images and need to generate descriptions. Which Claude can do this?

**A)** Claude can't process images  
**B)** Select an available Claude model that supports image input\
**C)** Every model necessarily supports image input\
**D)** Need a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Models with vision can analyze supported images. Check current model capabilities and test description quality for your images.

**Key Takeaway:** Claude has vision—use it for image tasks.

</details>

---

## Question 6: Context Window Selection

Your task requires processing 150-page documents. Which Claude model should you pick?

**A)** Any model works the same  
**B)** Check token count, the model's context window, and task quality before choosing\
**C)** This is impossible  
**D)** Use a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Page count alone does not establish token count, and context limits vary. Include instructions and expected output in your budget, and test whether the model retrieves the relevant details.

**Key Takeaway:** Verify both context capacity and task performance.

</details>

---

## Question 7: Comparing Claude to Other AI Products

Your team is evaluating Claude vs ChatGPT vs Gemini. How do you decide?

**A)** They're all the same  
**B)** Evaluate based on: accuracy for your task, API reliability, pricing, features you need  
**C)** Claude is definitely best  
**D)** Pick randomly  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different models have different strengths. Test each on your specific use case, compare quality, cost, reliability. No universal winner.

**Key Takeaway:** Evaluate models on your specific requirements.

</details>

---

## Question 8: Free vs Paid Claude Access

Should your company use Claude's free tier (Claude.ai free)?

**A)** Yes, it's free so use it  
**B)** Evaluate plan terms, support, limits, and production requirements before choosing\
**C)** Free tier is never appropriate  
**D)** Pricing doesn't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** A free tier can help with exploration. Production requirements may call for a commercial plan or API integration, but support and SLAs depend on the agreement.

**Key Takeaway:** Free for exploration, paid for production.

</details>

---

## Question 9: Privacy & Data Handling Across Claude Products

Your company has privacy concerns. How do different Claude products handle data?

**A)** All products have identical privacy policies  
**B)** Claude.ai, API, and Projects have different terms. Review terms for your use case  
**C)** Privacy doesn't vary  
**D)** Claude doesn't respect privacy  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Different products have different data retention/privacy characteristics. Claude Enterprise has additional privacy options. For sensitive data, review specific terms.

**Key Takeaway:** Understand privacy policies for your chosen product.

</details>

---

## Question 10: Cost Optimization for Claude

You're using Claude API and spending $5,000/month. How do you optimize?

**A)** This cost is fixed  
**B)** Analyze: use cheaper models for simple tasks, batch API for volume, optimize prompt length, use caching for repeated context  
**C)** No optimization possible  
**D)** Switch to free tier  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Cost drivers: model choice, prompt length, number of calls. Optimize by: Sonnet for routine tasks, batch for volume, shorter prompts, caching for repeated context.

**Key Takeaway:** Optimize model choice and usage patterns to reduce cost.

</details>

---

## Question 11: Scaling from Claude.ai to API

You started with Claude.ai (chat), now need to scale to serve 1,000 users. What's your move?

**A)** Keep using Claude.ai  
**B)** Migrate to Claude API with proper infrastructure, authentication, monitoring  
**C)** This isn't possible  
**D)** Use a different tool  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude.ai doesn't scale to production. API allows: custom auth, infrastructure control, monitoring, error handling, rate limit management.

**Key Takeaway:** Transition from consumer tool to API as you scale.

</details>

---

## Question 12: Enterprise Claude vs Standard API

Your Fortune 500 company has compliance requirements (HIPAA, SOC2, data residency). What's the right product?

**A)** Use standard API  
**B)** Evaluate available commercial offerings and contracts with legal and security teams\
**C)** This is impossible  
**D)** Don't use Claude  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Review current product capabilities, contractual terms, data handling, and any required agreements with legal and security teams. A product name alone does not establish compliance.

**Key Takeaway:** Verify the specific product and agreement against your compliance requirements.

</details>

---
