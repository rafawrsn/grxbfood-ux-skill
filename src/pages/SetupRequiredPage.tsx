import { Database } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { Card } from '@/components/ui/Card';

/**
 * Shown when the deployment is missing the Supabase environment variables
 * (for example, a fresh Vercel deploy without VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY). Explains the fix instead of crashing silently.
 */
export function SetupRequiredPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-[960px] px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-xl">
          <div className="flex flex-col items-center gap-3 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-warning-light">
              <Database size={24} className="text-warning" aria-hidden />
            </div>
            <h1 className="text-xl font-bold text-text-primary">
              Database connection not configured
            </h1>
            <p className="text-sm leading-relaxed text-text-secondary">
              This deployment can start, but it cannot reach its database yet. The two
              environment variables below are missing on the hosting provider, so requests
              cannot be saved or loaded.
            </p>
            <div className="w-full rounded-md border border-border bg-surface-2 p-4 text-left">
              <p className="text-[13px] font-semibold text-text-primary">To fix this</p>
              <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-[13px] leading-relaxed text-text-secondary">
                <li>
                  Add <code className="rounded bg-surface px-1 py-0.5 text-xs">VITE_SUPABASE_URL</code>{' '}
                  to the deployment's environment variables, set to your project URL.
                </li>
                <li>
                  Add{' '}
                  <code className="rounded bg-surface px-1 py-0.5 text-xs">VITE_SUPABASE_ANON_KEY</code>{' '}
                  with the project's anon/public key.
                </li>
                <li>Redeploy, then reload this page.</li>
              </ol>
            </div>
            <p className="text-xs leading-relaxed text-text-muted">
              Running locally? Put both variables in a <code>.env</code> file in the project
              root and restart the dev server.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
