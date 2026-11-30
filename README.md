# Claude Certified Associate – Foundations (CCAO-F)

Independent study materials and practice for the Claude Certified Associate – Foundations exam.

## Start studying

- [Open the study site](https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F/)
- [Review Anthropic's official certification page, exam guide, and prep courses](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Take the practice exam](docs/pages/exam.html)
- [Read the quick-start guide](docs/content/QUICK_START.md)

The site lists domains by weight; its domain numbers do not follow the numbering in Anthropic's guide. The study pages linked from the home page are the current domain materials.

## Practice exam

The independent practice exam lets you choose 5–100 questions in increments of five. It includes single-answer, select-two, and sequence-order practice items. Select-two items award partial credit for each correct selection. Submit an answer to see its explanation and domain/topic; the exam reports overall and per-domain scores. Progress is saved in local browser storage and can be paused, resumed, or reset on the same browser and device.

The practice questions are not official or endorsed by Anthropic, and do not guarantee exam coverage or a passing result. Sequence-order items are supplementary practice and are not listed in the official exam guide's question formats. The practice exam is untimed, and its percentage is not comparable to the official scaled score. Use Anthropic's current exam guide for the official format and requirements.

## Exam reference

The currently linked exam guide describes multiple-choice and multiple-response questions, with each item stating how many responses to select. Check the [official certification page](https://anthropic-partners.skilljar.com/page/partner-certifications) for current timing, question count, and other requirements.

| Site domain | Focus | Weight |
|---|---|---:|
| 1 | Output Evaluation & Validation | 21% |
| 2 | Workflow Integration | 16% |
| 3 | Governance & Risk | 15% |
| 4 | Prompting & Task Execution | 14% |
| 5 | Product & Model Selection | 12% |
| 6 | Configuration & Knowledge | 12% |
| 7 | Troubleshooting & Optimization | 10% |

## Project layout

```text
index.html                         GitHub Pages homepage
docs/
  assets/js/                       Browser-side exam and Markdown helpers
  content/
    Domain_N_Comprehensive_Study.md Current domain study guides
    Proportional_Practice_Questions_DomainN.md
                                    Current 100-question bank, used by the exam
    QUICK_START.md                 Current study orientation
    ...                            Additional and older standalone references
  pages/
    domain.html                    Loads a selected domain's current study/practice file
    exam.html                      Practice exam interface
    ...                            Standalone/older material pages
  archive/                         Historical project notes and summaries
  GITHUB_PAGES_SETUP.md            Deployment and troubleshooting notes
```

The home page and practice exam use the seven `Domain_N_Comprehensive_Study.md` files and the seven proportional question banks. Other standalone documents are supplementary; some older collections overlap and are not the source for the randomized exam. Historical notes are kept under `docs/archive/`.

## GitHub Pages

The site is static HTML, CSS, JavaScript, and Markdown. GitHub Pages serves it from the repository root; no build step is required. See [GitHub Pages setup](docs/GITHUB_PAGES_SETUP.md).
