
export const metadata = {
  title: "Privacy Policy | BOB Store",
  description: "Privacy policy for BOB Store subscription renewal reminders.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-400 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-[800px] bg-white dark:bg-gray-950 shadow-lg rounded-2xl px-8 py-10 text-gray-800 dark:text-gray-200">

        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-3 tracking-tight">
          Privacy Policy
        </h1>

        <p className="text-sm text-gray-500 mb-8">
          Last updated: 29 December 2026
        </p>

        <div className="space-y-7 text-sm leading-7">

          <section>
            <h2 className="text-lg font-semibold mb-2">
              1. Introduction
            </h2>
            <p>
              This Privacy Policy explains how BOB Store handles
              customer information when providing subscription
              renewal reminder services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              2. Information We Collect
            </h2>
            <p>
              We may collect customer names, WhatsApp phone numbers,
              account email addresses, subscription renewal dates,
              renewal responses, and payment records.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              3. How We Use Information
            </h2>
            <ul className="list-disc pl-6">
              <li>Send subscription renewal reminders.</li>
              <li>Receive renewal and non-renewal responses.</li>
              <li>Send payment instructions when requested.</li>
              <li>Maintain subscription and payment records.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              4. Information Sharing
            </h2>
            <p>
              We do not sell or rent customer personal information.
              Information may be processed by service providers
              necessary to operate the service, including Meta,
              Google, and Cloudflare.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              5. Data Security
            </h2>
            <p>
              We take reasonable steps to protect customer
              information against unauthorized access, disclosure,
              or misuse.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              6. Data Retention
            </h2>
            <p>
              Customer information is retained only as long as
              reasonably necessary to operate the service and
              maintain relevant records.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              7. Contact
            </h2>
            <p>
              For privacy-related questions or requests, contact:
            </p>
            <p className="font-semibold">
              ronaklala2010@gmail.com
            </p>
          </section>

        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-5 text-xs text-gray-500">
          © 2026 BOB Store. All rights reserved.
        </div>

      </div>
    </div>
  );
}
