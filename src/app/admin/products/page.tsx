"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { Plus, Pencil, Trash2, Upload, X } from "lucide-react";

type Category = {
  id: string;
  name: string;
};
type BabyDressPrice = {
  age_group: string;
  price: string;
};
type Product = {
  id: string;
  product_id: string;
  name: string;
  category_id: string | null;
  description: string | null;
  price: number;
  sizes: string[];
  image_urls: string[];
  is_published: boolean;
  cloth_lengths?: string[];
  look_category?: string | null;
  blouse_type?: string | null;
  subcategory?: string | null;
  work_types?: string[];
  baby_dress_pricing?: {
  age_group: string;
  price: number;
}[] | null;
};

const blouseTypes = [
  "Normal Blouse",
  "Pattern Blouse",
  "Padded Pattern Blouse",
  "Grand Look",
  "Bridal Blouse",
];

const lehengaTypes = [
  "Long Frock",
  "Netted Frock",
];

const westernDressTypes = [
  "Gown",
  "Frock",
];
const babyDressAgeGroups: BabyDressPrice[] = [
  { age_group: "1 to 3 years", price: "1000" },
  { age_group: "3 to 8 years", price: "1500" },
  { age_group: "8 to 13 years", price: "2000" },
  { age_group: "13 to 18 years", price: "2500" },
];
export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
const [babyDressPricing, setBabyDressPricing] =
  useState<BabyDressPrice[]>(babyDressAgeGroups);
  const [images, setImages] = useState<File[]>([]);
const [imagePreviews, setImagePreviews] = useState<string[]>([]);

useEffect(() => {
  const previews = images.map((image) => URL.createObjectURL(image));

  setImagePreviews(previews);

  return () => {
    previews.forEach((url) => URL.revokeObjectURL(url));
  };
}, [images]);
  const [form, setForm] = useState({
    product_id: "",
    name: "",
    category_id: "",
    description: "",
    price: "",
    sizes: "",
    is_published: false,
    cloth_length: "",
    look_category: "",
    blouse_type: "",
    subcategory: "",
  });

  const selectedCategory = categories.find(
    (category) => category.id === form.category_id
  )?.name;

  const isAnarkali = selectedCategory?.toLowerCase() === "anarkali";
  const isBlouse = selectedCategory?.toLowerCase() === "blouse";
const normalizedCategory = selectedCategory?.trim().toLowerCase();

const isLehenga =
  normalizedCategory === "lehenga" ||
  normalizedCategory === "lehanga";
  const isWesternDress = selectedCategory?.toLowerCase() === "western dress";
const isBabyDress = selectedCategory?.toLowerCase() === "baby dress";
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);

    const [productResult, categoryResult] = await Promise.all([
      supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: false }),

      supabase
        .from("categories")
        .select("id,name")
        .eq("is_active", true)
        .order("sort_order"),
    ]);

    if (productResult.error) {
      setMessage(productResult.error.message);
    } else {
      setProducts(productResult.data || []);
    }

    if (categoryResult.error) {
      setMessage(categoryResult.error.message);
    } else {
      setCategories(categoryResult.data || []);
    }

    setLoading(false);
  }

  function resetForm() {
    setForm({
      product_id: "",
      name: "",
      category_id: "",
      description: "",
      price: "",
      sizes: "",
      is_published: false,
      cloth_length: "",
      look_category: "",
      blouse_type: "",
      subcategory: "",
    });

    setImages([]);
    setBabyDressPricing(babyDressAgeGroups);
    setEditingId(null);
    setShowForm(false);
  }

  function editProduct(product: Product) {
    setEditingId(product.id);

    setForm({
      product_id: product.product_id,
      name: product.name,
      category_id: product.category_id || "",
      description: product.description || "",
      price: String(product.price),
      sizes: (product.sizes || []).join(", "),
      is_published: product.is_published,
      cloth_length: product.cloth_lengths?.[0] || "",
      look_category: product.look_category || "",
      blouse_type: product.blouse_type || "",
      subcategory: product.subcategory || "",
    });

    setImages([]);
    setBabyDressPricing(
  product.baby_dress_pricing?.length
    ? product.baby_dress_pricing.map((item) => ({
        age_group: item.age_group,
        price: String(item.price),
      }))
    : babyDressAgeGroups
);
    setShowForm(true);
    setMessage("");
  }

  async function saveProduct(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isAnarkali && (!form.cloth_length || !form.look_category)) {
      setMessage("Please select Anarkali cloth length and look category.");
      return;
    }

    if (isBlouse && !form.blouse_type) {
      setMessage("Please select Blouse Type.");
      return;
    }

    if (isLehenga && !form.subcategory) {
      setMessage("Please select Lehenga Type.");
      return;
    }

    if (isWesternDress && !form.subcategory) {
      setMessage("Please select Western Dress Type.");
      return;
    }
