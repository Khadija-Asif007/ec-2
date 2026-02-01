
"use client";
import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function ContactPage() {
  return (
    <div className="relative w-full min-h-screen text-white">
      <NeuralBackground />
      <div className="relative z-10 max-w-3xl mx-auto py-20 px-4 text-center">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Name" className="p-3 rounded-md bg-blue-950 placeholder-gray-300 text-white" />
          <input type="email" placeholder="Email" className="p-3 rounded-md bg-blue-950 placeholder-gray-300 text-white" />
          <textarea placeholder="Message" rows={5} className="p-3 rounded-md bg-blue-950 placeholder-gray-300 text-white"></textarea>
          <button type="submit" className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-md font-semibold transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}