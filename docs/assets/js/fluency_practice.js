const fluencyCompetencies = ['Delegation', 'Description', 'Discernment', 'Diligence'];

function calculateFluencyScore(questions, selections) {
    const competencyTotals = new Map(fluencyCompetencies.map(name => [name, { score: 0, total: 0 }]));
    let score = 0;
    questions.forEach((question, index) => {
        const correct = selections[index] === question.answer;
        const competency = competencyTotals.get(question.competency);
        competency.total++;
        if (correct) {
            score++;
            competency.score++;
        }
    });
    return {
        score,
        total: questions.length,
        percentage: Math.round(score / questions.length * 100),
        competencies: [...competencyTotals].map(([name, result]) => ({ name, ...result }))
    };
}

function initializeFluencyPractice(container) {
    const headings = [...container.querySelectorAll('h3')]
        .filter(heading => /^Question \d+$/.test(heading.textContent.trim()));
    if (headings.length !== 12) throw new Error('Expected 12 AI Fluency practice questions.');

    const questions = shuffleQuestionItems(headings.map((heading, index) => {
        if (heading.textContent.trim() !== `Question ${index + 1}`) {
            throw new Error(`Invalid AI Fluency question number ${index + 1}.`);
        }
        const nodes = [];
        for (let node = heading.nextElementSibling; node && node.tagName !== 'H3'; node = node.nextElementSibling) {
            nodes.push(node);
        }
        const options = nodes.filter(node => node.tagName === 'P' &&
            /^[A-D]\)/.test(node.textContent.trim()));
        const details = nodes.find(node => node.tagName === 'DETAILS');
        const answer = details && details.textContent.match(/Correct answer:\s*([A-D])\./);
        const competency = details && details.textContent.match(/Framework:\s*(Delegation|Description|Discernment|Diligence)\./);
        if (options.length !== 4 || !answer || !competency ||
            options.some((option, i) => !option.textContent.trim().startsWith(`${'ABCD'[i]})`))) {
            throw new Error(`Invalid AI Fluency practice question ${index + 1}.`);
        }
        const prompt = nodes.filter(node => node.tagName === 'P' && !options.includes(node))
            .map(node => node.outerHTML).join('');
        if (!prompt) throw new Error(`Missing prompt for AI Fluency question ${index + 1}.`);
        const explanation = details.cloneNode(true);
        const summary = explanation.querySelector('summary');
        if (summary) summary.remove();
        return {
            prompt,
            options: options.map(option => option.textContent.trim().replace(/^[A-D]\)\s*/, '')),
            answer: answer[1],
            competency: competency[1],
            explanation: explanation.innerHTML
        };
    }));

    const practice = document.createElement('section');
    practice.className = 'fluency-practice';
    practice.setAttribute('aria-live', 'polite');
    headings[0].before(practice);
    for (const heading of headings) {
        let node = heading.nextElementSibling;
        while (node && node.tagName !== 'H3') {
            const next = node.nextElementSibling;
            node.remove();
            node = next;
        }
        heading.remove();
    }

    const selections = Array(questions.length).fill(null);
    const submitted = Array(questions.length).fill(false);
    let index = 0;
    let showingResults = false;

    function renderResults(focusHeading = false) {
        const results = calculateFluencyScore(questions, selections);
        const heading = document.createElement('h3');
        heading.textContent = 'AI Fluency test score';
        heading.tabIndex = -1;
        const card = document.createElement('section');
        card.className = 'fluency-score-card';
        card.setAttribute('aria-labelledby', 'fluency-score-title');
        const title = document.createElement('h4');
        title.id = 'fluency-score-title';
        title.textContent = 'Your results';
        const summary = document.createElement('p');
        summary.className = 'fluency-score-summary';
        summary.textContent = `${results.score} / ${results.total} correct (${results.percentage}%)`;
        const breakdownHeading = document.createElement('h4');
        breakdownHeading.textContent = 'Competency breakdown';
        const table = document.createElement('table');
        table.className = 'fluency-score-table';
        table.innerHTML = '<thead><tr><th scope="col">Competency</th><th scope="col">Score</th></tr></thead>';
        const body = document.createElement('tbody');
        results.competencies.forEach(competency => {
            const row = document.createElement('tr');
            const name = document.createElement('th');
            name.scope = 'row';
            name.textContent = competency.name;
            const score = document.createElement('td');
            score.textContent = `${competency.score} / ${competency.total}`;
            row.append(name, score);
            body.append(row);
        });
        table.append(body);
        card.append(title, summary, breakdownHeading, table);
        const review = document.createElement('button');
        review.type = 'button';
        review.textContent = 'Review answers';
        review.addEventListener('click', () => {
            showingResults = false;
            index = 0;
            render(true);
        });
        practice.replaceChildren(heading, card, review);
        if (focusHeading) heading.focus();
    }

    function render(focusHeading = false) {
        if (showingResults) {
            renderResults(focusHeading);
            return;
        }
        const question = questions[index];
        const heading = document.createElement('h3');
        heading.textContent = `Question ${index + 1} of ${questions.length}`;
        heading.tabIndex = -1;
        const prompt = document.createElement('div');
        prompt.innerHTML = question.prompt;
        const form = document.createElement('form');
        const fieldset = document.createElement('fieldset');
        fieldset.disabled = submitted[index];
        const legend = document.createElement('legend');
        legend.textContent = 'Choose one answer:';
        fieldset.append(legend);
        const submit = document.createElement('button');
        submit.type = 'submit';
        submit.textContent = 'Submit answer';
        submit.disabled = selections[index] === null;

        question.options.forEach((text, optionIndex) => {
            const label = document.createElement('label');
            label.className = 'fluency-option';
            const input = document.createElement('input');
            input.type = 'radio';
            input.name = 'fluency-answer';
            input.value = 'ABCD'[optionIndex];
            input.checked = selections[index] === input.value;
            input.addEventListener('change', () => {
                selections[index] = input.value;
                submit.disabled = false;
            });
            const option = document.createElement('span');
            option.textContent = `${input.value}) ${text}`;
            label.append(input, option);
            fieldset.append(label);
        });
        form.append(fieldset);
        if (!submitted[index]) form.append(submit);
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (selections[index] === null || submitted[index]) return;
            submitted[index] = true;
            render(true);
        });

        const navigation = document.createElement('div');
        navigation.className = 'fluency-navigation';
        const previous = document.createElement('button');
        previous.type = 'button';
        previous.textContent = 'Previous question';
        previous.disabled = index === 0;
        previous.addEventListener('click', () => { index--; render(true); });
        const next = document.createElement('button');
        next.type = 'button';
        const isLastQuestion = index === questions.length - 1;
        next.textContent = isLastQuestion ? 'View score' : 'Next question';
        next.disabled = isLastQuestion && submitted.some(isSubmitted => !isSubmitted);
        next.addEventListener('click', () => {
            if (isLastQuestion) showingResults = true;
            else index++;
            render(true);
        });
        navigation.append(previous, next);

        practice.replaceChildren(heading, prompt, form);
        if (submitted[index]) {
            const feedback = document.createElement('section');
            feedback.className = 'fluency-feedback';
            const result = document.createElement('h4');
            result.textContent = selections[index] === question.answer ? 'Correct' : 'Incorrect';
            const explanation = document.createElement('div');
            explanation.innerHTML = question.explanation;
            feedback.append(result, explanation);
            practice.append(feedback);
        }
        practice.append(navigation);
        if (isLastQuestion && !submitted.every(Boolean)) {
            const reminder = document.createElement('p');
            reminder.textContent = 'Submit all 12 answers to view your score.';
            practice.append(reminder);
        }
        if (focusHeading) heading.focus();
    }

    render();
}
