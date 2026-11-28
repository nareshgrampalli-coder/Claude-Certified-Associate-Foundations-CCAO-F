# Domain 5: Claude Products & Model Selection (12 Questions - 12%)

## Question 1: Claude.ai vs Claude API

You need to integrate Claude into your company's internal app. Should you use Claude.ai?

**A)** Yes, Claude.ai is best for everything  
**B)** No, Claude.ai is a consumer chat product. Use Claude API for integration  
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

Your team needs to consistently reference the same knowledge base across multiple projects. What's ideal?

**A)** Use Claude.ai free version  
**B)** Use Claude Projects—persistent context across team, conversations  
**C)** Share access to Claude.ai  
**D)** Don't collaborate  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Projects are designed for team collaboration with persistent context. Upload docs once, all team members use them in every conversation. Way more efficient than re-uploading.

**Key Takeaway:** Projects = team-friendly, context persistence.

</details>

---

## Question 3: Choosing Between Claude 3.5 Sonnet and Opus

You need to decide which Claude model to use. Sonnet is faster and cheaper. Opus is more capable.

Which should you pick?

**A)** Always use Opus  
**B)** It depends on task complexity and budget  
**C)** Always use Sonnet  
**D)** Use Haiku  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Match model to task. Complex reasoning/analysis: Opus. Customer support/summarization: Sonnet. Tight budget/simple tasks: Haiku. Speed/cost tradeoffs matter.

**Key Takeaway:** Choose model based on task needs and constraints.

</details>

---

## Question 4: When to Use Batch API

You need to process 10,000 customer messages through Claude. What's efficient?

**A)** Call API once per message (10,000 individual calls)  
**B)** Use Batch API for cost/speed optimization  
**C)** Don't use Claude  
**D)** This is impossible  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Batch API processes many requests at once, cheaper and faster than individual calls. Perfect for large volumes. Single calls for time-sensitive needs.

**Key Takeaway:** Batch API = efficient for high-volume processing.

</details>

---

## Question 5: Vision Capabilities

You have 100 product images and need to generate descriptions. Which Claude can do this?

**A)** Claude can't process images  
**B)** Claude 3.5 Sonnet and Opus have vision—process images and generate descriptions  
**C)** Only Haiku  
**D)** Need a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude's vision capability means it can analyze images. Use Sonnet for image descriptions (good quality, good speed). Opus for complex visual analysis.

**Key Takeaway:** Claude has vision—use it for image tasks.

</details>

---

## Question 6: Context Window Selection

Your task requires processing 150-page documents. Which Claude model should you pick?

**A)** Any model works the same  
**B)** All Claude models have large context windows (100k+). Pick based on task complexity.  
**C)** This is impossible  
**D)** Use a different AI  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** All Claude models have huge context windows (200k+), so size isn't the differentiator. Pick model based on reasoning complexity and cost, not context.

**Key Takeaway:** Context window is sufficient; pick model on complexity.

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
**B)** Free tier fine for exploration; for production, use paid API with SLAs  
**C)** Free tier is never appropriate  
**D)** Pricing doesn't matter  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Free tier is great for learning/testing but no guarantees. Production needs: paid API for reliability, rate limits, SLAs, support.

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
**B)** Use Claude Enterprise for dedicated support, compliance options, custom terms  
**C)** This is impossible  
**D)** Don't use Claude  

<details>
<summary>Show Answer</summary>

**Correct Answer: B**

**Explanation:** Claude Enterprise serves companies with strict compliance needs: custom SLAs, compliance documentation, dedicated support, data handling options.

**Key Takeaway:** Enterprise product exists for companies with compliance needs.

</details>

---
