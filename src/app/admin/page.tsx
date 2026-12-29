
"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Tags,
  Package,
  ShoppingBag,
  Users,
  Image,
  LogOut,
  Eye,
  EyeOff,
  ArrowUpRight,
} from "lucide-react";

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
    title: "Image Upload",
    description: "Upload and manage product images",
    icon: Image,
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
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#ECE8E3]">

      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D3A6A5]/50 bg-white/60 px-6 py-5 md:px-10">
        <div>
          <h1 className="text-xl font-serif font-semibold text-[#665552]">
            Curated Crafts & Clothing
          </h1>
          <p className="mt-1 text-xs tracking-widest text-[#A78A89]">
            ADMIN MANAGEMENT
          </p>
        </div>

        <button
          onClick={async () => {
            const { supabase } = await import("../lib/supabase");
            await supabase.auth.signOut();
            window.location.href = "/admin/login";
          }}
          className="flex items-center gap-2 rounded-xl border border-[#D3A6A5] px-4 py-2 text-sm text-[#665552] hover:bg-[#EAD6C6]"
        >
          <LogOut size={17} />
          Logout
        </button>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">

        <div className="mb-9">
          <p className="text-sm text-[#A78A89]">Welcome back,</p>
          <h2 className="mt-1 text-3xl font-serif text-[#665552]">
            Admin Dashboard
          </h2>
          <p className="mt-2 text-sm text-[#A78A89]">
            Manage your boutique website from one place.
          </p>
        </div>

        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {[
            { label: "Total Products", value: "—", icon: Package },
            { label: "Categories", value: "—", icon: Tags },
            { label: "Total Orders", value: "—", icon: ShoppingBag },
            { label: "Customers", value: "—", icon: Users },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-[#D3A6A5]/50 bg-white/70 p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-[#EAD6C6] p-3 text-[#665552]">
                    <Icon size={21} />
                  </div>
                  <ArrowUpRight size={18} className="text-[#A78A89]" />
                </div>

                <p className="text-sm text-[#A78A89]">{item.label}</p>
                <h3 className="mt-2 text-3xl font-semibold text-[#665552]">
                  {item.value}
                </h3>
              </div>
            );
          })}

        </div>

      </div>
    </main>
  );
}
