const examElement = document.getElementById('exam');
const examIntro = document.getElementById('exam-intro');
const storageWarning = document.getElementById('storage-warning');
const storageKey = 'ccao-f-practice-exam-v3';
const domainCounts = [21, 19, 18, 16, 16, 16];
const domainNames = [
    'Output Evaluation and Quality Control',
    'Workflow Design and Integration',
    'Responsible Use, Data Protection, and Governance',
    'Task Definition and Prompting',
    'Capability, Model, and Context Selection',
    'Configuration and Knowledge Management'
];
const domainFluency = [
    'Discernment',
    'Delegation',
    'Diligence',
    'Description',
    'Delegation and Description',
    'Description and Diligence'
];
const choices = ['A', 'B', 'C', 'D', 'E', 'F'];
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
        const matches = [...body.matchAll(/^\*\*([A-F])\)\*\*[ \t]*(.+)$/gm)];
        const details = body.match(/<details>\s*<summary>Show Answer<\/summary>\s*([\s\S]*?)<\/details>/);
        const answer = details && details[1].match(/\*\*Correct Answers?: ([A-F](?:, [A-F])*)\*\*/);
        const format = body.match(/^\*\*Format: (Select two|Select three|Sequence|Matching)\*\*[ \t]*\r?\n?/m);
        const type = format && format[1].startsWith('Select ') ? 'multiple' :
            format && format[1] === 'Sequence' ? 'sequence' :
                format && format[1] === 'Matching' ? 'matching' : 'single';
        const requiredCount = format && format[1] === 'Select three' ? 3 : 2;
        const answers = answer ? answer[1].split(', ') : [];
        const matchAnswer = details && details[1].match(/\*\*Correct Matches: ((?:[1-4]-[A-D])(?:, [1-4]-[A-D]){3})\*\*/);
        if (number !== (i + 2) / 3 || matches.length < 4 || matches.length > 6 ||
            matches.some((match, index) => match[1] !== choices[index]) ||
            !details || (type === 'matching' ? !matchAnswer : !answer) || matches[matches.length - 1].index > details.index ||
            new Set(answers).size !== answers.length ||
            answers.some(choice => !matches.some(match => match[1] === choice)) ||
            (type === 'multiple' && answers.length !== requiredCount) ||
            (type === 'sequence' && (answers.length !== 1 || matches.length !== 5)) ||
            (type === 'single' && answers.length !== 1) ||
            (type === 'matching' && matches.length !== 4)) {
            throw new Error(`Domain ${domain}, question ${number} has an invalid format.`);
        }

        const id = `${domain}-${number}`;
        let prompt = body.slice(0, matches[0].index).replace(format ? format[0] : '', '').trim();
        let options = matches.map(match => match[2].replace(/[ \t]*\\?[ \t]*\r?$/, ''));
        let correctAnswer = type === 'multiple' ? answers : answers[0];
        let items;
        if (type === 'matching') {
            const rows = [...prompt.matchAll(/^(\d+)\. (.+)$/gm)];
            const pairs = matchAnswer[1].split(', ').map(pair => pair.split('-'));
            if (rows.length !== 4 || rows.some((row, index) => Number(row[1]) !== index + 1) ||
                pairs.some((pair, index) => Number(pair[0]) !== index + 1) ||
                new Set(pairs.map(pair => pair[1])).size !== 4) {
                throw new Error(`Domain ${domain}, question ${number} has invalid matching pairs.`);
            }
            items = rows.map(row => row[2]);
            prompt = prompt.replace(/(?:^\d+\. .+\r?\n){4}/m, '').trim();
            correctAnswer = pairs.map(pair => pair[1]);
        }
        if (type === 'sequence') {
            const steps = [...prompt.matchAll(/^(\d+)\. (.+)$/gm)];
            const sequences = options.map(option => option.match(/^[1-5](?:\s*→\s*[1-5]){4}$/));
            if (steps.length !== 5 || matches.length !== 5 ||
                steps.some((step, index) => Number(step[1]) !== index + 1) ||
                sequences.some(sequence => !sequence || new Set(sequence[0].split(/\s*→\s*/)).size !== 5) ||
                new Set(options).size !== 5) {
                throw new Error(`Domain ${domain}, question ${number} has an invalid sequence.`);
            }
            prompt = prompt.replace(/(?:^\d+\. .+\r?\n){5}/m, '')
                .replace(/Which sequence is appropriate\?\s*$/i, '').trim();
            items = steps.map(step => step[2]);
        }
        questions.set(id, {
            domain,
            title,
            type,
            prompt,
            options,
            items,
            answer: correctAnswer,
            explanation: details[1].trim()
        });
    }
}

