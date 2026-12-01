import { useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import { Toast } from '@/components/ui/Toast';
import { DemoPanel } from '@/components/demo/DemoPanel';
import { ActiveOrdersPage, DemoDataErrorPage } from '@/pages/ActiveOrdersPage';
import { SetupRequiredPage } from '@/pages/SetupRequiredPage';
import { OrderDetailsPage } from '@/pages/OrderDetailsPage';
import { RequestFormPage } from '@/pages/RequestFormPage';
import { RequestReviewPage } from '@/pages/RequestReviewPage';
import { SubmissionResultPage } from '@/pages/SubmissionResultPage';
import { RequestStatusPage } from '@/pages/RequestStatusPage';
import { SAMPLE_ORDER } from '@/data/sampleOrder';
import {
  listRequests,
  simulateRestaurantResponse,
} from '@/services/requestService';
import type { DemoState, EligibilityOverride, OrderRequest } from '@/types';

type Screen = 'orders' | 'details' | 'form' | 'review' | 'result' | 'status';

interface ToastState {
  type: 'success' | 'error' | 'info';
  message: string;
}

const ELIGIBILITY_WINDOW_MS = SAMPLE_ORDER.eligibleWindowMinutes * 60 * 1000;

function computeEligibility(placedAt: Date, override: EligibilityOverride): {
  eligible: boolean;
  reason: string;
} {
  if (override === 'expired') {
    return {
      eligible: false,
      reason: `This order is no longer eligible for additional requests. The request window (sample rule: ${SAMPLE_ORDER.eligibleWindowMinutes} minutes after placement) has closed, so the restaurant can no longer apply changes.`,
    };
  }
  const elapsed = Date.now() - placedAt.getTime();
  if (override === 'auto' && elapsed >= ELIGIBILITY_WINDOW_MS) {
    return {
      eligible: false,
      reason: `This order is no longer eligible for additional requests. The request window (sample rule: ${SAMPLE_ORDER.eligibleWindowMinutes} minutes after placement) has closed, so the restaurant can no longer apply changes.`,
    };
  }
  return {
    eligible: true,
    reason: '',
  };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('orders');
  const [requests, setRequests] = useState<OrderRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [draftMessage, setDraftMessage] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState<OrderRequest | null>(null);
  const [viewedRequestId, setViewedRequestId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [demoBusy, setDemoBusy] = useState(false);
  const [demo, setDemo] = useState<DemoState>({ eligibility: 'auto' });

  const refreshRequests = useCallback(async () => {
    setIsLoading(true);
    setLoadError(false);
    try {
      const data = await listRequests(SAMPLE_ORDER.id);
      setRequests(data);
    } catch {
      setLoadError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshRequests();
  }, [refreshRequests]);

  // Re-check the sample eligibility rule every 15 seconds so a time-based
  // change is reflected while the customer is on a page.
  const [, forceTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => forceTick((n) => n + 1), 15000);
    return () => window.clearInterval(id);
  }, []);

  const { eligible, reason } = useMemo(
    () => computeEligibility(SAMPLE_ORDER.placedAt, demo.eligibility),
    [demo.eligibility]
  );

  const viewedRequest =
    viewedRequestId != null
      ? requests.find((r) => r.id === viewedRequestId) ?? submittedRequest
      : submittedRequest;

  const activeRequest: OrderRequest | null = viewedRequest ?? requests[requests.length - 1] ?? null;

  const openForm = () => {
    if (!eligible) return;
    setScreen('form');
  };

  // If eligibility expires while the form or review step is open, return to
  // order details with an explanation (stale-form protection).
  useEffect(() => {
    if ((screen === 'form' || screen === 'review') && !eligible) {
      setScreen('details');
      setToast({
        type: 'error',
        message: 'This order is no longer eligible for additional requests.',
      });
    }
  }, [screen, eligible]);

  const handleSimulate = async (next: 'accepted' | 'unable_to_fulfill') => {
    if (!activeRequest) return;
    setDemoBusy(true);
    try {
      const applied = await simulateRestaurantResponse(activeRequest.id, next);
      await refreshRequests();
      setToast(
        applied
          ? {
              type: 'success',
              message: `Simulated restaurant response applied: ${next === 'accepted' ? 'Accepted' : 'Unable to Fulfill'}.`,
            }
          : {
              type: 'info',
              message: 'No change applied — the request is no longer Awaiting Response.',
            }
      );
    } catch {
      setToast({ type: 'error', message: 'The simulated response could not be applied. Please try again.' });
    } finally {
      setDemoBusy(false);
    }
  };

  const handleReset = async () => {
    setDemoBusy(true);
    try {
      const { error } = await getSupabase()
        .from('requests')
        .delete()
        .eq('order_id', SAMPLE_ORDER.id);
      if (error) throw error;
      setRequests([]);
      setSubmittedRequest(null);
      setViewedRequestId(null);
      setDraftMessage('');
      setToast({ type: 'info', message: 'Demo data reset. Requests for the sample order were deleted.' });
    } catch {
      setToast({ type: 'error', message: 'Reset failed. Please try again.' });
    } finally {
      setDemoBusy(false);
    }
  };

  const waitingRequestId =
    activeRequest && activeRequest.status === 'awaiting_response' ? activeRequest.id : null;

  if (loadError && requests.length === 0 && !isLoading) {
    return <DemoDataErrorPage onRetry={refreshRequests} />;
  }

  if (!isSupabaseConfigured) {
    return <SetupRequiredPage />;
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-[960px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setScreen('orders')}
            className="flex items-center gap-2 rounded-md text-left"
            aria-label="Go to active orders"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-bold text-white">
              GF
            </span>
            <span className="text-base font-bold text-text-primary">
              GrabFood <span className="font-medium text-text-secondary">UX Prototype</span>
            </span>
          </button>
          <span className="hidden rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-text-secondary sm:block">
            Prototype — not an official Grab product
          </span>
        </div>
      </header>

      <main className="py-6">
        {screen === 'orders' && (
          <ActiveOrdersPage order={SAMPLE_ORDER} onOpenOrder={() => setScreen('details')} />
        )}

        {screen === 'details' && (
          <OrderDetailsPage
            order={SAMPLE_ORDER}
            requests={requests}
            isEligible={eligible}
            eligibilityReason={reason}
            onOpenForm={openForm}
            onOpenRequestStatus={(id) => {
              setViewedRequestId(id);
              setScreen('status');
            }}
            onBack={() => setScreen('orders')}
          />
        )}

        {screen === 'form' && (
          <RequestFormPage
            order={SAMPLE_ORDER}
            initialMessage={draftMessage}
            onContinue={(msg) => {
              setDraftMessage(msg);
              setScreen('review');
            }}
            onCancel={() => setScreen('details')}
          />
        )}

        {screen === 'review' && (
          <RequestReviewPage
            order={SAMPLE_ORDER}
            message={draftMessage}
            isEligible={eligible}
            onEdit={() => setScreen('form')}
            onCancel={() => setScreen('details')}
            onEligibilityExpired={() => setDemo((d) => ({ ...d, eligibility: 'expired' }))}
            onSubmit={(request) => {
              setSubmittedRequest(request);
              setViewedRequestId(request.id);
              setDraftMessage('');
              setRequests((prev) => [...prev, request]);
              setScreen('result');
              setToast({ type: 'success', message: 'Your request has been submitted.' });
            }}
          />
        )}

        {screen === 'result' && submittedRequest && (
          <SubmissionResultPage
            order={SAMPLE_ORDER}
            request={submittedRequest}
            onViewStatus={() => setScreen('status')}
            onBackToOrder={() => setScreen('details')}
          />
        )}

        {screen === 'status' && activeRequest && (
          <RequestStatusPage
            order={SAMPLE_ORDER}
            request={activeRequest}
            onBack={() => setScreen('details')}
          />
        )}

      </main>

      {toast && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md sm:left-auto sm:right-6 sm:bottom-6 sm:mx-0">
          <Toast type={toast.type} message={toast.message} onDismiss={() => setToast(null)} />
        </div>
      )}

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto w-full max-w-[960px] px-4 py-6 sm:px-6 lg:px-8">
          <DemoPanel
            demo={demo}
            busy={demoBusy || isLoading}
            canSimulateResponse={!!waitingRequestId}
            onEligibilityChange={(value) => setDemo((d) => ({ ...d, eligibility: value }))}
            onSimulateAccepted={() => handleSimulate('accepted')}
            onSimulateUnable={() => handleSimulate('unable_to_fulfill')}
            onResetData={handleReset}
          />
        </div>
      </footer>
    </div>
  );
}
