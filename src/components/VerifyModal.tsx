import React, { useState, useEffect } from 'react';
import { calculateSha256 } from '../lib/crypto';
import type { DecisionEntry } from '../data/demoFixtures';
import {
  X,
  ShieldCheck,
  ShieldAlert,
  RotateCcw,
  KeyRound,
  FileText,
  CheckCircle2,
} from 'lucide-react';

interface VerifyModalProps {
  entries: DecisionEntry[];
  isOpen: boolean;
  onClose: () => void;
  initialEntryId?: string;
}

export const VerifyModal: React.FC<VerifyModalProps> = ({
  entries,
  isOpen,
  onClose,
  initialEntryId,
}) => {
  const [selectedEntryId, setSelectedEntryId] = useState<string>(
    initialEntryId || entries[0].id
  );
  const selectedEntry = entries.find((e) => e.id === selectedEntryId) || entries[0];

  const [rawText, setRawText] = useState<string>(selectedEntry.rawText);
  const [canonicalHash, setCanonicalHash] = useState<string>('');
  const [computedHash, setComputedHash] = useState<string>('');
  const [isMatch, setIsMatch] = useState<boolean>(true);

  // When selected entry changes, calculate its genuine original hash
  useEffect(() => {
    setRawText(selectedEntry.rawText);
    calculateSha256(selectedEntry.rawText).then((hash) => {
      setCanonicalHash(hash);
      setComputedHash(hash);
      setIsMatch(true);
    });
  }, [selectedEntryId, selectedEntry]);

  // When rawText is edited by visitor, dynamically recompute SHA-256 in real time!
  useEffect(() => {
    let isCurrent = true;
    calculateSha256(rawText).then((hash) => {
      if (!isCurrent) return;
      setComputedHash(hash);
      setIsMatch(hash.toLowerCase() === canonicalHash.toLowerCase());
    });
    return () => {
      isCurrent = false;
    };
  }, [rawText, canonicalHash]);

  if (!isOpen) return null;

  const handleReset = () => {
    setRawText(selectedEntry.rawText);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="verify-modal-title"
    >
      <div className="relative w-full max-w-2xl rounded-3xl border border-border bg-card p-6 md:p-8 shadow-2xl text-foreground max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          aria-label="Close verification modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="h-10 w-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h3 id="verify-modal-title" className="text-xl font-bold tracking-tight">
              Cryptographic Entry Verification
            </h3>
            <p className="text-xs text-muted-foreground">
              Powered by native browser Web Crypto API (SHA-256)
            </p>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Every decision made by Synk is formatted into a canonical string and hashed with
          SHA-256. If any character, timestamp, or value is altered, the cryptographic
          fingerprint changes completely, creating a tamper-evident audit trail.
        </p>

        {/* Entry Selector */}
        <div className="mb-5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Select Decision Log Entry:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {entries.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedEntryId(item.id)}
                className={`px-3 py-2 rounded-xl text-left border text-xs transition-all cursor-pointer ${
                  selectedEntryId === item.id
                    ? 'border-primary bg-primary/10 font-semibold text-primary shadow-sm'
                    : 'border-border bg-background hover:bg-muted/50 text-foreground'
                }`}
              >
                <div className="font-mono text-[11px] text-muted-foreground">
                  {item.time}
                </div>
                <div className="truncate font-medium">{item.decision}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Verification Status Banner */}
        <div
          className={`p-4 rounded-2xl border mb-6 transition-all duration-300 ${
            isMatch
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
              : 'border-destructive/40 bg-destructive/10 text-destructive-foreground dark:text-destructive-foreground'
          }`}
        >
          <div className="flex items-start gap-3">
            {isMatch ? (
              <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="h-6 w-6 text-destructive shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="font-bold text-sm">
                {isMatch
                  ? 'MATCH · Authentic record verified'
                  : 'MISMATCH · Tampering detected!'}
              </h4>
              <p className="text-xs opacity-90 mt-0.5 leading-relaxed">
                {isMatch
                  ? 'The computed SHA-256 hash matches the anchored record in the Synk log.'
                  : 'The content has been modified. The newly computed fingerprint does not match the anchored signature.'}
              </p>
            </div>
          </div>
        </div>

        {/* Canonical Record String Editable Area */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              Canonical Entry Payload (Try editing text to test tampering):
            </label>
            {!isMatch && (
              <button
                type="button"
                onClick={handleReset}
                className="text-xs text-primary hover:underline flex items-center gap-1 cursor-pointer font-medium"
              >
                <RotateCcw className="h-3 w-3" />
                Reset to original
              </button>
            )}
          </div>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            rows={3}
            className="w-full font-mono text-xs p-3 rounded-xl border border-input bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring text-foreground shadow-inner leading-relaxed"
            placeholder="Edit any character to see the fingerprint change..."
          />
          <p className="text-[11px] text-muted-foreground mt-1.5 italic">
            Format: [ISO8601 Timestamp]|[Decision Type]|[Sensor Reasoning]|[Delivered ml]
          </p>
        </div>

        {/* Hashes Comparison Grid */}
        <div className="space-y-3 p-4 rounded-2xl bg-muted/50 border border-border">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
              Anchored Fingerprint:
            </span>
            <div className="font-mono text-xs break-all bg-background px-3 py-2 rounded-lg border border-border text-foreground/80 flex items-center justify-between gap-2">
              <span>{canonicalHash || 'Computing...'}</span>
              <span className="shrink-0 text-[10px] font-semibold text-primary px-1.5 py-0.5 bg-primary/10 rounded">
                ANCHORED
              </span>
            </div>
          </div>

          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
              Live Computed SHA-256:
            </span>
            <div
              className={`font-mono text-xs break-all px-3 py-2 rounded-lg border flex items-center justify-between gap-2 transition-colors ${
                isMatch
                  ? 'bg-background border-emerald-500/40 text-emerald-700 dark:text-emerald-400'
                  : 'bg-destructive/5 border-destructive text-destructive font-semibold'
              }`}
            >
              <span>{computedHash || 'Computing...'}</span>
              <span
                className={`shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                  isMatch
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                    : 'bg-destructive/15 text-destructive'
                }`}
              >
                {isMatch ? 'MATCHES' : 'ALTERED'}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-border bg-background hover:bg-muted text-sm font-medium text-foreground transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
