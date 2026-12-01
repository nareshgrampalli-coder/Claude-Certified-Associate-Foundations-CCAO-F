const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'docs', 'assets', 'js', 'exam.js'), 'utf8')
    .replace(/initializeExam\(\);\s*$/, '');
class TestElement {
    constructor(tagName) {
        this.tagName = tagName.toUpperCase();
        this.children = [];
        this.attributes = {};
        this.className = '';
        this.textContent = '';
        this.innerHTML = '';
    }

    addEventListener() {}
    append(...children) { this.children.push(...children); }
    replaceChildren(...children) { this.children = children; }
    setAttribute(name, value) { this.attributes[name] = value; }
    focus() {}
    querySelector(selector) {
        return this.children.find(child => child.tagName === selector.toUpperCase()) || null;
    }
}

const examElement = new TestElement('div');
const context = vm.createContext({
    document: {
        getElementById: id => id === 'exam' ? examElement : new TestElement('div'),
        createElement: tagName => new TestElement(tagName)
    },
    console
});
vm.runInContext(script, context);

for (const [index, count] of [21, 19, 18, 16, 16, 16].entries()) {
    const markdown = fs.readFileSync(path.join(root, 'docs', 'content',
        `proportional_practice_questions_domain_${index + 1}.md`), 'utf8');
    context.parseDomain(markdown, index + 1, count);
}

test('all domains include all four question formats', () => {
    const result = vm.runInContext(`Array.from({ length: 6 }, (_, index) =>
        [...new Set([...questions.values()].filter(q => q.domain === index + 1).map(q => q.type))].sort().join(','))`, context);
    assert.deepEqual(Array.from(result), Array(6).fill('matching,multiple,sequence,single'));
});

test('study questions do not expose predictable single-answer keys and ordering questions use sequence choices', () => {
    const result = vm.runInContext(`JSON.stringify({
        counts: [...questions.values()].filter(q => q.type === 'single')
            .reduce((counts, q) => (counts[q.answer] = (counts[q.answer] || 0) + 1, counts), {}),
        sequences: [...questions.values()].filter(q => q.type === 'sequence')
            .every(q => q.items.length === 5 && q.options.length === 5 &&
                typeof q.answer === 'string' && q.options.every(option =>
                    /^[1-5](?:\\s*→\\s*[1-5]){4}$/.test(option)))
    })`, context);
    const { counts, sequences } = JSON.parse(result);
    assert.ok(Object.values(counts).every(count => count <= 15));
    assert.equal(sequences, true);
});

test('select-three requires three unique selections and awards partial credit', () => {
    assert.equal(vm.runInContext(`isValidAnswer('1-2', ['A', 'B'])`, context), false);
    assert.equal(vm.runInContext(`isValidAnswer('1-2', ['A', 'B', 'C'])`, context), true);
    assert.equal(vm.runInContext(`scoreQuestion(questions.get('1-2'), ['A', 'B', 'C'])`, context), 2 / 3);
});

test('ordering uses one sequence choice while matching retains partial-credit pairs', () => {
    const sequenceAnswer = vm.runInContext(`questions.get('1-3').answer`, context);
    assert.equal(vm.runInContext(`isValidAnswer('1-3', '${sequenceAnswer}')`, context), true);
    assert.equal(vm.runInContext(`scoreQuestion(questions.get('1-3'), '${sequenceAnswer}')`, context), 1);
    const wrongSequence = vm.runInContext(`choices.find(choice => choice !== questions.get('1-3').answer)`, context);
    assert.equal(vm.runInContext(`isValidAnswer('1-3', '${wrongSequence}')`, context), true);
    assert.equal(vm.runInContext(`scoreQuestion(questions.get('1-3'), '${wrongSequence}')`, context), 0);
    assert.equal(vm.runInContext(`isValidAnswer('1-3', ['A', 'B', 'C', 'D', 'E'])`, context), false);
    assert.equal(vm.runInContext(`isValidDraft('1-3', '${sequenceAnswer}')`, context), true);
    assert.equal(vm.runInContext(`formatSequenceOption(questions.get('1-3'), '${sequenceAnswer}', [3, 1, 5, 2, 4])`, context),
        '4 → 5 → 1 → 3 → 2');

    for (const [id, answer, expected] of [['1-21', ['B', 'A', 'C', 'D'], 2 / 4]]) {
        context.testAnswer = answer;
        assert.equal(vm.runInContext(`isValidAnswer('${id}', testAnswer)`, context), true);
        assert.equal(vm.runInContext(`scoreQuestion(questions.get('${id}'), testAnswer)`, context), expected);
    }
    assert.equal(vm.runInContext(`isValidAnswer('1-21', ['B', 'B', 'D', 'C'])`, context), false);
});

test('saved exams preserve each ordering question statement shuffle', () => {
    const result = vm.runInContext(`(() => {
        fingerprint = 'test';
        const order = ['1-3', '1-1', '1-2', '1-4', '1-5'];
        const saved = {
            version: 3,
            fingerprint,
            order,
            optionOrders: order.map(id => questions.get(id).options.map((_, index) => choices[index])),
            statementOrders: [[3, 1, 5, 2, 4], null, null, null, [2, 1, 5, 3, 4]],
            answers: Array(order.length).fill(null),
            index: 0,
            draft: null,
            paused: false
        };
        const valid = isValidState(saved);
        saved.statementOrders[0] = [1, 1, 3, 4, 5];
        return JSON.stringify({ valid, invalidShuffle: isValidState(saved) });
    })()`, context);
    assert.deepEqual(JSON.parse(result), { valid: true, invalidShuffle: false });
});

test('completed exam renders a score card with the total, percentage, and domain breakdown', () => {
    vm.runInContext(`state = {
        version: 3,
        order: ['1-1', '1-2'],
        statementOrders: [null, null],
        optionOrders: [['A', 'B', 'C', 'D'], ['A', 'B', 'C', 'D', 'E']],
        answers: [questions.get('1-1').answer, questions.get('1-2').answer],
        index: 2,
        paused: false
    };
    render();`, context);

    const card = examElement.children.find(child => child.className === 'score-card');
    assert.ok(card);
    assert.equal(card.attributes['aria-labelledby'], 'score-card-title');
    assert.equal(card.children.find(child => child.id === 'score-card-title').textContent, 'Practice exam score');
    const summary = card.children.find(child => child.className === 'score-summary');
    assert.equal(summary.children.find(child => child.className === 'score-value').textContent, '2 / 2');
    assert.equal(summary.children.find(child => child.className === 'score-percentage').textContent, '100%');

    const table = card.children.find(child => child.className === 'score-table');
    const domainOne = table.children[0].children[0];
    assert.match(domainOne.children[0].textContent, /^Domain 1:/);
    assert.equal(domainOne.children[1].textContent, '2 / 2');
});
