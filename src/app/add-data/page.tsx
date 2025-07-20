"use client";

import { useState } from "react";

export default function AddDataPage() {
  const [activeModal, setActiveModal] = useState<null | string>(null);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: any, type: string) => {
    e.preventDefault();
    const form = new FormData(e.target);

    try {
      const payload = Object.fromEntries(form.entries());
      await fetch(`/api/add-${type}`, {
        method: "POST",
        body: JSON.stringify(payload),
        headers: { "Content-Type": "application/json" },
      });
      setMessage({ type: "success", text: `Successfully added ${type}.` });
    } catch (err) {
      setMessage({ type: "error", text: `Failed to add ${type}.` });
    } finally {
      setActiveModal(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-16 space-y-14">
      <div className="flex justify-between items-center">
        <h1 className="text-6xl font-extrabold tracking-tight text-gray-900">
          Data Management
        </h1>
        <a
          href="/"
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-lg shadow-md"
        >
          ← Back to Dashboard
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        {[
          "city",
          "customer",
          "employee",
          "category",
          "supplier",
          "product",
          "order",
          "payment",
        ].map((key) => (
          <button
            key={key}
            onClick={() => setActiveModal(key)}
            className="p-8 bg-white rounded-xl border shadow-md hover:shadow-lg transition hover:-translate-y-1 text-xl font-medium tracking-wide"
          >
            Add {key.charAt(0).toUpperCase() + key.slice(1)}
          </button>
        ))}
      </div>

      {activeModal && (
        <Modal
          type={activeModal}
          onClose={() => setActiveModal(null)}
          onSubmit={handleSubmit}
        />
      )}

      {message && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-10 shadow-lg space-y-4 text-center animate-fade-in">
            <h2
              className={`text-3xl font-semibold ${
                message.type === "success" ? "text-green-600" : "text-red-500"
              }`}
            >
              {message.type === "success" ? "✔️ Success" : "❌ Error"}
            </h2>
            <p className="text-lg">{message.text}</p>
            <button
              onClick={() => setMessage(null)}
              className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Modal({ type, onClose, onSubmit }: any) {
  const forms: Record<string, React.ReactNode> = {
    city: (
      <>
        <Input name="cityName" placeholder="City Name" />
        <Input name="zipCode" placeholder="ZIP Code" />
      </>
    ),
    customer: (
      <>
        <Input name="customerName" placeholder="Customer Name" />
        <Input name="customerPhone" placeholder="Phone" />
      </>
    ),
    employee: (
      <>
        <Input name="employeeName" placeholder="Employee Name" />
        <Input name="employeePosition" placeholder="Position" />
      </>
    ),
    category: <Input name="categoryName" placeholder="Category Name" />,
    supplier: (
      <>
        <Input name="supplierName" placeholder="Supplier Name" />
        <Input name="supplierContact" placeholder="Contact Email" />
      </>
    ),
    product: (
      <>
        <Input name="productName" placeholder="Product Name" />
        <Input name="productPrice" placeholder="Price" type="number" />
      </>
    ),
    order: (
      <>
        <Input name="orderDate" type="date" />
        <Input name="quantity" placeholder="Quantity" type="number" />
        <Input name="subtotal" placeholder="Subtotal" type="number" />
      </>
    ),
    payment: (
      <>
        <Input name="paymentDate" type="date" />
        <Input name="paymentAmount" placeholder="Amount" type="number" />
        <Input name="paymentMethod" placeholder="Method (Cash, Card...)" />
        <Input name="paymentStatus" placeholder="Status (Completed...)" />
      </>
    ),
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <form
        onSubmit={(e) => onSubmit(e, type)}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-lg space-y-6 animate-fade-in"
      >
        <h2 className="text-3xl font-semibold capitalize">Add {type}</h2>
        <div className="space-y-4">{forms[type]}</div>
        <div className="flex justify-end space-x-4 pt-4">
          <button
            type="button"
            className="px-5 py-2 rounded-lg border text-gray-700 hover:bg-gray-100"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

function Input({
  name,
  placeholder,
  type = "text",
}: {
  name: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      className="border rounded-lg px-4 py-2 w-full text-lg shadow-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
    />
  );
}
