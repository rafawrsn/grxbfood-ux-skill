import { UtensilsCrossed } from 'lucide-react';
import { PageHeader, PageShell } from '@/components/layout/PageShell';
import { OrderSummaryCard } from '@/components/orders/OrderSummaryCard';
import { Card } from '@/components/ui/Card';
import type { SampleOrder } from '@/types';

interface ActiveOrdersPageProps {
  order: SampleOrder | null;
  onOpenOrder: () => void;
}

export function ActiveOrdersPage({ order, onOpenOrder }: ActiveOrdersPageProps) {
  return (
    <PageShell>
      <PageHeader title="Your Active Orders" />

      {order ? (
        <div className="space-y-4">
          <OrderSummaryCard order={order} onOpen={onOpenOrder} />
          <p className="px-1 text-[13px] leading-relaxed text-text-secondary">
            Select an order to view its details and submit an additional request to the
            restaurant while the order is still eligible.
          </p>
        </div>
      ) : (
        <Card className="flex flex-col items-center gap-3 py-12 text-center">
          <UtensilsCrossed size={32} className="text-text-muted" aria-hidden />
          <div>
            <h2 className="text-base font-semibold text-text-primary">No active orders</h2>
            <p className="mt-1 text-sm text-text-secondary">
              There is no active sample order to display right now.
            </p>
          </div>
        </Card>
      )}
    </PageShell>
  );
}
