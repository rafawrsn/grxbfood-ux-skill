import { getSupabase } from '@/lib/supabaseClient';
import type { OrderRequest, RequestStatus } from '@/types';

export class SubmissionBlockedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'SubmissionBlockedError';
  }
}

export async function listRequests(orderId: string): Promise<OrderRequest[]> {
  const { data, error } = await getSupabase()
    .from('requests')
    .select('*')
    .eq('order_id', orderId)
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error('Order details could not be loaded. Please try again.');
  }
  return (data ?? []) as OrderRequest[];
}

export async function getRequest(requestId: string): Promise<OrderRequest | null> {
  const { data, error } = await getSupabase()
    .from('requests')
    .select('*')
    .eq('id', requestId)
    .maybeSingle();

  if (error) {
    throw new Error('Order details could not be loaded. Please try again.');
  }
  return (data as OrderRequest | null) ?? null;
}

/**
 * Validates and submits a request. Throws SubmissionBlockedError when the
 * message is invalid — keep the entered text so the customer can retry.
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
export async function submitRequest(
  orderId: string,
  message: string,
  isOrderStillEligible: boolean
): Promise<OrderRequest> {
  const validationError = validateRequestMessage(message);
  if (validationError) {
    throw new SubmissionBlockedError(validationError);
  }
  if (!isOrderStillEligible) {
    throw new SubmissionBlockedError(
      'This order is no longer eligible for additional requests. Your request was not submitted.'
    );
  }

  const { data, error } = await getSupabase()
    .from('requests')
    .insert({ order_id: orderId, message: message.trim() })
    .select()
    .single();

  if (error || !data) {
    throw new Error('Your request could not be submitted. Please try again.');
  }
  return data as OrderRequest;
}

/**
 * Simulates a restaurant response. Only the defined transitions are allowed:
 * Awaiting Response -> Accepted | Unable to Fulfill. The status guard in the
 * WHERE clause makes the transition single-shot server-side.
 */
export async function simulateRestaurantResponse(
  requestId: string,
  nextStatus: Exclude<RequestStatus, 'awaiting_response'>
): Promise<boolean> {
  const { data, error } = await getSupabase()
    .from('requests')
    .update({ status: nextStatus, updated_at: new Date().toISOString() })
    .eq('id', requestId)
    .eq('status', 'awaiting_response')
    .select('id');

  if (error) {
    throw new Error('The simulated response could not be applied. Please try again.');
  }
  return (data ?? []).length === 1;
}
