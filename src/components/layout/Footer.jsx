import { SiteImage } from "../SiteImage";
import Link from "next/link";
import { T, F } from "../../tokens";
import { siteLinks } from "../../data";
import { localPageConfigs } from "../../data/localPages";
import { ADDRESS, MAPS_URL } from "../../seo/site";

const localGuideLinks = [
  { label: "Assisted Living in Manteca, CA", path: "/assisted-living-manteca-ca/" },
  { label: "Residential Care Home in Manteca, CA", path: "/residential-care-home-manteca-ca/" },
  { label: "Board & Care Home in Manteca, CA", path: "/board-and-care-manteca-ca/" },
];

export function Footer() {
  return (
    <footer style={{ background: T.navy, padding: "56px 24px 28px" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div style={{ display: "flex", gap: 48, flexWrap: "wrap", marginBottom: 40 }}>
          <div style={{ flex: "1 1 260px", minWidth: 200 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <SiteImage
                src="/rmvbckgrnd.png" sizes="120px"
                alt="At Home Comfort Assisted Living logo"
                style={{ height: 44, width: "auto", display: "block" }}
              />
              <div>
                <div style={{ fontFamily: F.display, fontSize: 15, fontWeight: 700, color: T.white }}>
                  At Home Comfort
                </div>
                <div
                  style={{
                    fontFamily: F.body,
                    fontSize: 8,
                    fontWeight: 600,
                    color: T.gold,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  Assisted Living
                </div>
              </div>
            </div>
            <p style={{ fontFamily: F.body, fontSize: 11, color: T.gold, fontWeight: 500, letterSpacing: "0.06em", marginBottom: 10 }}>
              Facility License #392701886
            </p>
            <p style={{ fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, maxWidth: 260 }}>
              Small, family-style assisted living in Manteca, CA with personalized senior care, daily support, meals, medication routines, and private tours.
            </p>
            <p style={{ fontFamily: F.body, fontSize: 11, color: "rgba(255,255,255,0.28)", lineHeight: 1.7, maxWidth: 260, marginTop: 8 }}>
              Serving families in Manteca, Stockton, Lathrop, Ripon, Tracy, Lodi, Modesto, and San Joaquin County.
            </p>
          </div>
          <div style={{ flex: "1 1 160px", minWidth: 120 }}>
            <div style={{ fontFamily: F.body, fontSize: 10, fontWeight: 700, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 14 }}>
              Pages
            </div>
            {siteLinks.slice(0, 4).map((item) => (
              <div key={item.path} style={{ marginBottom: 8 }}>
                <Link
                  href={item.path}
                  style={{ fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
          <div style={{ flex: "1 1 160px", minWidth: 120 }}>
            <div style={{ fontFamily: F.body, fontSize: 10, fontWeight: 700, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 14 }}>
              Support
            </div>
            {siteLinks.slice(4).map((item) => (
              <div key={item.path} style={{ marginBottom: 8 }}>
                <Link
                  href={item.path}
                  style={{ fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                >
                  {item.label}
                </Link>
              </div>
            ))}
          </div>
          <div style={{ flex: "1 1 180px", minWidth: 140 }}>
            <div style={{ fontFamily: F.body, fontSize: 10, fontWeight: 700, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 14 }}>
              Local Guides
            </div>
            {localGuideLinks.map((item) => (
              <div key={item.path} style={{ marginBottom: 8 }}>
                <Link
                  href={item.path}
                  style={{ fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.55)", textDecoration: "none", lineHeight: 1.5, display: "block" }}
                >
                  {item.label}
                </Link>
              </div>
            ))}
            <details style={{ marginTop: 12, fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.65)" }}>
              <summary style={{ cursor: "pointer", lineHeight: 1.8 }}>Browse all local guides</summary>
              <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
                {localPageConfigs.map(page => (
                  <li key={page.path} style={{ marginBottom: 10 }}>
                    <Link href={page.path} prefetch={false} style={{ color: "inherit", textDecoration: "none", lineHeight: 1.5 }}>{page.h1}</Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
          <div style={{ flex: "1 1 220px", minWidth: 180 }}>
            <div style={{ fontFamily: F.body, fontSize: 10, fontWeight: 700, color: T.gold, letterSpacing: "0.18em", textTransform: "uppercase", marginBottom: 14 }}>
              Contact
            </div>
            <div style={{ fontFamily: F.body, fontSize: 13, color: "rgba(255,255,255,0.55)", lineHeight: 1.9 }}>
              <a href="tel:9256056218" style={{ color: "inherit", textDecoration: "none" }}>
                (925) 605-6218
              </a>
              <br />
              Fax: (209) 647-2163
              <br />
              <a href="mailto:admin@athomecomfortliving.com" style={{ color: "inherit", textDecoration: "none" }}>
                admin@athomecomfortliving.com
              </a>
              <br />
              <address style={{ fontStyle: "normal" }}>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }}>
                  {ADDRESS.street}
                  <br />
                  {ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}
                </a>
              </address>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 20, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <p style={{ fontFamily: F.body, fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>
            &copy; 2026 At Home Comfort Assisted Living. All rights reserved.
          </p>
          <p style={{ fontFamily: F.body, fontSize: 11, color: "rgba(255,255,255,0.2)", margin: 0 }}>
            Licensed Assisted Living · Manteca, CA · San Joaquin County
          </p>
        </div>
        <section aria-labelledby="footer-privacy-heading" style={{ borderTop: "1px solid rgba(255,255,255,0.12)", marginTop: 24, paddingTop: 24 }}>
          <h2 id="footer-privacy-heading" style={{ fontFamily: F.body, fontSize: 12, fontWeight: 600, color: T.gold, letterSpacing: "0.08em", marginBottom: 10 }}>
            Privacy &amp; Text Messaging
          </h2>
          <p style={{ fontFamily: F.body, fontSize: 12, color: "rgba(255,255,255,0.65)", lineHeight: 1.8, margin: 0 }}>
            At Home Comfort Assisted Living values your privacy. We use your phone number only to communicate regarding inquiries, appointments, services, and care-related updates. We do not sell or share your personal information or SMS consent with third parties for marketing purposes. Text messaging is optional. By checking the SMS consent box on our inquiry form, you agree to receive text messages from us. Message frequency varies, and message and data rates may apply. You may reply STOP at any time to unsubscribe or HELP for assistance. For questions, contact us at{" "}
            <a href="tel:925-605-6218" style={{ color: T.gold, textDecoration: "underline", textUnderlineOffset: 3, whiteSpace: "nowrap" }}>925-605-6218</a>.
          </p>
          <Link href="/privacy-policy/" target="_blank" rel="noopener noreferrer" aria-label="Privacy Policy (opens in a new tab)" style={{ display: "inline-block", marginTop: 12, fontFamily: F.body, fontSize: 13, color: T.gold, textDecoration: "underline", textUnderlineOffset: 3 }}>Privacy Policy</Link>
        </section>
      </div>
    </footer>
  );
}
