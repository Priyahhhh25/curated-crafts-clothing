
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import { ArrowLeft, Package, RefreshCw } from "lucide-react";

type OrderItem = {
  name?: string;
  product_id?: string;
  price?: number;
  quantity?: number;
  size?: string;
  age_group?: string;
  work_types?: string[];
};

type Order = {
  id: string;
  customer_name: string;
  customer_phone: string;
  items: OrderItem[];
  total_amount: number;
  status: string;
  created_at: string;
};

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(
    async (customerPhone: string, showLoading = false) => {
      if (showLoading) {
        setLoading(true);
      }

      setError("");

      const { data, error } = await supabase
        .from("orders")
        .select("*")
        .eq("customer_phone", customerPhone)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("MY ORDERS ERROR:", error);
        setError("Unable to load orders. Please try again.");
      } else {
        setOrders((data || []) as Order[]);
      }

      if (showLoading) {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    let channel: ReturnType<typeof supabase.channel> | null = null;
    let refreshInterval: ReturnType<typeof setInterval> | null = null;
    let isMounted = true;

    const setupOrders = async () => {
      const savedProfile = localStorage.getItem("ccc-customer-profile");

      if (!savedProfile) {
        setError("Please save your profile first to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const profile = JSON.parse(savedProfile);
        const customerPhone = String(profile.phone || "").trim();

        if (!customerPhone) {
          setError("Please add your phone number in My Profile.");
          setLoading(false);
          return;
        }

        if (!isMounted) return;

        setPhone(customerPhone);

        await fetchOrders(customerPhone, true);

        if (!isMounted) return;

        // REALTIME ORDER UPDATES
        channel = supabase
          .channel(`customer-orders-${customerPhone}`)
          .on(
            "postgres_changes",
            {
              event: "*",
              schema: "public",
              table: "orders",
              filter: `customer_phone=eq.${customerPhone}`,
            },
            () => {
              if (isMounted) {
                fetchOrders(customerPhone);
              }
            }
          )
          .subscribe((status) => {
            console.log("MY ORDERS REALTIME STATUS:", status);
          });

        // AUTOMATIC REFRESH EVERY 30 SECONDS
        refreshInterval = setInterval(() => {
          if (isMounted) {
            fetchOrders(customerPhone);
          }
        }, 30000);
      } catch (err) {
        console.error("MY ORDERS PROFILE ERROR:", err);
        setError("Unable to load your profile. Please update your profile.");
        setLoading(false);
      }
    };

    setupOrders();

    return () => {
      isMounted = false;

      if (channel) {
        supabase.removeChannel(channel);
      }

      if (refreshInterval) {
        clearInterval(refreshInterval);
      }
    };
  }, [fetchOrders]);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Confirmed":
        return "bg-blue-100 text-blue-700";
      case "Processing":
        return "bg-purple-100 text-purple-700";
      case "Cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-orange-100 text-orange-700";
    }
  };

  return (
    <main className="min-h-screen bg-[#ECE8E3] px-5 py-10 text-[#665552] md:px-12">
      <div className="mx-auto max-w-5xl">

        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm hover:text-[#B47377]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="mb-10 text-center">
          <Package
            size={42}
            className="mx-auto mb-4 text-[#B47377]"
          />

          <h1 className="font-serif text-4xl">
            My Orders
          </h1>

          <p className="mt-3 text-sm text-[#A78A89]">
            Track your boutique orders and their latest status.
          </p>
        </div>

        {loading ? (
          <div className="py-20 text-center">
            <RefreshCw className="mx-auto mb-3 animate-spin" />
            Loading your orders...
          </div>
        ) : error ? (
          <div className="border border-[#D3A6A5] bg-white p-8 text-center">
            <p>{error}</p>

            <button
              onClick={() => phone && fetchOrders(phone, true)}
              className="mt-5 bg-[#B47377] px-6 py-3 text-white"
            >
              Try Again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="border border-[#D3A6A5] bg-white p-10 text-center">
            <Package
              size={40}
              className="mx-auto mb-4 text-[#A78A89]"
            />

            <h2 className="font-serif text-2xl">
              No Orders Yet
            </h2>

            <p className="mt-3 text-sm text-[#A78A89]">
              Your WhatsApp enquiries will appear here after placing an order.
            </p>

            <Link
              href="/"
              className="mt-6 inline-block bg-[#B47377] px-7 py-3 text-white"
            >
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="space-y-6">

            <div className="flex items-center justify-between">
              <p className="text-sm">
                Total Orders: <strong>{orders.length}</strong>
              </p>

              <button
                onClick={() => fetchOrders(phone, true)}
                className="flex items-center gap-2 text-sm text-[#B47377]"
              >
                <RefreshCw size={15} />
                Refresh
              </button>
            </div>

            {orders.map((order) => (
              <div
                key={order.id}
                className="border border-[#D3A6A5]/50 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D3A6A5]/30 pb-4">
                  <div>
                    <p className="text-xs text-[#A78A89]">
                      ORDER ID
                    </p>

                    <p className="mt-1 font-semibold">
                      #{order.id.slice(0, 8).toUpperCase()}
                    </p>

                    <p className="mt-1 text-xs text-[#A78A89]">
                      {new Date(order.created_at).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-4 py-2 text-xs font-semibold ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="mt-5 space-y-4">
                  {(Array.isArray(order.items) ? order.items : []).map(
                    (item, index) => (
                      <div
                        key={index}
                        className="border-b border-[#D3A6A5]/20 pb-4"
                      >
                        <h3 className="font-semibold">
                          {item.name || "Product"}
                        </h3>

                        <p className="mt-1 text-sm text-[#A78A89]">
                          Product ID: {item.product_id || "-"}
                        </p>

                        <p className="mt-1 text-sm">
                          Quantity: {item.quantity || 0}
                        </p>

                        {item.size && (
                          <p className="mt-1 text-sm">
                            Size: {item.size}
                          </p>
                        )}

                        {item.age_group && (
                          <p className="mt-1 text-sm">
                            Age Group: {item.age_group}
                          </p>
                        )}

                        {item.work_types?.length ? (
                          <p className="mt-1 text-sm">
                            Work Types: {item.work_types.join(", ")}
                          </p>
                        ) : null}

                        <p className="mt-2 text-sm font-semibold">
                          ₹{(
                            Number(item.price || 0) *
                            Number(item.quantity || 0)
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                    )
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-[#A78A89]">
                    Starting Price Total
                  </span>

                  <span className="text-lg font-bold text-[#B47377]">
                    ₹{Number(order.total_amount || 0).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
