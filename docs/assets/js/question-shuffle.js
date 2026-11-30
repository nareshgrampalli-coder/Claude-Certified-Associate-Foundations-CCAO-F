function shuffleQuestionItems(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function randomizeQuestionMarkdown(markdown) {
    const starts = [...markdown.matchAll(/^## Question \d+: .+$/gm)].map(match => match.index);
    if (starts.length === 0) throw new Error('No practice questions found.');
    const introduction = markdown.slice(0, starts[0]);
    const questions = starts.map((start, index) =>
        markdown.slice(start, starts[index + 1] === undefined ? markdown.length : starts[index + 1]).trimEnd()
    );
    return introduction + shuffleQuestionItems(questions).join('\n\n') + '\n';
}

function randomizeScenarioMarkdown(markdown) {
    const sections = markdown.split(/(?=^## )/m);
    let scenarioCount = 0;
    const result = sections.map(section => {
        const starts = [...section.matchAll(/^### Scenario [^:\r\n]+: .+$/gm)]
            .map(match => match.index);
        if (starts.length === 0) return section;
        scenarioCount += starts.length;
        const introduction = section.slice(0, starts[0]);
        const scenarios = starts.map((start, index) =>
            section.slice(start, starts[index + 1] === undefined ? section.length : starts[index + 1]).trimEnd()
        );
        return introduction + shuffleQuestionItems(scenarios).join('\n\n') + '\n\n';
    });
    if (scenarioCount === 0) throw new Error('No practice scenarios found.');
    return result.join('');
}
