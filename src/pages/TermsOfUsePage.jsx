import '../styles/terms-of-use.css'
import orangeVector from '../../Assets/orange Vector.svg'

const sections = [
  {
    title: 'About Us',
    paragraphs: [
      <>The domain name <strong>https://Vitamin-d.in/</strong> (hereinafter referred to as “Website”) is owned and managed by <strong>Vitamin-D Creative Studio Private Limited</strong>, a private limited company incorporated in India under the Companies Act, 2013, with its registered office at E1-403, Hari Ganga Society, Opp. Phule Nagar RTO, Yerwada, Pune 411006 (hereinafter referred to as “Company”).</>,
      'The Company is a strategic design agency studio based in Pune, India. Its main services include UX & UI, storytelling for brands, communication design and strategy, immersive experiences, and game design.',
    ],
  },
  {
    title: 'Terms of Use',
    paragraphs: [
      'ACCESSING, BROWSING OR OTHERWISE USING THE WEBSITE INDICATES YOUR ACCEPTANCE TO ALL THE TERMS AND CONDITIONS HEREIN. PLEASE READ THESE TERMS OF USE CAREFULLY BEFORE PROCEEDING. IF YOU DO NOT AGREE WITH THE SAME, PLEASE DO NOT USE THIS WEBSITE.',
      'For the purpose of these Terms of Use, “You” or “User” means any natural or legal person who visits the Website, whether to browse or engage with our products and services. The terms “We”, “Us”, and “Our” mean the Company.',
      'Your use of the Website, services, and tools is governed by these Terms of Use and applicable policies incorporated by reference. We reserve the right to update, change, or replace any part of these Terms by posting changes on this page. Please review this page periodically.',
    ],
  },
  {
    title: 'Eligibility to Use',
    paragraphs: [
      'ACCESSING, BROWSING OR OTHERWISE USING THE WEBSITE INDICATES YOUR ACCEPTANCE TO ALL THE TERMS AND CONDITIONS HEREIN. PLEASE READ THESE TERMS OF USE CAREFULLY BEFORE PROCEEDING. IF YOU DO NOT AGREE WITH THE SAME, PLEASE DO NOT USE THIS WEBSITE.',
      <>Please review our Privacy Policy, which also governs your visit to this Site. Personal information or data provided while using <strong>https://Vitamin-d.in/</strong> will be treated as strictly confidential and in accordance with the Privacy Policy and applicable laws and regulations. If you object to your information being transferred or used, please do not use the Website.</>,
    ],
  },
  { title: 'Charges for using the Website', paragraphs: ['The Company does not charge any fee for browsing the Website. The Company may change its fee policy from time to time and may introduce or amend fees for services at its sole discretion. Any changes will be posted on the Website and become effective immediately after posting. Unless otherwise stated, all fees are quoted in Indian Rupees.'] },
  { title: 'Rights of use', paragraphs: ['The Website and its contents are made available for your personal, lawful use. You may not copy, distribute, modify, reverse engineer, or exploit any part of the Website or its services except as expressly permitted by the Company.'] },
  { title: 'Your Conduct', paragraphs: ['You agree not to use the Website for fraudulent purposes, in connection with a criminal offence, or for any unlawful activity. You may not make unauthorised commercial use of the Website or service, resell the service, or assign your rights or obligations under these Terms.', 'You must not take any action that causes, or may be likely to cause, damage or impairment to the Website, harms the Company or any other person or entity, or interrupts free access to it in any way.'] },
  { title: 'Policies', paragraphs: ['Our Privacy Policy and other policies published on the Website form part of these Terms of Use. They explain how we handle information, security, and other matters related to the use of our services.'] },
  { title: 'Disclaimer of Warranties and Liabilities', paragraphs: ['The Website and its content are provided on an “as is” and “as available” basis. To the fullest extent permitted by law, the Company makes no warranties regarding the availability, accuracy, or suitability of the Website or its content.'] },
  { title: 'Indemnity and Release', paragraphs: ['You agree to indemnify and hold harmless the Company, its directors, employees, and partners from claims, losses, liabilities, and expenses arising from your use of the Website or breach of these Terms.'] },
  { title: 'Communications', paragraphs: [<>When you visit <strong>https://Vitamin-d.in/</strong> or communicate with us electronically, you consent to receive communications from us electronically.</>] },
  { title: 'Losses', paragraphs: ['The Company will not be responsible for losses that are not reasonably foreseeable, or that result from events beyond our reasonable control.'] },
  { title: 'Alteration of Service or Amendments to the Conditions', paragraphs: ['We reserve the right to make changes to our Website, policies, services, and these Terms of Use at any time.'] },
  { title: 'Events beyond our reasonable control', paragraphs: ['We will not be held responsible for any delay or failure to comply with our obligations if the delay or failure arises from any cause beyond our reasonable control. This condition does not affect your statutory rights.'] },
  { title: 'Waiver', paragraphs: ['If you breach these conditions and we take no action, we will still be entitled to use our rights and remedies in any other situation where you breach these conditions.'] },
  { title: 'Governing law and Jurisdiction', paragraphs: ['These conditions are governed by and construed in accordance with the laws of India. You agree, as we do, to submit to the exclusive jurisdiction of the courts at Pune.'] },
  { title: 'Severability & Waiver', paragraphs: ['If any provision of these Terms of Use is held to be invalid or unenforceable, that provision shall be struck and the remaining provisions shall be enforced.'] },
  { title: 'Contact Information', paragraphs: [<>This site is owned and operated by Vitamin-D Creative Studio Private Limited. For questions, issues, or complaints regarding our services, please contact <a href="mailto:info@vitamin-d.in">info@vitamin-d.in</a>.</>] },
]

export function TermsOfUsePage() {
  return (
    <div className="terms-page">
      <section className="terms-hero" aria-labelledby="terms-title">
        <p>policies</p>
        <h1 id="terms-title">terms of use</h1>
        <div className="terms-hero__intro">These Terms of Use (“Terms of Use”) have been drafted in accordance with Rule 3 (1) of the Information Technology (Intermediaries Guidelines) Rules, 2011, which requires publishing rules, regulations, privacy policy, and Terms of Use for access or usage of <strong>https://Vitamin-d.in/</strong>.</div>
        <img src={orangeVector} alt="" aria-hidden="true" />
      </section>
      <section className="terms-content" aria-label="Terms of use details">
        {sections.map((section) => <article key={section.title}><h2>{section.title}</h2><div>{section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></article>)}
      </section>
    </div>
  )
}
