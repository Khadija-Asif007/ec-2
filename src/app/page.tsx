"use client";
import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function HomePage() {
  return (
    <section className="relative z-10 py-24 px-6">
      <NeuralBackground />

      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold">
          Smart Shopping, Simplified
        </h2>

        {/* Paragraph */}
        <p className="text-lg text-gray-200 max-w-2xl">
          Discover premium products with smooth experience, fast checkout,
          and modern design — all in one place.
        </p>

        {/* Image */}
        <img
          src="h.jpg"
          alt="Shopping Illustration"
          className="w-2xs"
        />

      </div>
    </section>
  );
}
