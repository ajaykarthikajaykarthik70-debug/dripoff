import React, { useState, useEffect } from 'react';
import {
  Heart,
  Plus,
  Minus,
  Ruler,
  Shield,
  ChevronDown,
  ChevronUp,
  Share2,
  ZoomIn,
  ArrowLeft,
  Bell,
  Check,
  AlertTriangle,
  Package,
} from 'lucide-react';
import { ProductRow } from '../types/database';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { productService } from '../services/productService';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { ImageZoomLightbox } from '../components/ImageZoomLightbox';
import { RestockWaitlistModal } from '../components/RestockWaitlistModal';
import { ScrollReveal } from '../components/ScrollAnimations';

export const ProductDetailsPage: React.FC = () => {
  const {
    selectedProductId,
    addToCart,
    toggleWishlist,
    isInWishlist,
    setIsSizeGuideOpen,
    showToast,
    navigateTo,
  } = useShop();

  const product: ProductRow =
    SAMPLE_PRODUCTS.find((p) => p.id === selectedProductId) || SAMPLE_PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState<ProductRow[]>([]);

  // Accordion state
  const [openSections, setOpenSections] = useState<{ [key: string]: boolean }>({
    specs: true,
    details: false,
    care: false,
    delivery: false,
  });

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Sync state on product change
  useEffect(() => {
    setActiveImageIndex(0);
    // Select first in-stock size if available, otherwise first size
    const firstInStockSize = product.sizes.find((sz) => (product.size_stock?.[sz] ?? 0) > 0);
    setSelectedSize(firstInStockSize || product.sizes[0] || 'M');
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);

    // Fetch related products via service layer
    productService.getRelatedProducts(product.id, 4).then(setRelatedProducts);
  }, [product.id]);

  const isSaved = isInWishlist(product.id);
  const isProductSoldOut = !product.is_available || product.total_stock === 0;

  // Selected size stock check
  const stockForSelectedSize = product.size_stock?.[selectedSize] ?? 0;
  const isSizeSoldOut = isProductSoldOut || stockForSelectedSize === 0;
  const isSizeLowStock = !isSizeSoldOut && stockForSelectedSize <= 3;

  const hasDiscount = Boolean(product.original_price && product.original_price > product.price);
  const discountSavings = hasDiscount && product.original_price ? product.original_price - product.price : 0;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link Copied', 'Product link copied to clipboard.');
  };

  const handleColorSelect = (colorName: string, imageIndex?: number) => {
    setSelectedColor(colorName);
    if (typeof imageIndex === 'number' && product.images[imageIndex]) {
      setActiveImageIndex(imageIndex);
    }
  };

  const handleAddToCart = () => {
    if (isSizeSoldOut) {
      setIsWaitlistOpen(true);
      return;
    }
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Breadcrumb Navigation Bar */}
      <div className="border-b border-zinc-900 bg-zinc-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs font-mono-num text-zinc-400">
          <button
            onClick={() => navigateTo('shop')}
            className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>RETURN TO COMPLETE CATALOG</span>
          </button>
          <div className="hidden sm:flex items-center gap-2 text-zinc-600">
            <span>THE DRIP OFF</span>
            <span>/</span>
            <button
              onClick={() => navigateTo('category', { categorySlug: product.category_slug })}
              className="uppercase hover:text-white transition-colors cursor-pointer"
            >
              {product.category_name}
            </button>
            <span>/</span>
            <span className="text-zinc-300 font-bold">{product.sku}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* LEFT: Multi-Image Stage & Zoom */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Stage Viewport with Zoom Trigger */}
            <div
              onClick={() => setIsZoomOpen(true)}
              className="group relative aspect-[3/4] bg-zinc-950 border border-zinc-900 overflow-hidden cursor-zoom-in"
            >
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105"
              />

              {/* Status Tags */}
              <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-10">
                {isProductSoldOut ? (
                  <span className="bg-black/90 border border-zinc-700 px-3 py-1 text-[11px] font-mono-num uppercase tracking-widest text-zinc-300 font-bold">
                    ARCHIVE SOLD OUT
                  </span>
                ) : (
                  <>
                    <span className="bg-zinc-900/90 backdrop-blur-md border border-zinc-700 px-3 py-1 text-[10px] font-mono-num uppercase tracking-widest text-zinc-300 font-semibold shadow-md">
                      PERSPECTIVE 0{activeImageIndex + 1} OF 0{product.images.length}
                    </span>
                    {hasDiscount && (
                      <span className="bg-amber-500 text-black border border-amber-300 px-2.5 py-0.5 text-[10px] font-mono-num uppercase font-extrabold shadow-md shadow-amber-900/50">
                        SAVE ${discountSavings} (-{product.discount_percentage}%)
                      </span>
                    )}
                  </>
                )}
              </div>

              {/* Zoom & Share Floating Actions */}
              <div className="absolute top-4 right-4 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsZoomOpen(true);
                  }}
                  title="Click to Zoom In"
                  className="p-2.5 bg-black/80 backdrop-blur-md border border-zinc-700 text-zinc-200 hover:text-white hover:border-zinc-500 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono-num shadow-lg"
                >
                  <ZoomIn className="w-4 h-4 text-zinc-300" />
                  <span className="hidden sm:inline font-bold">2.5X ZOOM</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  title="Share Piece"
                  className="p-2.5 bg-black/80 backdrop-blur-md border border-zinc-700 text-zinc-200 hover:text-white hover:border-zinc-500 transition-all cursor-pointer shadow-lg"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>

              {/* Hover Zoom Prompt */}
              <div className="absolute bottom-4 left-4 right-4 py-2 px-3 bg-black/90 backdrop-blur-md border border-zinc-700 text-center text-xs font-mono-num text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                CLICK TO LAUNCH 2.5X MACRO ZOOM LIGHTBOX
              </div>
            </div>

            {/* Thumbnail Carousel */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 sm:w-24 h-26 sm:h-30 shrink-0 bg-zinc-950 border transition-all cursor-pointer overflow-hidden ${
                      activeImageIndex === idx
                        ? 'border-white ring-2 ring-zinc-500/50 scale-105'
                        : 'border-zinc-800 opacity-70 hover:opacity-100 hover:border-zinc-600'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Perspective ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 text-[9px] font-mono-num bg-black/80 px-1 text-zinc-300">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Contiguous Purchase Module */}
          <div className="lg:col-span-5 space-y-8">
            {/* Title, Category & Price Header */}
            <div className="space-y-3 pb-6 border-b border-zinc-900">
              <div className="flex items-center justify-between text-xs font-mono-num text-zinc-500 uppercase tracking-widest">
                <span className="text-zinc-400 font-semibold">{product.category_name}</span>
                <span>{product.sku}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white leading-tight">
                {product.name}
              </h1>

              {/* Price and Discount Presentation */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-2xl font-mono-num font-bold text-white">
                  ${product.price}
                </span>

                {hasDiscount && (
                  <>
                    <span className="text-sm font-mono-num line-through text-zinc-500">
                      ${product.original_price}
                    </span>
                    <span className="text-xs font-mono-num text-emerald-400 font-semibold">
                      SAVE ${discountSavings} ({product.discount_percentage}% OFF)
                    </span>
                  </>
                )}

                <span className="text-xs font-mono-num text-zinc-500 uppercase ml-auto hidden sm:inline">
                  TAXES INCLUDED
                </span>
              </div>
            </div>

            {/* Stock Availability Banner */}
            <div className="p-3.5 bg-zinc-950 border border-zinc-900 text-xs font-mono-num flex items-center justify-between">
              {isProductSoldOut ? (
                <div className="flex items-center gap-2 text-zinc-400">
                  <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>COMPLETE ARCHIVE SOLD OUT · ALLOCATION CLOSED</span>
                </div>
              ) : isSizeSoldOut ? (
                <div className="flex items-center gap-2 text-amber-400">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>SIZE {selectedSize} IS CURRENTLY OUT OF STOCK</span>
                </div>
              ) : isSizeLowStock ? (
                <div className="flex items-center gap-2 text-amber-300">
                  <Package className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>LOW STOCK WARNING: ONLY {stockForSelectedSize} UNITS REMAINING IN SIZE {selectedSize}</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-emerald-400">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>IN STOCK · READY FOR EXPRESS DISPATCH</span>
                </div>
              )}
            </div>

            {/* Description & Silhouette Fit */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm text-zinc-300 font-mono-num leading-relaxed">
                {product.description}
              </p>
              <div className="flex items-center gap-4 text-xs font-mono-num text-zinc-500 pt-1">
                <span>FIT: <strong className="text-zinc-200">{product.fit}</strong></span>
                <span>·</span>
                <span>WEIGHT: <strong className="text-zinc-200">{product.gsm} GSM</strong></span>
              </div>
            </div>

            {/* Colour Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-num">
                <span className="text-zinc-400 uppercase tracking-wider">
                  COLORWAY: <span className="text-white font-bold">{selectedColor}</span>
                </span>
                <span className="text-zinc-500 text-[11px] uppercase">
                  {product.colors.length} SHADE{product.colors.length > 1 ? 'S' : ''}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => handleColorSelect(c.name, c.imageIndex)}
                    title={c.name}
                    className={`p-1 border transition-all cursor-pointer ${
                      selectedColor === c.name ? 'border-white ring-1 ring-white' : 'border-zinc-800 hover:border-zinc-500'
                    }`}
                  >
                    <div
                      className="w-8 h-8 border border-zinc-700 flex items-center justify-center"
                      style={{ backgroundColor: c.hex }}
                    >
                      {selectedColor === c.name && (
                        <Check className={`w-3.5 h-3.5 ${c.hex === '#ffffff' || c.hex === '#fafafa' || c.hex === '#e4e4e7' ? 'text-black' : 'text-white'}`} />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection with Live Size Stock Indicators */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono-num">
                <span className="text-zinc-400 uppercase tracking-wider">
                  SELECT PROPORTION / SIZE: <span className="text-white font-bold">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-white underline underline-offset-4 cursor-pointer text-xs"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>SIZE GUIDE</span>
                </button>
              </div>

              {/* Grid of sizes with stock indicators */}
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                {product.sizes.map((sz) => {
                  const sizeQty = product.size_stock?.[sz] ?? 0;
                  const isAvailable = sizeQty > 0 && !isProductSoldOut;
                  const isSelected = selectedSize === sz;

                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => {
                        setSelectedSize(sz);
                        setQuantity(1);
                      }}
                      className={`relative py-3 px-2 text-xs font-mono-num border uppercase tracking-wider transition-all flex flex-col items-center justify-center cursor-pointer ${
                        !isAvailable
                          ? isSelected
                            ? 'border-amber-500 bg-zinc-900 text-amber-400'
                            : 'border-zinc-800 bg-zinc-950/70 text-zinc-600 hover:border-zinc-700'
                          : isSelected
                          ? 'border-white bg-white text-black font-bold shadow-lg'
                          : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white hover:border-zinc-600'
                      }`}
                    >
                      <span className={!isAvailable ? 'line-through' : ''}>{sz}</span>
                      <span className="text-[9px] mt-0.5 tracking-tight font-normal">
                        {!isAvailable ? 'SOLD OUT' : sizeQty <= 2 ? `${sizeQty} LEFT` : 'IN STOCK'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono-num text-zinc-500 pt-1">
                <span>{product.model_info}</span>
                {isSizeSoldOut && (
                  <button
                    type="button"
                    onClick={() => setIsWaitlistOpen(true)}
                    className="text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Bell className="w-3 h-3" />
                    <span>NOTIFY ME ON RESTOCK</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quantity Stepper & Buy CTA */}
            <div className="space-y-3 pt-2">
              <div className="flex gap-3">
                {/* Quantity Stepper (Disabled if out of stock) */}
                <div
                  className={`flex items-center border border-zinc-800 bg-zinc-950 ${
                    isSizeSoldOut ? 'opacity-40 pointer-events-none' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={isSizeSoldOut || quantity <= 1}
                    className="w-10 h-12 text-sm text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs font-mono-num font-bold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.min(stockForSelectedSize, quantity + 1))}
                    disabled={isSizeSoldOut || quantity >= stockForSelectedSize}
                    className="w-10 h-12 text-sm text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Primary CTA: Add to Bag or Waitlist */}
                {isSizeSoldOut ? (
                  <button
                    type="button"
                    onClick={() => setIsWaitlistOpen(true)}
                    className="flex-1 py-3.5 px-6 bg-zinc-900 hover:bg-zinc-800 text-amber-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 border border-amber-500/40 hover:border-amber-400 shadow-md shadow-amber-950/30 transition-all cursor-pointer"
                  >
                    <Bell className="w-4 h-4 animate-bounce" />
                    <span>SIZE {selectedSize} SOLD OUT — JOIN WAITLIST</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 px-6 bg-white hover:bg-zinc-200 text-black text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                  >
                    <span>ADD TO BAG</span>
                    <span className="font-mono-num font-semibold text-zinc-700">(${product.price * quantity})</span>
                  </button>
                )}

                {/* Wishlist Button */}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`p-3.5 border transition-colors cursor-pointer flex items-center justify-center ${
                    isSaved
                      ? 'border-white bg-white text-black'
                      : 'border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white hover:border-zinc-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono-num text-zinc-500 pt-1">
                <Shield className="w-3.5 h-3.5" />
                <span>LIMITED RUN NUMBERED EMBOSSING · COMPLIMENTARY COURIER DISPATCH</span>
              </div>
            </div>

            {/* Accordions: Fabric Specs, Construction, Care, Returns */}
            <div className="border-t border-zinc-900 divide-y divide-zinc-900 pt-4 text-xs font-mono-num">
              {/* Garment Specifications */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleSection('specs')}
                  className="w-full flex items-center justify-between text-left text-white font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>FABRIC & TEXTILE SPECIFICATIONS</span>
                  {openSections.specs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                </button>
                {openSections.specs && (
                  <div className="pt-3 text-zinc-400 space-y-2 leading-relaxed">
                    <p><strong className="text-zinc-200">Fabric Composition:</strong> {product.fabric}</p>
                    <p><strong className="text-zinc-200">Fabric Weight:</strong> {product.gsm} GSM</p>
                    <p><strong className="text-zinc-200">Fit Profile:</strong> {product.fit}</p>
                    <p><strong className="text-zinc-200">SKU / Archival Code:</strong> {product.sku}</p>
                  </div>
                )}
              </div>

              {/* Construction Details */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleSection('details')}
                  className="w-full flex items-center justify-between text-left text-white font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>CONSTRUCTION & ATELIER DETAILS</span>
                  {openSections.details ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                </button>
                {openSections.details && (
                  <ul className="pt-3 text-zinc-400 space-y-1.5 list-disc list-inside">
                    {product.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Care & Maintenance */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleSection('care')}
                  className="w-full flex items-center justify-between text-left text-white font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>WASHING & ARCHIVAL PRESERVATION</span>
                  {openSections.care ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                </button>
                {openSections.care && (
                  <ul className="pt-3 text-zinc-400 space-y-1.5 list-disc list-inside">
                    {product.care_instructions.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Delivery & Returns */}
              <div className="py-4">
                <button
                  type="button"
                  onClick={() => toggleSection('delivery')}
                  className="w-full flex items-center justify-between text-left text-white font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>COMPLIMENTARY SHIPPING & ARCHIVE RETURNS</span>
                  {openSections.delivery ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />}
                </button>
                {openSections.delivery && (
                  <div className="pt-3 text-zinc-400 space-y-2 leading-relaxed">
                    <p>Dispatched in custom matte black armored archive boxes.</p>
                    <p>Worldwide DHL Express (2-4 business days). Complimentary on orders over $250.</p>
                    <p>30-day return policy. Garment must remain unworn with security seal intact.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS SECTION */}
        <section className="pt-24 space-y-8">
          <ScrollReveal direction="up" distance={20}>
            <div className="flex items-center justify-between pb-4 border-b border-zinc-900">
              <div>
                <span className="text-[10px] font-mono-num uppercase tracking-[0.25em] text-zinc-500 block">
                  COMPATIBLE ARCHIVAL PIECES
                </span>
                <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white mt-1">
                  RELATED & COMPLETE THE SILHOUETTE
                </h3>
              </div>
              <button
                onClick={() => navigateTo('shop')}
                className="text-xs font-mono-num uppercase tracking-wider text-zinc-400 hover:text-white"
              >
                EXPLORE ALL
              </button>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedProducts.map((p, index) => (
              <ScrollReveal key={p.id} direction="up" delay={index * 0.08} distance={25}>
                <ProductCard product={p} />
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      {/* Image Zoom Lightbox Modal */}
      <ImageZoomLightbox
        images={product.images}
        initialIndex={activeImageIndex}
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        productName={product.name}
      />

      {/* Restock Notification Modal */}
      <RestockWaitlistModal
        product={product}
        selectedSize={selectedSize}
        isOpen={isWaitlistOpen}
        onClose={() => setIsWaitlistOpen(false)}
      />

      {/* Mobile Sticky Buy Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-black/95 backdrop-blur-md border-t border-zinc-800 p-3 z-30 flex items-center justify-between gap-3 shadow-2xl">
        <div className="flex flex-col">
          <span className="text-xs font-mono-num font-bold text-white">${product.price}</span>
          <span className="text-[10px] font-mono-num text-zinc-400 truncate max-w-[130px]">
            SIZE {selectedSize}
          </span>
        </div>
        {isSizeSoldOut ? (
          <button
            type="button"
            onClick={() => setIsWaitlistOpen(true)}
            className="flex-1 py-3 bg-zinc-900 text-amber-400 border border-amber-500/50 font-display text-xs font-bold uppercase tracking-widest cursor-pointer"
          >
            JOIN WAITLIST
          </button>
        ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 py-3 bg-white hover:bg-zinc-200 active:bg-zinc-300 text-black font-display text-xs font-bold uppercase tracking-widest shadow-md transition-all cursor-pointer"
          >
            ADD TO BAG
          </button>
        )}
      </div>
    </div>
  );
};
