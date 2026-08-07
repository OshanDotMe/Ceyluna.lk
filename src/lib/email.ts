// File: src/lib/email.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = 'onboarding@resend.dev'; // must be a verified domain in Resend

export async function sendVendorStatusEmail(
  to: string,
  vendorName: string,
  status: 'approved' | 'rejected' | 'suspended',
  reason?: string
) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not set — skipping email send.');
    return;
  }

  const subjects: Record<string, string> = {
    approved: `Great news — ${vendorName} is now live on Femmora Weddings`,
    rejected: `Update on your Femmora Weddings listing`,
    suspended: `Your Femmora Weddings listing has been suspended`,
  };

  const bodies: Record<string, string> = {
    approved: `<p>Hi there,</p><p><strong>${vendorName}</strong> has been approved and is now visible to couples browsing Femmora Weddings.</p><p>Log in to your dashboard to add portfolio photos, qualifications, and start receiving inquiries.</p>`,
    rejected: `<p>Hi there,</p><p>We've reviewed <strong>${vendorName}</strong> and it hasn't been approved at this time.</p>${reason ? `<p><strong>Reason:</strong> ${reason}</p>` : ''}<p>Log in to your dashboard to update your listing and resubmit.</p>`,
    suspended: `<p>Hi there,</p><p><strong>${vendorName}</strong> has been suspended and is no longer visible to the public.</p><p>Please contact support if you believe this was a mistake.</p>`,
  };

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject: subjects[status],
      html: `${bodies[status]}<p style="margin-top:24px;color:#888;font-size:12px;">Femmora Weddings — Sri Lanka's Premier Wedding Directory</p>`,
    });
  } catch (err) {
    // Never let an email failure break the actual approval/rejection action
    console.error('Failed to send vendor status email:', err);
  }
}