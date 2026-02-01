// src/components/ui/Navbar.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-20 bg-blue-950 backdrop-blur-md px-6 py-4 flex justify-between items-center text-white">
      <div className="text-xl font-bold">
        <Link href="/">MyStore</Link>
      </div>
      <ul className="flex gap-6">
        <li>
          <Link href="/" className="hover:text-indigo-400">Home</Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-indigo-400">About</Link>
        </li>
        <li>
          <Link href="/products" className="hover:text-indigo-400">Products</Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-indigo-400">Contact</Link>
        </li>
        <li>
          <Link href="/cart" className="flex items-center gap-1 hover:text-indigo-400">
            <ShoppingCart size={18} /> Cart
          </Link>
        </li>
      </ul>
    </nav>
  );
}