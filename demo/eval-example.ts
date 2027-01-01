#!/usr/bin/env node

import { runEvaluation, createMockAgent } from '../src/runner';
import { loadDataset } from '../src/datasets';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';

/**
 * Browsers block fetch() on file:// pages, so embed the report in a copy of the viewer.
 */
function writeReportPage(): string {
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
  const agent = createMockAgent();
  const signingKey = process.env.QUICKBENCH_SIGNING_KEY;
  if (!signingKey) throw new Error('Set QUICKBENCH_SIGNING_KEY before running the demo.');
  
  const result = await runEvaluation({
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
    const { default: open } = await import('open');
    await open(pagePath);
  } catch {
    console.log('Could not open a browser. Open the file above to see the chart.');
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