function isValidState(saved) {
    if (!saved || saved.version !== 3 || saved.fingerprint !== fingerprint ||
        !Array.isArray(saved.order) || saved.order.length < 5 || saved.order.length > 105 ||
        saved.order.length % 5 !== 0 ||
        new Set(saved.order).size !== saved.order.length || !saved.order.every(id => questions.has(id)) ||
        !Array.isArray(saved.optionOrders) || saved.optionOrders.length !== saved.order.length ||
        !saved.optionOrders.every((order, index) => {
            const options = questions.get(saved.order[index]).options;
            return Array.isArray(order) && order.length === options.length &&
                new Set(order).size === options.length &&
                order.every(choice => choices.slice(0, options.length).includes(choice));
        }) ||
        !Array.isArray(saved.statementOrders) || saved.statementOrders.length !== saved.order.length ||
        !saved.statementOrders.every((order, index) => {
            if (questions.get(saved.order[index]).type !== 'sequence') return order === null;
            return Array.isArray(order) && order.length === 5 && new Set(order).size === 5 &&
                order.every(statement => Number.isInteger(statement) && statement >= 1 && statement <= 5);
        }) ||
        !Array.isArray(saved.answers) || saved.answers.length !== saved.order.length ||
        !Number.isInteger(saved.index) || saved.index < 0 || saved.index > saved.order.length ||
        typeof saved.paused !== 'boolean' ||
        !(saved.draft === null || saved.index < saved.order.length &&
            isValidDraft(saved.order[saved.index], saved.draft))) return false;

    return saved.answers.every((answer, index) =>
        index < saved.index ? isValidAnswer(saved.order[index], answer) :
        index === saved.index ? answer === null || isValidDraft(saved.order[index], answer) :
        answer === null
    ) && (saved.index < saved.order.length || saved.draft === null);
}

function isValidAnswer(id, answer) {
    const question = questions.get(id);
    const allowed = question.options.map((_, index) => choices[index]);
    if (question.type === 'multiple' || question.type === 'matching') {
        return Array.isArray(answer) && answer.length === question.answer.length &&
            new Set(answer).size === answer.length && answer.every(choice => allowed.includes(choice));
    }
    return typeof answer === 'string' && allowed.includes(answer);
}

function isValidDraft(id, draft) {
    const question = questions.get(id);
    const allowed = question.options.map((_, index) => choices[index]);
    if (question.type === 'matching') {
        return Array.isArray(draft) && draft.length === question.answer.length &&
            draft.every(choice => choice === '' || allowed.includes(choice));
    }
    return question.type === 'multiple'
        ? Array.isArray(draft) && draft.length <= question.answer.length && new Set(draft).size === draft.length &&
            draft.every(choice => allowed.includes(choice))
        : typeof draft === 'string' && allowed.includes(draft);
}

function shuffle(items) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function formatSequenceOption(question, choice, statementOrder) {
    const sequence = question.options[choices.indexOf(choice)].split(/\s*→\s*/);
    return sequence.map(statement => statementOrder.indexOf(Number(statement)) + 1).join(' → ');
}

function newExam(questionCount) {
    const order = shuffle([...questions.keys()]).slice(0, questionCount);
    state = {
        version: 3,
        fingerprint,
        order,
        optionOrders: Array.from({ length: questionCount }, (_, index) =>
            shuffle(questions.get(order[index]).options.map((_, option) => choices[option]))),
        statementOrders: order.map(id => questions.get(id).type === 'sequence'
            ? shuffle([1, 2, 3, 4, 5]) : null),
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
        renderExamSetup();
    }
}

