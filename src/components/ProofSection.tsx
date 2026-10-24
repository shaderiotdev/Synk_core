import React, { useState, useEffect } from 'react';
import {
  KeyRound,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Droplets,
  Download,
} from 'lucide-react';
import { DEMO_DATA, type DecisionEntry } from '../data/demoFixtures';
import { calculateSha256, computeBatchFingerprint } from '../lib/crypto';
import { SourceTag } from './SourceTag';
import { VerifyModal } from './VerifyModal';

export const ProofSection: React.FC = () => {
  const [decisionsWithHashes, setDecisionsWithHashes] = useState<DecisionEntry[]>(
    DEMO_DATA.decisions
  );
  const [computedBatchHash, setComputedBatchHash] = useState<string>(
    DEMO_DATA.record.batchFingerprint
  );
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [verifyEntryId, setVerifyEntryId] = useState<string>(DEMO_DATA.decisions[0].id);

  useEffect(() => {
    async function initHashes() {
      const updated = await Promise.all(
        DEMO_DATA.decisions.map(async (d) => {
          const hash = await calculateSha256(d.rawText);
          return { ...d, fingerprint: hash };
        })
      );
      setDecisionsWithHashes(updated);

      const batchHash = await computeBatchFingerprint(updated.map((u) => u.fingerprint));
      setComputedBatchHash(batchHash);
    }
    initHashes();
  }, []);

  const openVerifyFor = (id: string) => {
    setVerifyEntryId(id);
    setIsVerifyOpen(true);
  };

  const handleDownloadJson = () => {
    const proofPayload = {
      site: DEMO_DATA.site,
      pot: DEMO_DATA.pot,
      source: 'SIMULATED',
      hash_source: 'COMPUTED',
      algorithm: 'SHA-256',
      entries: decisionsWithHashes,
      batchFingerprint: computedBatchHash,
    };
    const blob = new Blob([JSON.stringify(proofPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'proof.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="proof-you-can-check" className="py-24 md:py-32 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="text-sm font-medium uppercase tracking-widest text-primary">
                Proof you can check
              </p>
              <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35">
                Working in demo
              </span>
              <SourceTag type="COMPUTED" />
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Every decision explained — and sealed with SHA-256.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Synk records what it decided, why it decided it, and computes a SHA-256
              fingerprint over the canonical log line. Click any of the four demo-day entries
              below to recompute its hash directly in your browser and test what happens if a
              single character is edited.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openVerifyFor(decisionsWithHashes[0].id)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors cursor-pointer"
            >
              <KeyRound className="h-4 w-4" />
              Verify an entry in browser
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="nav-btn-interactive inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 text-sm font-medium text-foreground cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download proof.json
            </button>
          </div>
        </div>

        {/* 4 Demo-Day Entries Table */}
        <div className="rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3 className="text-xl font-semibold text-foreground">
                  Demo-day decision log (Pot A · Tomato seedling)
                </h3>
                <SourceTag type="SIMULATED" />
                <SourceTag type="COMPUTED" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Four chronological evaluations from the demo day — click any row to inspect or
                tamper-test its SHA-256 fingerprint
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 px-4 font-semibold">Time</th>
                  <th className="py-3 px-4 font-semibold">Decision</th>
                  <th className="py-3 px-4 font-semibold">Plain-language reason</th>
                  <th className="py-3 px-4 font-semibold">Amount</th>
                  <th className="py-3 px-4 font-semibold text-right">SHA-256 Fingerprint</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {decisionsWithHashes.map((entry) => {
                  const isFlagged = entry.tag === 'Reading flagged';
                  const isWatered = entry.decision.startsWith('Watered');

                  return (
                    <tr
                      key={entry.id}
                      onClick={() => openVerifyFor(entry.id)}
                      className="hover:bg-muted/40 transition-colors group cursor-pointer"
                      title="Click to verify this entry in your browser"
                    >
                      <td className="py-4 px-4 font-mono font-semibold text-foreground whitespace-nowrap">
                        {entry.time}
                      </td>
                      <td className="py-4 px-4 font-semibold text-foreground whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span>{entry.decision}</span>
                          {isFlagged && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-[#A9B887] text-[#2E3D28] border-[1.5px] border-dashed border-[#2E3D28]">
                              <AlertTriangle className="h-3 w-3" />
                              Reading flagged
                            </span>
                          )}
                          {isWatered && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-primary/15 text-primary border border-primary/30">
                              <Droplets className="h-3 w-3" />
                              Executed
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-muted-foreground max-w-md">
                        {entry.reason}
                      </td>
                      <td className="py-4 px-4 font-mono text-foreground whitespace-nowrap">
                        {entry.amount}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-background border border-border group-hover:border-primary text-foreground transition-colors">
                          <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                          <span>
                            {entry.fingerprint.slice(0, 10)}…{entry.fingerprint.slice(-6)}
                          </span>
                          <span className="ml-1 text-[10px] font-sans font-semibold uppercase text-primary">
                            Verify
                          </span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Batch Fingerprint Bar */}
          <div className="mt-6 pt-6 border-t border-border">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Daily Batch Fingerprint (SHA-256 over all 4 decision fingerprints):
              </span>
              <SourceTag type="COMPUTED" />
            </div>
            <div className="font-mono text-xs break-all bg-background p-4 rounded-2xl border border-border text-foreground flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span>{computedBatchHash}</span>
              <span className="shrink-0 text-xs text-primary font-semibold inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" />
                Verified in browser (Web Crypto API)
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {DEMO_DATA.record.note}
            </p>
          </div>
        </div>
      </div>

      <VerifyModal
        entries={decisionsWithHashes}
        isOpen={isVerifyOpen}
        onClose={() => setIsVerifyOpen(false)}
        initialEntryId={verifyEntryId}
      />
    </section>
  );
};
