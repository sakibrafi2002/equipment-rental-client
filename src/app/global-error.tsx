"use client";

import "./globals.css";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-[#fafaf9] p-6 text-[#111827]">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-bold">Something went wrong</h1>
          <p className="mt-3 text-gray-600">
            The site ran into a serious problem. Please try again.
          </p>
          <button
            onClick={reset}
            className="mt-6 rounded-md bg-[#f59e0b] px-6 py-2 font-semibold text-[#111827]"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}