if (
  isBabyDress &&
  babyDressPricing.some(
    (item) => !item.price || Number(item.price) <= 0
  )
) {
  setMessage("Please enter valid prices for all Baby Dress age groups.");
  return;
}
    setSaving(true);
    setMessage("");

    try {
      const uploadedUrls: string[] = [];

      for (const image of images) {
        const extension = image.name.split(".").pop() || "jpg";
        const path = `products/${crypto.randomUUID()}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from("product-images")
          .upload(path, image);

       if (uploadError) {
  console.error("IMAGE UPLOAD ERROR:", {
    message: uploadError.message,
    name: uploadError.name,
    error: uploadError,
  });

  throw new Error(`Image Upload Failed: ${uploadError.message}`);
}

        const { data } = supabase.storage
          .from("product-images")
          .getPublicUrl(path);

        uploadedUrls.push(data.publicUrl);
      }

      const existing = editingId
        ? products.find((item) => item.id === editingId)
        : undefined;

      const productData = {
        product_id: form.product_id.trim(),
        name: form.name.trim(),
        category_id: form.category_id || null,
        description: form.description.trim(),
        price: isBabyDress
  ? Number(babyDressPricing[0]?.price || 0)
  : Number(form.price),

        sizes: isBlouse
          ? []
          : form.sizes.split(",").map((s) => s.trim()).filter(Boolean),

        image_urls: [...(existing?.image_urls || []), ...uploadedUrls],
        is_published: form.is_published,

        cloth_lengths:
          isAnarkali && form.cloth_length ? [form.cloth_length] : [],

        look_category: isAnarkali ? form.look_category : null,

        blouse_type: isBlouse ? form.blouse_type : null,

        subcategory: isLehenga || isWesternDress ? form.subcategory : null,

        work_types: [],
        baby_dress_pricing: isBabyDress
  ? babyDressPricing.map((item) => ({
      age_group: item.age_group,
      price: Number(item.price),
    }))
  : [],

        updated_at: new Date().toISOString(),
      };

      const result = editingId
        ? await supabase
            .from("products")
            .update(productData)
            .eq("id", editingId)
        : await supabase.from("products").insert(productData);

      if (result.error) {
  console.error("PRODUCT DATABASE ERROR:", {
    message: result.error.message,
    code: result.error.code,
    details: result.error.details,
    hint: result.error.hint,
  });

  throw new Error(`Database Save Failed: ${result.error.message}`);
}

      setMessage(
        editingId
          ? "Product updated successfully!"
          : "Product added successfully!"
      );

      resetForm();
      await loadData();
    
} catch (error: unknown) {
  let errorDetails: Record<string, unknown> = {};

  if (error instanceof Error) {
    errorDetails = {
      name: error.name,
      message: error.message,
      stack: error.stack,
    };
  } else if (typeof error === "object" && error !== null) {
    const err = error as Record<string, unknown>;

    for (const key of Object.getOwnPropertyNames(error)) {
      errorDetails[key] = err[key];
    }
  } else {
    errorDetails = { message: String(error) };
  }

  console.error("PRODUCT SAVE ERROR DETAILS:", errorDetails);
console.error("PRODUCT SAVE ERROR JSON:", JSON.stringify(errorDetails));

const errorMessage =
  errorDetails.message ||
  errorDetails.details ||
  errorDetails.hint ||
  JSON.stringify(errorDetails);

setMessage(`Product Save Failed: ${String(errorMessage)}`);
} finally {
  setSaving(false);
}
}

  async function deleteProduct(id: string) {
    if (!confirm("Are you sure you want to delete this product?")) return;

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("Product deleted successfully!");
    await loadData();
  }

  async function togglePublish(product: Product) {
    const { error } = await supabase
      .from("products")
      .update({
        is_published: !product.is_published,
        updated_at: new Date().toISOString(),
      })
      .eq("id", product.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    await loadData();
  }

  async function removeImage(product: Product, imageUrl: string) {
    const updatedImages = product.image_urls.filter(
      (url) => url !== imageUrl
    );

    const { error } = await supabase
      .from("products")
      .update({ image_urls: updatedImages })
      .eq("id", product.id);

    if (error) {
      setMessage(error.message);
      return;
    }

    await loadData();
  }

  return (
    <div className="min-h-screen bg-[#ECE8E3] p-5 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#665552]">
              Products
            </h1>
            <p className="mt-1 text-sm text-[#A78A89]">
              Add, edit and manage your products
            </p>
          </div>

          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
              setMessage("");
            }}
            className="flex items-center gap-2 rounded-xl bg-[#B47377] px-5 py-3 text-sm font-semibold text-white hover:bg-[#A45F65]"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {message && (
          <div className="mb-5 rounded-xl border border-[#D3A6A5] bg-white p-4 text-sm text-[#665552]">
            {message}
          </div>
        )}

        {showForm && (
          <form
            onSubmit={saveProduct}
            className="mb-8 space-y-5 rounded-2xl border border-[#D3A6A5]/50 bg-white p-5 shadow-sm md:p-7"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-semibold text-[#665552]">
                {editingId ? "Edit Product" : "Add New Product"}
              </h2>

              <button type="button" onClick={resetForm}>
                <X className="text-[#665552]" />
              </button>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Product ID *
                </label>
                <input
                  required
                  value={form.product_id}
                  onChange={(e) =>
                    setForm({ ...form, product_id: e.target.value })
                  }
                  placeholder="Example: CCC001"
                  className="w-full rounded-xl border border-[#D3A6A5] p-3 outline-none focus:border-[#B47377]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Product Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter product name"
                  className="w-full rounded-xl border border-[#D3A6A5] p-3 outline-none focus:border-[#B47377]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Category *
                </label>
                <select
                  required
                  value={form.category_id}
                  onChange={(e) => {
  setForm({
    ...form,
    category_id: e.target.value,
    cloth_length: "",
    look_category: "",
    blouse_type: "",
    subcategory: "",
  });

  setBabyDressPricing(babyDressAgeGroups);
}}
                  className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                >
                  <option value="">Select Category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {isBabyDress ? (
  <div className="md:col-span-2 rounded-xl border border-[#D3A6A5] bg-[#FDF8F5] p-5">
    <h3 className="mb-4 font-semibold text-[#665552]">
      Baby Dress Age Group Pricing
    </h3>

    <div className="space-y-4">
      {babyDressPricing.map((item, index) => (
        <div
          key={item.age_group}
          className="grid grid-cols-2 items-center gap-4"
        >
          <label className="text-sm font-medium text-[#665552]">
            {item.age_group}
          </label>

          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              required
              value={item.price}
              onChange={(e) =>
                setBabyDressPricing((prev) =>
                  prev.map((priceItem, i) =>
                    i === index
                      ? { ...priceItem, price: e.target.value }
                      : priceItem
                  )
                )
              }
              placeholder="Enter price"
              className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
            />

            <span className="whitespace-nowrap text-sm text-[#665552]">
              onwards
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
) : (
  <div>
    <label className="mb-2 block text-sm font-medium text-[#665552]">
      Starting Price (₹) *
    </label>
    <input
      required
      type="number"
      min="0"
      step="0.01"
      value={form.price}
      onChange={(e) =>
        setForm({ ...form, price: e.target.value })
      }
      placeholder="Enter starting price"
      className="w-full rounded-xl border border-[#D3A6A5] p-3 outline-none"
    />
  </div>
)}
              {/* BLOUSE OPTIONS */}
              {isBlouse && (
                <div className="md:col-span-2 rounded-xl border border-[#D3A6A5] bg-[#FDF8F5] p-5">
                  <h3 className="mb-4 font-semibold text-[#665552]">
                    Blouse Options
                  </h3>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#665552]">
                      Blouse Type *
                    </label>

                    <select
                      required
                      value={form.blouse_type}
                      onChange={(e) =>
                        setForm({ ...form, blouse_type: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                    >
                      <option value="">Select Blouse Type</option>
                      {blouseTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* LEHENGA OPTIONS */}
              {isLehenga && (
                <div className="md:col-span-2 rounded-xl border border-[#D3A6A5] bg-[#FDF8F5] p-5">
                  <h3 className="mb-4 font-semibold text-[#665552]">
                    Lehenga Options
                  </h3>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#665552]">
                      Lehenga Type *
                    </label>

                    <select
                      required
                      value={form.subcategory}
                      onChange={(e) =>
                        setForm({ ...form, subcategory: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                    >
                      <option value="">Select Lehenga Type</option>
                      {lehengaTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* WESTERN DRESS OPTIONS */}
              {isWesternDress && (
                <div className="md:col-span-2 rounded-xl border border-[#D3A6A5] bg-[#FDF8F5] p-5">
                  <h3 className="mb-4 font-semibold text-[#665552]">
                    Western Dress Options
                  </h3>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-[#665552]">
                      Western Dress Type *
                    </label>

                    <select
                      required
                      value={form.subcategory}
                      onChange={(e) =>
                        setForm({ ...form, subcategory: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                    >
                      <option value="">Select Western Dress Type</option>
                      {westernDressTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* ANARKALI OPTIONS */}
              {isAnarkali && (
                <div className="md:col-span-2 rounded-xl border border-[#D3A6A5] bg-[#FDF8F5] p-5">
                  <h3 className="mb-4 font-semibold text-[#665552]">
                    Anarkali Options
                  </h3>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#665552]">
                        Cloth Length *
                      </label>

                      <select
                        required
                        value={form.cloth_length}
                        onChange={(e) =>
                          setForm({ ...form, cloth_length: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                      >
                        <option value="">Select Cloth Length</option>
                        <option value="5 Metres">5 Metres</option>
                        <option value="10 Metres">10 Metres</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-medium text-[#665552]">
                        Look Category *
                      </label>

                      <select
                        required
                        value={form.look_category}
                        onChange={(e) =>
                          setForm({ ...form, look_category: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 outline-none"
                      >
                        <option value="">Select Look</option>
                        <option value="Grand Look">Grand Look</option>
                        <option value="Simple Look">Simple Look</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* AVAILABLE SIZES */}
              {!isBlouse && (
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#665552]">
                    Available Sizes
                  </label>

                  <input
                    value={form.sizes}
                    onChange={(e) =>
                      setForm({ ...form, sizes: e.target.value })
                    }
                    placeholder="Example: S, M, L, XL"
                    className="w-full rounded-xl border border-[#D3A6A5] p-3 outline-none"
                  />

                  <p className="mt-1 text-xs text-[#A78A89]">
                    Comma use panni sizes separate pannunga.
                  </p>
                </div>
              )}

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-[#665552]">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Product description"
                  className="w-full rounded-xl border border-[#D3A6A5] p-3 outline-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#665552]">
                  <Upload size={17} /> Product Images
                </label>

                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) =>
                    setImages(Array.from(e.target.files || []))
                  }
                  className="w-full rounded-xl border border-[#D3A6A5] bg-white p-3 text-sm"
                />

                <p className="mt-1 text-xs text-[#A78A89]">
                  Multiple images select pannalam.
                </p>

              {images.length > 0 && (
  <div className="mt-4">
    <p className="mb-3 text-sm font-medium text-[#665552]">
      {images.length} image(s) selected
    </p>

    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {imagePreviews.map((preview, index) => (
        <div
          key={`${preview}-${index}`}
          className="relative overflow-hidden rounded-xl border border-[#D3A6A5] bg-[#F7F2EF]"
        >
          <img
            src={preview}
            alt={`Selected product ${index + 1}`}
            className="h-36 w-full object-cover"
          />

          <button
            type="button"
            onClick={() =>
              setImages((prev) =>
                prev.filter((_, i) => i !== index)
              )
            }
            className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white shadow-md hover:bg-red-700"
            title="Remove image"
          >
            <X size={16} />
          </button>

          <p className="truncate px-2 py-2 text-xs text-[#665552]">
            {images[index]?.name}
          </p>
        </div>
      ))}
    </div>
  </div>
)}
              </div>

              {editingId && (
                <div className="md:col-span-2">
                  <p className="mb-2 text-sm font-medium text-[#665552]">
                    Existing Images
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {products
                      .find((p) => p.id === editingId)
                      ?.image_urls.map((url) => (
                        <div key={url} className="relative">
                          <img
                            src={url}
                            alt="Product"
                            className="h-24 w-24 rounded-lg border object-contain"
                          />

                          <button
                            type="button"
                            onClick={() => {
                              const product = products.find(
                                (p) => p.id === editingId
                              );
                              if (product) removeImage(product, url);
                            }}
                            className="absolute -right-2 -top-2 rounded-full bg-red-600 p-1 text-white"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <label className="flex items-center gap-3 text-sm font-medium text-[#665552] md:col-span-2">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      is_published: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-[#B47377]"
                />
                Publish this product on website
              </label>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-[#B47377] px-7 py-3 font-semibold text-white disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Product"
                    : "Save Product"}
              </button>

              <button
                type="button"
                onClick={resetForm}
                className="rounded-xl border border-[#D3A6A5] px-7 py-3 text-[#665552]"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <p className="py-12 text-center text-[#665552]">
            Loading products...
          </p>
        ) : products.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center text-[#A78A89]">
            No products added yet.
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-2xl border border-[#D3A6A5]/40 bg-white shadow-sm"
              >
                <div className="flex h-56 items-center justify-center bg-[#F7F2EF] p-3">
                  {product.image_urls?.[0] ? (
                    <img
                      src={product.image_urls[0]}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <span className="text-sm text-[#A78A89]">
                      No Image
                    </span>
                  )}
                </div>

                <div className="space-y-3 p-4">
                  <div>
                    <p className="text-xs text-[#A78A89]">
                      {product.product_id}
                    </p>

                    <h3 className="font-serif text-lg font-semibold text-[#665552]">
                      {product.name}
                    </h3>
{product.baby_dress_pricing?.length ? (
  <div className="mt-2 space-y-1">
    <p className="text-sm font-semibold text-[#B47377]">
      Age-wise Pricing
    </p>

    {product.baby_dress_pricing.map((item) => (
      <div
        key={item.age_group}
        className="flex items-center justify-between text-xs text-[#665552]"
      >
        <span>{item.age_group}</span>
        <span className="font-semibold">
          ₹{Number(item.price).toLocaleString("en-IN")} onwards
        </span>
      </div>
    ))}
  </div>
) : (
  <p className="text-sm font-semibold text-[#B47377]">
    ₹{Number(product.price).toLocaleString("en-IN")} onwards
  </p>
)}

                    <p className="text-xs text-[#A78A89]">
                      {categories.find(
                        (c) => c.id === product.category_id
                      )?.name || "No Category"}
                    </p>

                    {product.blouse_type && (
                      <p className="mt-1 text-xs text-[#A78A89]">
                        Blouse: {product.blouse_type}
                      </p>
                    )}

                    {product.subcategory && (
                      <p className="mt-1 text-xs text-[#A78A89]">
                        {categories.find((c) => c.id === product.category_id)?.name === "Western Dress"
                          ? `Western Dress Type: ${product.subcategory}`
                          : `Lehenga Type: ${product.subcategory}`}
                      </p>
                    )}

                    {product.cloth_lengths?.length ? (
                      <p className="mt-1 text-xs text-[#A78A89]">
                        Cloth: {product.cloth_lengths.join(", ")}
                      </p>
                    ) : null}

                    {product.look_category && (
                      <p className="text-xs text-[#A78A89]">
                        Look: {product.look_category}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => togglePublish(product)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        product.is_published
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {product.is_published ? "Published" : "Unpublished"}
                    </button>

                    <span className="text-xs text-[#A78A89]">
                      {product.image_urls?.length || 0} images
                    </span>
                  </div>

                  <div className="flex gap-2 border-t border-[#ECE8E3] pt-3">
                    <button
                      onClick={() => editProduct(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#EAD6C6] py-2 text-sm text-[#665552]"
                    >
                      <Pencil size={15} /> Edit
                    </button>

                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-sm text-red-600"
                    >
                      <Trash2 size={15} /> Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
   );
}