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
            /^\*\*?[A-D]\)|^[A-D]\)/.test(node.textContent.trim()));
        const details = nodes.find(node => node.tagName === 'DETAILS');
        const answer = details && details.textContent.match(/Correct answer:\s*([A-D])\./);
        if (options.length !== 4 || !answer ||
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

    function render(focusHeading = false) {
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
        next.textContent = 'Next question';
        next.disabled = index === questions.length - 1;
        next.addEventListener('click', () => { index++; render(true); });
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
        if (focusHeading) heading.focus();
    }

    render();
}
