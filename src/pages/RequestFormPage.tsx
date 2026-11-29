import { useState } from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { validateRequestMessage } from '@/services/requestService';
import { EXAMPLE_REQUEST } from '@/data/sampleOrder';
import type { SampleOrder } from '@/types';

interface RequestFormPageProps {
  order: SampleOrder;
  initialMessage: string;
  onContinue: (message: string) => void;
  onCancel: () => void;
}

export function RequestFormPage({
  order,
  initialMessage,
  onContinue,
  onCancel,
}: RequestFormPageProps) {
  const [message, setMessage] = useState(initialMessage);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = () => {
    const validationError = validateRequestMessage(message);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    onContinue(message);
  };

  const labelId = 'request-message-label';
  const errorId = 'request-message-error';

  return (
    <PageShell>
      <PageHeader title="Submit a Request" onBack={onCancel} />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card>
          <label htmlFor="request-message" id={labelId} className="block text-sm font-semibold text-text-primary">
            Request message
          </label>
          <p className="mt-1 text-[13px] text-text-secondary">
            Sent to {order.restaurant} for review. Requests are subject to restaurant
            confirmation and are not guaranteed.
          </p>
          <textarea
            id="request-message"
            aria-labelledby={labelId}
            aria-describedby={error ? errorId : undefined}
            aria-invalid={!!error}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (error) setError(null);
            }}
            rows={5}
            placeholder="e.g. Please make the iced coffee with less ice."
            className={`mt-3 w-full rounded-md border px-3 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary ${
              error ? 'border-danger focus:ring-danger' : 'border-border'
            }`}
            style={{ minHeight: 120 }}
          />
          {error && (
            <p id={errorId} role="alert" className="mt-2 text-[13px] font-medium text-danger">
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Button onClick={handleContinue} className="w-full sm:w-auto">
              Review Request
              <ArrowRight size={18} aria-hidden />
            </Button>
            <Button variant="ghost" onClick={onCancel} className="w-full sm:w-auto">
              Cancel
            </Button>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="bg-surface-2">
            <h3 className="text-sm font-semibold text-text-primary">Order context</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">
              {order.restaurant} · Order {order.id}
            </p>
            <ul className="mt-2 space-y-1 text-[13px] text-text-secondary">
              {order.items.map((item) => (
                <li key={item.name}>
                  {item.qty}× {item.name}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className="flex items-start gap-2 text-[13px] leading-relaxed text-text-secondary">
              <Lightbulb size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden />
              <div>
                <p className="font-medium text-text-primary">Example request</p>
                <p className="mt-1 italic">"{EXAMPLE_REQUEST}"</p>
                <p className="mt-2">You are free to write any order-related instruction.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
