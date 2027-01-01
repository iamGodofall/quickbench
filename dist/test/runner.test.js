"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const runner_1 = require("../src/runner");
const datasets_1 = require("../src/datasets");
const TEST_KEY = 'quickbench-test-signing-key-2026';
describe('runner', () => {
    test('mock agent accuracy calculation', async () => {
        const result = await (0, runner_1.runEvaluation)({
            agent: (0, runner_1.createMockAgent)(),
            dataset: (0, datasets_1.getRegionalDataset)('en-global'),
            agentName: 'mock-agent',
            signingKey: TEST_KEY,
        });
        expect(result.scores.accuracy).toBeGreaterThan(0);
        expect(result.raw.length).toBe(3);
        expect(result.metadata.totalRows).toBe(3);
    });
    test('latency tracking', async () => {
        const agent = async (input) => input;
        const result = await (0, runner_1.runEvaluation)({
            agent,
            dataset: (0, datasets_1.getRegionalDataset)('en-global'),
            signingKey: TEST_KEY,
        });
        expect(result.scores.latency.mean).toBeGreaterThanOrEqual(0);
        expect(result.scores.latency.p95).toBeGreaterThanOrEqual(0);
    });
    test('fairness returns a finite value when no groups are supplied', async () => {
        const agent = async () => 'negative';
        const result = await (0, runner_1.runEvaluation)({
            agent,
            dataset: {
                rows: [{ input: 'hello', expected: 'negative' }],
                meta: { name: 'single', totalRows: 1, format: 'jsonl' },
            },
            signingKey: TEST_KEY,
        });
        expect(Number.isFinite(result.scores.fairness.demographicParity)).toBe(true);
        expect(result.scores.fairness.demographicParity).toBe(0);
    });
    test('published entry point requires a signing key and signs with it', async () => {
        const published = require('..');
        const options = { agent: (0, runner_1.createMockAgent)(), dataset: (0, datasets_1.getRegionalDataset)('en-global') };
        const savedKey = process.env.QUICKBENCH_SIGNING_KEY;
        delete process.env.QUICKBENCH_SIGNING_KEY;
        try {
            await expect(published.runEvaluation(options)).rejects.toThrow(/signing key is required/i);
            const result = await published.runEvaluation({ ...options, signingKey: TEST_KEY });
            const signed = await published.signReport(result, TEST_KEY);
            expect(published.verifyReport(signed, TEST_KEY)).toBe(true);
            expect(published.verifyReport(signed, 'quickbench-other-signing-key')).toBe(false);
        }
        finally {
            if (savedKey !== undefined)
                process.env.QUICKBENCH_SIGNING_KEY = savedKey;
        }
    });
    test('rejects missing signing key instead of using a shared default', async () => {
        await expect((0, runner_1.runEvaluation)({
            agent: (0, runner_1.createMockAgent)(),
            dataset: (0, datasets_1.getRegionalDataset)('en-global'),
        })).rejects.toThrow(/signing key is required/i);
    });
});
//# sourceMappingURL=runner.test.js.map