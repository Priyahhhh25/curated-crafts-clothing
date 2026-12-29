
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ArrowLeft, UserRound, Pencil } from "lucide-react";

type CustomerProfile = {
  name: string;
  phone: string;
  address: string;
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<CustomerProfile>({
    name: "",
    phone: "",
    address: "",
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem("ccc-customer-profile");

    if (storedProfile) {
      try {
        const parsed = JSON.parse(storedProfile);

        setProfile({
          name: parsed.name || "",
          phone: parsed.phone || "",
          address: parsed.address || "",
        });

        setSaved(true);
      } catch {
        localStorage.removeItem("ccc-customer-profile");
      }
    }
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  }

  function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !profile.name.trim() ||
      !profile.phone.trim() ||
      !profile.address.trim()
    ) {
      alert("Please fill all the details.");
      return;
    }

    localStorage.setItem(
      "ccc-customer-profile",
      JSON.stringify(profile)
    );

    setSaved(true);
  }

  function handleEdit() {
    setSaved(false);
  }

  return (
    <main className="min-h-screen bg-[#ECE8E3] px-4 py-10 text-[#665552] sm:py-16">
      <div className="mx-auto max-w-xl">

        {/* BACK TO HOME */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm transition hover:text-[#B47377]"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="rounded-3xl border border-[#D3A6A5]/40 bg-white/80 p-6 shadow-xl sm:p-10">

          {/* PROFILE HEADER */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E4E1] text-[#B47377]">
              <UserRound size={30} />
            </div>

            <h1 className="text-3xl font-serif">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-[#A78A89]">
              Your details, your personal space.
            </p>
          </div>

          {saved ? (

            /* SAVED PROFILE VIEW */
            <div className="space-y-6">

              {/* WELCOME MESSAGE */}
              <div className="rounded-2xl border border-[#D3A6A5]/40 bg-[#F9EFED] p-6 text-center">

                <h2 className="flex flex-wrap items-center justify-center gap-2 text-2xl font-serif text-[#B47377]">
                  Welcome {profile.name}!!
                  <Heart size={23} fill="#B47377" />
                </h2>

                <p className="mt-2 text-sm text-[#806D68]">
                  Your profile has been saved successfully.
                </p>

              </div>

              {/* PROFILE DETAILS */}
              <div className="space-y-4 rounded-2xl border border-[#D3A6A5]/30 bg-[#F9EFED] p-5">

                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[#A78A89]">
                    Name
                  </p>
                  <p className="break-words font-medium text-[#665552]">
                    {profile.name}
                  </p>
                </div>

                <div className="border-t border-[#D3A6A5]/30 pt-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[#A78A89]">
                    Phone Number
                  </p>
                  <p className="break-words font-medium text-[#665552]">
                    {profile.phone}
                  </p>
                </div>

                <div className="border-t border-[#D3A6A5]/30 pt-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-[#A78A89]">
                    Address
                  </p>
                  <p className="whitespace-pre-wrap break-words font-medium text-[#665552]">
                    {profile.address}
                  </p>
                </div>

              </div>

              {/* EDIT PROFILE BUTTON */}
              <button
                type="button"
                onClick={handleEdit}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A78A89] px-5 py-3.5 font-medium text-white shadow-md transition hover:bg-[#B47377]"
              >
                <Pencil size={18} />
                Edit Profile
              </button>

            </div>

          ) : (

            /* PROFILE EDIT FORM */
            <form onSubmit={handleSave} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#D3A6A5]/50 bg-white px-4 py-3 outline-none transition focus:border-[#B47377]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full rounded-xl border border-[#D3A6A5]/50 bg-white px-4 py-3 outline-none transition focus:border-[#B47377]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Address
                </label>

                <textarea
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                  rows={4}
                  className="w-full resize-none rounded-xl border border-[#D3A6A5]/50 bg-white px-4 py-3 outline-none transition focus:border-[#B47377]"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#A78A89] px-5 py-3.5 font-medium text-white shadow-md transition hover:bg-[#B47377]"
              >
                Save Profile
              </button>

              {profile.name && (
                <p className="text-center text-xs text-[#A78A89]">
                  Welcome back, {profile.name} ❤️
                </p>
              )}

            </form>

          )}

        </div>
      </div>
    </main>
  );
}
