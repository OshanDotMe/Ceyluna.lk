// File: src/app/terms/page.tsx
export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
      <div className="glass rounded-3xl p-8 md:p-12">
        <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-3">
          Legal
        </p>
        <h1 className="heading-safe font-heading text-4xl font-medium mb-6">Terms of Service</h1>
        <div className="space-y-6 text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70">
          <p>Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">1. Overview</h2>
            <p>Femmora Weddings is a directory platform connecting couples with wedding vendors across Sri Lanka. We do not process payments, bookings, or contracts between couples and vendors — all arrangements are made directly between the parties.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">2. Vendor Listings</h2>
            <p>Vendors are responsible for the accuracy of their listing information, pricing, and availability. Femmora Weddings reviews submissions before approval but does not guarantee the quality of services provided by any listed vendor.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">3. Reviews</h2>
            <p>Reviews must reflect genuine experiences with a vendor. Femmora Weddings reserves the right to remove reviews that violate our community guidelines or are found to be fraudulent.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">4. Account Termination</h2>
            <p>We reserve the right to suspend or remove any account or listing that violates these terms, including fraudulent listings, abusive behavior, or repeated policy violations.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">5. Limitation of Liability</h2>
            <p>Femmora Weddings is not liable for any disputes, damages, or losses arising from arrangements made between couples and vendors through our platform.</p>
          </section>

          <p className="text-xs text-obsidian/45 dark:text-ivory/45 pt-4 border-t border-white/20 dark:border-white/10">
            This document is a placeholder and should be reviewed by qualified legal counsel before public launch.
          </p>
        </div>
      </div>
    </div>
  );
}