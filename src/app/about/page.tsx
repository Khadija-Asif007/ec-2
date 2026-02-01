
"use client";
import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function AboutPage() {
  return (
    <section className="relative z-10 py-24 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <NeuralBackground />
    
        {/* Text Side */}
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About us
          </h2>
    
          <p className="text-lg text-gray-200 max-w-md mx-auto md:mx-0">
             MyStore is your trusted e-commerce platform for high-quality products.
          Fast delivery, great products, and amazing service.
          </p>
        </div>
    
        {/* Image Side */}
        <div className="flex justify-center ">
          <img
            src="home.jpg"
            alt="Shopping Illustration"
            className="w-full max-w-sm rounded-2xl shadow-lg"
          />
        </div>
    
      </div>
    </section>
  )
}