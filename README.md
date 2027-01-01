# Quickbench 🏃‍♂️

Stop guessing if your agent works. Run reproducible, sovereign evaluations **locally**.

## 🚀 Quick Start (2 minutes)

```bash
git clone https://github.com/iamGodofall/quickbench.git
cd quickbench
npm install
```

Set your own signing key (at least 16 characters), then run the demo:

```bash
# macOS / Linux
export QUICKBENCH_SIGNING_KEY="$(node -p "require('crypto').randomBytes(32).toString('hex')")"
npm run demo
```

```powershell
# Windows PowerShell
$env:QUICKBENCH_SIGNING_KEY = node -p "require('crypto').randomBytes(32).toString('hex')"
npm run demo
```

**See a signed report instantly** with accuracy, latency, and fairness metrics. Quickbench never ships a default signing secret.

## 📊 Metrics Explained

| Metric | Description | Formula |
|--------|-------------|---------|
| **Accuracy** | Exact match rate | `correct/total` |
| **Latency** | Response time | Mean + P95 (ms) |
| **Fairness** | Demographic parity | StdDev(accuracy per demographic) |
| **Cost** | Token cost | Placeholder (future LLM) |

## 📖 Full Usage

```bash
npm install github:iamGodofall/quickbench
```

```typescript
import { runEvaluation, createMockAgent } from 'quickbench';
import { loadDataset } from 'quickbench';

const agent = (input: string) => 'your agent logic';
const dataset = await loadDataset('./my-data.csv');

// Required: 16+ characters. Keep it private; anyone who has it can forge reports.
const signingKey = process.env.QUICKBENCH_SIGNING_KEY;

const result = await runEvaluation({ agent, dataset, signingKey });
console.log(result.scores.accuracy); // 0.87
```

## 🔒 Security Model

1. **Zero Cloud**: No APIs, no telemetry
2. **Local Signing**: HMAC-SHA256 receipts using a caller-controlled key
3. **No PII**: Metadata-only tracking
4. **Deterministic**: Fixed seeds, reproducible

## 🗂️ Dataset Format

CSV, for inputs and expected outputs:

```csv
input,expected
"This is great!",positive
"Awful service.",negative
```

JSONL, when you also need metadata (the fairness metric uses `demographic`):

```jsonl
{"input":"This is great!","expected":"positive","metadata":{"region":"en","demographic":"A"}}
{"input":"Awful service.","expected":"negative","metadata":{"region":"en","demographic":"B"}}
```

## 🧪 Example Output

```
=== Quickbench Signed Report ===
scores:
  accuracy: 0.7
  latency: 
    mean: 2ms
    p95: 5ms
  fairness:
    demographicParity: 0.02
signature: abc123...
```

## 🛠️ Capkit Integration

```bash
npm i github:iamGodofall/capkit github:iamGodofall/quickbench
# Secure agent with capkit, eval with quickbench
```

---

**Part of the Agent Builder Suite**  
→ [capkit](https://github.com/iamGodofall/capkit): Scoped capabilities for agents  
→ [quickbench](https://github.com/iamGodofall/quickbench): Reproducible agent evaluation  
→ [edge-run](https://github.com/iamGodofall/edge-run): Offline-first orchestration *(coming soon)*  
→ [connector-starter](https://github.com/iamGodofall/connector-starter): Generate adapters fast *(coming soon)*

*Built for builders who ship. MIT licensed. Local-first by design.*

## 🤝 License

MIT - Ships sovereign, stays sovereign.

---

## ☕ Support the studio

Everything here is built indie — no VC money, no marketing budget. If this project saves you time or you believe in local-first, sovereign software, fuel the work:

[**Buy Me a Coffee**](https://www.buymeacoffee.com/enockgames) · [**PayPal**](https://paypal.me/ThembaMpehle?locale.x=en_US&country.x=ZA)

Every contribution goes into development time and keeping these tools free & MIT-licensed.

— *Enock Labs* · [enockgames.live](https://enockgames.live)
