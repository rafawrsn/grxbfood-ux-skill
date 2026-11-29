import { Clock, MapPin, MessageSquarePlus, Receipt, UtensilsCrossed } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { InfoBanner } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { ORDER_STATUS_META } from '@/lib/orderStatus';
import { formatDateTime, STATUS_META } from '@/lib/requestStatus';
import type { OrderRequest, SampleOrder } from '@/types';

interface OrderDetailsPageProps {
  order: SampleOrder;
  requests: OrderRequest[];
  isEligible: boolean;
  eligibilityReason: string;
  onOpenForm: () => void;
  onOpenRequestStatus: (requestId: string) => void;
  onBack: () => void;
}

export function OrderDetailsPage({
  order,
  requests,
  isEligible,
  eligibilityReason,
  onOpenForm,
  onOpenRequestStatus,
  onBack,
}: OrderDetailsPageProps) {
  const orderMeta = ORDER_STATUS_META[order.status];
  const latestRequest = requests.length > 0 ? requests[requests.length - 1] : null;

  return (
    <PageShell>
      <PageHeader title="Order Details" onBack={onBack} />

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-text-primary">{order.restaurant}</h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-text-secondary">
                  <MapPin size={16} aria-hidden />
                  {order.restaurantAddress}
                </p>
                <p className="mt-0.5 text-[13px] text-text-muted">Order reference {order.id}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${orderMeta.badgeClass}`}>
                {orderMeta.label}
              </span>
            </div>

            <div className="mt-4 space-y-2 border-t border-border pt-4">
              {order.items.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <span className="text-text-primary">
                    <span className="mr-2 text-text-muted">{item.qty}×</span>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>

            <dl className="mt-4 space-y-1.5 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-text-secondary">Subtotal</dt>
                <dd className="text-text-primary">{order.subtotal}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-text-secondary">Delivery fee</dt>
                <dd className="text-text-primary">{order.deliveryFee}</dd>
              </div>
              <div className="flex justify-between font-semibold">
                <dt className="text-text-primary">Total</dt>
                <dd className="text-text-primary">{order.total}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2 border-t border-border pt-4 text-[13px] text-text-secondary">
              <Receipt size={16} className="mt-0.5 shrink-0" aria-hidden />
              <span>Delivering to {order.deliveryAddress}</span>
            </div>
          </Card>

          {requests.length > 0 && (
            <Card>
              <h3 className="text-base font-semibold text-text-primary">Requests for this order</h3>
              <div className="mt-3 space-y-3">
                {requests.map((req) => {
                  const meta = STATUS_META[req.status];
                  return (
                    <button
                      key={req.id}
                      type="button"
                      onClick={() => onOpenRequestStatus(req.id)}
                      className="block w-full rounded-md border border-border p-3 text-left transition-colors hover:bg-surface-2"
                      aria-label={`View request status: ${meta.label}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <StatusBadge status={req.status} />
                        <span className="text-xs text-text-muted">{formatDateTime(req.created_at)}</span>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-text-primary">{req.message}</p>
                    </button>
                  );
                })}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="text-base font-semibold text-text-primary">Additional request</h3>

            {isEligible ? (
              <>
                <p className="mt-2 flex items-start gap-2 text-[13px] leading-relaxed text-text-secondary">
                  <Clock size={16} className="mt-0.5 shrink-0" aria-hidden />
                  You can submit an additional request while the order is being prepared. In this
                  prototype, requests are available for {order.eligibleWindowMinutes} minutes after
                  the order is placed (sample demo rule, not an actual GrabFood policy).
                </p>
                <Button onClick={onOpenForm} className="mt-4 w-full sm:w-auto">
                  <MessageSquarePlus size={18} aria-hidden />
                  Submit a Request
                </Button>
              </>
            ) : (
              <>
                <div className="mt-3">
                  <InfoBanner tone="warning">{eligibilityReason}</InfoBanner>
                </div>
                <Button disabled className="mt-4 w-full sm:w-auto">
                  <MessageSquarePlus size={18} aria-hidden />
                  Submit a Request
                </Button>
              </>
            )}
          </Card>

          {latestRequest && (
            <Card>
              <h3 className="text-sm font-semibold text-text-primary">Latest request status</h3>
              <div className="mt-3">
                <StatusBadge status={latestRequest.status} />
                <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">
                  {STATUS_META[latestRequest.status].explanation}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => onOpenRequestStatus(latestRequest.id)}
                className="mt-4 w-full"
              >
                View Request Status
              </Button>
            </Card>
          )}

          <Card className="bg-surface-2">
            <div className="flex items-start gap-2 text-[13px] leading-relaxed text-text-secondary">
              <UtensilsCrossed size={16} className="mt-0.5 shrink-0" aria-hidden />
              <span>
                This is a UX prototype with sample data. Order progress shown here is not
                connected to a live delivery system.
              </span>
            </div>
          </Card>
        </div>
      </div>
    </PageShell>
  );
}
