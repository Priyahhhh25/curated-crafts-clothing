
"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Menu,
  ArrowRight,
  MessageCircle,
  UserRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "framer-motion";
import { supabase } from "./lib/supabase";
import Link from "next/link";

const categoryImages: Record<string, string> = {
  Blouse:
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900",
  Lehenga:
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=900",
  Salwar:
    "https://images.unsplash.com/photo-1583391733956-6c78276477e7?w=900",
  "Baby Dress":
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
  "Western Dress":
    "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900",
  Anarkali:
    "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=900",
};

const blouseTypes = [
  "Normal Blouse",
  "Pattern Blouse",
  "Padded Pattern Blouse",
  "Grand Look",
  "Bridal Blouse",
];

const customerWorkTypes = [
  "Net",
  "Thread",
  "Pearl",
  "Zardosi",
  "French Knot",
  "Beads",
  "Curdana",
  "Sequence",
];

const showcaseSubtitles: Record<string, string> = {
  Blouse: "CRAFTED WITH LOVE",
  Lehenga: "TIMELESS ELEGANCE",
  Anarkali: "GRACE IN EVERY DETAIL",
  Salwar: "BEAUTY IN TRADITION",
  "Baby Dress": "MADE WITH LOVE",
  "Western Dress": "MODERN ELEGANCE",
};
type Category = {
  id: string;
  name: string;
  image_url?: string | null;
};

type Product = {
  id: string;
  product_id: string;
  name: string;
  category_id: string | null;
  description: string | null;
  price: number;
  sizes: string[] | null;
  image_urls: string[] | null;
  blouse_type?: string | null;
  subcategory?: string | null;
  cloth_lengths?: string[] | null;
  look_category?: string | null;
    baby_dress_pricing?: {
    age_group: string;
    price: number;
  }[] | null;
  is_published: boolean;
  created_at?: string;
};

type CartItem = {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  category: string;
  workTypes: string[];
    ageGroup?: string;
};

export default function Home() {
  const boutiqueEntranceRef = useRef<HTMLElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileName, setProfileName] = useState("");
const [profilePhone, setProfilePhone] = useState("");
const [profileAddress, setProfileAddress] = useState("");
const [profileEditing, setProfileEditing] = useState(false);

const openProfile = () => {
  const savedProfile = localStorage.getItem("ccc-customer-profile");

  if (savedProfile) {
    const profile = JSON.parse(savedProfile);

    setProfileName(profile.name || "");
    setProfilePhone(profile.phone || "");
    setProfileAddress(profile.address || "");
    setProfileEditing(false);
  } else {
    setProfileEditing(true);
  }

  setProfileOpen(true);
};

const { scrollYProgress: boutiqueProgress } = useScroll({
  target: boutiqueEntranceRef,
  offset: ["start start", "end end"],
});


const leftDoorX = useTransform(
  boutiqueProgress,
  [0, 0.18, 0.28],
  ["0%", "-100%", "-100%"]
);

const rightDoorX = useTransform(
  boutiqueProgress,
  [0, 0.18, 0.28],
  ["0%", "100%", "100%"]
);

const boutiqueZoom = useTransform(
  boutiqueProgress,
  [0, 0.25, 0.55],
  [1.3, 1.08, 1]
);

const boutiqueOverlay = useTransform(
  boutiqueProgress,
  [0, 0.18, 0.35],
  [0.75, 0.3, 0]
);

const boutiqueTextOpacity = useTransform(
  boutiqueProgress,
  [0, 0.1, 0.22],
  [1, 1, 0]
);

// Individual card reveal timing
const blouseReveal = useTransform(boutiqueProgress, [0.38, 0.48], [0, 1]);
const blouseY = useTransform(boutiqueProgress, [0.38, 0.48], [35, 0]);

const lehengaReveal = useTransform(boutiqueProgress, [0.47, 0.57], [0, 1]);
const lehengaY = useTransform(boutiqueProgress, [0.47, 0.57], [35, 0]);

const babyDressReveal = useTransform(boutiqueProgress, [0.56, 0.66], [0, 1]);
const babyDressY = useTransform(boutiqueProgress, [0.56, 0.66], [35, 0]);

const salwarReveal = useTransform(boutiqueProgress, [0.65, 0.75], [0, 1]);
const salwarY = useTransform(boutiqueProgress, [0.65, 0.75], [35, 0]);

const anarkaliReveal = useTransform(boutiqueProgress, [0.74, 0.84], [0, 1]);
const anarkaliY = useTransform(boutiqueProgress, [0.74, 0.84], [35, 0]);

const collectionTitleOpacity = useTransform(
  boutiqueProgress,
  [0.32, 0.43],
  [0, 1]
);

const collectionTitleY = useTransform(
  boutiqueProgress,
  [0.32, 0.43],
  [35, 0]
);

const brandPhoto1Opacity = useTransform(boutiqueProgress, [0.40, 0.53], [0, 1]);
const brandPhoto1Y = useTransform(boutiqueProgress, [0.40, 0.53], [55, 0]);
const brandPhoto2Opacity = useTransform(boutiqueProgress, [0.52, 0.65], [0, 1]);
const brandPhoto2Y = useTransform(boutiqueProgress, [0.52, 0.65], [55, 0]);
const brandPhoto3Opacity = useTransform(boutiqueProgress, [0.64, 0.77], [0, 1]);
const brandPhoto3Y = useTransform(boutiqueProgress, [0.64, 0.77], [55, 0]);

const brandLine1Opacity = useTransform(boutiqueProgress, [0.72, 0.79], [0, 1]);
const brandLine1Y = useTransform(boutiqueProgress, [0.72, 0.79], [18, 0]);
const brandLine1Blur = useTransform(boutiqueProgress, [0.72, 0.79], ["blur(14px)", "blur(0px)"]);
const brandLine2Opacity = useTransform(boutiqueProgress, [0.76, 0.83], [0, 1]);
const brandLine2Y = useTransform(boutiqueProgress, [0.76, 0.83], [18, 0]);
const brandLine2Blur = useTransform(boutiqueProgress, [0.76, 0.83], ["blur(14px)", "blur(0px)"]);
const brandLine3Opacity = useTransform(boutiqueProgress, [0.80, 0.87], [0, 1]);
const brandLine3Y = useTransform(boutiqueProgress, [0.80, 0.87], [18, 0]);
const brandLine3Blur = useTransform(boutiqueProgress, [0.80, 0.87], ["blur(14px)", "blur(0px)"]);
const brandLine4Opacity = useTransform(boutiqueProgress, [0.84, 0.91], [0, 1]);
const brandLine4Y = useTransform(boutiqueProgress, [0.84, 0.91], [18, 0]);
const brandLine4Blur = useTransform(boutiqueProgress, [0.84, 0.91], ["blur(14px)", "blur(0px)"]);
const brandLine5Opacity = useTransform(boutiqueProgress, [0.88, 0.96], [0, 1]);
const brandLine5Y = useTransform(boutiqueProgress, [0.88, 0.96], [18, 0]);
const brandLine5Blur = useTransform(boutiqueProgress, [0.88, 0.96], ["blur(14px)", "blur(0px)"]);


const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const [categories, setCategories] = useState<Category[]>([]);
const heroShowcase = [
  {
    id: "blouse",
    name: "Elegant Blouse  Collection",
    subtitle: "ELEGANT BLOUSE DESIGNS",
    image: "/hero/blouse.jpeg",
  },
  {
    id: "lehenga",
    name: "Lehenga Collection",
    subtitle: "BEAUTIFUL LEHENGA DESIGNS",
    image: "/hero/lehenga.jpeg",
  },
  {
    id: "baby-dress",
    name: "Baby Dress Collection",
    subtitle: "ADORABLE BABY DRESS DESIGNS",
    image: "/hero/baby-dress.jpeg",
  },
  {
    id: "salwar",
    name: "Salwar Collection",
    subtitle: "ELEGANT SALWAR DESIGNS",
    image: "/hero/salwar.jpeg",
  },
  {
    id: "anarkali",
    name: "Anarkali Collection",
    subtitle: "GRACEFUL ANARKALI DESIGNS",
    image: "/hero/anarkali.jpeg",
  },
  {
    id: "western-dress",
    name: "Western Dress Collection",
    subtitle: "TRENDY WESTERN COLLECTION",
    image: "/hero/western-dress.jpeg",
  },
];

