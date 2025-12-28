/* eslint-disable @next/next/no-img-element */
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Footer() {
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  return (
    <footer className="w-full bg-secondary text-white">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/adminLogo.svg"
              alt="Bflexi Logo"
              width={40}
              height={40}
              className="w-auto h-[30px]"
            />
          </Link>

          {/* Navigation Links */}
          <nav className="flex items-center gap-[80px]">
            <Link
              href="/"
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/marketplace"
              className="text-white hover:text-primary transition-colors font-medium"
            >
              Marketplace
            </Link>
            <Link
              href="/about"
              className="text-white hover:text-primary transition-colors font-medium"
            >
              About us
            </Link>
          </nav>

          {/* Social Media Icons */}
          <div className="flex items-center gap-4">
            {/* Facebook */}
            <a
              href="#"
              className="group  flex items-center justify-center transition-colors"
              aria-label="Facebook"
            >
              <img src="/fb.svg" alt="" />
            </a>

            {/* Instagram */}
            <a
              href="#"
              className="group  flex items-center justify-center transition-colors"
              aria-label="Instagram"
            >
              <img src="/insta.svg" alt="" />
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              className="group  flex items-center justify-center transition-colors"
              aria-label="LinkedIn"
            >
             <img src="/linked.svg" alt="" />
            </a>
          </div>
        </div>
      </div>

      {/* Separator */}
      <div className="mx-auto max-w-7xl"> 
          <div className="h-px w-full bg-white"></div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => {
                // Language selector logic
              }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors font-medium"
            >
              <span>{selectedLanguage}</span>
            </button>
          </div>

          {/* Copyright */}
          <p className="text-white text-sm">
            Designed By Olamide Afolabi © 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
