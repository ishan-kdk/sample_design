"use client";

import { useState } from "react";
import { ShoppingBag, Truck, RotateCcw, Shield, Star, MapPin } from "lucide-react";
import { clsx } from "clsx";
import SizeAdvisorDrawer from "./size-advisor/SizeAdvisorDrawer";
import { useSizeAdvisor } from "../hooks/useSizeAdvisor";

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  colors: Array<{ name: string; hex: string; image: string }>;
  sizes: string[];
}

const mockProduct: Product = {
  id: "SHOPORA-HOODIE-001",
  name: "Organic Cotton Hoodie",
  price: 89.00,
  originalPrice: 119.00,
  image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop",
  images: [
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop",
    "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=800&fit=crop",
  ],
  description: "Our signature organic cotton hoodie, crafted from 100% GOTS-certified organic cotton. Features a relaxed fit, dropped shoulders, and a brushed interior for exceptional comfort. Designed to be your everyday essential — soft, durable, and responsibly made.",
  features: [
    "100% GOTS-certified organic cotton",
    "Relaxed fit with dropped shoulders",
    "Brushed fleece interior",
    "Double-needle stitching for durability",
    "Pre-shrunk for consistent fit",
    "Made in Portugal",
  ],
  colors: [
    { name: "Sand", hex: "#F4E3D7", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop" },
    { name: "Navy", hex: "#2C3E50", image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop" },
    { name: "Coral", hex: "#FF6F61", image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&h=800&fit=crop" },
    { name: "Charcoal", hex: "#3D3D3D", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=800&fit=crop" },
  ],
  sizes: ["XS", "S", "M", "L", "XL", "XXL"],
};

export default function ProductPage() {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);

  const {
    isOpen,
    openDrawer,
    closeDrawer,
    step,
    measurements,
    bodyProfile,
    recommendedSize,
    allScores,
    estimatedMeasurements,
    fitAssessment,
    handleMeasurementsChange,
    handleBodyProfileChange,
    handleStepChange,
    handleSizeSelect,
    handleAddToCart,
  } = useSizeAdvisor({
    productId: mockProduct.id,
    productName: mockProduct.name,
    productPrice: mockProduct.price,
    productImage: mockProduct.image,
  });

  const currentColor = mockProduct.colors[selectedColor];
  const hasDiscount = mockProduct.originalPrice && mockProduct.originalPrice > mockProduct.price;
  const discountPercent = hasDiscount
    ? Math.round(((mockProduct.originalPrice! - mockProduct.price) / mockProduct.originalPrice!) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-off-white">
      {/* Size Advisor Drawer */}
      <SizeAdvisorDrawer
        isOpen={isOpen}
        onClose={closeDrawer}
        step={step as 1 | 2 | 3}
        onStepChange={handleStepChange}
        measurements={measurements}
        onMeasurementsChange={handleMeasurementsChange}
        bodyProfile={bodyProfile}
        onBodyProfileChange={handleBodyProfileChange}
        recommendedSize={recommendedSize}
        allScores={allScores}
        estimatedMeasurements={estimatedMeasurements}
        fitAssessment={fitAssessment}
        product={{
          id: mockProduct.id,
          name: mockProduct.name,
          price: mockProduct.price,
          image: currentColor.image,
        }}
        onAddToCart={handleAddToCart}
        onSizeSelect={handleSizeSelect}
      />

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <a href="/" className="text-xl font-bold text-navy-900" aria-label="SHOPORA Home">
                SHOPORA
              </a>
              <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
                <a href="#" className="text-sm font-medium text-zinc-600 hover:text-navy-900 transition-colors">Women</a>
                <a href="#" className="text-sm font-medium text-zinc-600 hover:text-navy-900 transition-colors">Men</a>
                <a href="#" className="text-sm font-medium text-zinc-600 hover:text-navy-900 transition-colors">Accessories</a>
                <a href="#" className="text-sm font-medium text-zinc-600 hover:text-navy-900 transition-colors">Sale</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors" aria-label="Search">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </button>
              <button className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors relative" aria-label="Cart (0 items)">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a2 2 0 00-2-2H6a2 2 0 00-2 2v4m8-11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h8a2 2 0 012 2v4m0 0l3 3m0 0l-3 3m3-3H3" /></svg>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral-500 text-white text-xs rounded-full flex items-center justify-center">0</span>
              </button>
              <button className="p-2 text-zinc-500 hover:text-zinc-900 transition-colors" aria-label="Account">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Product Page */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-100">
              <img
                src={mockProduct.images[activeImage]}
                alt={`${mockProduct.name} - ${currentColor.name}`}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              {hasDiscount && (
                <span className="absolute top-4 left-4 bg-coral-500 text-white text-sm font-semibold px-3 py-1 rounded-full">
                  -{discountPercent}%
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 overflow-x-auto pb-2">
              {mockProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={clsx(
                    "flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all",
                    idx === activeImage
                      ? "border-coral-500 ring-2 ring-coral-500 ring-offset-2"
                      : "border-transparent hover:border-zinc-300"
                  )}
                  aria-label={`View image ${idx + 1}`}
                  aria-current={idx === activeImage ? "true" : "false"}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Color Swatches */}
            <div>
              <p className="text-sm font-medium text-zinc-700 mb-3">Color</p>
              <div className="flex gap-3">
                {mockProduct.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(idx)}
                    className={clsx(
                        "relative w-10 h-10 rounded-full transition-transform",
                        idx === selectedColor
                          ? "scale-110 ring-2 ring-navy-900 ring-offset-2"
                          : "hover:scale-105"
                      )}
                    style={{ backgroundColor: color.hex }}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={idx === selectedColor}
                  >
                    {idx === selectedColor && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      </span>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-sm text-zinc-500 mt-2">{currentColor.name}</p>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm text-zinc-500" aria-label="Breadcrumb">
              <a href="#" className="hover:text-navy-900">Home</a>
              <span>/</span>
              <a href="#" className="hover:text-navy-900">Men</a>
              <span>/</span>
              <a href="#" className="hover:text-navy-900">Hoodies</a>
              <span>/</span>
              <span className="text-zinc-900" aria-current="page">{mockProduct.name}</span>
            </nav>

            <h1 className="text-3xl md:text-4xl font-bold text-zinc-900">{mockProduct.name}</h1>

            {/* Price */}
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-navy-900">${mockProduct.price.toFixed(2)}</span>
              {hasDiscount && (
                <>
                  <span className="text-2xl text-zinc-400 line-through">${mockProduct.originalPrice!.toFixed(2)}</span>
                  <span className="bg-coral-50 text-coral-700 text-sm font-semibold px-3 py-1 rounded-full">{discountPercent}% OFF</span>
                </>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" aria-label="Rated 4.8 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" aria-hidden="true" />
                ))}
              </div>
              <span className="text-sm font-medium text-zinc-700">4.8</span>
              <span className="text-sm text-zinc-500">(234 reviews)</span>
            </div>

            {/* Size Selector & Size Advisor */}
            <div className="space-y-4 pt-4 border-t border-zinc-200">
              <div className="flex items-center justify-between">
                <label htmlFor="size-select" className="text-sm font-medium text-zinc-700">Size</label>
                <button
                  type="button"
                  onClick={openDrawer}
                  className="flex items-center gap-2 text-sm font-medium text-coral-600 hover:text-coral-700 transition-colors"
                  aria-label="Open size advisor to find your perfect fit"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  What's my size?
                </button>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Available sizes">
                {mockProduct.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={clsx(
                        "px-4 py-2.5 text-sm font-medium rounded-xl border-2 transition-all min-w-[48px]",
                        selectedSize === size
                          ? "border-navy-900 bg-navy-900 text-white"
                          : "border-zinc-200 text-zinc-700 hover:border-zinc-400 hover:bg-zinc-50"
                      )}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>

              {selectedSize && recommendedSize && (
                <p className="text-sm text-zinc-600" role="status" aria-live="polite">
                  Based on your profile, we recommend <strong className="text-navy-900">{recommendedSize}</strong>. You selected <strong className="text-navy-900">{selectedSize}</strong>.
                </p>
              )}

              {!selectedSize && (
                <p className="text-sm text-zinc-500">Please select a size to continue</p>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label htmlFor="quantity" className="text-sm font-medium text-zinc-700 w-16">Qty</label>
              <div className="flex items-center border border-zinc-200 rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2.5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                </button>
                <input
                  type="number"
                  id="quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border-x border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-500 text-zinc-900 font-medium"
                  min="1"
                  max="10"
                  aria-label="Quantity"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(10, quantity + 1))}
                  className="px-4 py-2.5 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500"
                  aria-label="Increase quantity"
                  disabled={quantity >= 10}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              type="button"
              onClick={() => selectedSize && handleAddToCart(selectedSize)}
              disabled={!selectedSize}
              className={clsx(
                "w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2",
                "focus:outline-none focus:ring-2 focus:ring-offset-2",
                selectedSize
                  ? "bg-coral-500 text-white hover:bg-coral-600 focus:ring-coral-500"
                  : "bg-zinc-200 text-zinc-400 cursor-not-allowed"
              )}
              aria-label={selectedSize ? `Add ${mockProduct.name} size ${selectedSize} to cart` : "Select a size first"}
            >
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              Add to Cart — ${mockProduct.price.toFixed(2)}
            </button>

            {/* Trust Signals */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-200">
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="p-2 bg-emerald-50 rounded-lg"><Truck className="w-5 h-5 text-emerald-600" /></div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">Free Shipping</p>
                  <p className="text-xs text-zinc-500">On orders over $100</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="p-2 bg-coral-50 rounded-lg"><RotateCcw className="w-5 h-5 text-coral-600" /></div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">Free Returns</p>
                  <p className="text-xs text-zinc-500">Within 30 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="p-2 bg-navy-50 rounded-lg"><Shield className="w-5 h-5 text-navy-600" /></div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">Secure Checkout</p>
                  <p className="text-xs text-zinc-500">SSL encrypted</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                <div className="p-2 bg-amber-50 rounded-lg"><MapPin className="w-5 h-5 text-amber-600" /></div>
                <div>
                  <p className="text-sm font-medium text-zinc-900">Made in Portugal</p>
                  <p className="text-xs text-zinc-500">Responsibly crafted</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description & Details */}
        <div className="mt-16">
          <div className="border-t border-zinc-200 pt-8">
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Product Details</h2>
            <div className="prose prose-zinc max-w-none">
              <p className="text-zinc-600 leading-relaxed mb-6">{mockProduct.description}</p>
              <h3 className="text-lg font-semibold text-zinc-900 mb-3">Features</h3>
              <ul className="list-disc list-inside space-y-2 text-zinc-600">
                {mockProduct.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Care Instructions */}
          <div className="border-t border-zinc-200 pt-8 mt-8">
            <h3 className="text-lg font-semibold text-zinc-900 mb-4">Care Instructions</h3>
            <div className="grid sm:grid-cols-2 gap-4 text-zinc-600">
              <p>Machine wash cold, gentle cycle</p>
              <p>Tumble dry low</p>
              <p>Do not bleach</p>
              <p>Iron low if needed</p>
              <p>Do not dry clean</p>
              <p>Wash with similar colors</p>
            </div>
          </div>

          {/* Sustainability */}
          <div className="border-t border-zinc-200 pt-8 mt-8">
            <h3 className="text-lg font-semibold text-zinc-900 mb-4 flex items-center gap-2">
              <span className="p-1.5 bg-emerald-50 rounded"><svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg></span>
              Sustainability
            </h3>
            <p className="text-zinc-600 leading-relaxed">
              This garment is made from 100% GOTS-certified organic cotton, grown without harmful pesticides or synthetic fertilizers.
              Our manufacturing partner in Portugal operates on renewable energy and ensures fair wages and safe working conditions for all employees.
              The fabric is dyed using low-impact, OEKO-TEX certified dyes that are free from harmful substances.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-zinc-900 text-zinc-300 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-white font-semibold mb-4">SHOPORA</h4>
              <p className="text-sm leading-relaxed">Sustainable fashion for the modern wardrobe. Quality essentials made responsibly.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Women</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Men</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-zinc-800 mt-8 pt-8 text-center text-sm">
            <p>&copy; 2024 SHOPORA. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}