function renderExamSetup(defaultCount = 5) {
    examElement.className = '';
    const setup = document.createElement('section');
    setup.className = 'exam-setup';
    const heading = document.createElement('h2');
    heading.textContent = 'Choose exam length';
    const message = document.createElement('p');
    message.textContent = 'Choose how many questions to take. Select a multiple of 5, from 5 to 105.';
    const form = document.createElement('form');
    form.className = 'exam-setup-form';
    const field = document.createElement('div');
    field.className = 'exam-setup-field';
    const label = document.createElement('label');
    label.htmlFor = 'question-count';
    label.textContent = 'Number of questions';
    const input = document.createElement('input');
    input.id = 'question-count';
    input.name = 'question-count';
    input.type = 'number';
    input.min = '5';
    input.max = '105';
    input.step = '5';
    input.value = String(defaultCount);
    input.required = true;
    const start = document.createElement('button');
    start.type = 'submit';
    start.textContent = 'Start exam';
    field.append(label, input);
    form.append(field, start);
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        newExam(Number(input.value));
    });
    setup.append(heading, message, form);
    examElement.replaceChildren(setup);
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
    if (question.type === 'sequence') {
        const statements = document.createElement('ol');
        state.statementOrders[state.index].forEach(statement => {
            const item = document.createElement('li');
            item.textContent = question.items[statement - 1];
            statements.append(item);
        });
        prompt.append(statements);
    }

    const form = document.createElement('form');
    const fieldset = document.createElement('fieldset');
    fieldset.disabled = submitted;
    const legend = document.createElement('legend');
    legend.textContent = question.type === 'multiple'
        ? `Select ${question.answer.length} answers. Partial credit is awarded for each correct selection.`
        : question.type === 'sequence'
            ? 'Choose the correct sequence:'
            : question.type === 'matching'
                ? 'Match each item to a different option. Correct matches earn partial credit.'
                : 'Choose one answer:';
    fieldset.append(legend);

    if (question.type === 'matching') {
        const selected = submitted ? state.answers[state.index] : state.draft;
        for (let position = 0; position < question.answer.length; position++) {
            const label = document.createElement('label');
            label.className = 'option';
            const caption = document.createElement('span');
            caption.textContent = question.type === 'sequence' ? `Step ${position + 1}: ` :
                `${question.items[position]}: `;
            const select = document.createElement('select');
            select.required = true;
            const placeholder = document.createElement('option');
            placeholder.value = '';
            placeholder.textContent = question.type === 'sequence' ? 'Choose a step' : 'Choose a match';
            select.append(placeholder);
            state.optionOrders[state.index].forEach(choice => {
                const option = document.createElement('option');
                option.value = choice;
                option.textContent = question.options[choices.indexOf(choice)];
                select.append(option);
            });
            select.value = Array.isArray(selected) ? selected[position] : '';
            select.addEventListener('change', () => {
                state.draft = [...fieldset.querySelectorAll('select')].map(item => item.value);
                submit.disabled = !isValidAnswer(state.order[state.index], state.draft);
                saveProgress();
            });
            label.append(caption, select);
            fieldset.append(label);
        }
    } else state.optionOrders[state.index].forEach((originalChoice, index) => {
        const label = document.createElement('label');
        label.className = 'option';
        const input = document.createElement('input');
        input.type = question.type === 'multiple' ? 'checkbox' : 'radio';
        input.name = 'answer';
        input.value = originalChoice;
        const selected = submitted ? state.answers[state.index] : state.draft;
        input.checked = question.type === 'multiple'
            ? Array.isArray(selected) && selected.includes(input.value)
            : selected === input.value;
        if (question.type === 'multiple' && Array.isArray(selected) &&
            selected.length === question.answer.length && !input.checked) input.disabled = true;
        input.addEventListener('change', () => {
            if (question.type === 'multiple') {
                const selectedChoices = Array.isArray(state.draft) ? [...state.draft] : [];
                state.draft = input.checked
                    ? [...selectedChoices, input.value]
                    : selectedChoices.filter(choice => choice !== input.value);
                const atLimit = state.draft.length === question.answer.length;
                fieldset.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
                    checkbox.disabled = atLimit && !checkbox.checked;
                });
            } else {
                state.draft = input.value;
            }
            submit.disabled = question.type === 'multiple'
                ? state.draft.length !== question.answer.length
                : false;
            saveProgress();
        });
        const text = document.createElement('span');
        const optionText = question.type === 'sequence'
            ? formatSequenceOption(question, originalChoice, state.statementOrders[state.index])
            : question.options[choices.indexOf(originalChoice)];
        text.innerHTML = `${choices[index]}) ${marked.parseInline(optionText)}`;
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
    submit.disabled = !isValidAnswer(state.order[state.index], state.draft);
    if (!submitted) navigation.append(submit);
    form.append(fieldset);
    if (!submitted) form.append(navigation);
    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!isValidAnswer(state.order[state.index], state.draft) || state.answers[state.index] !== null) return;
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
        topic.textContent = `Domain ${question.domain}: ${domainNames[question.domain - 1]} · AI Fluency: ${domainFluency[question.domain - 1]} · Topic: ${question.title}`;
        const points = scoreQuestion(question, state.answers[state.index]);
        const result = document.createElement('h3');
        result.textContent = points === 1 ? 'Correct' : points > 0 ? 'Partially correct' : 'Incorrect';
        const explanation = document.createElement('div');
        const displayedAnswers = (Array.isArray(question.answer) ? question.answer : [question.answer])
            .map(answer => question.type === 'sequence'
                ? formatSequenceOption(question, answer, state.statementOrders[state.index])
                : question.type === 'matching' ? question.options[choices.indexOf(answer)] :
                choices[state.optionOrders[state.index].indexOf(answer)]);
        const answerLabel = question.type === 'sequence' ? 'Correct sequence' : question.type === 'matching' ? 'Correct matches' :
            displayedAnswers.length === 1 ? 'Correct Answer' : 'Correct Answers';
        const answerText = question.type === 'matching'
            ? displayedAnswers.map((answer, index) => `${question.items[index]} — ${answer}`).join('; ')
            : displayedAnswers.join(question.type === 'sequence' ? ' → ' : ', ');
        const explanationText = question.explanation
            .replace(/\*\*(?:Correct Answers?: [A-F](?:, [A-F])*|Correct Matches: (?:[1-4]-[A-D])(?:, [1-4]-[A-D]){3})\*\*/,
                `**${answerLabel}: ${answerText}**`);
        explanation.innerHTML = marked.parse(explanationText);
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

