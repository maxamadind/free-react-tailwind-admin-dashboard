import React from "react";
import { Outlet } from "react-router";

const links = [
  ["Start", "/#portal"],
  ["Portal sample", "/#inbox"],
  ["Features", "/#bookings"],
  ["Voices", "/#voices"],
  ["XL", "/#xl"],
  ["Pricing", "/#pricing"],
];

export default function AppLayout({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <a href="/#portal" className="flex items-center gap-2">
            <img src="/images/logo/logo-icon.svg" alt="" className="h-9 w-9" />
            <span className="text-lg font-bold">Call In Cue</span>
          </a>
          <nav className="order-3 flex w-full flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-gray-600 sm:order-2 sm:w-auto sm:flex-1 sm:justify-center">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="hover:text-blue-700">
                {label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+13438007674"
            className="order-2 ml-auto rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white sm:order-3 sm:ml-0"
          >
            Call Mya
          </a>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-4 md:py-6">
        {children ?? <Outlet />}
      </main>
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-3 px-4 py-5">
          <div className="min-w-56 flex-1">
            <p className="font-bold">Next step: call Mya, then choose your plan.</p>
            <p className="text-sm text-gray-600">
              Questions? hello@canbuildpro.com
            </p>
          </div>
          <a
            href="tel:+13438007674"
            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white"
          >
            Call 343-800-7674
          </a>
          <a href="/#pricing" className="font-semibold text-blue-700">
            See pricing
          </a>
        </div>
      </footer>
    </div>
  );
}
