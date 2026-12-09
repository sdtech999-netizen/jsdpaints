/**
 * CUSTOMER TESTIMONIALS
 *
 * No verified customer reviews have been supplied. The site does not show
 * invented quotes. Add an entry here only when the customer has given written
 * permission to publish their feedback, and include their real name and role.
 *
 * While this list is empty, the homepage shows a neutral "coming soon" panel.
 */
export interface VerifiedTestimonial {
  quote: string;
  name: string;
  role: string;
  /** Written consent to publish was obtained (keep a record internally). */
  consentRecorded: true;
}

export const verifiedTestimonials: VerifiedTestimonial[] = [];
