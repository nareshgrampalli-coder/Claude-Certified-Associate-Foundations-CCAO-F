function linkRenderedMaterials(container) {
    const pages = {
        'README.md': 'overview.html',
        'exam.html': 'exam.html',
        'quick_start.md': 'quick_start.html',
        'ai_fluency_4d_framework.md': 'domain.html?type=fluency',
        'github_pages_setup.md': '../github_pages_setup.md',
        'CCAO-F_Study_Guide.md': 'study_guide.html',
        'Practice_Questions_Domain_1.md': 'domain1_practice.html',
        'Practice_Questions_All_Domains.md': 'all_domains_practice.html',
        'Quick_Reference_Cheat_Sheet.md': 'quick_reference.html',
        'Exam_Strategy_And_Study_Tracker.md': 'study_tracker.html',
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
