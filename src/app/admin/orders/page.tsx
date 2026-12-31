
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import {
  RefreshCw,
  ShoppingBag,
  Trash2,
} from "lucide-react";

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
  const [deletingId, setDeletingId] = useState<string | null>(null);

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
    void fetchOrders();
  }, []);

  // UPDATE ORDER STATUS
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

  // DELETE ORDER
  const deleteOrder = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this order? This action cannot be undone."
    );

    if (!confirmed) return;

    setDeletingId(id);

    try {
      const { error } = await supabase
        .from("orders")
        .delete()
        .eq("id", id);

      if (error) {
console.error("ORDER DELETE ERROR:", JSON.stringify(error, null, 2));
        alert(`Unable to delete order: ${error.message}`);
        return;
      }

      setOrders((previous) =>
        previous.filter((order) => order.id !== id)
      );

      alert("Order deleted successfully!");
    } catch (error) {
      console.error("DELETE ERROR:", error);
      alert("Something went wrong while deleting the order.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECE8E3] p-4 sm:p-5 md:p-10">
      <div className="mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#665552]">
              Orders
            </h1>

            <p className="mt-2 text-sm text-[#A78A89]">
              Manage customer orders and enquiries
            </p>
          </div>

          <button
            onClick={() => void fetchOrders()}
            disabled={loading}
            className="flex items-center gap-2 rounded-lg bg-[#B47377] px-4 py-3 text-sm text-white transition hover:bg-[#A45F65] disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        {/* TOTAL ORDERS */}
        <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#A78A89]">
            Total Orders
          </p>

          <h2 className="mt-2 text-3xl font-bold text-[#665552]">
            {orders.length}
          </h2>
        </div>

        {/* LOADING */}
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

          /* ORDER LIST */
          <div className="space-y-5">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-[#D3A6A5]/40 bg-white p-4 shadow-sm sm:p-5"
              >

                {/* CUSTOMER DETAILS */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <h2 className="break-words text-lg font-bold text-[#665552]">
                      {order.customer_name}
                    </h2>

                    <p className="mt-1 text-sm text-[#A78A89]">
                      Order #{order.id.slice(0, 8)}
                    </p>

                    <p className="mt-2 text-sm text-[#665552]">
                      Phone: {order.customer_phone}
                    </p>

                    <p className="mt-1 break-words text-sm text-[#665552]">
                      Address: {order.customer_address || "Not provided"}
                    </p>
                  </div>

                  {/* STATUS */}
                  <div className="w-full sm:w-48">
                    <label className="mb-2 block text-xs text-[#A78A89]">
                      ORDER STATUS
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
                </div>

                <div className="my-5 border-t border-[#D3A6A5]/30" />

                {/* ORDER ITEMS */}
                <h3 className="mb-3 font-semibold text-[#665552]">
                  Order Items
                </h3>

                <div className="space-y-3">
                  {(order.items || []).map((item: any, index: number) => (
                    <div
                      key={index}
                      className="rounded-lg bg-[#ECE8E3] p-4 text-sm text-[#665552]"
                    >
                      <p className="font-semibold">
                        {item.name}
                      </p>

                      <p>
                        Product ID: {item.product_id || "—"}
                      </p>

                      <p>
                        Quantity: {item.quantity}
                      </p>

                      <p>
                        Price: ₹
                        {Number(item.price || 0).toLocaleString("en-IN")}
                      </p>

                      {item.size && (
                        <p>Size: {item.size}</p>
                      )}

                      {item.age_group && (
                        <p>Age: {item.age_group}</p>
                      )}

                      {item.work_types?.length > 0 && (
                        <p>
                          Work: {item.work_types.join(", ")}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* ORDER TOTAL AND DELETE */}
                <div className="mt-5 flex flex-col gap-4 border-t border-[#D3A6A5]/30 pt-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>
                    <p className="text-xs text-[#A78A89]">
                      {new Date(order.created_at).toLocaleString("en-IN")}
                    </p>

                    <p className="mt-2 text-lg font-bold text-[#B47377]">
                      Starting Total: ₹
                      {Number(order.total_amount || 0).toLocaleString("en-IN")}
                    </p>
                  </div>

                  {/* DELETE BUTTON */}
                  <button
                    type="button"
                    onClick={() => void deleteOrder(order.id)}
                    disabled={deletingId === order.id}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    <Trash2 size={17} />

                    {deletingId === order.id
                      ? "Deleting..."
                      : "Delete Order"}
                  </button>

                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
