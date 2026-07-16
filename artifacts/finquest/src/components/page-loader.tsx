import { Loader2 } from 'lucide-react';

// Shared full-screen loading state — every page that gates its first render
// on a query used to duplicate this block inline.
export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60dvh]">
      <Loader2 className="w-8 h-8 animate-spin text-[#A88BE8]" />
    </div>
  );
}
