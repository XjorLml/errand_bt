"use client"; 

import Link from "next/link";


export default function WelcomePage() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to Budget Tracker!</h1>
      <p className="text-lg mb-6 text-gray-700">
        Track your expenses, budgets, and transactions all in one place.
      </p>
      <Link href="/dashboard">
        <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          Go to Dashboard
        </button>
      </Link>
    </div>
  );
}
