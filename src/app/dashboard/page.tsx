import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

export default function Dashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">Dashboard</h1>
        
        <SignedOut>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-2xl font-semibold mb-4">Welcome to the Dashboard</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Please sign in or create an account to access your dashboard.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <SignInButton mode="modal">
                <button className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Sign In
                </button>
              </SignInButton>
              
              <SignUpButton mode="modal">
                <button className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </div>
        </SignedOut>

        <SignedIn>
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold">Welcome to your Dashboard!</h2>
                <UserButton />
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                You are successfully authenticated. This is your personal dashboard area.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Profile</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your account settings and personal information.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Analytics</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  View your activity and performance metrics.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Settings</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Configure your preferences and application settings.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Notifications</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Manage your notification preferences and alerts.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Reports</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Generate and download various reports.
                </p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold mb-3">Help & Support</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Get help and contact our support team.
                </p>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
                Authentication Status
              </h3>
              <p className="text-blue-600 dark:text-blue-300">
                ✅ You are successfully authenticated with Clerk. Your session is secure and active.
              </p>
            </div>
          </div>
        </SignedIn>
      </div>
    </div>
  );
}