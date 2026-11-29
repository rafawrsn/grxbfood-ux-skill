import { CheckCircle2, Clock } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatDateTime, STATUS_META } from '@/lib/requestStatus';
import type { OrderRequest, SampleOrder } from '@/types';

interface SubmissionResultPageProps {
  order: SampleOrder;
  request: OrderRequest;
  onViewStatus: () => void;
  onBackToOrder: () => void;
}

export function SubmissionResultPage({
  order,
  request,
  onViewStatus,
  onBackToOrder,
}: SubmissionResultPageProps) {
  return (
    <PageShell>
      <PageHeader title="Request Submitted" />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card>
            <div className="flex items-start gap-3">
              <CheckCircle2 size={24} className="mt-0.5 shrink-0 text-success" aria-hidden />
              <div>
                <h2 className="text-base font-semibold text-text-primary">
                  Your request has been submitted.
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-text-secondary">
                  The prototype accepted your submission. The restaurant has not recorded any
                  decision yet.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-md border border-border bg-surface-2 p-4">
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-primary">
                {request.message}
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <StatusBadge status={request.status} />
              <span className="flex items-center gap-1.5 text-xs text-text-muted">
                <Clock size={16} aria-hidden />
                Submitted {formatDateTime(request.created_at)}
              </span>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">
              {STATUS_META[request.status].explanation}
            </p>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <Button onClick={onViewStatus} className="w-full sm:w-auto">
                View Request Status
              </Button>
              <Button variant="outline" onClick={onBackToOrder} className="w-full sm:w-auto">
                Back to Order Details
              </Button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="bg-surface-2">
            <h3 className="text-sm font-semibold text-text-primary">Order context</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">
              {order.restaurant} · Order {order.id}
            </p>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
