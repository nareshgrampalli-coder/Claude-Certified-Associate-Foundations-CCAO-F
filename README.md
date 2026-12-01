# Claude Certified Associate – Foundations (CCAO-F)

Independent study materials and practice for the Claude Certified Associate – Foundations exam.

## Start studying

- [Open the study site](https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F/)
- [Review Anthropic's official certification page, exam guide, and prep courses](https://anthropic-partners.skilljar.com/page/partner-certifications)
- [Take the practice exam](docs/pages/exam.html)
- [Read the quick-start guide](docs/content/quick_start.md)
- [Study the AI Fluency 4D Framework](docs/content/ai_fluency_4d_framework.md)

The site lists domains by weight; its domain numbers do not follow the numbering in Anthropic's guide. The study pages linked from the home page are the current domain materials.

## Practice exam

The independent practice exam lets you choose 5–105 questions in increments of five from a 106-question bank aligned to the six-domain blueprint. It includes single-select, multiple-response, ordering, and matching practice items. Ordering questions show five shuffled statements and five sequence choices; select the one correct sequence. Multiple-response items award partial credit per correct selection, and matching items award partial credit per correct pair. Submit an answer to see its explanation and domain/topic; the exam reports overall and per-domain scores. Progress is saved in local browser storage and can be paused, resumed, or reset on the same browser and device.

The practice questions are not official or endorsed by Anthropic, and do not guarantee exam coverage or a passing result. The practice exam is untimed, and its percentage is not comparable to the official scaled score. Version 1.1 of the official guide takes effect December 7, 2026; consult Anthropic's guide for the current format and requirements.

The Version 1.1 guide describes scenario-based multiple-choice items with the required number of responses stated. Ordering and matching in this site are supplementary exercises, not confirmed live-exam formats. Partial credit for multiple-response and matching items is a learning aid; ordering choices are scored correct or incorrect.

Questions are randomized when a new exam starts; resuming an exam retains its saved order. Domain questions and scenario groups are also shuffled on page load. Resetting an exam requires confirmation and clears its saved progress.

The [AI Fluency guide](docs/content/ai_fluency_4d_framework.md) includes 12 separate practice questions, three for each 4D competency. On the study site, answer feedback identifies the relevant competency, Previous and Next allow navigation, and a score card reports correct answers out of 12, the percentage, and correct answers out of three for each competency after all answers are submitted. The score is practice feedback, not an official exam score. Submitted answers can be reviewed; question order is randomized on page load, and progress lasts until the page is reloaded or left.

## Exam reference

The Version 1.1 guide takes effect December 7, 2026, and describes 70 items (60 scored, 10 unscored) in 120 minutes, with a passing scaled score of 720. Exams before that date use the Version 1.0 guide. Check the [official certification page](https://anthropic-partners.skilljar.com/page/partner-certifications) for updates.

| Site domain | Focus | Weight |
|---|---|---:|
| 1 | Output Evaluation and Quality Control | 20% |
| 2 | Workflow Design and Integration | 18% |
| 3 | Responsible Use, Data Protection, and Governance | 17% |
| 4 | Task Definition and Prompting | 15% |
| 5 | Capability, Model, and Context Selection | 15% |
| 6 | Configuration and Knowledge Management | 15% |

## Project layout

```text
index.html                         GitHub Pages homepage
docs/
  assets/js/                       Browser-side exam and Markdown helpers
  content/
    domain_N_comprehensive_study.md Current domain study guides
    proportional_practice_questions_domain_N.md
                                    Current question bank, used by the exam
    quick_start.md                 Current study orientation
    ...                            Additional and older standalone references
  pages/
    domain.html                    Loads a selected domain's current study/practice file
    exam.html                      Practice exam interface
    ...                            Standalone/older material pages
  archive/                         Historical project notes and summaries
  github_pages_setup.md            Deployment and troubleshooting notes
```

The home page and practice exam use six `domain_N_comprehensive_study.md` files and six proportional question banks. Other standalone documents are supplementary; some older collections use the previous seven-domain blueprint and are not the source for the randomized exam. Historical notes are kept under `docs/archive/`.

Active site filenames use lowercase snake_case where renamed; older standalone and archived filenames retain their historical names. Links within the active site were updated, but external bookmarks to renamed files may need updating.

## Local development and tests

Serve the repository root over HTTP rather than opening pages directly, so the browser can fetch the Markdown files. For example, with Python installed:

```shell
python -m http.server 8000
```

Open `http://localhost:8000/`. Some pages also load their Markdown renderer from a CDN and require network access.

Run the browser-independent regression tests with Node.js:

```shell
node --test
```

## GitHub Pages

The site is static HTML, CSS, JavaScript, and Markdown. GitHub Pages serves it from the repository root; no build step is required. See [GitHub Pages setup](docs/github_pages_setup.md).
