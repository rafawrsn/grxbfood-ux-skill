import type { OrderRequest, RequestStatus } from '@/types';

const STORAGE_KEY = 'gf-prototype-requests';

export class SubmissionBlockedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SubmissionBlockedError';
  }
}

function loadAll(): OrderRequest[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as OrderRequest[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAll(requests: OrderRequest[]): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export function listRequests(orderId: string): OrderRequest[] {
  return loadAll()
    .filter((r) => r.order_id === orderId)
    .sort((a, b) => a.created_at.localeCompare(b.created_at));
}

/**
 * Validates a request message. Returns an error message, or null when valid.
 */
export function validateRequestMessage(message: string): string | null {
  if (!message || message.trim().length === 0) {
    return 'Please enter a request before continuing.';
  }
  return null;
}

/**
 * Creates one request record with initial status Awaiting Response.
 * The eligibility check is enforced again here (final submission), not only
 * when the form was opened.
 */
export function submitRequest(
  orderId: string,
  message: string,
  isOrderStillEligible: boolean
): OrderRequest {
  const validationError = validateRequestMessage(message);
  if (validationError) {
    throw new SubmissionBlockedError(validationError);
  }
  if (!isOrderStillEligible) {
    throw new SubmissionBlockedError(
      'This order is no longer eligible for additional requests. Your request was not submitted.'
    );
  }

  const now = new Date().toISOString();
  const request: OrderRequest = {
    id: crypto.randomUUID(),
    order_id: orderId,
    message: message.trim(),
    status: 'awaiting_response',
    created_at: now,
    updated_at: now,
  };

  saveAll([...loadAll(), request]);
  return request;
}

/**
 * Simulates a restaurant response. Only the defined transitions are allowed:
 * Awaiting Response -> Accepted | Unable to Fulfill. The status guard makes
 * the transition single-shot.
 */
export function simulateRestaurantResponse(
  requestId: string,
  nextStatus: Exclude<RequestStatus, 'awaiting_response'>
): boolean {
  const requests = loadAll();
  const target = requests.find((r) => r.id === requestId && r.status === 'awaiting_response');
  if (!target) return false;
  target.status = nextStatus;
  target.updated_at = new Date().toISOString();
  saveAll(requests);
  return true;
}

/** Deletes all stored requests (prototype demo reset). */
export function resetRequests(): void {
  window.localStorage.removeItem(STORAGE_KEY);
}