const currentShowcase = heroShowcase[active] ?? heroShowcase[0];
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    null
  );
  const [showCategoryCollection, setShowCategoryCollection] = useState(false);
  const [selectedBlouseType, setSelectedBlouseType] = useState<string | null>(
    null
  );
const [selectedLehengaType, setSelectedLehengaType] = useState<string | null>(
  null
);
const [selectedWesternDressType, setSelectedWesternDressType] =
  useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const [selectedSizes, setSelectedSizes] = useState<
    Record<string, string>
  >({});
  const [productQuantities, setProductQuantities] = useState<
  Record<string, number>
>({});
const [selectedBabyAgeGroups, setSelectedBabyAgeGroups] = useState<
  Record<string, string>
>({});
  const [selectedWorkTypes, setSelectedWorkTypes] = useState<
    Record<string, string[]>
  >({});
  const [selectedProductImages, setSelectedProductImages] = useState<
    Record<string, number>
  >({});

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [directOrderProduct, setDirectOrderProduct] = useState<Product | null>(null);
  const [mounted, setMounted] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const [introMoving, setIntroMoving] = useState(false);

  useEffect(() => {
    setMounted(true);

    const moveTimer = window.setTimeout(() => {
      setIntroMoving(true);
    }, 1500);

    const finishTimer = window.setTimeout(() => {
      setIntroVisible(false);
    }, 3900);

    return () => {
      window.clearTimeout(moveTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  // Fetch active categories and published products from Supabase
  useEffect(() => {
    async function fetchStoreData() {
      setLoadingProducts(true);
      setLoadError("");

      const [categoryResult, productResult] = await Promise.all([
        supabase
          .from("categories")
          .select("id,name,image_url")
          .eq("is_active", true)
          .order("sort_order", { ascending: true }),

        supabase
          .from("products")
          .select("*")
          .eq("is_published", true)
          .order("created_at", { ascending: false }),
      ]);

      if (categoryResult.error) {
        setLoadError(categoryResult.error.message);
        setLoadingProducts(false);
        return;
      }

      if (productResult.error) {
        setLoadError(productResult.error.message);
        setLoadingProducts(false);
        return;
      }

      setCategories(categoryResult.data || []);
      setProducts(productResult.data || []);
      setLoadingProducts(false);
    }

    fetchStoreData();
  }, []);

useEffect(() => {
  if (heroShowcase.length <= 1) {
    setActive(0);
    return;
  }

  const timer = window.setInterval(() => {
    setActive((current) => (current + 1) % heroShowcase.length);
  }, 4500);

  return () => window.clearInterval(timer);
}, [heroShowcase.length]);

  const getCategoryName = (categoryId: string | null) => {
    return categories.find((category) => category.id === categoryId)?.name || "";
  };

  const getProductImage = (product: Product) => {
    return (
      product.image_urls?.[0] ||
      categoryImages[getCategoryName(product.category_id)] ||
      ""
    );
  };

  const categoryProducts = products.filter(
    (product) => getCategoryName(product.category_id) === selectedCategory
  );
const displayedProducts =
  selectedCategory === "Blouse" && selectedBlouseType
    ? categoryProducts.filter(
        (product) => product.blouse_type === selectedBlouseType
      )
    : selectedCategory === "Lehenga" && selectedLehengaType
    ? categoryProducts.filter(
        (product) => product.subcategory === selectedLehengaType
      )
    : selectedCategory === "Western Dress" && selectedWesternDressType
    ? categoryProducts.filter(
        (product) => product.subcategory === selectedWesternDressType
      )
    : categoryProducts;

  const startingPriceTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const toggleWorkType = (productId: string, workType: string) => {
    setSelectedWorkTypes((previous) => {
      const current = previous[productId] || [];

      return {
        ...previous,
        [productId]: current.includes(workType)
          ? current.filter((item) => item !== workType)
          : [...current, workType],
      };
    });
  };

  const addToCart = (product: Product) => {
    const quantity = productQuantities[product.id] || 0;

if (quantity <= 0) {
  alert("Please select at least 1 quantity!");
  return;
}
    const categoryName = getCategoryName(product.category_id);
    const isBlouse = categoryName === "Blouse";
const isBabyDress = categoryName === "Baby Dress";

const selectedAgeGroup = selectedBabyAgeGroups[product.id];

const selectedBabyPricing = product.baby_dress_pricing?.find(
  (item) => item.age_group === selectedAgeGroup
);
   const selectedSize =
  isBlouse || isBabyDress
    ? ""
    : selectedSizes[product.id] || "";

if (isBabyDress && !selectedAgeGroup) {
  alert("Please select an age group first!");
  return;
}

if (isBabyDress && !selectedBabyPricing) {
  alert("Price is not available for this age group. Please contact us!");
  return;
}

if (!isBlouse && !isBabyDress && !selectedSize) {
  alert("Please select a size first!");
  return;
}
    const workTypes = isBlouse
      ? selectedWorkTypes[product.id] || []
      : [];

const newItem: CartItem = {
  id: product.product_id,
  name: product.name,
  price: isBabyDress
    ? Number(selectedBabyPricing?.price)
    : Number(product.price),
  size: selectedSize,
  quantity,
  image: getProductImage(product),
  category: categoryName,
  workTypes,
  ageGroup: isBabyDress ? selectedAgeGroup : undefined,
};

  const itemKey = (item: CartItem) =>
  `${item.id}-${item.size}-${item.workTypes.join(",")}-${item.ageGroup || ""}`;

    setCart((previous) => {
      const existing = previous.find(
        (item) => itemKey(item) === itemKey(newItem)
      );

      if (existing) {
        return previous.map((item) =>
          itemKey(item) === itemKey(newItem)
           ? { ...item, quantity: item.quantity + newItem.quantity }
            : item
        );
      }

      return [...previous, newItem];
    });

    alert(`${product.name} added to bag!`);
  };

  const updateQuantity = (
    item: CartItem,
    change: number
  ) => {
   const key = `${item.id}-${item.size}-${item.workTypes.join(",")}-${item.ageGroup || ""}`;

    setCart((previous) =>
      previous
        .map((cartItem) =>
          `${cartItem.id}-${cartItem.size}-${cartItem.workTypes.join(",")}-${cartItem.ageGroup || ""}` ===
key
            ? { ...cartItem, quantity: cartItem.quantity + change }
            : cartItem
        )
        .filter((cartItem) => cartItem.quantity > 0)
    );
  };

  const removeCartItem = (item: CartItem) => {
    const key = `${item.id}-${item.size}-${item.workTypes.join(",")}-${item.ageGroup || ""}`;

    setCart((previous) =>
      previous.filter(
        (cartItem) =>
         `${cartItem.id}-${cartItem.size}-${cartItem.workTypes.join(",")}-${cartItem.ageGroup || ""}` !==
key
      )
    );
  };

const placeDirectWhatsAppOrder = async () => {
  if (!directOrderProduct) return;

  if (
    !customerName.trim() ||
    !customerPhone.trim() ||
    !customerAddress.trim()
  ) {
    alert("Please fill in all customer details!");
    return;
  }

  const product = directOrderProduct;
  const selectedAge = selectedBabyAgeGroups[product.id];

  const babyPrice = product.baby_dress_pricing?.find(
    (item) => item.age_group === selectedAge
  );

  const unitPrice = babyPrice
    ? Number(babyPrice.price)
    : Number(product.price);

  const quantity = productQuantities[product.id] || 0;
  const workTypes = selectedWorkTypes[product.id] || [];

  const orderItem = {
    product_id: product.product_id,
    name: product.name,
    price: unitPrice,
    quantity,
    image_urls: product.image_urls || [],
    size: selectedSizes[product.id] || "",
    age_group: selectedAge || "",
    work_types: workTypes,
  };
if (quantity <= 0) {
  alert("Please select at least 1 quantity!");
  return;
}
  const totalAmount = unitPrice * quantity;

  const { error } = await supabase.from("orders").insert({
    customer_name: customerName.trim(),
    customer_phone: customerPhone.trim(),
    customer_address: customerAddress.trim(),
    items: [orderItem],
    total_amount: totalAmount,
    status: "Pending Confirmation",
  });

  if (error) {
    console.error("ORDER SAVE ERROR:", error);
    alert("Order could not be saved. Please try again.");
    return;
  }

  const message = `Hello Swetha!

I would like to order this product.

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}

PRODUCT DETAILS
Product ID: ${product.product_id}
Product: ${product.name}
Price: ₹${unitPrice.toLocaleString("en-IN")}
Quantity: ${quantity}
Total: ₹${totalAmount.toLocaleString("en-IN")}
Size: ${orderItem.size}
Age Group: ${orderItem.age_group}
Work Types: ${workTypes.join(", ")}
Image URLs: ${(orderItem.image_urls || []).join(", ")}
Please confirm the final price and availability.`;

  window.open(
    `https://wa.me/918903294312?text=${encodeURIComponent(message)}`,
    "_blank"
  );

  setDirectOrderProduct(null);
};


const placeWhatsAppOrder = async () => {
  if (cart.length === 0) {
    alert("Your bag is empty!");
    return;
  }

  if (
    !customerName.trim() ||
    !customerPhone.trim() ||
    !customerAddress.trim()
  ) {
    alert("Please fill in all customer details!");
    return;
  }
if (cart.some((item) => item.quantity <= 0)) {
  alert("Please select at least 1 quantity for every product!");
  return;
}
  const orderItems = cart.map((item) => ({
    product_id: item.id,
    name: item.name,
    category: item.category,
    price: item.price,
    quantity: item.quantity,
    image: item.image || "",
    size: item.size || "",
    age_group: item.ageGroup || "",
    work_types: item.workTypes || [],
  }));

  const { error } = await supabase.from("orders").insert({
    customer_name: customerName.trim(),
    customer_phone: customerPhone.trim(),
    customer_address: customerAddress.trim(),
    items: orderItems,
    total_amount: startingPriceTotal,
    status: "Pending Confirmation",
  });

  if (error) {
    console.error("CART ORDER SAVE ERROR:", error);
    alert("Order could not be saved. Please try again.");
    return;
  }

  const message = `Hello Swetha!

I would like to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}

ORDER DETAILS

${cart
  .map(
    (item) => `Product: ${item.name}
Product ID: ${item.id}
Category: ${item.category}
Size: ${item.size || ""}
Age Group: ${item.ageGroup || ""}
Work Types: ${item.workTypes.join(", ")}
Image URL: ${item.image || ""}
Price: ₹${item.price.toLocaleString("en-IN")}
Quantity: ${item.quantity}
Amount: ₹${(item.price * item.quantity).toLocaleString("en-IN")}`
  )
  .join("\n\n")}

Starting Price Total: ₹${startingPriceTotal.toLocaleString("en-IN")}

Please confirm the final price and availability.`;

  window.open(
    `https://wa.me/918903294312?text=${encodeURIComponent(message)}`,
    "_blank"
  );
};

  return (
<main className="overflow-x-clip bg-[#ECE8E3] text-[#665552]">
      {/* CINEMATIC BRAND INTRO */}
      <AnimatePresence>
        {introVisible && (
          <motion.div
            key="brand-intro"
            initial={{ opacity: 1 }}
            animate={{ opacity: introMoving ? 0 : 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{
              opacity: {
                duration: introMoving ? 1.15 : 0.35,
                delay: introMoving ? 1.15 : 0,
                ease: "easeInOut",
              },
            }}
            className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#ECE8E3]"
          >
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.92,
                filter: "blur(18px)",
              }}
              animate={
                introMoving
                  ? {
                      opacity: 0,
                      x: "-38vw",
                      y: "-43vh",
                      scale: 0.48,
                      filter: "blur(0px)",
                    }
                  : {
                      opacity: 1,
                      scale: 1,
                      filter: "blur(0px)",
                    }
              }
              transition={
                introMoving
                  ? {
                      duration: 1.35,
                      ease: [0.22, 1, 0.36, 1],
                    }
                  : {
                      opacity: { duration: 1.1, ease: "easeOut" },
                      scale: { duration: 1.2, ease: "easeOut" },
                      filter: { duration: 1.2, ease: "easeOut" },
                    }
              }
              className="px-5 text-center"
            >
              <p className="mb-4 text-[9px] tracking-[6px] text-[#B47377] sm:text-xs sm:tracking-[8px]">
                A WORLD OF BEAUTIFUL CRAFTS
              </p>
              <h1 className="whitespace-nowrap font-serif text-3xl tracking-wide text-[#665552] sm:text-5xl md:text-6xl">
                Curated <span className="text-[#B47377]">Crafts</span>
              </h1>
              <p className="mt-3 text-[9px] tracking-[5px] text-[#A78A89] sm:text-xs sm:tracking-[7px]">
                & CLOTHING
              </p>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: 76 }}
                transition={{ duration: 1, delay: 0.8 }}
                className="mx-auto mt-7 h-px bg-[#B47377]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: introMoving ? 0.12 : 0 }}
              transition={{ duration: 1 }}
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#D3A6A5_0%,_transparent_58%)]"
            />
          </motion.div>
        )}
      </AnimatePresence>
      {/* NAVIGATION */}
      <nav className="fixed top-0 z-50 flex w-full items-center justify-between border-b border-[#A78A89]/30 bg-[#ECE8E3]/95 px-6 py-5 shadow-sm backdrop-blur-xl md:px-14">
        <motion.a
          href="#home"
          initial={{ opacity: 0, y: -8, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 2.45, ease: "easeOut" }}
          className="font-serif text-xl tracking-wider md:text-2xl"
        >
          Curated <span className="text-[#B47377]">Crafts</span>
          <span className="block text-center text-[9px] tracking-[5px]">
            & CLOTHING
          </span>
        </motion.a>

        <div className="hidden items-center gap-9 text-xs uppercase tracking-[2px] md:flex">
          <a href="#home" className="transition hover:text-[#B47377]">
            Home
          </a>
          <a href="#about" className="transition hover:text-[#B47377]">
            About
          </a>
          <a href="#shop" className="transition hover:text-[#B47377]">
            Shop
          </a>
          <a href="#contact" className="transition hover:text-[#B47377]">
            Contact
          </a>
        </div>


        <div className="flex items-center gap-5">
          <Link
  href="/my-orders"
  className="flex items-center gap-2"
>
  <ShoppingBag size={21} className="text-[#665552]" />
  <span className="hidden text-sm font-medium text-[#665552] sm:inline">
    My Orders
  </span>
</Link>
          <button
 onClick={openProfile}
  className="flex items-center gap-2"
  aria-label="My Profile"
>
  <UserRound size={21} className="text-[#665552]" />
  <span className="hidden text-sm font-medium text-[#665552] sm:inline">
    My Profile
  </span>
</button>
          <button
            onClick={() => setCartOpen(!cartOpen)}
            className="relative flex items-center gap-2"
            aria-label="Open shopping bag"
          >
            {mounted && (
              <ShoppingBag size={21} className="text-[#665552]" />
            )}
            <span className="text-sm font-medium text-[#665552]">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>
          </button>

          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {menuOpen && (
          <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-t border-[#A78A89]/30 bg-[#ECE8E3] p-7 text-[#665552] shadow-lg md:hidden">
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#shop" onClick={() => setMenuOpen(false)}>
              Shop
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </div>
        )}
      </nav>
{!showCategoryCollection && (
  <>
      {/* HERO FASHION SHOWCASE */}
      <section
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden bg-[#EAD6C6] px-6 pb-16 pt-32 md:px-16"
      >
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-y-0 right-0 z-0 flex w-full items-center justify-center md:w-[58%]"
        >
          {currentShowcase ? (
  <img
    src={currentShowcase.image}
    alt={currentShowcase.name}
    className="h-full w-full object-contain p-3 md:p-8"
  />
) : (
  <div className="flex h-full w-full items-center justify-center bg-[#EAD6C6]">
    <p className="font-serif text-2xl text-[#665552]">
      Our Collections
    </p>
  </div>
)}
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-[#ECE8E3]/95 via-[#ECE8E3]/80 to-transparent md:w-[48%]" />

        <div className="relative z-10 max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 text-xs tracking-[4px] text-[#B47377] md:tracking-[5px]"
          >
            ✦ PREMIUM BOUTIQUE COLLECTION ✦
          </motion.p>

          <motion.h1
            key={`title-${active}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-xl font-serif text-5xl leading-tight text-[#665552] md:text-7xl lg:text-8xl"
          >
            {currentShowcase?.name || "Discover Our Collections"}
          </motion.h1>

          <p className="mb-9 mt-6 text-xs tracking-[3px] text-[#A78A89] md:tracking-[4px]">
           {currentShowcase?.subtitle || "EXPLORE OUR DESIGNS"}
          </p>

          <a
            href="#shop"
            className="inline-flex items-center gap-4 border border-[#B47377] bg-[#B47377] px-7 py-4 text-xs tracking-[2px] text-[#ECE8E3] shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#A78A89] hover:bg-[#A78A89] md:px-8 md:tracking-[3px]"
          >
            EXPLORE COLLECTION
            <ArrowRight size={16} />
          </a>

          <div className="mt-14 flex gap-4">
       {heroShowcase.map((item, index) => (
  <button
    key={item.id}
    onClick={() => setActive(index)}
    className={`h-1 transition-all duration-500 ${
      active === index
        ? "w-20 bg-[#B47377]"
        : "w-12 bg-[#A78A89]/50 hover:bg-[#B47377]"
    }`}
    aria-label={`Show ${item.name}`}
  />
))}
          </div>
        </div>

        <div className="absolute bottom-8 right-8 z-10 hidden text-xs tracking-[4px] text-[#665552] md:block">
          SCROLL TO DISCOVER ↓
        </div>
      </section>
{/* IMMERSIVE BOUTIQUE ENTRANCE */}
<section
  ref={boutiqueEntranceRef}
  className="relative h-[230vh] bg-[#ECE8E3]"
>
  <div className="sticky top-0 h-screen overflow-hidden">



{/* BOUTIQUE INTERIOR */}
<motion.div
  style={{ scale: boutiqueZoom }}
  className="absolute inset-0 bg-[#ECE8E3]"
>
  {/* BRAND STORY SHOWCASE */}
  <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-8 sm:px-8 md:px-12">
    <motion.div
      style={{ opacity: collectionTitleOpacity, y: collectionTitleY }}
      className="w-full max-w-6xl text-center"
    >
      <p className="mb-2 text-[9px] font-medium tracking-[4px] text-[#B47377] sm:text-xs sm:tracking-[5px]">
        OUR CRAFT • OUR PASSION
      </p>

      <h2 className="font-serif text-2xl font-bold leading-tight text-[#665552] sm:text-4xl md:text-5xl">
        Where Tradition Meets Elegance
      </h2>

      <p className="mt-3 text-[10px] font-medium tracking-[2px] text-[#A78A89] sm:text-sm sm:tracking-[3px]">
        Passion, Creativity &amp; Perfection.
      </p>

      <div className="mx-auto mt-4 grid max-w-4xl grid-cols-3 items-center gap-2 sm:mt-6 sm:gap-4">
        {[
          {
            src: "/brand-gallery/boutique-1.jpeg",
            alt: "Curated Crafts and Clothing boutique photo one",
            opacity: brandPhoto1Opacity,
            y: brandPhoto1Y,
            delay: 0,
          },
          {
            src: "/brand-gallery/boutique-2.jpeg",
            alt: "Curated Crafts and Clothing boutique photo two",
            opacity: brandPhoto2Opacity,
            y: brandPhoto2Y,
            delay: 0.7,
          },
          {
            src: "/brand-gallery/boutique-3.jpeg",
            alt: "Curated Crafts and Clothing boutique photo three",
            opacity: brandPhoto3Opacity,
            y: brandPhoto3Y,
            delay: 1.4,
          },
        ].map((photo) => (
          <motion.div
            key={photo.src}
            style={{ opacity: photo.opacity, y: photo.y }}
            className="relative isolate aspect-square overflow-visible rounded-none"
          >
            {/* Warm brown glow stays behind each square photo */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: [0.45, 0.9, 0.45],
                scale: [0.92, 1.08, 0.92],
              }}
              transition={{
                duration: 4.5,
                delay: photo.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="pointer-events-none absolute -inset-5 -z-10 rounded-full bg-[#8B5E3C] blur-2xl"
            />
            <motion.img
              src={photo.src}
              alt={photo.alt}
              animate={{ y: [0, -9, 0] }}
              transition={{
                duration: 5,
                delay: photo.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10 h-full w-full rounded-none object-cover shadow-[0_0_18px_rgba(102,85,82,0.22)]"
            />
          </motion.div>
        ))}
      </div>

      <div className="mx-auto mt-4 max-w-4xl space-y-1.5 text-[9px] leading-relaxed text-[#665552] sm:mt-5 sm:space-y-2 sm:text-xs md:text-sm">
        {[
          {
            text: "🌸 Every blouse tells a beautiful story of tradition and style.",
            opacity: brandLine1Opacity,
            y: brandLine1Y,
            filter: brandLine1Blur,
          },
          {
            text: "✨ Thoughtfully crafted with passion, care, and creativity.",
            opacity: brandLine2Opacity,
            y: brandLine2Y,
            filter: brandLine2Blur,
          },
          {
            text: "🪡 Blending timeless designs with modern elegance.",
            opacity: brandLine3Opacity,
            y: brandLine3Y,
            filter: brandLine3Blur,
          },
          {
            text: "💗 Every detail is made to celebrate your unique beauty.",
            opacity: brandLine4Opacity,
            y: brandLine4Y,
            filter: brandLine4Blur,
          },
          {
            text: "🎀 At Curated Crafts & Clothing, we turn your vision into a beautiful creation.",
            opacity: brandLine5Opacity,
            y: brandLine5Y,
            filter: brandLine5Blur,
          },
        ].map((line) => (
          <motion.p
            key={line.text}
            style={{
              opacity: line.opacity,
              y: line.y,
              filter: line.filter,
            }}
          >
            {line.text}
          </motion.p>
        ))}
      </div>
    </motion.div>
  </div>
</motion.div>

    {/* LEFT DOOR */}
    <motion.div
      style={{ x: leftDoorX }}
      className="absolute inset-y-0 left-0 z-20 w-1/2 border-r border-[#D3A6A5]/40 bg-gradient-to-br from-[#665552] via-[#3C2929] to-[#241B1B] shadow-2xl"
    >
      <div className="absolute inset-4 border border-[#D3A6A5]/20" />
      <div className="absolute right-5 top-1/2 h-16 w-1 rounded-full bg-[#D3A6A5] shadow-[0_0_15px_#D3A6A5]" />
    </motion.div>

    {/* RIGHT DOOR */}
    <motion.div
      style={{ x: rightDoorX }}
      className="absolute inset-y-0 right-0 z-20 w-1/2 border-l border-[#D3A6A5]/40 bg-gradient-to-bl from-[#665552] via-[#3C2929] to-[#241B1B] shadow-2xl"
    >
      <div className="absolute inset-4 border border-[#D3A6A5]/20" />
      <div className="absolute left-5 top-1/2 h-16 w-1 rounded-full bg-[#D3A6A5] shadow-[0_0_15px_#D3A6A5]" />
    </motion.div>

    {/* ENTRANCE TITLE */}
    <motion.div
      style={{ opacity: boutiqueTextOpacity }}
      className="absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center text-white"
    >
      <p className="mb-5 text-[10px] tracking-[6px] text-[#EAD6C6] sm:text-xs">
        WELCOME TO OUR Store
      </p>

      <h2 className="font-serif text-4xl tracking-wide sm:text-6xl md:text-7xl">
        Step Into
        <span className="mt-2 block text-[#EAD6C6]">
          Our Shop
        </span>
      </h2>

      <p className="mt-6 text-xs tracking-[3px] text-white/75">
        DISCOVER BEAUTY IN EVERY DETAIL
      </p>

      <div className="mt-12 flex flex-col items-center gap-3">
        <span className="text-[9px] tracking-[4px] text-white/70">
          SCROLL TO ENTER
        </span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="h-10 w-px bg-[#EAD6C6]"
        />
      </div>
    </motion.div>

  </div>
</section>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-[#EAD6C6] px-6 py-24 text-[#665552] md:px-16 md:py-28"
      >
        <div className="mx-auto max-w-6xl">
          <motion.div
  initial={{
  opacity: 0,
  y: 80,
  scale: 0.94,
  filter: "blur(12px)",
}}
whileInView={{
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
}}
viewport={{ once: false, amount: 0.25 }}
transition={{
  duration: 1,
  delay: 0,
  ease: [0.22, 1, 0.36, 1],
}}
  className="mb-16 text-center"
>
  <p className="mb-4 text-xs tracking-[5px] text-[#B47377]">
    THE PEOPLE BEHIND THE BRAND
  </p>

  <h2 className="font-serif text-5xl md:text-6xl">
    Our Story
  </h2>

  <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#A78A89]">
    Behind every beautiful creation is a passion for
    craftsmanship, creativity and timeless style.
  </p>
</motion.div>

          <div className="grid gap-10 md:grid-cols-2">
            {[
              {
                name: "Swetha",
                photo: "/brand-gallery/swetha.jpeg",
                role: "Online Business",
                experience: "10 Years Experience",
                points: [
                  "10 years of experience in online business.",
                  "Passionate about building a smooth and trusted online shopping experience.",
                  "Focused on customer care, quality, and bringing beautiful designs to customers.",
                ],
                number: "01",
              },
              {
                name: "Pooja Sri",
                photo: "/brand-gallery/pooja-sri.jpeg",
                role: "Stitching Specialist",
                experience: "12 Years Experience",
                points: [
                  "12 years of professional stitching experience.",
                  "Specialises in neat, precise stitching and beautiful finishing.",
                  "From simple styles to customised and intricate designs, every creation is stitched with care.",
                ],
                number: "02",
              },
            ].map((person, index) => (
                           <motion.div
                key={person.name}
                initial={{
                  opacity: 0,
                  y: 80,
                  scale: 0.94,
                  filter: "blur(12px)",
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 1,
                  delay: index * 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group border border-[#A78A89]/40 bg-[#ECE8E3] p-7 text-center shadow-sm transition duration-500 hover:-translate-y-2 hover:shadow-xl md:p-8"
              >
                <div className="relative mx-auto mb-7 h-64 w-full max-w-xs overflow-hidden bg-[#D3A6A5]/20 shadow-[0_12px_30px_rgba(102,85,82,0.14)]">
                  <img
                    src={person.photo}
                    alt={`${person.name} - Curated Crafts & Clothing`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                <p className="mb-3 text-xs tracking-[4px] text-[#B47377]">
                  MEET {person.number}
                </p>
                <h3 className="font-serif text-4xl">{person.name}</h3>
                <p className="mt-3 text-sm">{person.role}</p>
                <div className="mx-auto my-5 h-px w-14 bg-[#D3A6A5]" />
                <p className="text-xs tracking-[3px] text-[#A78A89]">
                  {person.experience}
                </p>
                <div className="mt-6 space-y-3 text-left">
                  {person.points.map((point, pointIndex) => (
                    <motion.p
                      key={point}
                      initial={{
                        opacity: 0,
                        y: 14,
                        filter: "blur(10px)",
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.2 + pointIndex * 0.2,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="text-sm leading-7 text-[#665552]"
                    >
                      <span className="mr-2 text-[#B47377]">✦</span>
                      {point}
                    </motion.p>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* SHOP BY CATEGORY */}
<section
  id="shop"
  className="bg-[#ECE8E3] px-5 py-16 md:px-12 md:py-20"
>
  <motion.div
    initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="mb-10 text-center"
  >
    <motion.p
      initial={{ opacity: 0, letterSpacing: "1px" }}
      whileInView={{ opacity: 1, letterSpacing: "5px" }}
      viewport={{ once: true }}
      transition={{ duration: 1.2 }}
      className="mb-3 text-xs text-[#B47377]"
    >
      FIND YOUR STYLE
    </motion.p>

    <motion.h2
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="font-serif text-4xl text-[#665552] md:text-5xl"
    >
      Shop by Category
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="mt-4 text-sm text-[#A78A89]"
    >
      Discover something beautiful for every occasion.
    </motion.p>

    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: 65 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.5 }}
      className="mx-auto mt-5 h-px bg-[#D3A6A5]"
    />
  </motion.div>

  {loadingProducts ? (
    <p className="py-12 text-center text-[#A78A89]">
      Loading collections...
    </p>
  ) : (
    <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
    {categories.map((category, index) => (
        <motion.button
          type="button"
      onClick={() => {
  setSelectedCategory(category.name);
  setSelectedBlouseType(null);
  setSelectedLehengaType(null);
  setSelectedWesternDressType(null);

  window.scrollTo({
    top: 0,
    behavior: "instant",
  });

  setShowCategoryCollection(true);
}}
          key={category.id}
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.96,
            filter: "blur(16px)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          viewport={{ once: false, amount: 0.08, margin: "0px 0px -8% 0px" }}
          transition={{
            duration: 1.25,
            delay: index * 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{
            y: -5,
            transition: { duration: 0.3 },
          }}
          className="group relative h-[170px] overflow-hidden bg-[#D3A6A5] shadow-sm sm:h-[195px] md:h-[215px] xl:h-[230px]"
        >
          {category.image_url ? (
  <img
    src={category.image_url}
    alt={category.name}
    loading="lazy"
className="h-full w-full object-contain bg-[#ECE8E3] transition duration-700 ease-out group-hover:scale-105"
  />
) : (
  <div className="flex h-full w-full items-center justify-center bg-[#EAD6C6]">
    <span className="font-serif text-xl text-[#665552]">
      {category.name}
    </span>
  </div>
)}

          <div className="absolute inset-0 bg-gradient-to-t from-[#665552]/90 via-[#665552]/15 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />

          <div className="absolute bottom-4 left-4 text-left sm:bottom-6 sm:left-6">
            <p className="mb-2 text-[9px] tracking-[2px] text-[#EAD6C6] sm:text-[10px] sm:tracking-[3px]">
              {String(index + 1).padStart(2, "0")} / COLLECTION
            </p>

            <h3 className="font-serif text-xl text-[#ECE8E3] transition duration-300 group-hover:translate-x-1 sm:text-2xl">
             {category.name}
            </h3>

            <p className="mt-3 flex items-center gap-2 text-[10px] tracking-[2px] text-[#EAD6C6] opacity-0 transition duration-300 group-hover:opacity-100">
              EXPLORE
              <ArrowRight size={13} />
            </p>
          </div>
        </motion.button>
      ))}
    </div>
  )}
</section>
  </>
)}
 {/* PRODUCT GALLERY */}
     <AnimatePresence mode="wait">
  {selectedCategory && showCategoryCollection && (
      <motion.section
  key={selectedCategory}
  id="product-gallery"
  initial={{ opacity: 0, x: 100, filter: "blur(8px)" }}
  animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
  exit={{ opacity: 0, x: -100 }}
  transition={{
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  }}
 className="fixed inset-0 z-40 min-h-screen overflow-y-auto bg-[#ECE8E3] px-6 py-24"
>
          <div className="mx-auto max-w-6xl">
            <button
             onClick={() => {
  setShowCategoryCollection(false);
  setSelectedCategory(null);
  setSelectedBlouseType(null);
  setSelectedLehengaType(null);
  setSelectedWesternDressType(null);

  setTimeout(() => {
    document.getElementById("shop")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, 700);
}}
              className="mb-8 rounded-full bg-[#665552] px-6 py-3 text-white"
            >
              ← Back to Categories
            </button>

            <h2 className="mb-4 text-4xl font-bold text-[#665552]">
              {selectedCategory} Collection
            </h2>

            <p className="mb-10 text-[#A78A89]">
              Explore our latest {selectedCategory} designs.
            </p>

            {/* BLOUSE TYPE FILTERS */}
            {selectedCategory === "Blouse" && (
              <div className="mb-10">
                <h3 className="mb-5 font-serif text-2xl text-[#665552]">
                  Choose Blouse Type
                </h3>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => setSelectedBlouseType(null)}
                    className={`rounded-full border px-5 py-3 text-sm transition ${
                      selectedBlouseType === null
                        ? "border-[#665552] bg-[#665552] text-white"
                        : "border-[#D3A6A5] bg-white text-[#665552]"
                    }`}
                  >
                    All Blouses
                  </button>

                  {blouseTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedBlouseType(type)}
                      className={`rounded-full border px-5 py-3 text-sm transition ${
                        selectedBlouseType === type
                          ? "border-[#665552] bg-[#665552] text-white"
                          : "border-[#D3A6A5] bg-white text-[#665552]"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* WESTERN DRESS TYPE FILTERS */}
{selectedCategory === "Western Dress" && (
  <div className="mb-10">
    <h3 className="mb-5 font-serif text-2xl text-[#665552]">
      Choose Western Dress Type
    </h3>

    <div className="flex flex-wrap gap-3">
      {["All Products", "Gown", "Frock"].map((type) => {
        const isSelected =
          type === "All Products"
            ? selectedWesternDressType === null
            : selectedWesternDressType === type;

        return (
          <button
            key={type}
            onClick={() =>
              setSelectedWesternDressType(
                type === "All Products" ? null : type
              )
            }
            className={`rounded-full border px-5 py-3 text-sm transition ${
              isSelected
                ? "border-[#665552] bg-[#665552] text-white"
                : "border-[#D3A6A5] bg-white text-[#665552]"
            }`}
          >
            {type}
          </button>
        );
      })}
    </div>
  </div>
)}
          {/* LEHENGA TYPE FILTERS */}
{selectedCategory === "Lehenga" && (
  <div className="mb-10">
    <h3 className="mb-5 font-serif text-2xl text-[#665552]">
      Choose Lehenga Type
    </h3>

    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => setSelectedLehengaType(null)}
        className={`rounded-full border px-5 py-3 text-sm transition ${
          selectedLehengaType === null
            ? "border-[#665552] bg-[#665552] text-white"
            : "border-[#D3A6A5] bg-white text-[#665552]"
        }`}
      >
        All Products
      </button>

      {["Long Frock", "Netted Frock"].map((type) => (
        <button
          key={type}
          onClick={() => setSelectedLehengaType(type)}
          className={`rounded-full border px-5 py-3 text-sm transition ${
            selectedLehengaType === type
              ? "border-[#665552] bg-[#665552] text-white"
              : "border-[#D3A6A5] bg-white text-[#665552]"
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  </div>
)}
            {loadingProducts ? (
              <p className="py-12 text-center text-[#A78A89]">
                Loading products...
              </p>
            ) : loadError ? (
              <p className="rounded-xl bg-red-50 p-5 text-center text-red-700">
                Unable to load products: {loadError}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {displayedProducts.map((product) => {
                  const isBlouse = selectedCategory === "Blouse";
                  const image = getProductImage(product);
                  const productImages = (product.image_urls || [])
                    .filter((url) => Boolean(url))
                    .slice(0, 5);
                  const activeImageIndex = Math.min(
                    selectedProductImages[product.id] || 0,
                    Math.max(productImages.length - 1, 0)
                  );
                  const activeImage = productImages[activeImageIndex] || image;
                  const isBabyDress = selectedCategory === "Baby Dress";

const babyDressPricing = product.baby_dress_pricing || [];

const selectedBabyPrice = babyDressPricing.find(
  (item) => item.age_group === selectedBabyAgeGroups[product.id]
);
                  return (
                    <div
                      key={product.id}
                     className="mx-auto flex h-full w-full max-w-[360px] flex-col overflow-hidden rounded-2xl border border-[#D3A6A5]/40 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                      {/* ONE PRODUCT CARD WITH ITS OWN IMAGE GALLERY */}
                      <div className="bg-[#F7F3EF] p-3">
                        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-[#D3A6A5]/25 bg-white">
                          {activeImage ? (
                            <img
                              src={activeImage}
                              alt={`${product.name} - Image ${activeImageIndex + 1}`}
                              className="h-full w-full object-contain p-2"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#EAD6C6] text-sm text-[#A78A89]">
                              Image not available
                            </div>
                          )}
                          {productImages.length > 0 && (
                            <span className="absolute bottom-3 right-3 rounded-full bg-[#665552]/85 px-3 py-1 text-[11px] tracking-wide text-white">
                              {activeImageIndex + 1} / {productImages.length}
                            </span>
                          )}
                        </div>

                        {productImages.length > 1 && (
                          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                            {productImages.map((url, index) => (
                              <button
                                key={`${url}-${index}`}
                                type="button"
                                onClick={() =>
                                  setSelectedProductImages((previous) => ({
                                    ...previous,
                                    [product.id]: index,
                                  }))
                                }
                                aria-label={`View ${product.name} image ${index + 1}`}
                                aria-pressed={activeImageIndex === index}
                                className={`h-14 w-12 flex-shrink-0 overflow-hidden rounded-lg border-2 bg-white transition sm:h-16 sm:w-14 ${
                                  activeImageIndex === index
                                    ? "border-[#B47377] ring-2 ring-[#B47377]/20"
                                    : "border-transparent hover:border-[#D3A6A5]"
                                }`}
                              >
                                <img
                                  src={url}
                                  alt={`${product.name} thumbnail ${index + 1}`}
                                  className="h-full w-full object-contain"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-4">
<h3 className="mb-1 text-xl font-semibold text-[#665552]">                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-[#A78A89]">
                          Product ID: {product.product_id}
                        </p>
                        {selectedCategory === "Lehenga" && product.subcategory && (
  <p className="mt-1 text-sm text-[#A78A89]">
    Lehenga Type: {product.subcategory}
  </p>
)}
{selectedCategory === "Western Dress" && product.subcategory && (
  <p className="mt-1 text-sm text-[#A78A89]">
    Western Dress Type: {product.subcategory}
  </p>
)}
                        {isBlouse && product.blouse_type && (
                          <p className="mt-1 text-sm text-[#A78A89]">
                            Blouse Type: {product.blouse_type}
                          </p>
                        )}

                        {product.description && (
                          <p className="mt-3 text-sm leading-6 text-[#A78A89]">
                            {product.description}
                          </p>
                        )}

                       {isBabyDress ? (
  <div className="mt-4">
    <label className="block text-sm font-semibold text-[#665552]">
      Select Age Group
    </label>

    <select
      className="mt-2 w-full rounded-lg border border-[#D3A6A5] bg-[#ECE8E3] p-3 text-[#665552]"
      value={selectedBabyAgeGroups[product.id] || ""}
      onChange={(event) =>
        setSelectedBabyAgeGroups((previous) => ({
          ...previous,
          [product.id]: event.target.value,
        }))
      }
    >
      <option value="" disabled>
        Choose age group
      </option>

      {babyDressPricing.map((item) => (
        <option key={item.age_group} value={item.age_group}>
          {item.age_group}
        </option>
      ))}
    </select>

    <p className="mt-3 text-xl font-bold text-[#B47377]">
      {selectedBabyPrice
        ? `₹${Number(selectedBabyPrice.price).toLocaleString("en-IN")} onwards`
        : "Select age group to view price"}
    </p>
  </div>
) : (
  <p className="mt-3 text-xl font-bold text-[#B47377]">
    ₹{Number(product.price).toLocaleString("en-IN")} onwards
      </p>
)}
{/* SIZE - HIDDEN FOR BLOUSE AND BABY DRESS */}
                       {!isBlouse && !isBabyDress && (
                          <>
                            <label className="mt-4 block text-sm font-medium text-[#665552]">
                              Select Size
                            </label>

                            <select
                              className="mt-2 w-full rounded-lg border border-[#D3A6A5] bg-[#ECE8E3] p-3 text-[#665552]"
                              value={selectedSizes[product.id] || ""}
                              onChange={(event) =>
                                setSelectedSizes((previous) => ({
                                  ...previous,
                                  [product.id]: event.target.value,
                                }))
                              }
                            >
                              <option value="" disabled>
                                Choose your size
                              </option>

                              {(product.sizes || []).map((size) => (
                                <option key={size} value={size}>
                                  {size}
                                </option>
                              ))}
                            </select>
                          </>
                        )}

                        {/* CUSTOMER WORK TYPE SELECTION FOR BLOUSE */}
                        {isBlouse && (
                          <div className="mt-5">
                            <p className="mb-3 text-sm font-semibold text-[#665552]">
                              Select Work Types
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                              {customerWorkTypes.map((workType) => (
                                <label
                                  key={workType}
                                  className="flex cursor-pointer items-center gap-2 text-sm text-[#665552]"
                                >
                                  <input
                                    type="checkbox"
                                    checked={(
                                      selectedWorkTypes[product.id] || []
                                    ).includes(workType)}
                                    onChange={() =>
                                      toggleWorkType(product.id, workType)
                                    }
                                    className="accent-[#B47377]"
                                  />
                                  {workType}
                                </label>
                              ))}
                            </div>
                          </div>
                        )}

     {/* PRODUCT QUANTITY */}
<div className="mt-3 flex items-center justify-between">
  <label className="text-sm font-semibold text-[#665552]">
    Quantity
  </label>

  <div className="flex items-center gap-4">
    <button
      type="button"
      onClick={() =>
        setProductQuantities((previous) => ({
          ...previous,
          [product.id]:Math.max(
  0,
  (previous[product.id] || 0) - 1
),
        }))
      }
      className="h-9 w-9 rounded-full bg-[#EAD6C6] text-lg text-[#665552]"
    >
      −
    </button>

    <span className="min-w-5 text-center font-semibold text-[#665552]">
      {productQuantities[product.id] || 0}
    </span>

    <button
      type="button"
      onClick={() =>
        setProductQuantities((previous) => ({
          ...previous,
[product.id]: (previous[product.id] || 0) + 1,
        }))
      }
      className="h-9 w-9 rounded-full bg-[#EAD6C6] text-lg text-[#665552]"
    >
      +
    </button>
  </div>
</div>                  
<div className="mt-3 space-y-2">
  <button
    disabled={(productQuantities[product.id] || 0) <= 0}
    onClick={() => addToCart(product)}
    className="w-full rounded-full bg-[#665552] px-5 py-3 font-medium text-white transition hover:bg-[#B47377]"
  >
    <ShoppingBag className="mr-2 inline h-5 w-5" />
    Add to Bag
  </button>

  <button
  disabled={(productQuantities[product.id] || 0) <= 0}
    onClick={() => setDirectOrderProduct(product)}
    className="w-full rounded-full border border-[#B47377] bg-white px-5 py-3 font-medium text-[#665552] transition hover:bg-[#EAD6C6]"
  >
    <MessageCircle className="mr-2 inline h-5 w-5" />
    Order on WhatsApp
  </button>
</div>

                      </div>
                    </div>
                  );

                })}

                {displayedProducts.length === 0 && (
                  <p className="col-span-full py-16 text-center text-lg text-[#A78A89]">
                    No products available in this collection yet.
                  </p>
                )}
              </div>
            )}
          </div>
       </motion.section>
      )}
      </AnimatePresence>
{!showCategoryCollection && (
  <>
      {/* POLICIES */}
      <section className="bg-[#665552] px-6 py-20 text-center text-[#ECE8E3] md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-5 text-xs tracking-[5px] text-[#EAD6C6]">
            A LITTLE NOTE
          </p>

          <h2 className="font-serif text-3xl md:text-4xl">
            Made with care, delivered with love.
          </h2>

          <div className="mx-auto mt-12 grid max-w-4xl gap-10 text-sm sm:grid-cols-3">
            <div>
              <p className="mb-3 text-xs tracking-[3px] text-[#D3A6A5]">
                RETURNS
              </p>
              No Returns
            </div>

            <div>
              <p className="mb-3 text-xs tracking-[3px] text-[#D3A6A5]">
                PROCESSING
              </p>
              10–12 Days
            </div>

            <div>
              <p className="mb-3 text-xs tracking-[3px] text-[#D3A6A5]">
                SHIPPING
              </p>
              Charges Applicable
            </div>
          </div>
        </motion.div>
      </section>

{/* PROFILE SIDE DRAWER */}
<AnimatePresence>
  {profileOpen && (
    <>
      {/* Background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setProfileOpen(false)}
        className="fixed inset-0 z-[100] bg-black/40"
      />

      {/* Profile panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed right-0 top-0 z-[101] h-full w-full max-w-md overflow-y-auto bg-[#ECE8E3] p-7 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#A78A89]/30 pb-5">
          <h2 className="font-serif text-3xl text-[#665552]">
            My Profile
          </h2>

          <button
            onClick={() => setProfileOpen(false)}
            className="text-2xl text-[#665552]"
            aria-label="Close profile"
          >
            ×
          </button>
        </div>

        <div className="mt-10">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#EAD6C6]">
              <UserRound size={36} className="text-[#B47377]" />
            </div>

            <h3 className="mt-4 font-serif text-2xl text-[#665552]">
              {profileName || "Welcome!"}
            </h3>

            <p className="mt-1 text-sm text-[#A78A89]">
              Your Personal Profile
            </p>
          </div>

         
{profileEditing ? (
  <>
    <div className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-[#665552]">
          Full Name
        </label>
        <input
          type="text"
          value={profileName}
          onChange={(e) => setProfileName(e.target.value)}
          placeholder="Enter your name"
          className="w-full border border-[#D3A6A5] bg-white px-4 py-3 text-sm outline-none focus:border-[#B47377]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-[#665552]">
          Phone Number
        </label>
        <input
          type="tel"
          value={profilePhone}
          onChange={(e) => setProfilePhone(e.target.value)}
          placeholder="Enter your phone number"
          className="w-full border border-[#D3A6A5] bg-white px-4 py-3 text-sm outline-none focus:border-[#B47377]"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-[#665552]">
          Address
        </label>
        <textarea
          value={profileAddress}
          onChange={(e) => setProfileAddress(e.target.value)}
          placeholder="Enter your address"
          rows={4}
          className="w-full border border-[#D3A6A5] bg-white px-4 py-3 text-sm outline-none focus:border-[#B47377]"
        />
      </div>
    </div>

    <button
      type="button"
      onClick={() => {
        const profile = {
          name: profileName,
          phone: profilePhone,
          address: profileAddress,
        };

        localStorage.setItem(
          "ccc-customer-profile",
          JSON.stringify(profile)
        );

        setProfileEditing(false);
      }}
      className="mt-8 w-full bg-[#B47377] px-6 py-4 text-sm tracking-widest text-white transition hover:bg-[#A78A89]"
    >
      SAVE PROFILE
    </button>
  </>
) : (
  <>
    <div className="space-y-6">
      <h3 className="font-serif text-2xl text-[#B47377]">
        Welcome {profileName}!! ❤️
      </h3>

      <p className="text-sm text-[#A78A89]">
        Your profile has been saved successfully.
      </p>

      <div className="border-b border-[#D3A6A5]/50 pb-4">
        <p className="text-xs text-[#A78A89]">Name</p>
        <p className="mt-1 text-base text-[#665552]">{profileName}</p>
      </div>

      <div className="border-b border-[#D3A6A5]/50 pb-4">
        <p className="text-xs text-[#A78A89]">Phone</p>
        <p className="mt-1 text-base text-[#665552]">{profilePhone}</p>
      </div>

      <div className="border-b border-[#D3A6A5]/50 pb-4">
        <p className="text-xs text-[#A78A89]">Address</p>
        <p className="mt-1 whitespace-pre-wrap text-base text-[#665552]">
          {profileAddress}
        </p>
      </div>
    </div>

    <button
      type="button"
      onClick={() => setProfileEditing(true)}
      className="mt-8 w-full bg-[#B47377] px-6 py-4 text-sm tracking-widest text-white transition hover:bg-[#A78A89]"
    >
      EDIT PROFILE
    </button>
  </>
)}
</div>
      </motion.div>
    </>
  )}
</AnimatePresence>

{/* FOOTER */}
<footer
  id="contact"
  className="bg-[#EAD6C6] px-6 py-20 text-center text-[#665552]"
>
  <h2 className="font-serif text-4xl">
    Curated Crafts & Clothing
  </h2>

  <p className="mt-4 text-xs tracking-[4px] text-[#B47377]">
    CRAFTED WITH LOVE & ELEGANCE
  </p>

  <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#A78A89]">
    Celebrate your style with thoughtfully crafted designs
    and beautiful creations.
  </p>

 
<div className="mx-auto mt-10 flex max-w-xl flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
  {/* WHATSAPP BUTTON */}
  <a
    href="https://wa.me/918903294312"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-3 bg-[#B47377] px-8 py-4 text-sm text-[#ECE8E3] shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#A78A89] animate-[float_3s_ease-in-out_infinite]"
  >
    <MessageCircle size={18} />
    CONTACT ON WHATSAPP
  </a>

  {/* CONTACT NUMBER BOX */}
  <a
    href="tel:+918903294312"
    className="inline-flex items-center gap-3 bg-[#B47377] px-8 py-4 text-sm font-medium tracking-wide text-[#ECE8E3] shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#A78A89] animate-[float_3s_ease-in-out_infinite] [animation-delay:0.5s]"
  >
    CONTACT: 8903294312
  </a>
</div>

  {/* BOUTIQUE ADDRESSES */}
  <div className="mx-auto mt-16 max-w-5xl">
    <h3 className="mb-8 font-serif text-3xl">
      Our Boutique Locations
    </h3>

    <div className="grid gap-6 text-left md:grid-cols-2">

      {/* SWETHA ADDRESS */}
      <div className="border border-[#B47377]/30 bg-[#ECE8E3]/60 p-8 shadow-sm transition duration-300 hover:-translate-y-1">
        <h4 className="font-serif text-2xl text-[#B47377]">
          Swetha
        </h4>

        <p className="mt-2 text-xs tracking-[2px] text-[#A78A89]">
          BOUTIQUE LOCATION
        </p>

        <p className="mt-5 text-sm leading-7 text-[#665552]">
          📍 Ground Floor, No. 21, 10th Cross, 5th Main,
          Sampangirama Nagar, Bangalore - 560027.
        </p>

        <p className="mt-3 text-sm text-[#A78A89]">
          Near Padmashree Clinic.
        </p>
      </div>

      {/* POOJA SRI ADDRESS */}
      <div className="border border-[#B47377]/30 bg-[#ECE8E3]/60 p-8 shadow-sm transition duration-300 hover:-translate-y-1">
        <h4 className="font-serif text-2xl text-[#B47377]">
          Pooja Sri 
        </h4>

        <p className="mt-2 text-xs tracking-[2px] text-[#A78A89]">
          BOUTIQUE LOCATION
        </p>

        <p className="mt-5 text-sm leading-7 text-[#665552]">
          📍 Ground Floor, 17/6, Swasthik Cross Road,
          Shanthi Nagar, Bengaluru, Karnataka - 560027.
        </p>
      </div>

    </div>
  </div>

  <div className="mx-auto my-12 h-px max-w-4xl bg-[#A78A89]/30" />

  <p className="text-xs text-[#A78A89]">
    © 2026 Curated Crafts & Clothing. All rights reserved.
  </p>
</footer>

  </>
)}
      
      {/* SHOPPING CART */}
      {cartOpen && (
        <div className="fixed inset-0 z-[100] bg-black/40">
          <div className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-[#ECE8E3] p-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#665552]">
                My Shopping Bag
              </h2>

              <button
                onClick={() => setCartOpen(false)}
                className="text-2xl text-[#665552]"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <p className="text-center text-[#A78A89]">
                Your bag is empty.
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div
                  key={`${item.id}-${item.size}-${item.workTypes.join(",")}-${item.ageGroup || ""}`}
                    className="mb-5 rounded-xl bg-white p-4"
                  >
                    <h3 className="font-semibold text-[#665552]">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#A78A89]">
                      Product ID: {item.id}
                    </p>

                    {item.size && (
                      <p className="mt-1 text-sm text-[#A78A89]">
                        Size: {item.size}
                      </p>
                    )}
                    {item.ageGroup && (
  <p className="mt-1 text-sm text-[#A78A89]">
    Age Group: {item.ageGroup}
  </p>
)}

                    {item.workTypes.length > 0 && (
                      <p className="mt-1 text-sm text-[#A78A89]">
                        Work Types: {item.workTypes.join(", ")}
                      </p>
                    )}

                    <p className="mt-2 text-sm font-medium text-[#B47377]">
                      ₹{item.price.toLocaleString("en-IN")} onwards
                    </p>

                    <button
                      onClick={() => removeCartItem(item)}
                      className="mt-3 text-sm font-medium text-[#B47377] underline"
                    >
                      Remove
                    </button>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item, -1)}
                          className="h-8 w-8 rounded-full bg-[#EAD6C6] text-[#665552]"
                        >
                          −
                        </button>

                        <span className="font-semibold text-[#665552]">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(item, 1)}
                          className="h-8 w-8 rounded-full bg-[#EAD6C6] text-[#665552]"
                        >
                          +
                        </button>
                      </div>
              <p className="font-bold text-[#B47377]">
  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
</p>
                    </div>
                  </div>
                ))}

                <div className="mt-6 border-t border-[#D3A6A5] pt-5">
                  <p className="text-xl font-bold text-[#665552]">
                     Price Total: ₹
                    {startingPriceTotal.toLocaleString("en-IN")}
                  </p>

                  <p className="mt-2 text-xs leading-5 text-[#A78A89]">
                    This is an estimated starting-price total. Final price
                    will be confirmed by Swetha.
                  </p>
                </div>

                {/* CUSTOMER DETAILS */}
                <div className="mt-8 space-y-4 border-t border-[#D3A6A5] pt-6">
                  <h3 className="text-xl font-bold text-[#665552]">
                    Customer Details
                  </h3>

                  <input
                    type="text"
                    placeholder="Your Full Name"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={customerPhone}
                    onChange={(event) =>
                      setCustomerPhone(event.target.value)
                    }
                    className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
                  />

                  <textarea
                    placeholder="Full Delivery Address"
                    value={customerAddress}
                    onChange={(event) =>
                      setCustomerAddress(event.target.value)
                    }
                    rows={4}
                    className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
                  />
                </div>

                <button
                  onClick={placeWhatsAppOrder}
                  className="mt-6 w-full rounded-full bg-[#B47377] px-6 py-4 font-semibold text-white transition hover:bg-[#665552]"
                >
                  <MessageCircle className="mr-2 inline h-5 w-5" />
                  Order on WhatsApp
                </button>
              </>
            )}
          </div>
        </div>
      )}
      {/* DIRECT ORDER CUSTOMER DETAILS MODAL */}
{directOrderProduct && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
    <div className="w-full max-w-lg rounded-2xl bg-[#ECE8E3] p-6 shadow-2xl">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#665552]">
          Customer Details
        </h2>

        <button
          type="button"
          onClick={() => setDirectOrderProduct(null)}
          className="text-2xl font-bold text-[#665552]"
        >
          ×
        </button>
      </div>

      <p className="mb-4 text-sm text-[#A78A89]">
        Product: {directOrderProduct.name}
      </p>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Your Full Name"
          value={customerName}
          onChange={(event) => setCustomerName(event.target.value)}
          className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={customerPhone}
          onChange={(event) => setCustomerPhone(event.target.value)}
          className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
        />

        <textarea
          placeholder="Full Delivery Address"
          value={customerAddress}
          onChange={(event) => setCustomerAddress(event.target.value)}
          rows={4}
          className="w-full rounded-lg border border-[#D3A6A5] bg-white p-3 text-[#665552]"
        />

        <button
          type="button"
          onClick={placeDirectWhatsAppOrder}
          className="w-full rounded-full bg-[#B47377] px-6 py-4 font-semibold text-white transition hover:bg-[#665552]"
        >
          <MessageCircle className="mr-2 inline h-5 w-5" />
          Continue to WhatsApp
        </button>
      </div>
    </div>
  </div>
)}
    </main>
  );
}
