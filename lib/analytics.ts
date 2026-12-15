export type AnalyticsEventName =
  | 'ai_referral_visit'
  | 'chess_badge_open'
  | 'chess_rsvp_click'
  | 'contact_click'
  | 'form_start'
  | 'generate_lead'
  | 'gift_card_click'
  | 'get_directions'
  | 'inquiry_error'
  | 'job_application'
  | 'order_online_click'
  | 'rewards_click'
  | 'snowflake_open'
  | 'snowflake_gift_cards_click'
  | 'snowflake_purchase_click'
  | 'social_click'
  | 'toast_cart_click'
  | 'toast_sign_in_click'
  | 'video_complete'
  | 'video_start';

export type AnalyticsEventParameters = Record<
  string,
  string | number | boolean | undefined
>;

declare global {
  interface Window {
    __mannaGaConfigured?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  parameters: AnalyticsEventParameters = {},
) {
  if (typeof window === 'undefined' || !window.gtag) {
    return;
  }

  window.gtag('event', eventName, parameters);
}

// Job applications get their own event so they don't count as customer leads in GA4.
export function trackFormSubmit(leadType: string, formSource: string) {
  trackEvent(leadType === 'employment' ? 'job_application' : 'generate_lead', {
    lead_type: leadType,
    form_source: formSource,
  });
}
