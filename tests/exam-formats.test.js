const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const script = fs.readFileSync(path.join(root, 'docs', 'assets', 'js', 'exam.js'), 'utf8')
    .replace(/initializeExam\(\);\s*$/, '');
const context = vm.createContext({ document: { getElementById: () => ({}) }, console });
vm.runInContext(script, context);

for (const [index, count] of [21, 19, 18, 16, 16, 16].entries()) {
    const markdown = fs.readFileSync(path.join(root, 'docs', 'content',
        `Proportional_Practice_Questions_Domain${index + 1}.md`), 'utf8');
    context.parseDomain(markdown, index + 1, count);
}

test('all domains include all four question formats', () => {
    const result = vm.runInContext(`Array.from({ length: 6 }, (_, index) =>
        [...new Set([...questions.values()].filter(q => q.domain === index + 1).map(q => q.type))].sort().join(','))`, context);
    assert.deepEqual(Array.from(result), Array(6).fill('matching,multiple,sequence,single'));
});

test('select-three requires three unique selections and awards partial credit', () => {
    assert.equal(vm.runInContext(`isValidAnswer('1-2', ['A', 'B'])`, context), false);
    assert.equal(vm.runInContext(`isValidAnswer('1-2', ['A', 'B', 'C'])`, context), true);
    assert.equal(vm.runInContext(`scoreQuestion(questions.get('1-2'), ['A', 'B', 'C'])`, context), 2 / 3);
});

test('ordering and matching require unique choices and score correct positions', () => {
    for (const [id, answer, expected] of [
        ['1-3', ['A', 'B', 'C', 'E', 'D'], 3 / 5],
        ['1-21', ['B', 'A', 'C', 'D'], 2 / 4]
    ]) {
        context.testAnswer = answer;
        assert.equal(vm.runInContext(`isValidAnswer('${id}', testAnswer)`, context), true);
        assert.equal(vm.runInContext(`scoreQuestion(questions.get('${id}'), testAnswer)`, context), expected);
    }
    assert.equal(vm.runInContext(`isValidAnswer('1-21', ['B', 'B', 'D', 'C'])`, context), false);
    assert.equal(vm.runInContext(`isValidDraft('1-3', ['A', '', '', '', ''])`, context), true);
});
