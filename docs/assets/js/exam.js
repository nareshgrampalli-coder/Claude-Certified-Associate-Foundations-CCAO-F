const examElement = document.getElementById('exam');
const examIntro = document.getElementById('exam-intro');
const storageWarning = document.getElementById('storage-warning');
const storageKey = 'ccao-f-practice-exam-v2';
const domainCounts = [21, 16, 15, 14, 12, 12, 10];
const domainNames = [
    'Output Evaluation & Validation',
    'Workflow Integration',
    'Governance & Risk',
    'Prompting & Task Execution',
    'Product & Model Selection',
    'Configuration & Knowledge',
    'Troubleshooting & Optimization'
];
const choices = ['A', 'B', 'C', 'D'];
let questions = new Map();
let fingerprint;
let state;
let storageAvailable = true;

function showStorageError(error) {
    console.error('Practice exam storage error:', error);
    storageAvailable = false;
    storageWarning.textContent = 'Browser storage is unavailable. You can continue, but your progress cannot be saved for later.';
    storageWarning.hidden = false;
}

function saveProgress() {
    if (!storageAvailable) return;
    try {
        localStorage.setItem(storageKey, JSON.stringify(state));
    } catch (error) {
        showStorageError(error);
    }
}

function hashContent(text) {
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
        hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
    }
    return `${text.length}-${hash >>> 0}`;
}

function parseDomain(markdown, domain, expectedCount) {
    const parts = markdown.split(/^## Question (\d+): (.+)\r?$/m);
    if ((parts.length - 1) / 3 !== expectedCount) {
        throw new Error(`Domain ${domain} must contain ${expectedCount} questions.`);
    }

    for (let i = 1; i < parts.length; i += 3) {
        const number = Number(parts[i]);
        const title = parts[i + 1].trim();
        const body = parts[i + 2];
        const matches = [...body.matchAll(/^\*\*([A-D])\)\*\*[ \t]*(.+)$/gm)];
        const details = body.match(/<details>\s*<summary>Show Answer<\/summary>\s*([\s\S]*?)<\/details>/);
        const answer = details && details[1].match(/\*\*Correct Answer: ([A-D])\*\*/);
        if (number !== (i + 2) / 3 || matches.length !== 4 ||
            matches.some((match, index) => match[1] !== choices[index]) ||
            !details || !answer || matches[3].index > details.index) {
            throw new Error(`Domain ${domain}, question ${number} has an invalid format.`);
        }

        const id = `${domain}-${number}`;
        questions.set(id, {
            domain,
            title,
            prompt: body.slice(0, matches[0].index).trim(),
            options: matches.map(match => match[2].replace(/[ \t]*\\?[ \t]*\r?$/, '')),
            answer: answer[1],
            explanation: details[1].trim()
        });
    }
}

function isValidState(saved) {
    if (!saved || saved.version !== 2 || saved.fingerprint !== fingerprint ||
        !Array.isArray(saved.order) || saved.order.length < 5 || saved.order.length > 100 ||
        saved.order.length % 5 !== 0 ||
        new Set(saved.order).size !== saved.order.length || !saved.order.every(id => questions.has(id)) ||
        !Array.isArray(saved.optionOrders) || saved.optionOrders.length !== saved.order.length ||
        !saved.optionOrders.every(order => Array.isArray(order) && order.length === 4 &&
            new Set(order).size === 4 && order.every(choice => choices.includes(choice))) ||
        !Array.isArray(saved.answers) || saved.answers.length !== saved.order.length ||
        !Number.isInteger(saved.index) || saved.index < 0 || saved.index > saved.order.length ||
        typeof saved.paused !== 'boolean' ||
        !(saved.draft === null || choices.includes(saved.draft))) return false;

    return saved.answers.every((answer, index) =>
        index < saved.index ? choices.includes(answer) :
        index === saved.index ? answer === null || choices.includes(answer) :
        answer === null
    ) && (saved.index < saved.order.length || saved.draft === null);
}

