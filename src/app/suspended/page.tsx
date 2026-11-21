export default function SuspendedPage() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="max-w-md w-full border border-neutral-800 bg-neutral-950/80 rounded-2xl p-8 shadow-2xl">
        <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mx-auto mb-5">
          <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
        </div>

        <h1 className="text-xl font-semibold tracking-tight text-white mb-2">
          Service Temporarily Suspended
        </h1>

        <p className="text-sm text-neutral-400 leading-relaxed mb-6">
          SITE SUSPENDED - NON-PAYMENT
          This website has been suspended because the development and service payments have not been settled.
          Access remains locked until full payment is received.
        </p>

        <div className="border-t border-neutral-800 pt-4 text-xs text-neutral-500">
          Reference: Account Hold • Status 503
        </div>
      </div>
    </main>
  );
}