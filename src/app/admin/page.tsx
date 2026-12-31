
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Tags,
  Package,
  ShoppingBag,
  Users,
  LogOut,
  ArrowUpRight,
  ClipboardList,
  RefreshCw,
  IndianRupee,
} from "lucide-react";
import { supabase } from "../lib/supabase";

type RecentOrder = {
  id: string;
  customer_name: string;
  customer_phone: string;
  total_amount: number | string | null;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    orders: 0,
    customers: 0,
    pending: 0,
    amount: 0,
  });

  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);

    try {
      const [
        productsResult,
        categoriesResult,
        ordersResult,
      ] = await Promise.all([
        supabase
          .from("products")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("categories")
          .select("*", { count: "exact" }),

        supabase
          .from("orders")
          .select(
            "id, customer_name, customer_phone, total_amount, status, created_at"
          )
          .order("created_at", { ascending: false }),
      ]);

      // PRODUCTS
      if (productsResult.error) {
        console.error("PRODUCT ERROR:", productsResult.error);
      }

      // CATEGORIES
      if (categoriesResult.error) {
        console.error("CATEGORY ERROR:", categoriesResult.error);
      }

      // ORDERS
      if (ordersResult.error) {
        console.error("ORDERS FETCH ERROR:", ordersResult.error);
        alert("Unable to load dashboard orders.");
        return;
      }

      const orders: RecentOrder[] = ordersResult.data || [];

      // UNIQUE CUSTOMERS
      const uniqueCustomers = new Set(
        orders
          .map((order) => order.customer_phone?.trim())
          .filter(Boolean)
      );

      // TOTAL AMOUNT
      const totalAmount = orders.reduce(
        (total, order) =>
          total + Number(order.total_amount || 0),
        0
      );

      // PENDING ORDERS
      const pendingOrders = orders.filter(
        (order) => order.status === "Pending Confirmation"
      ).length;

      // UPDATE DASHBOARD STATS
      setStats({
        products: productsResult.count || 0,
        categories: categoriesResult.count || 0,
        orders: orders.length,
        customers: uniqueCustomers.size,
        pending: pendingOrders,
        amount: totalAmount,
      });

      // RECENT ORDERS
      setRecentOrders(orders.slice(0, 5));

    } catch (error) {
      console.error("DASHBOARD ERROR:", error);
      alert("Something went wrong while loading dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchDashboardData();

    // AUTOMATIC DASHBOARD REFRESH
    const interval = setInterval(() => {
      void fetchDashboardData();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchDashboardData]);

  const menuItems = [
    {
      title: "Categories",
      description: "Add, edit and manage categories",
      icon: Tags,
      href: "/admin/categories",
    },
    {
      title: "Products",
      description: "Manage boutique products",
      icon: Package,
      href: "/admin/products",
    },
    {
      title: "Orders",
      description: "View customer WhatsApp enquiries",
      icon: ShoppingBag,
      href: "/admin/orders",
    },
    {
      title: "Customers",
      description: "View customer information",
      icon: Users,
      href: "/admin/customers",
    },
    {
      title: "Order Status",
      description: "Track and update order progress",
      icon: ClipboardList,
      href: "/admin/order-status",
    },
  ];

  const statCards = [
    {
      label: "Total Products",
      value: stats.products,
      icon: Package,
      href: "/admin/products",
    },
    {
      label: "Categories",
      value: stats.categories,
      icon: Tags,
      href: "/admin/categories",
    },
    {
      label: "Total Orders",
      value: stats.orders,
      icon: ShoppingBag,
      href: "/admin/orders",
    },
    {
      label: "Customers",
      value: stats.customers,
      icon: Users,
      href: "/admin/customers",
    },
    {
      label: "Total Amount",
      value: `₹${stats.amount.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      href: "/admin/orders",
    },
  ];

  return (
    <main className="min-h-screen bg-[#ECE8E3]">
      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D3A6A5]/50 bg-white/60 px-4 py-5 sm:px-6 md:px-10">
        <div>
          <h1 className="text-xl font-serif font-semibold text-[#665552]">
            Curated Crafts & Clothing
          </h1>

          <p className="mt-1 text-xs tracking-widest text-[#A78A89]">
            ADMIN MANAGEMENT
          </p>
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={() => void fetchDashboardData()}
            className="flex items-center gap-2 rounded-xl border border-[#D3A6A5] px-3 py-2 text-sm text-[#665552] hover:bg-[#EAD6C6] sm:px-4"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            onClick={async () => {
              await supabase.auth.signOut();
              window.location.href = "/admin/login";
            }}
            className="flex items-center gap-2 rounded-xl border border-[#D3A6A5] px-3 py-2 text-sm text-[#665552] hover:bg-[#EAD6C6] sm:px-4"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:px-10 md:py-10">

        {/* WELCOME */}
        <div className="mb-9">
          <p className="text-sm text-[#A78A89]">
            Welcome back,
          </p>

          <h2 className="mt-1 text-3xl font-serif text-[#665552]">
            Admin Dashboard
          </h2>

          <p className="mt-2 text-sm text-[#A78A89]">
            Manage your boutique website from one place.
          </p>
        </div>

        {/* STAT CARDS */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {statCards.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href={item.href}
                key={item.label}
                className="min-w-0 rounded-2xl border border-[#D3A6A5]/50 bg-white/70 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-[#EAD6C6] p-3 text-[#665552]">
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#A78A89]"
                  />
                </div>

                <p className="text-sm text-[#A78A89]">
                  {item.label}
                </p>

                <h3 className="mt-2 break-words text-2xl font-semibold text-[#665552] sm:text-3xl">
                  {loading ? "..." : item.value}
                </h3>
              </Link>
            );
          })}
        </div>

        {/* PENDING ORDERS */}
        <Link
          href="/admin/order-status"
          className="mb-10 flex items-center justify-between gap-4 rounded-2xl bg-[#B47377] p-5 text-white shadow-sm sm:p-6"
        >
          <div>
            <p className="text-sm text-white/80">
              Orders waiting for confirmation
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              {loading ? "..." : stats.pending}
            </h3>

            <p className="mt-1 text-sm text-white/80">
              Pending Orders
            </p>
          </div>

          <ArrowUpRight size={26} />
        </Link>

        {/* RECENT ORDERS */}
        <section className="mb-10">
          <h2 className="mb-5 text-xl font-serif text-[#665552]">
            Recent Orders
          </h2>

          <div className="overflow-hidden rounded-2xl border border-[#D3A6A5]/40 bg-white">
            {loading ? (
              <p className="p-8 text-center text-[#A78A89]">
                Loading orders...
              </p>
            ) : recentOrders.length === 0 ? (
              <p className="p-8 text-center text-[#A78A89]">
                No orders received yet.
              </p>
            ) : (
              <div className="divide-y divide-[#D3A6A5]/30">
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <div className="min-w-0">
                      <h3 className="break-words font-semibold text-[#665552]">
                        {order.customer_name}
                      </h3>

                      <p className="mt-1 text-xs text-[#A78A89]">
                        Order #{order.id.slice(0, 8)}
                      </p>

                      <p className="mt-1 text-xs text-[#A78A89]">
                        {new Date(
                          order.created_at
                        ).toLocaleDateString("en-IN")}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-semibold text-[#665552]">
                        ₹
                        {Number(
                          order.total_amount || 0
                        ).toLocaleString("en-IN")}
                      </p>

                      <span className="mt-2 inline-block rounded-full bg-[#EAD6C6] px-3 py-1 text-xs text-[#665552]">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/admin/orders"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#B47377]"
          >
            View All Orders
            <ArrowUpRight size={16} />
          </Link>
        </section>

        {/* QUICK MANAGEMENT */}
        <section>
          <h2 className="mb-5 text-xl font-serif text-[#665552]">
            Quick Management
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex min-w-0 items-center gap-4 rounded-2xl border border-[#D3A6A5]/40 bg-white p-5 transition hover:shadow-md"
                >
                  <div className="shrink-0 rounded-xl bg-[#EAD6C6] p-3 text-[#665552]">
                    <Icon size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#665552]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#A78A89]">
                      {item.description}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#A78A89]"
                  />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
