
"use client";
import React from "react";
import NeuralBackground from "@/components/ui/flow-field-background";

export default function CartPage() {
  const cartItems = [
    { id:1, name:"Sneakers", price:"$79", qty:1 },
    { id:2, name:"Watch", price:"$199", qty:2 }
  ];

  return (
    <div className="relative w-full min-h-screen text-white">
      <NeuralBackground />
      <div className="relative z-10 max-w-4xl mx-auto py-20 px-4">
        <h1 className="text-4xl font-bold mb-10 text-center">Your Cart</h1>
        <div className="flex flex-col gap-6">
          {cartItems.map(item=>(
            <div key={item.id} className="bg-blue-950 backdrop-blur-md p-4 rounded-lg flex justify-between items-center">
              <span>{item.name} x{item.qty}</span>
              <span>{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}