export const SMS_DISCLOSURE_VERSION = "2026-11-30";
export const TOUR_SOURCE = "/schedule-a-tour/";
export const SMS_CONSENT_STATEMENT = "I agree to receive text messages from At Home Comfort Assisted Living regarding my inquiry, appointments, services, and care-related updates.";
export const SMS_CONSENT_TERMS = "Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance.";
export const SMS_DISCLOSURE = `${SMS_CONSENT_STATEMENT} ${SMS_CONSENT_TERMS}`;

export function buildTourSubmission(fields, smsConsent) {
  return new URLSearchParams({
    "form-name": "tour-request",
    ...fields,
    "sms-consent": smsConsent === true ? "yes" : "no",
    "sms-disclosure-version": SMS_DISCLOSURE_VERSION,
    "sms-disclosure-text": SMS_DISCLOSURE,
    "form-source": TOUR_SOURCE,
  });
}
