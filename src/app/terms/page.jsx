
export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <article className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-6">
          Terms of Service
        </h1>

        <p className="mb-4">
          Last updated: December 29, 2026
        </p>

        <h2 className="text-xl font-semibold mb-2">
          1. Purpose
        </h2>
        <p className="mb-4">
          Netflix Gmail Reader is a personal utility that helps
          users retrieve and view Netflix-related emails from
          their Gmail accounts.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          2. Gmail Access
        </h2>
        <p className="mb-4">
          The application uses Google OAuth authentication and
          Gmail API read-only access to retrieve relevant emails.
          It does not send, modify, or delete Gmail messages.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          3. User Responsibility
        </h2>
        <p className="mb-4">
          Users are responsible for entering the correct email
          address and using the application lawfully.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          4. Availability
        </h2>
        <p className="mb-4">
          The application is provided as-is. Continuous
          availability and uninterrupted service are not guaranteed.
        </p>

        <h2 className="text-xl font-semibold mb-2">
          5. Contact
        </h2>
        <p>
          For questions about these terms, contact:
          ronaklala2010@gmail.com
        </p>
      </article>
    </main>
  );
}
