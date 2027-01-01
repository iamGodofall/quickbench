/**
 * Generates human-readable and JSON reports.
 */
export interface SignedReport {
    report: any;
    signature: string;
    timestamp: string;
}
/**
 * Signs an evaluation result for reproducibility and tamper evidence.
 *
 * A caller must supply the signing key explicitly or through
 * QUICKBENCH_SIGNING_KEY. Quickbench never ships a shared default secret.
 */
export declare function signReport(report: any, secretKey?: string): Promise<SignedReport>;
/**
 * Verifies a signed report against the same caller-controlled secret.
 */
export declare function verifyReport(signed: SignedReport, secretKey?: string): boolean;
/**
 * Convenience: generate standalone report from results.
 */
export declare function generateReport(result: any): string;
//# sourceMappingURL=report.d.ts.map