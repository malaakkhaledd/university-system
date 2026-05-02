"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-6 py-4 flex gap-6">
      <Link href="/dashboard">Dashboard</Link>
      <Link href="/facilities">Facilities</Link>
      <Link href="/curriculum">Curriculum</Link>
      <Link href="/community">Community</Link>
      <Link href="/staff">Staff</Link>
      <Link href="/login">Logout/Login</Link>
    </nav>
  );
}