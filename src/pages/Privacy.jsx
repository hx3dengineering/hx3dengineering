import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import { COMPANY } from '../company'

const LAST_UPDATED = '16 December 2026'

const PURPOSES = [
  ['Replying to enquiries and preparing quotes', 'Legitimate interests: responding to businesses that contact us about our services'],
  ['Making, delivering and invoicing your order', 'Contract, where you are a sole trader or partnership. Otherwise, legitimate interests in supplying the business you work for'],
  ['Keeping job records so repeat parts match the originals', 'Legitimate interests'],
  ['Keeping accounting and tax records', 'Legal obligation'],
]

const RETENTION = [
  ['Enquiries that don’t lead to a quote', '12 months after our last contact with you'],
  ['Quote requests, drawings and CAD files for quotes you don’t go ahead with', '12 months after the date of the quote, then deleted'],
  ['Drawings, CAD files and job records for orders', 'While you keep ordering from us, so repeat parts match the originals. Deleted 3 years after your last order'],
  ['Orders, invoices and accounting records', '6 years from the end of the financial year they relate to, as HMRC requires'],
]

export default function Privacy() {
  return (
    <PageTransition>
      <section className="inner-hero">
        <div className="wrap">
          <div className="crumb"><Link to="/">Home</Link> / Privacy Notice</div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.1 }}>
            Privacy notice.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.25 }}>
            How {COMPANY.legalName} handles the information you send us through this website, by email and when you place an order. Last updated {LAST_UPDATED}.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <article className="legal-doc">
            <h2>Who we are</h2>
            <p>
              {COMPANY.legalName} (&ldquo;HX3D&rdquo;, &ldquo;we&rdquo;) trades as {COMPANY.brand}. We decide how your
              information is used, which makes us the controller under UK data protection law.
            </p>
            <ul>
              <li>Registered in {COMPANY.registeredIn}. Company number: {COMPANY.number}</li>
              <li>Registered office (correspondence only): {COMPANY.registeredOffice}</li>
              <li>Privacy questions: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></li>
            </ul>

            <h2>What we collect</h2>
            <ul>
              <li><strong>Contact form:</strong> your name, company, email address, subject and message.</li>
              <li><strong>Quote form:</strong> your name, company, email address, phone number if you give one, the service, quantity, lead time and material you need, your project description and any file links you include.</li>
              <li><strong>Email:</strong> your message and anything attached to it.</li>
              <li><strong>Orders:</strong> the contact, delivery and invoicing details we need to supply and bill you, and records of the parts we made.</li>
            </ul>

            <h2>Drawings, CAD files and project details</h2>
            <p>
              We treat the drawings, CAD files and project details you send us as commercially confidential. We use them
              only to prepare your quote and, if you go ahead, to make and inspect your parts. We don&rsquo;t share them with
              anyone outside the people and services listed under &ldquo;Who can see your information&rdquo;.
            </p>
            <p>
              If you share files by link (for example Dropbox, WeTransfer or Google Drive), the service you chose holds them
              under its own terms. Any copy we keep is deleted on the schedule below.
            </p>

            <h2>Why we use it</h2>
            <div className="legal-table">
              <table className="mat-table">
                <thead>
                  <tr><th>Purpose</th><th>Lawful basis</th></tr>
                </thead>
                <tbody>
                  {PURPOSES.map(([purpose, basis]) => (
                    <tr key={purpose}><td>{purpose}</td><td>{basis}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2>Who can see your information</h2>
            <ul>
              <li>The people at {COMPANY.legalName} who deal with your enquiry, quote or order.</li>
              <li><strong>Formspree</strong>, which receives our website form submissions and passes them to us.</li>
              <li>Our email and file storage providers, which hold our messages and files.</li>
              <li>Our accountant and HMRC, for invoices and accounting records.</li>
              <li>Couriers, who receive the delivery name, address and phone number for your order.</li>
              <li><strong>GitHub</strong>, which hosts this website and records visitors&rsquo; IP addresses in its server logs for security.</li>
              <li><strong>Google Fonts</strong>, which serves this website&rsquo;s typefaces and receives your IP address when a page loads.</li>
            </ul>
            <p>
              We don&rsquo;t sell your information. Formspree, GitHub and Google are based in the United States, so form
              submissions and website logs may be processed there. Where your information is processed outside the UK, we
              rely on the safeguards in those providers&rsquo; data processing terms.
            </p>

            <h2>How long we keep it</h2>
            <div className="legal-table">
              <table className="mat-table">
                <thead>
                  <tr><th>Information</th><th>How long we keep it</th></tr>
                </thead>
                <tbody>
                  {RETENTION.map(([info, period]) => (
                    <tr key={info}><td>{info}</td><td>{period}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              You can ask us to delete your drawings and CAD files sooner. We&rsquo;ll do so unless we still need them for an
              open order.
            </p>

            <h2>Cookies and tracking</h2>
            <p>
              This website doesn&rsquo;t set cookies, use analytics or track you across other sites, so there is no cookie
              banner. If that changes, we&rsquo;ll update this notice and ask for your consent before setting any cookie that
              isn&rsquo;t strictly necessary.
            </p>

            <h2>Your rights</h2>
            <p>You can ask us to:</p>
            <ul>
              <li>give you a copy of the information we hold about you</li>
              <li>correct anything that&rsquo;s wrong or incomplete</li>
              <li>delete your information</li>
              <li>restrict or object to how we use it</li>
              <li>send information you gave us to you or another organisation in a reusable format</li>
            </ul>
            <p>
              Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. We&rsquo;ll reply within one month.
            </p>

            <h2>Complaints</h2>
            <p>
              If you&rsquo;re unhappy with how we&rsquo;ve handled your information, please tell us first so we can put it right.
              You can also complain to the Information Commissioner&rsquo;s Office at{' '}
              <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">ico.org.uk/make-a-complaint</a>{' '}
              or on 0303 123 1113.
            </p>

            <h2>Changes to this notice</h2>
            <p>
              We&rsquo;ll update this notice when the way we handle information changes. The date at the top shows when it last
              changed.
            </p>
          </article>
        </div>
      </section>
    </PageTransition>
  )
}
