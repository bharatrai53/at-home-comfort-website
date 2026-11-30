import Link from "next/link";
import { corePages, ADDRESS } from "../../seo/site";
import { pageMetadata } from "../../seo/metadata";
import { PageSEO } from "../../components/PageSEO";
import { PageHero } from "../../components/PageHero";
import { Section } from "../../components/ui/Section";
import { T, F } from "../../tokens";

const policy = corePages["privacy-policy"];
export const metadata = pageMetadata(policy);
const headingStyle = { fontFamily: F.display, fontSize: 26, color: T.navy, margin: "32px 0 12px" };
export default function PrivacyPolicyPage() {
  return (
    <>
      <PageSEO {...policy} crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: policy.path }]} />
      <PageHero title="Privacy Policy" subtitle="Your information and your text messaging choices." />
      <Section>
        <article style={{ maxWidth: 800, margin: "0 auto", fontFamily: F.body, fontSize: 16, lineHeight: 1.8, color: T.textBody, overflowWrap: "anywhere" }}>
          <p style={{ fontSize: 13, color: T.textLight }}>Effective date: November 30, 2026</p>
          <p style={{ marginTop: 16 }}>At Home Comfort Assisted Living values your privacy. This policy explains how we handle information collected through our website inquiry form and text messaging. It does not describe separate resident-care records or replace any notices provided during admission.</p>
          <h2 style={headingStyle}>Information We Collect</h2>
          <p>When you request a tour, we collect the name, email address, phone number, relationship to the prospective resident, and message you provide. We also record your SMS consent choice, the disclosure presented to you, its version, and the source form. Our form service records submission information, including its submission time.</p>
          <h2 style={headingStyle}>How We Use Your Information</h2>
          <p>We use your information to respond to inquiries, arrange appointments, discuss services, and provide care-related updates. We use SMS consent records to identify whether you have agreed to text messaging. Providing a phone number or requesting a tour does not by itself opt you into SMS.</p>
          <h2 style={headingStyle}>Service Providers and Website Features</h2>
          <p>We use service providers to operate the website, process inquiries, and deliver communications. These include Netlify for website hosting and form processing and Ooma for business communications. These services process information needed to provide their services. We do not authorize them to use your mobile information or SMS consent for their own marketing.</p>
          <p style={{ marginTop: 12 }}>The website loads fonts from Google Fonts and offers an embedded Matterport virtual tour. When your browser loads these features, the providers may receive technical information, such as your IP address and browser information. Their handling of that information is governed by their privacy policies.</p>
          <h2 style={headingStyle}>Mobile Information and SMS Consent</h2>
          <p>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.</p>
          <p style={{ marginTop: 12 }}>We do not sell your personal information. We do not sell or share your personal information or SMS consent with third parties for marketing purposes.</p>
          <h2 style={headingStyle}>Your Text Messaging Choices</h2>
          <p>SMS consent is optional and is not required to request a tour. By checking the SMS consent box on our inquiry form, you agree to receive text messages from At Home Comfort Assisted Living regarding your inquiry, appointments, services, and care-related updates. Message frequency varies. Message and data rates may apply.</p>
          <p style={{ marginTop: 12 }}>Reply STOP at any time to unsubscribe from text messages. Reply HELP for assistance, or call <a href="tel:9256056218" style={{ color: T.navy }}>925-605-6218</a>. If you choose not to receive texts, you can still contact us by phone or email.</p>
          <h2 style={headingStyle}>Retention, Security, and Requests</h2>
          <p>We retain inquiry and consent information as needed to respond to requests, administer communication preferences, and meet applicable recordkeeping obligations. We take reasonable measures to protect information, but no internet transmission or storage method is completely secure. Contact us to request access to, correction of, or deletion of information you provided. Some records may need to be retained to meet applicable obligations.</p>
          <h2 style={headingStyle}>Contact Us</h2>
          <p>At Home Comfort Assisted Living<br />{ADDRESS.street}<br />{ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}<br />Phone: <a href="tel:9256056218" style={{ color: T.navy }}>925-605-6218</a><br />Email: <a href="mailto:admin@athomecomfortliving.com" style={{ color: T.navy }}>admin@athomecomfortliving.com</a></p>
          <h2 style={headingStyle}>Policy Updates</h2>
          <p>We may update this policy as our practices change. The effective date above identifies the current version.</p>
          <p style={{ marginTop: 32 }}><Link href="/schedule-a-tour/" style={{ color: T.navy }}>Return to Schedule a Tour</Link></p>
        </article>
      </Section>
    </>
  );
}
