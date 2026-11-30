const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const random = Object.create(Math);
random.random = () => 0;
const context = vm.createContext({ Math: random });
vm.runInContext(fs.readFileSync(path.join(root, 'docs', 'assets', 'js', 'question_shuffle.js'), 'utf8'), context);

test('shuffle returns a reordered copy without losing items', () => {
    const items = ['a', 'b', 'c', 'd'];
    const result = Array.from(context.shuffleQuestionItems(items));
    assert.deepEqual(result, ['b', 'c', 'd', 'a']);
    assert.deepEqual(items, ['a', 'b', 'c', 'd']);
});

test('domain shuffles preserve every complete question and introduction', () => {
    for (let domain = 1; domain <= 6; domain++) {
        const markdown = fs.readFileSync(path.join(root, 'docs', 'content',
            `proportional_practice_questions_domain_${domain}.md`), 'utf8');
        const blocks = text => text.split(/(?=^## Question \d+: )/m);
        const before = blocks(markdown);
        const after = blocks(context.randomizeQuestionMarkdown(markdown));
        assert.equal(after[0], before[0]);
        assert.notEqual(after[1].split('\n')[0], before[1].split('\n')[0]);
        assert.deepEqual(after.slice(1).map(block => block.trim()).sort(),
            before.slice(1).map(block => block.trim()).sort());
    }
});

test('a missing question bank is reported', () => {
    assert.throws(() => context.randomizeQuestionMarkdown('# Empty'), /No practice questions found/);
});

test('scenario questions remain grouped while scenarios are shuffled', () => {
    const markdown = '# Guide\n\n## Set 1\n\n### Scenario A: First\n\nQuestion A\n\nAnswer A\n\n### Scenario B: Second\n\nQuestion B\n\nAnswer B\n\n## Final\n\nUnchanged.\n';
    const result = context.randomizeScenarioMarkdown(markdown);
    assert.ok(result.indexOf('Scenario B') < result.indexOf('Scenario A'));
    assert.match(result, /Scenario A: First\n\nQuestion A\n\nAnswer A/);
    assert.match(result, /Scenario B: Second\n\nQuestion B\n\nAnswer B/);
    assert.ok(result.endsWith('## Final\n\nUnchanged.\n'));
    assert.throws(() => context.randomizeScenarioMarkdown('# Empty'), /No practice scenarios found/);
});
