import { Dataset } from './datasets';
/**
 * Evaluation metrics collected during benchmarking.
 */
export interface EvaluationMetrics {
    accuracy: number;
    latency: {
        mean: number;
        p95: number;
    };
    cost: number;
    fairness: {
        demographicParity: number;
    };
}
/**
 * Complete evaluation result.
 */
export interface EvaluationResult {
    scores: EvaluationMetrics;
    raw: Array<{
        input: string;
        output: string;
        expected: string;
        latency: number;
        correct: boolean;
        metadata?: Record<string, unknown>;
    }>;
    metadata: {
        dataset: string;
        totalRows: number;
        timestamp: string;
        agent: string;
    };
}
export type AgentFunction = (input: string) => Promise<string> | string;
export interface RunEvaluationOptions {
    agent: AgentFunction;
    datasetPath?: string;
    dataset?: Dataset;
    agentName?: string;
    signingKey?: string;
}
export declare function runEvaluation(options: RunEvaluationOptions): Promise<EvaluationResult>;
export declare function createMockAgent(): AgentFunction;
//# sourceMappingURL=runner.d.ts.map