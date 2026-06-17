"use client";

import { useState } from "react";


export default function AddProductModal({ onClose }: { onClose: () => void }) {
        const [form, setForm] = useState({
        name: "",
        price: "",
        stock: "",
        image: "",
        });
    
    const handleSave = async () => {
  await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      image: form.image,
      category_id: 1, // temporary (we improve later)
      sku: "SKU-" + Date.now(),
    }),
  });

  onClose();
  window.location.reload(); // simple refresh for now
};
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-[400px]">
        <h2 className="text-xl font-bold mb-4">Add Product</h2>

        <div className="space-y-3">
          <input
                className="w-full border p-2"
                placeholder="Product Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

            <input
            className="w-full border p-2"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            />

            <input
            className="w-full border p-2"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            />

            <input
            className="w-full border p-2"
            placeholder="Image Path"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            />
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-3 py-1 border rounded"
          >
            Cancel
          </button>

          <button
  onClick={handleSave}
  className="px-3 py-1 bg-blue-600 text-white rounded"
>
  Save
</button>
        </div>
      </div>
    </div>

    

    
  );

  
}