import type { OrderStatus } from '@/types';

export const ORDER_STATUS_META: Record<OrderStatus, { label: string; badgeClass: string }> = {
  placed: { label: 'Placed', badgeClass: 'bg-info-light text-info' },
  preparing: { label: 'Preparing', badgeClass: 'bg-warning-light text-warning' },
  delivering: { label: 'Delivering', badgeClass: 'bg-info-light text-info' },
  completed: { label: 'Completed', badgeClass: 'bg-success-light text-success' },
};
