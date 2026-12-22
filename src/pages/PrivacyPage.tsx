import { BUSINESS } from '../data/business';

export function PrivacyPage() {
  return (
    <>
      <section className="container page-intro">
        <p className="eyebrow">PRIVACY</p>
        <h1>Privacy policy</h1>
        <p className="lead">What this website collects, why, and how to contact us about it. Last updated 22 December 2026.</p>
      </section>
      <section className="container legal-copy">
        <h2>Who we are</h2>
        <p>
          This website is run by {BUSINESS.legalName} (“{BUSINESS.brand}”), Noida, India. This policy covers {BUSINESS.siteUrl.replace('https://', '')} only. Our CRM product at thesynchronic.tech is a separate website.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li><strong>Inquiry form:</strong> your name, email, the service you choose, your project description and, if you add them, your phone number and budget.</li>
          <li><strong>Email and WhatsApp:</strong> your contact details and whatever you send us.</li>
          <li><strong>Website usage:</strong> pages visited, approximate location, device and browser information, and whether an inquiry was sent or the WhatsApp button was used.</li>
        </ul>
        <h2>Why we use it</h2>
        <p>We use inquiry details to reply to you, prepare estimates and discuss your project. We use website usage information to understand which pages and channels are useful.</p>
        <h2>Services that process this information</h2>
        <ul>
          <li><strong>Web3Forms</strong> delivers the inquiry form to our email inbox.</li>
          <li><strong>Google Analytics</strong> measures website usage and uses cookies. We do not send it your name, contact details or message.</li>
          <li><strong>Vercel</strong> provides website analytics.</li>
          <li><strong>Google Fonts</strong> supplies the fonts, so your browser connects to Google when a page loads.</li>
          <li><strong>WhatsApp</strong> handles messages if you choose to chat with us there.</li>
        </ul>
        <p>These services may process information outside India under their own privacy policies. We do not sell your personal details.</p>
        <h2>Your choices</h2>
        <p>You can block or delete cookies in your browser settings. You can ask us to show, correct or delete the personal details you sent us, or withdraw your consent to our using them.</p>
        <h2>How long we keep it</h2>
        <p>We keep inquiry details for as long as needed to respond, carry out any resulting work and meet legal requirements.</p>
        <h2>Contact</h2>
        <p>
          For privacy questions, requests or complaints, email <a className="inline-link" href={`mailto:${BUSINESS.infoEmail}`}>{BUSINESS.infoEmail}</a>.
        </p>
      </section>
    </>
  );
}