function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function newExam(questionCount) {
    state = {
        version: 2,
        fingerprint,
        order: shuffle([...questions.keys()]).slice(0, questionCount),
        optionOrders: Array.from({ length: questionCount }, () => shuffle(choices)),
        answers: Array(questionCount).fill(null),
        index: 0,
        draft: null,
        paused: false
    };
    saveProgress();
    render();
}

function restartExam() {
    if (window.confirm('Start a new exam? Your current progress and score will be replaced.') &&
        window.confirm('Are you sure? This will permanently replace your current exam progress.')) {
        renderExamSetup(isValidState(state) ? state.order.length : 100);
    }
}

function renderExamSetup(defaultCount = 100) {
    examElement.className = '';
    const heading = document.createElement('h2');
    heading.textContent = 'Choose exam length';
    const message = document.createElement('p');
    message.textContent = 'Choose how many questions to take. Select a multiple of 5, from 5 to 100.';
    const form = document.createElement('form');
    const label = document.createElement('label');
    label.htmlFor = 'question-count';
    label.textContent = 'Number of questions';
    const input = document.createElement('input');
    input.id = 'question-count';
    input.name = 'question-count';
    input.type = 'number';
    input.min = '5';
    input.max = '100';
    input.step = '5';
    input.value = String(defaultCount);
    input.required = true;
    const start = document.createElement('button');
    start.type = 'submit';
    start.textContent = 'Start exam';
    form.append(label, input, start);
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        newExam(Number(input.value));
    });
    examElement.replaceChildren(heading, message, form);
}

function button(text, handler, secondary = false) {
    const element = document.createElement('button');
    element.type = 'button';
    element.textContent = text;
    if (secondary) element.className = 'secondary';
    element.addEventListener('click', handler);
    return element;
}

function render() {
    examIntro.hidden = true;
    examElement.className = '';
    examElement.replaceChildren();

    if (state.index === state.order.length) {
        renderResults();
    } else if (state.paused) {
        const heading = document.createElement('h2');
        heading.textContent = 'Exam paused';
        const message = document.createElement('p');
        message.textContent = `You are on question ${state.index + 1} of ${state.order.length}. Resume here whenever you are ready.`;
        const actions = document.createElement('div');
        actions.className = 'actions';
        actions.append(button('Resume exam', () => {
            state.paused = false;
            saveProgress();
            render();
        }), button('Reset exam', restartExam, true));
        examElement.append(heading, message, actions);
    } else {
        renderQuestion();
    }
    const heading = examElement.querySelector('h2');
    heading.tabIndex = -1;
    heading.focus();
}

function renderQuestion() {
    const question = questions.get(state.order[state.index]);
    const submitted = state.answers[state.index] !== null;
    const heading = document.createElement('h2');
    heading.textContent = `Question ${state.index + 1} of ${state.order.length}`;
    const prompt = document.createElement('div');
    prompt.innerHTML = marked.parse(question.prompt);

    const form = document.createElement('form');
    const fieldset = document.createElement('fieldset');
    fieldset.disabled = submitted;
    const legend = document.createElement('legend');
    legend.textContent = 'Choose one answer:';
    fieldset.append(legend);

    state.optionOrders[state.index].forEach((originalChoice, index) => {
        const label = document.createElement('label');
        label.className = 'option';
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.value = originalChoice;
        input.checked = (submitted ? state.answers[state.index] : state.draft) === input.value;
        input.addEventListener('change', () => {
            state.draft = input.value;
            submit.disabled = false;
            saveProgress();
        });
        const text = document.createElement('span');
        text.innerHTML = `${choices[index]}) ${marked.parseInline(question.options[choices.indexOf(originalChoice)])}`;
        label.append(input, text);
        fieldset.append(label);
    });

    const examControls = document.createElement('div');
    examControls.className = 'exam-controls';
    examControls.append(button('Pause exam', () => {
        state.paused = true;
        saveProgress();
        render();
    }, true), button('Reset exam', restartExam, true));

    const navigation = document.createElement('div');
    navigation.className = 'question-navigation';
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.textContent = 'Submit answer';
    submit.disabled = state.draft === null;
    if (!submitted) navigation.append(submit);
    form.append(fieldset);
    if (!submitted) form.append(navigation);
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (state.draft === null || state.answers[state.index] !== null) return;
        state.answers[state.index] = state.draft;
        state.draft = null;
        saveProgress();
        render();
    });

    examElement.append(heading, prompt, form);
    if (submitted) {
        const feedback = document.createElement('section');
        feedback.className = 'feedback';
        const topic = document.createElement('p');
        topic.className = 'question-topic';
        topic.textContent = `Domain ${question.domain}: ${domainNames[question.domain - 1]} · Topic: ${question.title}`;
        const result = document.createElement('h3');
        result.textContent = state.answers[state.index] === question.answer ? 'Correct' : 'Incorrect';
        const explanation = document.createElement('div');
        const displayedAnswer = choices[state.optionOrders[state.index].indexOf(question.answer)];
        explanation.innerHTML = marked.parse(question.explanation.replace(
            `**Correct Answer: ${question.answer}**`, `**Correct Answer: ${displayedAnswer}**`
        ));
        feedback.append(topic, result, explanation);
        examElement.append(feedback);
        const next = document.createElement('div');
        next.className = 'question-navigation';
        next.append(button(state.index === state.order.length - 1 ? 'Finish and see score' : 'Next question', () => {
            state.index++;
            saveProgress();
            render();
        }));
        examElement.append(next, examControls);
    } else {
        examElement.append(examControls);
    }
}

