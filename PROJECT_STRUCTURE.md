# 📁 Project Structure

## Overview
This project is organized into a clean, professional structure for optimal maintainability and scalability.

```
Claude-Certified-Associate-Foundations-CCAO-F-/
│
├── 📄 index.html                          # Main homepage (Entry point)
├── 📄 README.md                            # Project documentation
├── 📄 QUICK_START.md                       # 5-minute quick start guide
├── 📄 GITHUB_PAGES_LIVE.md                 # GitHub Pages deployment guide
├── 📄 GITHUB_PAGES_SETUP.md                # Setup instructions
├── 📄 STUDY_MATERIALS_SUMMARY.md           # Summary of all materials
├── 📄 .gitignore                           # Git ignore configuration
│
└── 📂 docs/                                # GitHub Pages documentation root
    │
    ├── 📂 content/                         # Source markdown files
    │   ├── CCAO-F_Study_Guide.md           # Complete study guide (all 7 domains)
    │   ├── Practice_Questions_Domain_1.md  # 10 high-priority practice questions
    │   ├── Practice_Questions_All_Domains.md # 15 comprehensive practice questions
    │   ├── Real_World_Scenario_Practice.md # 5 real-world scenario sets
    │   ├── Quick_Reference_Cheat_Sheet.md  # Quick reference & exam day tips
    │   └── Exam_Strategy_And_Study_Tracker.md # 4-week study plan & tracking
    │
    ├── 📂 pages/                           # HTML rendering pages
    │   ├── study-guide.html                # Study guide HTML page
    │   ├── domain1-practice.html           # Domain 1 practice HTML page
    │   ├── all-domains-practice.html       # All domains practice HTML page
    │   ├── scenarios.html                  # Real-world scenarios HTML page
    │   ├── quick-reference.html            # Quick reference HTML page
    │   └── study-tracker.html              # Study tracker HTML page
    │
    └── 📂 assets/                          # Images, CSS, JS (for future use)
        ├── css/                            # Stylesheets
        ├── js/                             # JavaScript files
        └── images/                         # Images and diagrams
```

## 📊 Directory Breakdown

### Root Level (`/`)
**Purpose**: Main project files and navigation
- `index.html` - Beautiful homepage with exam overview and navigation to all study materials
- `README.md` - Main project documentation
- `QUICK_START.md` - 5-minute orientation for new users
- `.gitignore` - Git configuration

### `docs/` Directory
**Purpose**: All content and pages for GitHub Pages deployment
This directory is served by GitHub Pages automatically.

### `docs/content/`
**Purpose**: Source markdown files with all study materials
- **Study_Guide.md** - Comprehensive overview of all 7 exam domains
- **Practice_Questions_Domain_1.md** - Focused practice on highest-weight domain (21%)
- **Practice_Questions_All_Domains.md** - Comprehensive practice across all domains
- **Real_World_Scenario_Practice.md** - Real-world applications and scenarios
- **Quick_Reference_Cheat_Sheet.md** - Quick lookup and exam day reference
- **Exam_Strategy_And_Study_Tracker.md** - Study plans and progress tracking

### `docs/pages/`
**Purpose**: HTML pages that render markdown content beautifully
- Each HTML file uses `marked.js` to render the corresponding markdown file
- Files are linked to markdown in `docs/content/`
- Includes navigation, styling, and responsive design
- Optimized for readability and mobile devices

### `docs/assets/`
**Purpose**: Images, stylesheets, and JavaScript (for future expansion)
Currently empty, available for:
- CSS customizations
- JavaScript utilities
- Images and diagrams
- Video tutorials (future)

---

## 🔄 How Files Are Connected

```
                        WEBSITE VISITOR
                              ↓
                        index.html (Homepage)
                              ↓
        ┌─────────────────────┼─────────────────────┐
        ↓                      ↓                      ↓
  study-guide.html     domain1-practice.html   scenarios.html
        ↓                      ↓                      ↓
  CCAO-F_Study_       Practice_Questions_    Real_World_
  Guide.md             Domain_1.md            Scenario_.md
        
        ↓                      ↓                      ↓
  (Rendered as HTML)  (Rendered as HTML)   (Rendered as HTML)
        ↓                      ↓                      ↓
  Beautiful Page      Beautiful Page        Beautiful Page
```

---

## 📋 File Purposes

