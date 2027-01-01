#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const runner_1 = require("../src/runner");
const fs = __importStar(require("fs"));
const os = __importStar(require("os"));
const path = __importStar(require("path"));
/**
 * Browsers block fetch() on file:// pages, so embed the report in a copy of the viewer.
 */
function writeReportPage() {
    const template = fs.readFileSync(path.join(process.cwd(), 'demo', 'report-viewer.html'), 'utf8');
    const report = fs.readFileSync(path.join(process.cwd(), 'quickbench-report.json'), 'utf8');
    const data = `<script>window.QUICKBENCH_REPORT = ${report.replace(/</g, '\\u003c')};</script>`;
    const pagePath = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'quickbench-')), 'report.html');
    fs.writeFileSync(pagePath, template.replace('</head>', () => `${data}\n</head>`));
    return pagePath;
}
async function main() {
    console.log('🧪 Quickbench Demo - Sentiment Classification');
    console.log('Dataset: demo/dataset-sample.csv (10 examples)');
    const datasetPath = path.join(process.cwd(), 'demo', 'dataset-sample.csv');
    const agent = (0, runner_1.createMockAgent)();
    const signingKey = process.env.QUICKBENCH_SIGNING_KEY;
    if (!signingKey)
        throw new Error('Set QUICKBENCH_SIGNING_KEY before running the demo.');
    const result = await (0, runner_1.runEvaluation)({
        agent,
        datasetPath,
        agentName: 'sentiment-mock-v1',
        signingKey
    });
    console.log('\n✅ Evaluation complete! Signed report generated.');
    console.log('📊 Accuracy:', result.scores.accuracy.toFixed(3));
    console.log('⏱️  Mean Latency:', result.scores.latency.mean.toFixed(0), 'ms');
    console.log('⚖️  Fairness (DP):', result.scores.fairness.demographicParity.toFixed(3));
    const pagePath = writeReportPage();
    console.log('\n🌐 Opening interactive chart:', pagePath);
    try {
        const { default: open } = await Promise.resolve().then(() => __importStar(require('open')));
        await open(pagePath);
    }
    catch {
        console.log('Could not open a browser. Open the file above to see the chart.');
    }
}
main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
//# sourceMappingURL=eval-example.js.map