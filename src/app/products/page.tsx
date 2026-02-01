
"use client";
import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function ProductsPage() {
  const products = [
    { id:1, name:"Sneakers", price:"$79", img:"s.jpg" },
    { id:2, name:"Headphones", price:"$129", img:"hd.jpg" },
    { id:3, name:"Watch", price:"$199", img:"w.jpg" },
    { id:4, name:"Backpack", price:"$59", img:"b.jpg" }
  ];

  return (
    <div className="relative w-full min-h-screen text-white">
      <NeuralBackground />
      <div className="relative z-10 max-w-6xl mx-auto py-20 px-4">
        <h1 className="text-4xl font-bold mb-10 text-center">Our Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map(p=>(
            <div key={p.id} className="bg-blue-950 backdrop-blur-md p-4 rounded-lg flex flex-col items-center">
              <img src={p.img} alt={p.name} className="w-full h-48 object-cover rounded-md mb-4"/>
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-indigo-300 mb-4">{p.price}</p>
              <button className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-md font-semibold transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}