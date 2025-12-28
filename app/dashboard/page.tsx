export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1
          className="text-4xl font-bold text-secondary mb-4"
          style={{ fontFamily: "var(--font-safiro)" }}
        >
          Welcome to Bflexi!
        </h1>
        <p className="text-gray-600 mb-8">
          Your account has been successfully created and secured with 2FA.
        </p>
        <div className="bg-white rounded-lg p-8 shadow-lg max-w-md mx-auto">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Setup Complete!
          </h2>
          <p className="text-gray-600">
            Your account is now secure with two-factor authentication enabled.
          </p>
        </div>
      </div>
    </div>
  );
}
