import type { RequestStatus } from '@/types';

export interface StatusMeta {
  label: string;
  icon: 'clock' | 'check' | 'alert';
  badgeClass: string;
  explanation: string;
}

export const STATUS_META: Record<RequestStatus, StatusMeta> = {
  awaiting_response: {
    label: 'Awaiting Response',
    icon: 'clock',
    badgeClass: 'bg-warning-light text-warning',
    explanation: 'Your request is awaiting the restaurant\'s response. No decision has been recorded yet.',
  },
  accepted: {
    label: 'Accepted',
    icon: 'check',
    badgeClass: 'bg-success-light text-success',
    explanation: 'The restaurant has accepted your request in this prototype scenario.',
  },
  unable_to_fulfill: {
    label: 'Unable to Fulfill',
    icon: 'alert',
    badgeClass: 'bg-danger-light text-danger',
    explanation: 'The restaurant is unable to fulfill this request. Your original order continues through its normal delivery flow.',
  },
};

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
