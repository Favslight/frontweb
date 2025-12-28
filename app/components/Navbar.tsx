"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("Home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="relative w-full bg-white border-b border-gray-100 px-4 sm:px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/adminLogo.svg"
            alt="Bflexi Logo"
            width={40}
            height={40}
            className="w-auto h-[30px]"
          />
        </Link>

        {/* Navigation Links - Desktop */}
        <div className="hidden lg:flex items-center gap-8 shrink-0">
          <Link
            href="/"
            onClick={() => setActiveLink("Home")}
            className={`font-medium transition-colors ${
              activeLink === "Home"
                ? "text-secondary font-semibold"
                : "text-gray-600 hover:text-secondary"
            }`}
          >
            Home
          </Link>
          <Link
            href="/marketplace"
            onClick={() => setActiveLink("Marketplace")}
            className={`font-medium transition-colors ${
              activeLink === "Marketplace"
                ? "text-secondary font-semibold"
                : "text-gray-600 hover:text-secondary"
            }`}
          >
            Marketplace
          </Link>
          <Link
            href="/about"
            onClick={() => setActiveLink("About Us")}
            className={`font-medium transition-colors ${
              activeLink === "About Us"
                ? "text-secondary font-semibold"
                : "text-gray-600 hover:text-secondary"
            }`}
          >
            About Us
          </Link>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md mx-6 relative">
          <div className="relative w-full">
            <Image
              src="/search.svg"
              alt="Search"
              width={20}
              height={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by customer name or ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>

        {/* Search Icon - Mobile */}
        <button
          onClick={() => setIsSearchOpen(!isSearchOpen)}
          className="md:hidden shrink-0 p-2 hover:bg-gray-50 rounded-lg transition-colors"
          aria-label="Search"
        >
          <Image
            src="/search.svg"
            alt="Search"
            width={20}
            height={20}
            className="w-5 h-5"
          />
        </button>

        {/* Shopping Cart */}
        <button className="relative shrink-0 p-2 hover:bg-gray-50 rounded-lg transition-colors">
          <Image
            src="/cart.svg"
            alt="Shopping Cart"
            width={24}
            height={24}
            className="w-6 h-6"
          />
        </button>

        {/* User Profile */}
        <div className="shrink-0">
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-gray-200 cursor-pointer hover:border-primary transition-colors">
            <Image
              src="/avatar.svg"
              alt="User Profile"
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Hamburger Menu - Mobile */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden shrink-0 p-2 hover:bg-gray-50 rounded-lg transition-colors ml-2"
          aria-label="Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="md:hidden mt-4 px-4">
          <div className="relative">
            <Image
              src="/search.svg"
              alt="Search"
              width={20}
              height={20}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search by customer name or ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-200 text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg z-50 w-full">
          <div className="px-4 py-4 space-y-4">
            <Link
              href="/"
              onClick={() => {
                setActiveLink("Home");
                closeMobileMenu();
              }}
              className={`block font-medium transition-colors py-2 ${
                activeLink === "Home"
                  ? "text-secondary font-semibold"
                  : "text-gray-600 hover:text-secondary"
              }`}
            >
              Home
            </Link>
            <Link
              href="/marketplace"
              onClick={() => {
                setActiveLink("Marketplace");
                closeMobileMenu();
              }}
              className={`block font-medium transition-colors py-2 ${
                activeLink === "Marketplace"
                  ? "text-secondary font-semibold"
                  : "text-gray-600 hover:text-secondary"
              }`}
            >
              Marketplace
            </Link>
            <Link
              href="/about"
              onClick={() => {
                setActiveLink("About Us");
                closeMobileMenu();
              }}
              className={`block font-medium transition-colors py-2 ${
                activeLink === "About Us"
                  ? "text-secondary font-semibold"
                  : "text-gray-600 hover:text-secondary"
              }`}
            >
              About Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