function renderResults() {
    const totals = domainCounts.map(() => ({ correct: 0, total: 0 }));
    let score = 0;
    state.order.forEach((id, index) => {
        const question = questions.get(id);
        const domain = totals[question.domain - 1];
        domain.total++;
        if (state.answers[index] === question.answer) {
            domain.correct++;
            score++;
        }
    });
    const heading = document.createElement('h2');
    heading.textContent = 'Exam complete';
    const result = document.createElement('p');
    result.textContent = `Your score: ${score} / ${state.order.length} (${Math.round(score / state.order.length * 100)}%).`;
    const note = document.createElement('p');
    note.textContent = 'This practice score is not an official certification score.';
    const table = document.createElement('table');
    table.className = 'score-table';
    table.innerHTML = '<thead><tr><th scope="col">Domain</th><th scope="col">Correct</th></tr></thead>';
    const body = document.createElement('tbody');
    totals.forEach((total, index) => {
        const row = document.createElement('tr');
        const domain = document.createElement('td');
        domain.textContent = `Domain ${index + 1}: ${domainNames[index]}`;
        const correct = document.createElement('td');
        correct.textContent = `${total.correct} / ${total.total}`;
        row.append(domain, correct);
        body.append(row);
    });
    table.append(body);
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Reset exam', restartExam));
    examElement.append(heading, result, note, table, actions);
}

async function initializeExam() {
    try {
        if (typeof marked === 'undefined') throw new Error('Markdown renderer unavailable.');
        const sources = await Promise.all(domainCounts.map(async (_, index) => {
            const response = await fetch(`../content/Proportional_Practice_Questions_Domain${index + 1}.md`);
            if (!response.ok) throw new Error(`Domain ${index + 1}: HTTP ${response.status}`);
            return response.text();
        }));
        fingerprint = hashContent(sources.join('\n'));
        sources.forEach((source, index) => parseDomain(source, index + 1, domainCounts[index]));
    } catch (error) {
        console.error('Unable to load the practice exam:', error);
        examElement.className = 'notice error';
        examElement.textContent = 'Unable to load the questions. Please check your connection and reload the page.';
        return;
    }

    let saved;
    try {
        saved = localStorage.getItem(storageKey);
    } catch (error) {
        showStorageError(error);
    }

    if (saved !== null && saved !== undefined) {
        try {
            state = JSON.parse(saved);
        } catch (error) {
            console.error('Invalid saved exam progress:', error);
        }
        if (!isValidState(state)) {
            examElement.className = 'notice error';
            const message = document.createElement('p');
            message.textContent = 'Saved progress is invalid or the question bank has changed. Start a new exam to continue; this will replace the saved progress.';
            examElement.replaceChildren(message, button('Start a new exam', restartExam));
            return;
        }
        render();
    } else {
        renderExamSetup();
    }
}

initializeExam();