function scoreQuestion(question, answer) {
    if (question.type === 'matching') {
        return answer.filter((choice, index) => choice === question.answer[index]).length / question.answer.length;
    }
    if (question.type !== 'multiple') return answer === question.answer ? 1 : 0;
    return answer.filter(choice => question.answer.includes(choice)).length / question.answer.length;
}

function formatScore(score) {
    return Number.isInteger(score) ? String(score) : String(Number(score.toFixed(2)));
}

function renderResults() {
    const totals = domainCounts.map(() => ({ points: 0, total: 0 }));
    let score = 0;
    state.order.forEach((id, index) => {
        const question = questions.get(id);
        const domain = totals[question.domain - 1];
        domain.total++;
        const points = scoreQuestion(question, state.answers[index]);
        domain.points += points;
        score += points;
    });
    const heading = document.createElement('h2');
    heading.textContent = 'Exam complete';
    const card = document.createElement('section');
    card.className = 'score-card';
    card.setAttribute('aria-labelledby', 'score-card-title');
    const cardHeading = document.createElement('h3');
    cardHeading.id = 'score-card-title';
    cardHeading.textContent = 'Practice exam score';
    const summary = document.createElement('div');
    summary.className = 'score-summary';
    const result = document.createElement('p');
    result.className = 'score-value';
    result.textContent = `${formatScore(score)} / ${state.order.length}`;
    const percentage = document.createElement('p');
    percentage.className = 'score-percentage';
    percentage.textContent = `${Math.round(score / state.order.length * 100)}%`;
    summary.append(result, percentage);
    const note = document.createElement('p');
    note.className = 'score-note';
    note.textContent = 'This practice score is not an official certification score.';
    const breakdown = document.createElement('h4');
    breakdown.textContent = 'Domain breakdown';
    const table = document.createElement('table');
    table.className = 'score-table';
    table.innerHTML = '<thead><tr><th scope="col">Domain</th><th scope="col">Points</th></tr></thead>';
    const body = document.createElement('tbody');
    totals.forEach((total, index) => {
        const row = document.createElement('tr');
        const domain = document.createElement('td');
        domain.textContent = `Domain ${index + 1}: ${domainNames[index]}`;
        const correct = document.createElement('td');
        correct.textContent = `${formatScore(total.points)} / ${total.total}`;
        row.append(domain, correct);
        body.append(row);
    });
    table.append(body);
    card.append(cardHeading, summary, note, breakdown, table);
    const actions = document.createElement('div');
    actions.className = 'actions';
    actions.append(button('Reset exam', restartExam));
    examElement.append(heading, card, actions);
}

async function initializeExam() {
    try {
        if (typeof marked === 'undefined') throw new Error('Markdown renderer unavailable.');
        const sources = await Promise.all(domainCounts.map(async (_, index) => {
            const response = await fetch(`../content/proportional_practice_questions_domain_${index + 1}.md`);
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
