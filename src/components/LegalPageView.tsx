import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';

interface LegalPageViewProps {
  mode: 'privacy' | 'terms';
  onBackToDirectory: () => void;
}

export const LegalPageView: React.FC<LegalPageViewProps> = ({
  mode,
  onBackToDirectory,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [mode]);

  const isPrivacy = mode === 'privacy';

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Top Navigation & Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <button
          type="button"
          onClick={onBackToDirectory}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to KoldSpec Directory</span>
        </button>

        <div className="flex items-center gap-2 text-xs">
          <Link
            to="/privacy-policy"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              isPrivacy
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Privacy Policy
          </Link>
          <Link
            to="/terms-of-service"
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              !isPrivacy
                ? 'bg-slate-900 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Terms of Service
          </Link>
        </div>
      </div>

      {/* Header */}
      <header className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
          {isPrivacy ? (
            <ShieldCheck className="w-4 h-4" />
          ) : (
            <FileText className="w-4 h-4" />
          )}
          <span>KoldSpec Legal &amp; Compliance</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>
            Business Name: <strong className="text-slate-800">KoldSpec</strong> (KoldSpec.com)
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Email:{' '}
            <a
              href="mailto:info@koldspec.com"
              className="text-blue-600 hover:underline font-medium"
            >
              info@koldspec.com
            </a>
          </span>
          <span aria-hidden="true">·</span>
          <span>Last Updated: December 16, 2026</span>
        </div>
      </header>

      {/* CASL & Email Consent Highlight Box */}
      <div className="p-5 bg-blue-50/70 border border-blue-200 rounded-xl flex items-start gap-3 text-xs text-blue-950">
        <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1 leading-relaxed">
          <div className="font-bold text-slate-900">
            Canada&apos;s Anti-Spam Legislation (CASL) &amp; Email Consent Commitment
          </div>
          <p className="text-slate-700">
            KoldSpec complies with Canada&apos;s Anti-Spam Legislation (CASL). We will only send
            commercial emails with your consent, and every commercial communication clearly
            identifies KoldSpec, provides our contact information (info@koldspec.com), and
            includes an immediate, no-cost unsubscribe mechanism.
          </p>
        </div>
      </div>

      {/* Main Content */}
      {isPrivacy ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-8 text-sm text-slate-700 leading-relaxed shadow-2xs">
          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">1. Overview</h2>
            <p>
              This Privacy Policy explains how <strong>KoldSpec</strong> (&quot;we,&quot;
              &quot;us,&quot; or &quot;our&quot;), operator of <strong>KoldSpec.com</strong>,
              collects, uses, discloses, and safeguards information when you browse our commercial
              ice machine specification directory, read engineering guides, or submit an inquiry
              through our Contact Us / Quote Request forms. If you have any questions about this
              policy, contact us at{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">2. Information We Collect</h2>
            <p>We collect only the information reasonably necessary to operate KoldSpec.com and respond to your inquiries:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Inquiry &amp; Quote Form Details:</strong> When you submit our Contact Us or
                Get a Quote form (processed via Formspree), we collect the contact details and
                project information you voluntarily provide—such as your name, company name, email
                address, phone number, machine interest, and project notes.
              </li>
              <li>
                <strong>Local Browser Data:</strong> KoldSpec stores the equipment specification
                catalog and any CSV datasets you choose to import locally inside your own browser
                (using IndexedDB and LocalStorage) so filtering and comparison run quickly without
                uploading private files to our servers.
              </li>
              <li>
                <strong>Technical &amp; Usage Logs:</strong> Our hosting infrastructure may
                automatically record standard non-identifying connection logs (such as IP address,
                browser type, referring URL, and pages requested) for security, performance, and
                troubleshooting.
              </li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">
              3. Canada&apos;s Anti-Spam Legislation (CASL) &amp; Commercial Email Consent
            </h2>
            <p>
              <strong>KoldSpec complies with Canada&apos;s Anti-Spam Legislation (CASL).</strong>{' '}
              We will only send commercial emails with your consent (either express consent that you
              provide when requesting communications or implied consent where permitted under CASL,
              such as responding directly to an active business inquiry or quote request).
            </p>
            <p>
              Every commercial electronic message sent by KoldSpec clearly identifies{' '}
              <strong>KoldSpec</strong> as the sender, lists our valid contact details including{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              , and includes a clear, working unsubscribe mechanism. You may withdraw your consent
              at any time by clicking the unsubscribe link in any email or emailing{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              , and we will process opt-out requests promptly without cost or delay.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">4. How We Use Information</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To respond directly to commercial equipment quote requests, sizing audits, and technical questions you submit.</li>
              <li>To deliver requested commercial updates or product information strictly where you have provided consent in compliance with CASL.</li>
              <li>To maintain, secure, and improve the KoldSpec directory, specification search tools, and buying guides.</li>
              <li>To comply with applicable legal obligations and enforce our Terms of Service.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">5. Third-Party Service Providers</h2>
            <p>
              KoldSpec does not sell or rent your personal contact information to third-party data
              brokers. Information submitted through our Contact Us / Quote forms is transmitted via
              Formspree solely so our team can respond to your inquiry, and static site delivery is
              hosted on Cloudflare Pages. Where a quote request requires factory pricing or freight
              routing, details may be shared with authorized commercial equipment distribution
              partners strictly to fulfill your request.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">6. Data Retention, Access &amp; Deletion</h2>
            <p>
              We retain inquiry correspondence only as long as necessary to support your request,
              maintain business records, and satisfy legal or tax requirements. You may request
              access to, correction of, or deletion of your personal contact details—or withdraw
              email consent—at any time by contacting us at{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">7. Contact Information</h2>
            <p>
              For privacy questions, CASL consent inquiries, or data deletion requests, please reach
              out to:
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-900">KoldSpec</div>
              <div>Website: https://koldspec.com</div>
              <div>
                Email:{' '}
                <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-semibold">
                  info@koldspec.com
                </a>
              </div>
            </div>
          </section>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-8 text-sm text-slate-700 leading-relaxed shadow-2xs">
          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing or using <strong>KoldSpec.com</strong>, operated by{' '}
              <strong>KoldSpec</strong> (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), you
              agree to be bound by these Terms of Service and our{' '}
              <Link to="/privacy-policy" className="text-blue-600 hover:underline font-medium">
                Privacy Policy
              </Link>
              . If you do not agree to these terms, please discontinue use of this website. For
              inquiries regarding these terms, contact{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              .
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">2. Directory Purpose &amp; Specification Disclaimer</h2>
            <p>
              KoldSpec provides a B2B commercial ice machine reference directory, ENERGY STAR® /
              AHRI 810 &amp; 820 performance comparisons, utility cost estimators, and technical
              guides for informational and procurement-planning purposes.
            </p>
            <p>
              While we strive for accuracy across all listed equipment specifications, manufacturers
              periodically revise dimensions, electrical requirements, refrigerants, and AHRI
              ratings. Before purchasing, installing, or roughing in plumbing or electrical lines,
              you are responsible for verifying the official manufacturer specification sheet and
              local building/health code requirements with a licensed contractor or dealer.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">
              3. Commercial Communications &amp; CASL Compliance
            </h2>
            <p>
              <strong>KoldSpec complies with Canada&apos;s Anti-Spam Legislation (CASL).</strong>{' '}
              By providing your contact information through KoldSpec.com, you acknowledge that{' '}
              <strong>KoldSpec will only send commercial emails with your consent</strong>. Any
              promotional or follow-up commercial electronic messages will be sent strictly with
              your express or CASL-permitted implied consent, will identify KoldSpec and{' '}
              <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-medium">
                info@koldspec.com
              </a>
              , and will provide a clear opt-out/unsubscribe link.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Use automated scraping tools to overload or disrupt KoldSpec.com infrastructure.</li>
              <li>Submit false, fraudulent, or spam inquiries through our quote request forms.</li>
              <li>Misrepresent your affiliation with KoldSpec or third-party manufacturers listed in the directory.</li>
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">5. Intellectual Property &amp; Trademarks</h2>
            <p>
              Original editorial guides, interface design, cost calculators, and compiled site
              content are the property of KoldSpec. Manufacturer names, product series, and trademarks
              (including Hoshizaki, Manitowoc, Scotsman, Ice-O-Matic, Follett, and ENERGY STAR®)
              belong to their respective owners and are used purely for factual specification
              identification.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">6. Limitation of Liability</h2>
            <p>
              KoldSpec.com and all content, estimates, and calculators are provided on an &quot;as
              is&quot; and &quot;as available&quot; basis without warranties of any kind. To the
              fullest extent permitted by law, KoldSpec shall not be liable for any indirect,
              incidental, special, or consequential damages arising from your reliance on website
              data, cost estimates, or third-party equipment purchases.
            </p>
          </section>

          <section className="space-y-2.5">
            <h2 className="text-lg font-bold text-slate-900">7. Changes &amp; Contact Information</h2>
            <p>
              KoldSpec may update these Terms of Service from time to time by posting a revised
              version on this page with an updated effective date. Questions about these terms may
              be sent directly to:
            </p>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-900">KoldSpec</div>
              <div>Website: https://koldspec.com</div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <a href="mailto:info@koldspec.com" className="text-blue-600 hover:underline font-semibold">
                  info@koldspec.com
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
