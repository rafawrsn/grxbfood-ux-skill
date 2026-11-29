import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { InfoBanner } from '@/components/ui/Alert';
import { submitRequest, SubmissionBlockedError } from '@/services/requestService';
import type { OrderRequest, SampleOrder } from '@/types';

interface RequestReviewPageProps {
  order: SampleOrder;
  message: string;
  isEligible: boolean;
  onSubmit: (request: OrderRequest) => void;
  onEdit: () => void;
  onCancel: () => void;
  onEligibilityExpired: () => void;
}

export function RequestReviewPage({
  order,
  message,
  isEligible,
  onSubmit,
  onEdit,
  onCancel,
  onEligibilityExpired,
}: RequestReviewPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);
    try {
      const request = await submitRequest(order.id, message, isEligible);
      onSubmit(request);
    } catch (err) {
      if (err instanceof SubmissionBlockedError) {
        setError(err.message);
        if (!isEligible) onEligibilityExpired();
      } else {
        setError('Your request could not be submitted. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageShell>
      <PageHeader title="Review Request" onBack={onEdit} />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card>
          <h2 className="text-base font-semibold text-text-primary">Your request</h2>
          <div className="mt-3 rounded-md border border-border bg-surface-2 p-4">
            <p className="whitespace-pre-wrap text-base leading-relaxed text-text-primary">
              {message}
            </p>
          </div>

          <div className="mt-4">
            <InfoBanner tone="warning">
              Your request is subject to restaurant confirmation and may not be fulfilled.
            </InfoBanner>
          </div>

          {error && (
            <div role="alert" className="mt-4">
              <InfoBanner tone="danger">
                <span className="flex items-start gap-2">
                  <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden />
                  {error}
                </span>
              </InfoBanner>
            </div>
          )}

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Button onClick={handleConfirm} isLoading={isSubmitting} disabled={isSubmitting} className="w-full sm:w-auto">
              <CheckCircle2 size={18} aria-hidden />
              Confirm and Submit
            </Button>
            <Button variant="secondary" onClick={onEdit} disabled={isSubmitting} className="w-full sm:w-auto">
              Edit Request
            </Button>
            <Button variant="ghost" onClick={onCancel} disabled={isSubmitting} className="w-full sm:w-auto">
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
        </div>
      </div>
    </PageShell>
  );
}
