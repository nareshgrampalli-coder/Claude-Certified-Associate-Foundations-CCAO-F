const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const script = fs.readFileSync(path.join(__dirname, '..', 'docs', 'assets', 'js', 'fluency_practice.js'), 'utf8');
const context = vm.createContext({});
vm.runInContext(script, context);

test('AI Fluency score reports total, percentage, and competency breakdown', () => {
    const result = JSON.parse(vm.runInContext(`JSON.stringify(calculateFluencyScore([
        { answer: 'A', competency: 'Delegation' },
        { answer: 'B', competency: 'Description' },
        { answer: 'C', competency: 'Discernment' },
        { answer: 'D', competency: 'Diligence' }
    ], ['A', 'D', 'C', 'B']))`, context));

    assert.deepEqual(result, {
        score: 2,
        total: 4,
        percentage: 50,
        competencies: [
            { name: 'Delegation', score: 1, total: 1 },
            { name: 'Description', score: 0, total: 1 },
            { name: 'Discernment', score: 1, total: 1 },
            { name: 'Diligence', score: 0, total: 1 }
        ]
    });
});
