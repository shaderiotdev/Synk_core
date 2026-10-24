import React, { useState, useEffect } from 'react';
import { type DecisionEntry } from '../data/demoFixtures';
import { calculateSha256 } from '../lib/crypto';
import { SourceTag } from './SourceTag';
import {
  X,
  ShieldCheck,
  ShieldAlert,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  AlertOctagon,
  Lock,
} from 'lucide-react';

interface VerifyModalProps {
  isOpen: boolean;
  onClose: () => void;
  entries: DecisionEntry[];
  initialEntryId?: string;
}

export const VerifyModal: React.FC<VerifyModalProps> = ({
  isOpen,
  onClose,
  entries,
  initialEntryId,
}) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialEntryId ?? entries[0]?.id ?? 'dec-4'
  );
  const [payloadText, setPayloadText] = useState<string>('');
  const [computedHash, setComputedHash] = useState<string>('');
  const [expectedHash, setExpectedHash] = useState<string>('');
  const [chainValid, setChainValid] = useState<boolean>(true);

  const selectedEntry =
    entries.find((e) => e.id === selectedId) ?? entries[0];

  // Sync selectedId when initialEntryId changes or modal opens
  useEffect(() => {
    if (isOpen && entries.length > 0) {
      const targetId = initialEntryId ?? entries[0].id;
      setSelectedId(targetId);
      const target = entries.find((e) => e.id === targetId) ?? entries[0];
      if (target) {
        setPayloadText(target.rawText);
      }
    }
  }, [isOpen, initialEntryId, entries]);

  // Recompute live SHA-256 whenever payloadText or selectedEntry changes
  useEffect(() => {
    let active = true;
    async function updateLiveHash() {
      if (!selectedEntry) return;
      const liveHash = await calculateSha256(payloadText);
      const canonicalHash = await calculateSha256(selectedEntry.rawText);
      if (active) {
        setComputedHash(liveHash);
        setExpectedHash(canonicalHash);
        setChainValid(liveHash === canonicalHash);
      }
    }
    updateLiveHash();
    return () => {
      active = false;
    };
  }, [payloadText, selectedEntry]);

  if (!isOpen || !selectedEntry) return null;

  const handleSelectEntry = (entry: DecisionEntry) => {
    setSelectedId(entry.id);
    setPayloadText(entry.rawText);
  };

  const handleSimulateTamper = () => {
    if (payloadText.includes('110ml')) {
      setPayloadText(payloadText.replace('110ml', '250ml'));
    } else if (payloadText.includes('0ml')) {
      setPayloadText(payloadText.replace('0ml', '95ml'));
    } else {
      setPayloadText(payloadText + '|TAMPERED');
    }
  };

  const handleReset = () => {
    setPayloadText(selectedEntry.rawText);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2E3D28]/75 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="verify-modal-title"
    >
      <div className="bg-card border border-border rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-7 text-foreground">
        {/* Top Banner: Chain Status */}
        <div
          className={`flex items-start justify-between gap-4 p-4 rounded-2xl mb-6 ${
            chainValid
              ? 'border border-[#2E3D28]/40 dark:border-[#A9B887]/50 bg-[#A9B887]/30 dark:bg-[#A9B887]/15 text-foreground'
              : 'border-2 border-dashed border-[#2E3D28] bg-[#A9B887] text-[#2E3D28]'
          }`}
        >
          <div className="flex items-start gap-3">
            {chainValid ? (
              <ShieldCheck className="h-6 w-6 text-primary shrink-0 mt-0.5" />
            ) : (
              <ShieldAlert className="h-6 w-6 text-[#2E3D28] shrink-0 mt-0.5" />
            )}
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="verify-modal-title" className="text-base font-bold">
                  {chainValid
                    ? 'Fingerprint Matches — Record Untouched'
                    : 'Tamper Detected — Fingerprint Mismatch'}
                </h2>
                <SourceTag type="COMPUTED" />
              </div>
              <p
                className={`text-xs mt-1 ${
                  chainValid ? 'text-muted-foreground' : 'text-[#2E3D28] font-medium'
                }`}
              >
                {chainValid
                  ? 'The SHA-256 fingerprint computed directly in your browser matches the recorded log signature.'
                  : 'The raw entry text below was modified. Its recomputed SHA-256 hash no longer matches the recorded fingerprint.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-current opacity-80 hover:opacity-100 hover:bg-[#2E3D28]/10 transition-colors cursor-pointer"
            aria-label="Close verification modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Entry Selector Tabs */}
        <div className="mb-5">
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Select Log Entry to Verify
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {entries.map((entry) => {
              const active = entry.id === selectedEntry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => handleSelectEntry(entry)}
                  className={`px-3 py-2 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'border-primary bg-primary/10 text-foreground font-semibold shadow-2xs'
                      : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground hover:border-primary/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span>{entry.time}</span>
                    {active && <Lock className="h-3 w-3 text-primary" />}
                  </div>
                  <div className="text-[11px] truncate mt-0.5">{entry.decision}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hash Comparison Panel */}
        <div className="grid grid-cols-1 gap-3 mb-5 p-4 rounded-2xl bg-muted/50 border border-border font-mono text-xs">
          <div>
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span>RECORDED SHA-256 FINGERPRINT ({selectedEntry.time})</span>
              <span className="text-[10px] uppercase tracking-wider font-sans font-semibold text-primary">
                Recorded Log
              </span>
            </div>
            <div className="p-2.5 rounded-xl bg-background border border-border break-all text-foreground select-all">
              {expectedHash}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span>RECOMPUTED SHA-256 IN BROWSER (WEB CRYPTO API)</span>
              <span
                className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-sans font-bold px-2 py-0.5 rounded ${
                  chainValid
                    ? 'bg-[#A9B887] text-[#2E3D28] border border-[#2E3D28]/35'
                    : 'bg-[#A9B887] text-[#2E3D28] border-[1.5px] border-dashed border-[#2E3D28]'
                }`}
              >
                {chainValid ? (
                  <>
                    <CheckCircle2 className="h-3 w-3" /> Match
                  </>
                ) : (
                  <>
                    <AlertOctagon className="h-3 w-3" /> Mismatch
                  </>
                )}
              </span>
            </div>
            <div
              className={`p-2.5 rounded-xl break-all select-all transition-colors ${
                chainValid
                  ? 'bg-background border border-[#2E3D28]/40 dark:border-[#A9B887]/50 text-foreground font-semibold'
                  : 'bg-[#A9B887] border-2 border-dashed border-[#2E3D28] text-[#2E3D28] font-bold'
              }`}
            >
              {computedHash}
            </div>
          </div>
        </div>

        {/* Editable Raw Text for Tamper Testing */}
        <div className="mb-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label
              htmlFor="canonical-payload-editor"
              className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
            >
              Canonical Log Line (Edit any character to test tamper detection)
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleSimulateTamper}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#A9B887] text-[#2E3D28] border border-dashed border-[#2E3D28] hover:bg-[#A9B887]/85 transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Try changing a character
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted text-foreground border border-border hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>
          </div>
          <textarea
            id="canonical-payload-editor"
            value={payloadText}
            onChange={(e) => setPayloadText(e.target.value)}
            rows={3}
            spellCheck={false}
            className="w-full p-3.5 rounded-xl bg-background border border-border font-mono text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 leading-relaxed"
          />
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border text-xs text-muted-foreground">
          <span>
            Algorithm: <strong className="text-foreground font-mono">SHA-256</strong> · Computed in-browser via <code className="text-foreground">crypto.subtle.digest</code>
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors cursor-pointer self-end sm:self-auto"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
