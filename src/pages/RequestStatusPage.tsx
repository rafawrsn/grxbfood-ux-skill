import { Clock, Package, Phone, ShieldAlert } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { InfoBanner } from '@/components/ui/Alert';
import { formatDateTime, STATUS_META } from '@/lib/requestStatus';
import type { OrderRequest, SampleOrder } from '@/types';

interface RequestStatusPageProps {
  order: SampleOrder;
  request: OrderRequest;
  onBack: () => void;
}

export function RequestStatusPage({ order, request, onBack }: RequestStatusPageProps) {
  const meta = STATUS_META[request.status];

  return (
    <PageShell>
      <PageHeader title="Request Status" onBack={onBack} />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-text-primary">Request to {order.restaurant}</h2>
              <StatusBadge status={request.status} />
            </div>

            <div className="mt-4 rounded-md border border-border bg-surface-2 p-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                {request.message}
              </p>
            </div>

            <p className="mt-2 flex items-center gap-1.5 text-xs text-text-muted">
              <Clock size={16} aria-hidden />
              Submitted {formatDateTime(request.created_at)}
            </p>

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm leading-relaxed text-text-secondary">{meta.explanation}</p>
            </div>

            {request.status === 'unable_to_fulfill' && (
              <div className="mt-4">
                <InfoBanner tone="info">
                  <p className="font-medium">What you can do next</p>
                  <ul className="mt-1 list-disc space-y-1 pl-4">
                    <li>Review your order details — your order continues through its normal flow.</li>
                    <li>
                      If needed, contact the platform's support channel about your order. This
                      prototype does not offer refunds, cancellation, or order changes.
                    </li>
                  </ul>
                </InfoBanner>
              </div>
            )}
          </Card>

          <Card>
            <h3 className="text-sm font-semibold text-text-primary">Order context</h3>
            <p className="mt-2 flex items-center gap-2 text-[13px] text-text-secondary">
              <Package size={16} aria-hidden />
              {order.restaurant} · Order {order.id}
            </p>
            <p className="mt-1 text-[13px] text-text-muted">
              Request status is kept separate from order progress. Submitting a request does not
              change or delay your order.
            </p>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="text-sm font-semibold text-text-primary">About request statuses</h3>
            <ul className="mt-3 space-y-3 text-[13px] leading-relaxed text-text-secondary">
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 shrink-0 text-warning" aria-hidden />
                <span><strong className="text-text-primary">Awaiting Response</strong> — submitted; the restaurant has not recorded a decision.</span>
              </li>
              <li className="flex items-start gap-2">
                <ShieldAlert size={16} className="mt-0.5 shrink-0 text-success" aria-hidden />
                <span><strong className="text-text-primary">Accepted</strong> — the restaurant approved the request in this prototype scenario.</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />
                <span><strong className="text-text-primary">Unable to Fulfill</strong> — the restaurant cannot carry out the request.</span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