| File | Type | Purpose | Location |
|------|------|---------|----------|
| index.html | HTML | Homepage & navigation hub | Root |
| README.md | Markdown | Project overview | Root |
| QUICK_START.md | Markdown | 5-min orientation | Root |
| study-guide.html | HTML | Renders Study Guide | docs/pages/ |
| domain1-practice.html | HTML | Renders Domain 1 questions | docs/pages/ |
| all-domains-practice.html | HTML | Renders all domains questions | docs/pages/ |
| scenarios.html | HTML | Renders real-world scenarios | docs/pages/ |
| quick-reference.html | HTML | Renders quick reference | docs/pages/ |
| study-tracker.html | HTML | Renders study plan | docs/pages/ |
| CCAO-F_Study_Guide.md | Markdown | Complete study guide | docs/content/ |
| Practice_Questions_Domain_1.md | Markdown | 10 practice questions | docs/content/ |
| Practice_Questions_All_Domains.md | Markdown | 15 practice questions | docs/content/ |
| Real_World_Scenario_Practice.md | Markdown | 5 scenario sets | docs/content/ |
| Quick_Reference_Cheat_Sheet.md | Markdown | Quick lookup tables | docs/content/ |
| Exam_Strategy_And_Study_Tracker.md | Markdown | Study plan & tracking | docs/content/ |

---

## 🚀 Navigation Flow

### From Homepage (index.html)
1. User visits: `https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F-/`
2. Sees beautiful homepage with all options
3. Clicks material they want to study
4. Navigates to: `docs/pages/[page].html`
5. Page loads and renders markdown from `docs/content/[file].md`
6. User can navigate between pages using Next/Previous buttons

### Direct Access
- Users can bookmark any page: `docs/pages/[page].html`
- All pages work independently
- All pages link back to homepage

---

## 🔐 GitHub Pages Configuration

**Source**: `master` branch, `/ (root)` directory
**Deployment**: Automatic on every push
**URL**: `https://nareshgrampalli-coder.github.io/Claude-Certified-Associate-Foundations-CCAO-F-/`

---

## 📝 Adding New Content

### To Add a New Study Material:
1. Create markdown file in `docs/content/`
2. Create HTML wrapper in `docs/pages/`
3. Update `index.html` to link to new HTML page
4. Commit and push

### Example:
```
1. Create: docs/content/my-new-material.md
2. Create: docs/pages/my-new-material.html
   (Copy from existing HTML, update markdown path and title)
3. Add link in index.html
4. git add, commit, push
```

---

## ✅ Benefits of This Structure

✓ **Organized** - Clear separation of concerns
✓ **Scalable** - Easy to add new materials
✓ **Maintainable** - Each file has clear purpose
✓ **Professional** - Clean, standard project layout
✓ **GitHub Pages Ready** - Works perfectly with GitHub Pages
✓ **Flexible** - Can easily add assets, styles, scripts
✓ **User-Friendly** - Markdown for editing, HTML for viewing

---

## 🔄 Git Workflow

```
Local Changes
    ↓
git add .
    ↓
git commit -m "Description"
    ↓
git push origin master
    ↓
GitHub receives push
    ↓
GitHub Pages automatically deploys
    ↓
Live site updates
```

---

## 📊 Content Organization by Study Path

### Week 1: Foundation
→ index.html → study-guide.html

### Week 2: Deep Dive
→ domain1-practice.html → all-domains-practice.html

### Week 3: Real-World Practice
→ scenarios.html

### Week 4: Final Prep
→ quick-reference.html → study-tracker.html

---

## 🎯 Total Content
- **7 HTML Pages** (for beautiful viewing)
- **6 Markdown Files** (source content)
- **25+ Practice Questions**
- **5 Real-World Scenarios**
- **4-Week Study Plan**
- **Quick Reference Sheet**

---

## 💡 Tips for Navigation

1. **Start from Homepage** - Easy navigation to all materials
2. **Use Next/Previous Buttons** - Navigate between pages
3. **Bookmark Your Pages** - Easy access to favorite materials
4. **Mobile Friendly** - All pages work on mobile devices
5. **Full Text Search** - Use browser Ctrl+F to search within pages

---

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Page structure
- **CSS3** - Styling and responsiveness
- **marked.js** - Markdown to HTML conversion
- **GitHub Pages** - Free hosting & deployment

### Browser Support
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (Chrome, Safari)

---

## 📞 Support & Updates

For questions or updates:
- **GitHub Repository**: https://github.com/nareshgrampalli-coder/Claude-Certified-Associate-Foundations-CCAO-F-
- **Report Issues**: GitHub Issues
- **Contributing**: Fork, modify, submit Pull Request

---

**Last Updated**: November 28, 2026
**Version**: 1.2 (Organized Structure)
**Status**: ✅ Ready for Study
