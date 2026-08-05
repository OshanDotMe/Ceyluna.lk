// File: src/app/privacy/page.tsx
export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
      <div className="glass rounded-3xl p-8 md:p-12">
        <p className="uppercase tracking-widest text-xs text-cherry dark:text-gold font-semibold mb-3">
          Legal
        </p>
        <h1 className="heading-safe font-heading text-4xl font-medium mb-6">Privacy Policy</h1>
        <div className="space-y-6 text-sm leading-relaxed text-obsidian/70 dark:text-ivory/70">
          <p>Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">1. Information We Collect</h2>
            <p>We collect account information (name, email), vendor listing details (business info, photos, documents), and usage data necessary to operate the platform, including reviews and favorites.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">2. How We Use Your Information</h2>
            <p>Your information is used to display vendor listings, facilitate direct communication via WhatsApp, process reviews, and send account-related notifications such as approval status updates.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">3. Data Sharing</h2>
            <p>Vendor listing information (name, category, location, contact number) is publicly visible by design. We do not sell personal data to third parties.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">4. Data Storage</h2>
            <p>Data is stored securely using Supabase infrastructure. Uploaded documents (CVs, qualifications) are kept in access-controlled storage, visible only to the relevant vendor and platform administrators.</p>
          </section>

          <section>
            <h2 className="font-heading text-xl font-medium text-obsidian dark:text-ivory mb-2">5. Your Rights</h2>
            <p>You may request access to, correction of, or deletion of your personal data by contacting us at hello@ceylonwedding.lk.</p>
          </section>

          <p className="text-xs text-obsidian/45 dark:text-ivory/45 pt-4 border-t border-white/20 dark:border-white/10">
            This document is a placeholder and should be reviewed by qualified legal counsel before public launch.
          </p>
        </div>
      </div>
    </div>
  );
}