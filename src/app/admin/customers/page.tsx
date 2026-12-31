"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { RefreshCw, Users, ShoppingBag, IndianRupee } from "lucide-react";

type OrderRow = {
  customer_name: string;
  customer_phone: string;
  customer_address: string | null;
  total_amount: number | string | null;
  created_at: string;
};

type Customer = {
  name: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  latestOrderAt: string;
};

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchCustomers = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("orders")
      .select(
        "customer_name, customer_phone, customer_address, total_amount, created_at"
      )
      .order("created_at", { ascending: false });

    if (error) {
      console.error("CUSTOMERS FETCH ERROR:", error);
      alert("Unable to load customers.");
      setLoading(false);
      return;
    }

    const customerMap = new Map<string, Customer>();
    const rows = (data || []) as OrderRow[];

    rows.forEach((order) => {
      const phone = order.customer_phone.trim();
      const existing = customerMap.get(phone);

      if (existing) {
        existing.totalOrders += 1;
        existing.totalSpent += Number(order.total_amount || 0);
      } else {
        customerMap.set(phone, {
          name: order.customer_name,
          phone,
          address: order.customer_address || "Not provided",
          totalOrders: 1,
          totalSpent: Number(order.total_amount || 0),
          latestOrderAt: order.created_at,
        });
      }
    });

    setCustomers(Array.from(customerMap.values()));
    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchCustomers();
  }, [fetchCustomers]);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search)
  );

  const totalOrders = customers.reduce(
    (sum, customer) => sum + customer.totalOrders,
    0
  );

  const totalSpent = customers.reduce(
    (sum, customer) => sum + customer.totalSpent,
    0
  );

  return (
    <div className="min-h-screen bg-[#ECE8E3] p-5 md:p-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl text-[#665552]">
              Customers
            </h1>
            <p className="mt-2 text-sm text-[#A78A89]">
              View and manage your customers
            </p>
          </div>

          <button
            onClick={fetchCustomers}
            className="flex items-center gap-2 rounded-lg bg-[#B47377] px-4 py-3 text-sm text-white"
          >
            <RefreshCw size={17} />
            Refresh
          </button>
        </div>

        <div className="mb-7 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <Users className="mb-3 text-[#B47377]" size={25} />
            <p className="text-sm text-[#A78A89]">Total Customers</p>
            <h2 className="mt-2 text-3xl font-bold text-[#665552]">
              {customers.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <ShoppingBag className="mb-3 text-[#B47377]" size={25} />
            <p className="text-sm text-[#A78A89]">Total Orders</p>
            <h2 className="mt-2 text-3xl font-bold text-[#665552]">
              {totalOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow-sm">
            <IndianRupee className="mb-3 text-[#B47377]" size={25} />
            <p className="text-sm text-[#A78A89]">Total Starting Amount</p>
            <h2 className="mt-2 text-2xl font-bold text-[#665552]">
              ₹{totalSpent.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>

        <div className="mb-6">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customer name or phone number..."
            className="w-full rounded-xl border border-[#D3A6A5] bg-white p-4 text-sm text-[#665552] outline-none focus:ring-2 focus:ring-[#B47377]"
          />
        </div>

        {loading ? (
          <p className="py-10 text-center text-[#A78A89]">
            Loading customers...
          </p>
        ) : filteredCustomers.length === 0 ? (
          <div className="rounded-xl bg-white p-12 text-center">
            <Users
              size={40}
              className="mx-auto text-[#B47377]"
            />
            <p className="mt-4 text-[#665552]">
              No customers found.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {filteredCustomers.map((customer) => (
              <div
                key={customer.phone}
                className="rounded-2xl border border-[#D3A6A5]/40 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EAD6C6] text-lg font-bold text-[#665552]">
                    {customer.name.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h2 className="font-bold text-[#665552]">
                      {customer.name}
                    </h2>
                    <p className="text-sm text-[#A78A89]">
                      {customer.phone}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#D3A6A5]/30 pt-4 text-sm text-[#665552]">
                  <p>
                    <span className="font-semibold">Address:</span>{" "}
                    {customer.address}
                  </p>

                  <p>
                    <span className="font-semibold">Total Orders:</span>{" "}
                    {customer.totalOrders}
                  </p>

                  <p>
                    <span className="font-semibold">Starting Amount:</span>{" "}
                    ₹{customer.totalSpent.toLocaleString("en-IN")}
                  </p>

                  <p>
                    <span className="font-semibold">Last Order:</span>{" "}
                    {new Date(customer.latestOrderAt).toLocaleDateString(
                      "en-IN"
                    )}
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