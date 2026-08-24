/**
 * Non-secret site config, per DESIGN_BRIEF §1. LineGuard is hardware you buy,
 * not a subscription — CTAs route to the contact / purchase-enquiry form.
 */

export const NAV_LINKS = [
  { label: "The argument", href: "#argument" },
  { label: "How it works", href: "#how-it-works" },
  { label: "The corner", href: "#the-corner" },
  { label: "See it call", href: "#showcase" },
] as const;

/** Primary CTA — routes to the contact / purchase-enquiry form. */
export const PRIMARY_CTA = { label: "Get LineGuard", href: "#contact" } as const;

export const WORDMARK = "LINEGUARD";
