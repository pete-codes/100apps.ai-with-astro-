/**
 * Site configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * NEWSLETTER SETUP
 * Paste your provider's form action URL into NEWSLETTER.url below.
 * Match the emailField name to whatever your provider expects.
 *
 * Kit (ConvertKit)
 *   url:        "https://app.kit.com/forms/YOUR_FORM_ID/subscriptions"
 *   emailField: "email_address"
 *
 * Beehiiv
 *   url:        "https://embeds.beehiiv.com/YOUR_FORM_ID"
 *   emailField: "email"
 *
 * Mailchimp
 *   url:        "https://YOUR_DOMAIN.us1.list-manage.com/subscribe/post?u=XXX&id=YYY"
 *   emailField: "EMAIL"
 *   hiddenFields: { b_XXX_YYY: "" }   ← Mailchimp honeypot field, copy from their embed code
 *
 * Substack (no embeddable form — just link to your subscribe page)
 *   Leave url empty and update the subscribe page manually.
 */

export const NEWSLETTER = {
  url:         '',              // ← paste your form action URL here
  emailField:  'email',        // ← match to your provider (see above)
  hiddenFields: {},            // ← any extra hidden fields your provider needs
};

/**
 * TAG SLUG OVERRIDES
 * By default, tag URLs are auto-generated from the tag text (e.g. "London" → /tags/london).
 * Add entries here to use a custom URL slug while keeping the display text unchanged.
 *
 * Example:
 *   'London': 'cafes-in-london'   ← tag displays as "London", URL is /tags/cafes-in-london
 */
export const TAG_SLUGS = {
  // 'Tag Display Name': 'custom-url-slug',
};

export function tagSlug(tag) {
  if (TAG_SLUGS[tag]) return TAG_SLUGS[tag];
  return tag.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

/**
 * SITE METADATA
 */
export const SITE = {
  name:        '100apps.ai',
  description: 'The best 100 AI apps — from coding to video, writing to productivity.',
  url:         'https://100apps.ai',
};
