import { ChevronRight, Clock, Receipt } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { ORDER_STATUS_META } from '@/lib/orderStatus';
import type { SampleOrder } from '@/types';

interface OrderSummaryCardProps {
  order: SampleOrder;
  onOpen: () => void;
}

export function OrderSummaryCard({ order, onOpen }: OrderSummaryCardProps) {
  const meta = ORDER_STATUS_META[order.status];
  return (
    <Card className="transition-shadow hover:shadow-md">
      <button
        type="button"
        onClick={onOpen}
        className="flex w-full items-center gap-4 text-left"
        aria-label={`View order details for ${order.id} at ${order.restaurant}`}
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-light">
          <Receipt size={24} className="text-primary-dark" aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-text-primary">{order.restaurant}</h3>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${meta.badgeClass}`}>
              {meta.label}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[13px] text-text-secondary">
            Order {order.id} · {order.items.length} items ·{' '}
            {order.placedAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </p>
        </div>
        <ChevronRight size={20} className="shrink-0 text-text-muted" aria-hidden />
      </button>
      <div className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-text-muted">
        <Clock size={16} aria-hidden />
        <span>Placed {order.placedAt.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</span>
      </div>
    </Card>
  );
}
