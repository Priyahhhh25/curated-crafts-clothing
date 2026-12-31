"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { RefreshCw, ClipboardList } from "lucide-react";

type Order = {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: {
    name?: string;
    quantity?: number;
  }[];
  total_amount: number | string | null;
  status: string;
  created_at: string;
};

const statuses = [
  "Pending Confirmation",
  "Confirmed",
  "Processing",
  "Completed",
  "Cancelled",
];

export default function OrderStatusPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("All");

  const fetchOrders = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("ORDER STATUS FETCH ERROR:", error);
      alert("Unable to load order statuses.");
    } else {
      setOrders((data || []) as Order[]);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id: string, status: string) => {
    const previousOrders = orders;

    setOrders((current) =>
      current.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );

    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("ORDER STATUS UPDATE ERROR:", error);
      setOrders(previousOrders);
      alert("Status update failed. Please try again.");
      return;
    }

    alert("Order status updated successfully!");
  };

  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((order) => order.status === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending Confirmation":
        return "bg-amber-100 text-amber-700";
      case "Confirmed":
        return "bg-blue-100 text-blue-700";
      case "Processing":
        return "bg-purple-100 text-purple-700";
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#ECE8E3] p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#665552]">
              Order Status
            </h1>
            <p className="mt-2 text-sm text-[#A78A89]">
              Track and update customer order progress
            </p>
          </div>

          <button
            onClick={fetchOrders}
            className="flex items-center gap-2 rounded-lg bg-[#B47377] px-4 py-3 text-sm text-white"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {statuses.map((status) => (
            <div
              key={status}
              className="rounded-xl bg-white p-4 shadow-sm"
            >
              <p className="text-xs text-[#A78A89]">{status}</p>
              <h2 className="mt-2 text-2xl font-bold text-[#665552]">
                {orders.filter((order) => order.status === status).length}
              </h2>
            </div>
          ))}
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {["All", ...statuses].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-sm ${
                filter === status
                  ? "bg-[#B47377] text-white"
                  : "bg-white text-[#665552]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-10 text-center text-[#A78A89]">
            Loading orders...
          </p>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center">
            <ClipboardList
              size={40}
              className="mx-auto text-[#B47377]"
            />
            <p className="mt-4 text-[#665552]">
              No orders found.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-[#D3A6A5]/40 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="font-bold text-[#665552]">
                      {order.customer_name}
                    </h2>
                    <p className="mt-1 text-sm text-[#A78A89]">
                      {order.customer_phone}
                    </p>
                    <p className="mt-2 text-xs text-[#A78A89]">
                      Order #{order.id.slice(0, 8)}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-2 text-xs font-semibold ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="my-4 border-t border-[#D3A6A5]/30" />

                <div className="space-y-2 text-sm text-[#665552]">
                  <p className="font-semibold">Order Items</p>

                  {(order.items || []).map((item, index) => (
                    <p key={index}>
                      • {item.name || "Product"} × {item.quantity || 1}
                    </p>
                  ))}

                  <p className="font-semibold text-[#B47377]">
                    Starting Total: ₹
                    {Number(order.total_amount || 0).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-xs font-semibold text-[#A78A89]">
                    UPDATE ORDER STATUS
                  </label>

                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    className="w-full rounded-lg border border-[#D3A6A5] bg-[#ECE8E3] p-3 text-sm text-[#665552] outline-none"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <p className="mt-4 text-xs text-[#A78A89]">
                  Ordered:{" "}
                  {new Date(order.created_at).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}