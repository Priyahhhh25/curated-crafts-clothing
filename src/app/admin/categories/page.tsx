"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import {
  ArrowLeft,
  Plus,
  Pencil,
  Trash2,
  X,
  Tags,
  Loader2,
} from "lucide-react";

type Category = {
  id: string;
  name: string;
  image_url: string | null;
  is_active: boolean;
  sort_order: number;
};

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
    } else {
      setCategories(data || []);
    }

    setLoading(false);
  };

  const resetForm = () => {
    setName("");
    setImageUrl("");
    setImageFile(null);
    setEditingId(null);
    setShowForm(false);
    setMessage("");
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!name.trim()) {
      setMessage("Please enter category name.");
      return;
    }

    setSaving(true);
    setMessage("");

    const wasEditing = Boolean(editingId);

    try {
      let uploadedImageUrl = imageUrl;

      if (imageFile) {
        const fileExt =
          imageFile.name.split(".").pop() || "webp";

        const filePath =
          `categories/${crypto.randomUUID()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(filePath, imageFile);

        if (uploadError) {
          setMessage(uploadError.message);
          return;
        }

        const { data } = supabase.storage
          .from("product-images")
          .getPublicUrl(filePath);

        uploadedImageUrl = data.publicUrl;
      }

      const categoryData = {
        name: name.trim(),
        image_url: uploadedImageUrl || null,
      };

      let error;

      if (editingId) {
        const result = await supabase
          .from("categories")
          .update(categoryData)
          .eq("id", editingId);

        error = result.error;
      } else {
        const result = await supabase
          .from("categories")
          .insert([categoryData]);

        error = result.error;
      }

      if (error) {
        setMessage(error.message);
      } else {
        resetForm();
        await fetchCategories();
        setMessage(
          wasEditing
            ? "Category updated successfully!"
            : "Category added successfully!"
        );
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setName(category.name);
    setImageUrl(category.image_url || "");
    setImageFile(null);
    setShowForm(true);
    setMessage("");
  };

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(
        error.message.includes("foreign key")
          ? "This category has products. Remove or reassign those products before deleting."
          : error.message
      );
    } else {
      setMessage("Category deleted successfully!");
      await fetchCategories();
    }
  };

  const toggleStatus = async (category: Category) => {
    const { error } = await supabase
      .from("categories")
      .update({ is_active: !category.is_active })
      .eq("id", category.id);

    if (error) {
      setMessage(error.message);
    } else {
      await fetchCategories();
    }
  };

  return (
    <main className="min-h-screen bg-[#ECE8E3]">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-[#D3A6A5]/50 bg-white/70 px-5 py-5 md:px-10">
        <div>
          <h1 className="font-serif text-xl font-semibold text-[#665552]">
            Curated Crafts & Clothing
          </h1>

          <p className="mt-1 text-xs tracking-widest text-[#A78A89]">
            CATEGORY MANAGEMENT
          </p>
        </div>

        <Link
          href="/admin"
          className="flex items-center gap-2 rounded-xl border border-[#D3A6A5] px-4 py-2 text-sm text-[#665552] hover:bg-[#EAD6C6]"
        >
          <ArrowLeft size={17} />
          Dashboard
        </Link>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10 md:px-10">
        {/* Page heading */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-3xl text-[#665552]">
              Categories
            </h2>

            <p className="mt-2 text-sm text-[#A78A89]">
              Add and manage your boutique categories.
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#B47377] px-5 py-3 text-sm font-medium text-white hover:bg-[#665552]"
          >
            <Plus size={18} />
            Add Category
          </button>
        </div>

        {/* Message */}
        {message && (
          <div className="mb-5 rounded-xl border border-[#D3A6A5] bg-white p-4 text-sm text-[#665552]">
            {message}
          </div>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl border border-[#D3A6A5]/60 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-serif text-xl font-semibold text-[#665552]">
                {editingId ? "Edit Category" : "Add New Category"}
              </h3>

              <button onClick={resetForm} aria-label="Close form">
                <X className="text-[#A78A89]" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Category Name *
                </label>

                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Example: Blouse"
                  required
                  className="w-full rounded-xl border border-[#D3A6A5] bg-[#ECE8E3]/40 px-4 py-3 text-sm text-[#665552] outline-none focus:border-[#B47377]"
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Upload Category Image
                </label>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) =>
                    setImageFile(e.target.files?.[0] || null)
                  }
                  className="w-full rounded-xl border border-[#D3A6A5] bg-[#ECE8E3]/40 px-4 py-3 text-sm text-[#665552]"
                />

                {imageFile && (
                  <p className="mt-2 text-sm text-[#A78A89]">
                    Selected: {imageFile.name}
                  </p>
                )}

                {!imageFile && imageUrl && (
                  <div className="mt-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-[#ECE8E3] p-3">
                    <img
                      src={imageUrl}
                      alt="Current category"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}

                {imageFile && (
                  <div className="mt-4 flex h-48 w-full items-center justify-center overflow-hidden rounded-xl bg-[#ECE8E3] p-3">
                    <img
                      src={URL.createObjectURL(imageFile)}
                      alt="Selected category"
                      className="h-full w-full object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-[#B47377] px-6 py-3 text-sm font-medium text-white hover:bg-[#665552] disabled:opacity-60"
                >
                  {saving && (
                    <Loader2 size={17} className="animate-spin" />
                  )}

                  {saving
                    ? "Saving..."
                    : editingId
                      ? "Update Category"
                      : "Save Category"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-[#D3A6A5] px-6 py-3 text-sm text-[#665552]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Total Categories */}
        <div className="mb-5 flex items-center gap-2 text-sm text-[#665552]">
          <Tags size={18} />
          Total Categories: {categories.length}
        </div>

        {/* Categories List */}
        {loading ? (
          <div className="py-16 text-center text-[#A78A89]">
            <Loader2 className="mx-auto mb-3 animate-spin" />
            Loading categories...
          </div>
        ) : categories.length === 0 ? (
          <div className="rounded-2xl border border-[#D3A6A5]/50 bg-white/70 px-5 py-16 text-center">
            <Tags size={35} className="mx-auto mb-4 text-[#A78A89]" />

            <h3 className="font-serif text-xl text-[#665552]">
              No Categories Yet
            </h3>

            <p className="mt-2 text-sm text-[#A78A89]">
              Click Add Category to create your first category.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="overflow-hidden rounded-2xl border border-[#D3A6A5]/50 bg-white/80 shadow-sm"
              >
                {/* Category Image */}
                {category.image_url ? (
                  <div className="flex h-56 w-full items-center justify-center overflow-hidden bg-[#ECE8E3] p-3">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="flex h-56 items-center justify-center bg-[#EAD6C6]/50">
                    <Tags size={42} className="text-[#A78A89]" />
                  </div>
                )}

                {/* Category Details */}
                <div className="p-5">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#665552]">
                      {category.name}
                    </h3>

                    <span
                      className={`rounded-full px-3 py-1 text-xs ${
                        category.is_active
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {category.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleStatus(category)}
                    className="mb-4 text-sm text-[#B47377] underline"
                  >
                    {category.is_active ? "Deactivate" : "Activate"}
                  </button>

                  {/* Edit / Delete */}
                  <div className="flex gap-3 border-t border-[#D3A6A5]/40 pt-4">
                    <button
                      onClick={() => handleEdit(category)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#EAD6C6] py-2.5 text-sm text-[#665552] hover:bg-[#D3A6A5]"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(category.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2.5 text-sm text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}