export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] p-6 bg-white dark:bg-gray-900 transition">
      <div className="max-w-xl text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-blue-400 mb-4">
          Welcome to Budget Tracker
        </h1>
        <p className="mt-2 text-lg text-gray-700 dark:text-gray-300 mb-6">
          Track your expenses, manage your budget, and stay on top of your finances with ease.
        </p>
        <a
          href="/dashboard"
          className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition font-semibold"
        >
          Go to Dashboard
        </a>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3 w-full max-w-3xl">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow text-center">
          <h2 className="text-xl font-bold text-blue-500 dark:text-blue-300 mb-2">Expense Tracking</h2>
          <p className="text-gray-600 dark:text-gray-400">Easily log and categorize your daily expenses.</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow text-center">
          <h2 className="text-xl font-bold text-blue-500 dark:text-blue-300 mb-2">Budget Management</h2>
          <p className="text-gray-600 dark:text-gray-400">Set monthly budgets and monitor your spending habits.</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 shadow text-center">
          <h2 className="text-xl font-bold text-blue-500 dark:text-blue-300 mb-2">Financial Insights</h2>
          <p className="text-gray-600 dark:text-gray-400">Get reports and insights to improve your financial health.</p>
        </div>
      </div>
    </section>
  );
}
