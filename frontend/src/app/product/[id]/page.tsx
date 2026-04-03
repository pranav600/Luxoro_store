"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import LXLoader from "@/components/ui/Loader";
import Toast from "@/components/ui/Toast";
import { FiArrowLeft, FiShoppingCart, FiShare2, FiHeart } from "react-icons/fi";

interface Product {
  _id: string;
  title: string;
  price: string;
  oldPrice?: string;
  image: string;
  category: string;
  description?: string;
  gender?: string;
  // Dynamic properties based on category
  summerType?: string;
  summerStyle?: string;
  winterType?: string;
  winterStyle?: string;
  royalType?: string;
  accessoriesType?: string;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toastOpen, setToastOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>("M");

  useEffect(() => {
    async function fetchProduct() {
      if (!id) return;

      setLoading(true);
      try {
        const baseURL =
          process.env.NEXT_PUBLIC_API_BASE_URL ||
          "https://luxoro-store-backend.onrender.com";

        const res = await fetch(`${baseURL}/api/products/${id}`);

        if (!res.ok) {
          throw new Error("Product not found");
        }

        const data = await res.json();
        setProduct(data);
        
        const isPerfume = 
          data.category?.toLowerCase().includes("perfume") || 
          data.accessoriesType?.toLowerCase().includes("perfume") || 
          data.title?.toLowerCase().includes("perfume") ||
          data.category?.toLowerCase().includes("fragrance");
          
        const isSocks = 
          data.accessoriesType?.toLowerCase().includes("socks") ||
          data.title?.toLowerCase().includes("socks");
          
        if (isPerfume) {
          setSelectedSize("50ml");
        } else if (isSocks) {
          setSelectedSize("OneSize");
        } else {
          setSelectedSize("M");
        }
        
      } catch (err: any) {
        setError(err.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    addToCart(
      {
        id: product._id + product.image + "-" + selectedSize, // Append size to make it unique
        name: `${product.title} (${selectedSize})`,
        price: parseFloat(product.price),
        image: product.image,
        quantity: 1,
      },
      () => setToastOpen(true),
    );
  };

  const handleBuyNow = () => {
    if (!product) return;

    addToCart({
      id: product._id + product.image + "-" + selectedSize,
      name: `${product.title} (${selectedSize})`,
      price: parseFloat(product.price),
      image: product.image,
      quantity: 1,
    });
    router.push("/cart");
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-white">
        <LXLoader size={64} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen pt-20 flex flex-col items-center justify-center bg-white p-4">
        <h1 className="text-2xl font-mono text-gray-800 mb-4">
          {error || "Product not found"}
        </h1>
        <button
          onClick={() => router.back()}
          className="px-6 py-2 bg-black text-white rounded-full font-mono hover:bg-gray-800 transition-colors">
          Go Back
        </button>
      </div>
    );
  }

  // Determine specific attributes to display
  const attributes = [
    { label: "Category", value: product.category },
    { label: "Gender", value: product.gender },
    {
      label: "Type",
      value:
        product.summerType ||
        product.winterType ||
        product.royalType ||
        product.accessoriesType,
    },
    { label: "Style", value: product.summerStyle || product.winterStyle },
  ].filter((attr) => attr.value);

  const isPerfumeProduct = 
    product.category?.toLowerCase().includes("perfume") || 
    product.accessoriesType?.toLowerCase().includes("perfume") || 
    product.title?.toLowerCase().includes("perfume") ||
    product.category?.toLowerCase().includes("fragrance");

  const isSocksProduct = 
    product.accessoriesType?.toLowerCase().includes("socks") ||
    product.title?.toLowerCase().includes("socks");

  let availableSizes = ["S", "M", "L", "XL"];
  if (isPerfumeProduct) {
    availableSizes = ["50ml", "100ml", "150ml"];
  } else if (isSocksProduct) {
    availableSizes = ["OneSize"];
  }

  return (
    <main className="min-h-screen pt-24 pb-16 bg-white selection:bg-black selection:text-white">
      <Toast
        open={toastOpen}
        message="Added to cart!"
        onClose={() => setToastOpen(false)}
      />

      <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
        {/* Breadcrumb / Back */}
        <div className="mb-8 flex items-center">
          <button
            onClick={() => router.back()}
            className="flex items-center text-sm text-gray-400 hover:text-black transition-colors font-mono tracking-wider uppercase cursor-pointer">
            <FiArrowLeft className="mr-3" /> Back to Collection
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">
          {/* Image Section - Takes more space */}
          <div className="w-full lg:w-[60%] xl:w-[65%]">
            <div className="relative h-[65vh] md:h-[75vh] lg:h-[85vh] w-full bg-[#f8f8f8] rounded-2xl overflow-hidden group">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain p-8 lg:p-12 transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <button
                className="absolute top-6 right-6 p-3 bg-white/80 backdrop-blur-md rounded-full shadow-sm text-gray-500 hover:text-red-500 transition-all active:scale-95 z-10"
                onClick={() => setIsLiked(!isLiked)}>
                <FiHeart
                  className={`w-6 h-6 transition-colors ${isLiked ? "fill-red-500 text-red-500" : ""}`}
                />
              </button>
            </div>
          </div>

          {/* Details Section - Sticky */}
          <div className="w-full lg:w-[40%] xl:w-[35%]">
            <div className="sticky top-32 flex flex-col h-full lg:h-[calc(100vh-160px)] pb-12 lg:pb-24">
              <div className="mb-3">
                {product.category && (
                  <span className="text-xs font-mono tracking-[0.2em] text-gray-500 uppercase">
                    {product.category}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold font-mono text-gray-900 mb-6 leading-tight uppercase tracking-tight">
                {product.title}
              </h1>

              <div className="flex items-end gap-6 mb-10">
                <span className="text-3xl lg:text-4xl font-medium font-mono text-black tracking-tight">
                  ₹{product.price}
                </span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl font-mono text-gray-400 line-through mb-1">
                      ₹{product.oldPrice}
                    </span>
                    <span className="text-sm font-bold font-mono text-green-600 bg-green-50/80 px-3 py-1.5 rounded-sm mb-1 tracking-wider">
                      {Math.round(
                        ((parseFloat(product.oldPrice) -
                          parseFloat(product.price)) /
                          parseFloat(product.oldPrice)) *
                          100,
                      )}
                      % OFF
                    </span>
                  </>
                )}
              </div>

              <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-bold font-mono text-black uppercase tracking-[0.1em]">
                    Size
                  </h3>
                </div>
                <div className="flex gap-3">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`flex-1 py-3 text-sm font-mono tracking-widest uppercase border transition-all duration-200 cursor-pointer ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-white text-gray-900 hover:border-black"
                      }`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8 mt-4 mb-10">
                <h3 className="text-sm font-bold font-mono text-black uppercase tracking-[0.1em] mb-6">
                  Details & Fit
                </h3>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
                  {attributes.map((attr, idx) => (
                    <div key={idx} className="flex flex-col border-l-2 border-gray-100 pl-4">
                      <dt className="text-xs text-gray-400 font-mono uppercase tracking-wider mb-1">
                        {attr.label}
                      </dt>
                      <dd className="text-base font-medium text-gray-900 font-mono capitalize">
                        {attr.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col gap-4 lg:mt-auto pt-6">
                <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-white border border-black text-black font-mono hover:bg-black hover:text-white transition-all duration-300 ease-out active:scale-[0.98] uppercase tracking-widest text-sm font-bold cursor-pointer">
                    <FiShoppingCart className="w-5 h-5" /> Add to Cart
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 px-8 py-4 bg-black text-white border border-black font-mono hover:bg-gray-900 transition-all duration-300 ease-out active:scale-[0.98] shadow-2xl shadow-black/20 uppercase tracking-widest text-sm font-bold cursor-pointer">
                    Buy Now
                  </button>
                </div>

                <div className="text-center mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <p className="text-xs text-black font-mono flex items-center justify-center gap-3 uppercase tracking-[0.15em] font-medium">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                    </span>
                    In Stock & Ready to Ship
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
