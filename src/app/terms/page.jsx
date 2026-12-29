export const metadata = {
  title: "Terms of Service | BOB Store",
  description: "Terms of service for BOB Store Netflix Gmail Reader.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-400 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-[800px] bg-white dark:bg-gray-950 shadow-lg rounded-2xl px-8 py-10 text-gray-800 dark:text-gray-200">

        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-3 tracking-tight">
          Terms of Service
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
              These Terms of Service govern the use of the BOB Store
              Netflix Gmail Reader, a tool designed to retrieve and
              display relevant Netflix-related emails from Gmail.
              By using this application, you agree to these terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              2. Purpose of the Application
            </h2>
            <p>
              The application allows users to enter an email address
              and retrieve relevant Netflix emails, including
              household update notifications and temporary access
              code emails, from the connected Gmail account.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              3. Google Account Access
            </h2>
            <p>
              The application uses Google OAuth authentication and
              the Gmail API to access email messages with read-only
              permission. It does not send, modify, or delete emails.
              Users must authorize access through Google's
              authentication process.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              4. Acceptable Use
            </h2>
            <ul className="list-disc pl-6">
              <li>Use the application only for lawful purposes.</li>
              <li>Enter email addresses you are authorized to access.</li>
              <li>Do not attempt to misuse or disrupt the application.</li>
              <li>Do not use the application to access another person's
                information without authorization.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              5. User Responsibility
            </h2>
            <p>
              Users are responsible for ensuring that they have
              appropriate authorization to access the Gmail account
              and email information used with this application.
              Users must keep their Google account credentials and
              authentication information secure.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              6. Service Availability
            </h2>
            <p>
              We make reasonable efforts to keep the application
              operational. However, uninterrupted availability is
              not guaranteed. Service may be affected by Google API
              restrictions, technical issues, maintenance, or
              third-party service availability.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              7. Third-Party Services
            </h2>
            <p>
              The application relies on third-party services,
              including Google Gmail API and Vercel hosting.
              Their respective terms and policies apply when
              using those services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              8. Limitation of Liability
            </h2>
            <p>
              The application is provided on an as-is basis.
              We are not responsible for temporary service
              interruptions, inaccurate email results, or issues
              caused by third-party services.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              9. Changes to These Terms
            </h2>
            <p>
              We may update these Terms of Service when necessary.
              Updated terms will be published on this page with
              a revised last-updated date.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-2">
              10. Contact
            </h2>
            <p>
              For questions regarding these Terms of Service,
              contact:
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