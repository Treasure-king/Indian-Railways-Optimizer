'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/simulation', label: 'Simulation' },
  { href: '/train-analytics', label: 'Train Analytics' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => setMobileMenuOpen((prev) => !prev);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container max-w-7xl mx-auto px-6 py-4 flex items-center justify-between rounded-full shadow-2xl bg-gradient-to-b from-white to-white/80 ">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-wide text-[#223D77] transition"
        >
          🚆 IR Optimizer
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 relative">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;

            return (
              <li key={href} className="relative">
                <Link
                  href={href}
                  className={`text-[#223D77] font-medium px-2 py-1 transition-colors duration-200 ${
                    isActive ? 'text-indigo-400' : 'hover:text-orange-400'
                  }`}
                >
                  {label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-400 via-sky-400 to-cyan-400 rounded-full"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                        duration: 8,
                      }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={toggleMenu}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden text-black focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded"
        >
          {!mobileMenuOpen && <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sliding Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-56 bg-[#223D77] bg-opacity-95 backdrop-blur-md shadow-xl transform transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden flex flex-col z-50`}
      >
        {/* Close Icon inside sliding menu */}
        <button
          onClick={toggleMenu}
          aria-label="Close menu"
          className="absolute top-4 right-4 text-black text-3xl hover:text-indigo-400 transition focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded"
        >
          <FiX />
        </button>

        <ul className="flex flex-col px-6 pt-16 space-y-8">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-white text-lg font-semibold hover:text-orange-400 transition ${
                    isActive ? 'text-indigo-400 underline underline-offset-4' : ''
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Overlay behind the mobile menu */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-40 cursor-pointer"
          aria-hidden="true"
        />
      )}
    </nav>
  );
}
