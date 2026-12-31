
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { RefreshCw, ShoppingBag } from "lucide-react";

type Order = {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string | null;
  items: any[];
  total_amount: number;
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

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("ORDERS FETCH ERROR:", error);
      alert("Unable to load orders.");
    } else {
      setOrders((data || []) as Order[]);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from("orders")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("STATUS UPDATE ERROR:", error);
      alert("Status update failed.");
      return;
    }

    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#ECE8E3] p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-3xl text-[#665552]">
              Orders
            </h1>
            <p className="mt-2 text-sm text-[#A78A89]">
              Manage customer orders and enquiries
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

        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#A78A89]">Total Orders</p>
          <h2 className="mt-2 text-3xl font-bold text-[#665552]">
            {orders.length}
          </h2>
        </div>

        {loading ? (
          <p className="py-10 text-center text-[#A78A89]">
            Loading orders...
          </p>
        ) : orders.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center">
            <ShoppingBag
              size={40}
              className="mx-auto text-[#B47377]"
            />
            <p className="mt-4 text-[#665552]">
              No orders received yet.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-[#D3A6A5]/40 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-[#665552]">
                      {order.customer_name}
                    </h2>
                    <p className="mt-1 text-sm text-[#A78A89]">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="mt-2 text-sm text-[#665552]">
                      Phone: {order.customer_phone}
                    </p>
                    <p className="mt-1 text-sm text-[#665552]">
                      Address: {order.customer_address || "Not provided"}
                    </p>
                  </div>

                  <div className="min-w-48">
                    <label className="mb-2 block text-xs text-[#A78A89]">
                      ORDER STATUS
                    </label>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                      className="w-full rounded-lg border border-[#D3A6A5] bg-[#ECE8E3] p-3 text-sm text-[#665552]"
                    >
                      {statuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="my-5 border-t border-[#D3A6A5]/30" />

                <h3 className="mb-3 font-semibold text-[#665552]">
                  Order Items
                </h3>

                <div className="space-y-3">
                  {(order.items || []).map((item: any, index: number) => (
                    <div
                      key={index}
                      className="rounded-lg bg-[#ECE8E3] p-4 text-sm text-[#665552]"
                    >
                      <p className="font-semibold">{item.name}</p>
                      <p>Product ID: {item.product_id || "—"}</p>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: ₹{Number(item.price || 0).toLocaleString("en-IN")}</p>
                      {item.size && <p>Size: {item.size}</p>}
                      {item.age_group && <p>Age: {item.age_group}</p>}
                      {item.work_types?.length > 0 && (
                        <p>Work: {item.work_types.join(", ")}</p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap justify-between gap-3">
                  <p className="text-xs text-[#A78A89]">
                    {new Date(order.created_at).toLocaleString("en-IN")}
                  </p>
                  <p className="text-lg font-bold text-[#B47377]">
                    Starting Total: ₹
                    {Number(order.total_amount || 0).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}