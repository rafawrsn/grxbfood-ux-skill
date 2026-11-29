import { FlaskConical } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { SAMPLE_ORDER } from '@/data/sampleOrder';
import type { DemoState, EligibilityOverride } from '@/types';

interface DemoPanelProps {
  demo: DemoState;
  onEligibilityChange: (value: EligibilityOverride) => void;
  onSimulateAccepted: () => void;
  onSimulateUnable: () => void;
  onResetData: () => void;
  canSimulateResponse: boolean;
  busy: boolean;
}

const eligibilityOptions: { value: EligibilityOverride; label: string }[] = [
  { value: 'auto', label: 'Auto (sample rule)' },
  { value: 'eligible', label: 'Force eligible' },
  { value: 'expired', label: 'Force expired' },
];

export function DemoPanel({
  demo,
  onEligibilityChange,
  onSimulateAccepted,
  onSimulateUnable,
  onResetData,
  canSimulateResponse,
  busy,
}: DemoPanelProps) {
  return (
    <section
      aria-label="Prototype demo controls"
      className="rounded-lg border border-dashed border-info/40 bg-info-light/60 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2">
        <FlaskConical size={18} className="text-info" aria-hidden />
        <h2 className="text-sm font-semibold text-info">Prototype demo — simulation controls</h2>
      </div>
      <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">
        These controls are for demonstration and testing only. They are not real restaurant tools
        and do not contact any actual restaurant. Simulated responses apply only while a request
        is Awaiting Response.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <fieldset className="min-w-0">
          <legend className="text-[13px] font-semibold text-text-primary">
            Eligibility of order {SAMPLE_ORDER.id}
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {eligibilityOptions.map((opt) => (
              <label
                key={opt.value}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  demo.eligibility === opt.value
                    ? 'border-primary bg-primary-light text-primary-dark'
                    : 'border-border bg-surface text-text-secondary hover:bg-surface-2'
                }`}
              >
                <input
                  type="radio"
                  name="demo-eligibility"
                  value={opt.value}
                  checked={demo.eligibility === opt.value}
                  onChange={() => onEligibilityChange(opt.value)}
                  className="sr-only"
                />
                {opt.label}
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-text-muted">
            Sample rule: requests are allowed up to {SAMPLE_ORDER.eligibleWindowMinutes} minutes
            after placement while the order is Preparing. Not a real GrabFood policy.
          </p>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-[13px] font-semibold text-text-primary">
            Simulate restaurant response
          </legend>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={onSimulateAccepted}
              disabled={!canSimulateResponse || busy}
              className="h-9"
            >
              Simulate Accepted
            </Button>
            <Button
              variant="outline"
              onClick={onSimulateUnable}
              disabled={!canSimulateResponse || busy}
              className="h-9"
            >
              Simulate Unable to Fulfill
            </Button>
          </div>
          {!canSimulateResponse && (
            <p className="mt-2 text-xs text-text-muted">
              Available only while a request is Awaiting Response.
            </p>
          )}
        </fieldset>
      </div>

      <div className="mt-4 border-t border-info/25 pt-3">
        <Button variant="ghost" onClick={onResetData} className="h-9 px-2 text-[13px]">
          Reset demo data (delete requests for order {SAMPLE_ORDER.id})
        </Button>
      </div>
    </section>
  );
}
