function linkRenderedMaterials(container) {
    const pages = {
        'README.md': 'overview.html',
        'exam.html': 'exam.html',
        'QUICK_START.md': 'quick-start.html',
        'AI_Fluency_4D_Framework.md': 'domain.html?type=fluency',
        'GITHUB_PAGES_SETUP.md': '../GITHUB_PAGES_SETUP.md',
        'CCAO-F_Study_Guide.md': 'study-guide.html',
        'Practice_Questions_Domain_1.md': 'domain1-practice.html',
        'Practice_Questions_All_Domains.md': 'all-domains-practice.html',
        'Quick_Reference_Cheat_Sheet.md': 'quick-reference.html',
        'Exam_Strategy_And_Study_Tracker.md': 'study-tracker.html',
        'Real_World_Scenario_Practice.md': 'scenarios.html'
    };

    for (const link of container.querySelectorAll('a[href]')) {
        const href = link.getAttribute('href');
        const filename = href.split('/').pop();
        if (!/^(?:https?:|\/\/)/i.test(href) && Object.hasOwn(pages, filename)) {
            link.setAttribute('href', pages[filename]);
        }
    }
}
