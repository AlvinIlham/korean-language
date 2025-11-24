"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  MessageSquare,
  Mic,
  FileText,
  GraduationCap,
  Award,
  Menu,
  X,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dictionary", label: "Dictionary", icon: BookOpen },
    { href: "/ai-tutor", label: "AI Tutor", icon: MessageSquare },
    { href: "/speaking", label: "Speaking", icon: Mic },
    { href: "/phrasebook", label: "Phrasebook", icon: FileText },
    { href: "/grammar", label: "Grammar", icon: GraduationCap },
    { href: "/progress", label: "Progress", icon: Award },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-[#C60C30]">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo with Korean Style */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold bg-gradient-to-r from-[#C60C30] to-[#003478] bg-clip-text text-transparent">
              한국어
            </span>
            <span className="text-xl font-semibold text-gray-700">
              Learning
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition ${
                    isActive
                      ? "bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white"
                      : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-pink-50"
                  }`}>
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/auth/login"
              className="text-[#003478] hover:text-[#C60C30] font-medium transition">
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white px-4 py-2 rounded-lg hover:shadow-lg transition transform hover:-translate-y-0.5">
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#003478]">
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-lg transition ${
                      isActive
                        ? "bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white"
                        : "text-gray-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-pink-50"
                    }`}>
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
              <div className="border-t pt-4 mt-4 space-y-2">
                <Link
                  href="/auth/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center py-3 rounded-lg border-2 border-[#003478] text-[#003478] font-medium hover:bg-[#003478] hover:text-white transition">
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center py-3 rounded-lg bg-gradient-to-r from-[#C60C30] to-[#FF6B9D] text-white font-medium hover:shadow-lg transition">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
