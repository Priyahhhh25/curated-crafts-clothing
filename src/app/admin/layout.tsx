
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  Tags,
  ShoppingBag,
  Users,
  ClipboardList,
  Store,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Category", href: "/admin/categories", icon: Tags },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Customer", href: "/admin/customers", icon: Users },
  { name: "Order Status", href: "/admin/order-status", icon: ClipboardList },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#ECE8E3]">
      <header className="sticky top-0 z-40 flex items-center gap-4 border-b border-[#D3A6A5]/50 bg-white px-5 py-4">
        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#665552] hover:bg-[#EAD6C6]"
          aria-label="Toggle sidebar"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>

        <Store size={23} className="text-[#B47377]" />

        <h1 className="font-serif text-lg font-semibold text-[#665552]">
          Curated Crafts & Clothing
        </h1>
      </header>

      {open && (
        <button
          aria-label="Close sidebar"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/30"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 h-full w-72 transform bg-white shadow-xl transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#D3A6A5]/40 px-5">
          <span className="font-serif text-lg font-semibold text-[#665552]">
            Admin Panel
          </span>

          <button onClick={() => setOpen(false)}>
            <X size={22} className="text-[#665552]" />
          </button>
        </div>

        <nav className="space-y-2 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== "/admin" &&
                pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-[#B47377] text-white"
                    : "text-[#665552] hover:bg-[#EAD6C6]"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      <main>{children}</main>
    </div>
  );
}
