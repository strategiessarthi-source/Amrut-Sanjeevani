import React from 'react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { PRODUCTS, buildVariantProduct } from '../data/products';
import { ProductImage } from './ProductImage';
import { ShoppingBag, Star, Minus, Plus } from 'lucide-react';

export const HeroProductReveal: React.FC = () => {
  const { addToCart, buyNow, setSelectedProductModal, setActiveView } = useCart();
  const originalProduct = PRODUCTS.find((p) => p.id === 'as-single-500') || PRODUCTS[0];
  const honeyProduct = PRODUCTS.find((p) => p.id === 'organic-honey');

  const featuredProducts = honeyProduct ? [originalProduct, honeyProduct] : [originalProduct];

  const [selectedVariants, setSelectedVariants] = React.useState<Record<string, string>>({
    'as-single-500': '500g',
    'organic-honey': '200g',
  });

  const [quantities, setQuantities] = React.useState<Record<string, number>>({
    'as-single-500': 1,
    'organic-honey': 1,
  });

  const handleQtyChange = (productId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta),
    }));
  };

  const handleVariantChange = (productId: string, variantId: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [productId]: variantId,
    }));
  };

  const originalActiveVariant = originalProduct.variants
    ? originalProduct.variants.find((v) => v.id === (selectedVariants[originalProduct.id] || '500g')) ||
      originalProduct.variants[0]
    : null;
  const originalConfigured = originalActiveVariant
    ? buildVariantProduct(originalProduct, originalActiveVariant)
    : originalProduct;

  return (
    <section id="product-reveal" className="relative py-20 md:py-32 bg-[#0D1711] overflow-hidden border-t border-white/5">
      {/* Glow Backlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-gradient-to-tr from-[#163020] via-[#E8D85B]/15 to-[#3E6B45]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-[0.25em] text-[#E8D85B] uppercase px-4 py-1 rounded-full border border-[#E8D85B]/20 bg-[#E8D85B]/5 inline-block mb-3"
          >
            THE SIGNATURE COLLECTION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold text-[#F7F3E8] tracking-tight font-serif-luxury"
          >
            Four Powerful Natural Ingredients.<br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#E8D85B] to-[#D7A84B] bg-clip-text text-transparent">
              One Thoughtful Blend.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#F7F3E8]/75"
          >
            Pair our signature herbal elixir with raw, unfiltered forest honey for a complete daily wellness ritual.
          </motion.p>

          {/* Botanical Ingredient Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <span className="glass-panel px-3 py-1.5 rounded-full border border-[#E8D85B]/40 flex items-center space-x-2 text-xs font-semibold text-[#E8D85B]">
              <span className="w-2 h-2 rounded-full bg-[#E8D85B]" />
              <span>Fresh Lemon (25%)</span>
            </span>
            <span className="glass-panel px-3 py-1.5 rounded-full border border-white/25 flex items-center space-x-2 text-xs font-semibold text-[#F7F3E8]">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>Aged Garlic (25%)</span>
            </span>
            <span className="glass-panel px-3 py-1.5 rounded-full border border-[#D7A84B]/40 flex items-center space-x-2 text-xs font-semibold text-[#D7A84B]">
              <span className="w-2 h-2 rounded-full bg-[#D7A84B]" />
              <span>Mountain Ginger (25%)</span>
            </span>
            <span className="glass-panel px-3 py-1.5 rounded-full border border-[#E8D85B]/40 flex items-center space-x-2 text-xs font-semibold text-[#E8D85B]">
              <span className="w-2 h-2 rounded-full bg-[#E8D85B]" />
              <span>Raw ACV (25%)</span>
            </span>
          </div>
        </div>

        {/* Featured Product Cards: Side-by-Side on Desktop, Stacked on Mobile */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Subtle Center Glowing Backdrop Ring */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-[#E8D85B]/15 animate-pulse-glow pointer-events-none" />

          {featuredProducts.map((item) => {
            const isHoney = item.id === 'organic-honey';
            const selectedVariantId =
              selectedVariants[item.id] || (item.variants ? item.variants[0].id : '');
            const activeVariant = item.variants
              ? item.variants.find((v) => v.id === selectedVariantId) || item.variants[0]
              : null;

            const currentQty = quantities[item.id] || 1;
            const currentPrice = activeVariant ? activeVariant.price : item.price;
            const currentOriginalPrice = activeVariant
              ? activeVariant.originalPrice
              : item.originalPrice;
            const currentNetQuantity = activeVariant
              ? activeVariant.netQuantity
              : item.netQuantity;
            const currentServings = activeVariant ? activeVariant.servings : item.servings;
            const hasDiscount = currentOriginalPrice > currentPrice;

            const variantConfiguredProduct = activeVariant
              ? buildVariantProduct(item, activeVariant)
              : item;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedProductModal(variantConfiguredProduct)}
                className="relative z-10 w-full rounded-3xl p-6 glass-panel border border-[#E8D85B]/30 hover:border-[#E8D85B]/55 shadow-2xl shadow-[#163020] text-center flex flex-col justify-between cursor-pointer group transition-colors"
              >
                {/* Top Corner Badge */}
                <div className="absolute top-5 right-5 z-20 bg-[#E8D85B] text-[#0D1711] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                  {isHoney ? 'Pure & Raw' : 'Signature'}
                </div>

                {/* Upper Card Body */}
                <div className="flex flex-col items-center">
                  {/* Product Image Container */}
                  <div className="relative w-full aspect-square my-1 rounded-2xl overflow-hidden flex items-center justify-center border border-white/10 shadow-2xl bg-[#0D1711]">
                    <ProductImage
                      src={item.image}
                      alt={item.name}
                      className={`w-full h-full object-cover ${
                        isHoney ? 'object-[50%_72%]' : 'object-center'
                      } filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700 rounded-2xl`}
                      containerClassName="w-full h-full rounded-2xl"
                      placeholderLabel={item.placeholderLabel}
                    />
                  </div>

                  {/* Title in Cream Serif */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F7F3E8] font-serif-luxury mt-5 group-hover:text-[#E8D85B] transition-colors">
                    {item.name}
                  </h3>

                  {/* Subtitle in Gold */}
                  <p className="text-xs text-[#E8D85B] font-medium tracking-wide mt-1">
                    {isHoney
                      ? '100% Pure • Raw • Unfiltered'
                      : `Net Vol: ${currentNetQuantity} • ${currentServings.split('(')[0].trim()}`}
                  </p>

                  {/* Net Quantity Helper for Honey */}
                  {isHoney && (
                    <p className="text-[11px] text-white/60 mt-1">
                      Net Weight: <strong className="text-[#F7F3E8]/90">{currentNetQuantity}</strong> • {currentServings}
                    </p>
                  )}

                  {/* Star Rating Row */}
                  <div className="flex items-center space-x-1.5 mt-2.5">
                    <div className="flex text-[#E8D85B]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#E8D85B]" />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-white/80">
                      {item.rating}/5 ({item.reviewCount})
                    </span>
                  </div>
                </div>

                {/* Bottom Controls: Weight Toggle Bar, Price, Inline Qty + Add to Cart / Order Now */}
                <div
                  className="w-full mt-4 space-y-3"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Pill-style Weight Toggle Buttons inside a Dark Rounded Bar */}
                  {item.variants && item.variants.length > 0 && (
                    <div className="w-full p-1.5 rounded-2xl bg-[#0D1711]/75 border border-white/10">
                      <div className="grid grid-cols-2 gap-1.5">
                        {item.variants.map((v) => {
                          const isSelected = activeVariant?.id === v.id;
                          return (
                            <button
                              key={v.id}
                              type="button"
                              onClick={() => handleVariantChange(item.id, v.id)}
                              className={`py-2 px-3 rounded-full text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center space-x-1 ${
                                isSelected
                                  ? 'bg-[#E8D85B] text-[#0D1711] shadow-md shadow-[#E8D85B]/20'
                                  : 'text-white/75 hover:text-white hover:bg-white/5'
                              }`}
                            >
                              <span>{v.label}</span>
                              <span
                                className={
                                  isSelected ? 'text-[#0D1711]/85' : 'text-[#E8D85B]'
                                }
                              >
                                (₹{v.price})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Price Row */}
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-baseline space-x-2 text-left">
                      <span className="text-2xl font-extrabold text-[#E8D85B]">
                        ₹{currentPrice * currentQty}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-white/50 line-through">
                          ₹{currentOriginalPrice * currentQty}
                        </span>
                      )}
                    </div>
                    {activeVariant?.badge && (
                      <span className="text-[10px] font-bold text-[#0D1711] bg-[#E8D85B]/90 px-2.5 py-0.5 rounded-full">
                        {activeVariant.badge.includes('•')
                          ? activeVariant.badge.split('•')[0].trim()
                          : activeVariant.badge}
                      </span>
                    )}
                  </div>

                  {/* Inline Quantity Selector (- / +) + Add to Cart */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-[#0D1711] border border-white/20 rounded-full p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.id, -1)}
                        aria-label={`Decrease ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-[#E8D85B] w-7 text-center">
                        {currentQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQtyChange(item.id, 1)}
                        aria-label={`Increase ${item.name} quantity`}
                        className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => addToCart(variantConfiguredProduct, currentQty)}
                      className="flex-1 py-2.5 px-4 rounded-full glass-panel border border-[#E8D85B]/45 hover:bg-[#E8D85B]/15 text-[#F7F3E8] font-bold text-xs tracking-wide transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-[#E8D85B]" />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                  {/* Order Now Pill Button */}
                  <button
                    type="button"
                    onClick={() => buyNow(variantConfiguredProduct, currentQty)}
                    className="w-full py-2.5 px-5 rounded-full bg-gradient-to-r from-[#E8D85B] via-[#D7A84B] to-[#E8D85B] text-[#0D1711] font-bold text-xs tracking-wide hover:scale-[1.02] transition-transform shadow-md shadow-[#E8D85B]/20 cursor-pointer"
                  >
                    Order Now • ₹{currentPrice * currentQty}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4 Key Feature Specs Row Below Featured Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#E8D85B]/30 transition-colors">
            <span className="text-[#E8D85B] text-xs font-bold tracking-wider uppercase">01 • Purity</span>
            <h4 className="text-base font-semibold text-[#F7F3E8] mt-1">Cold Macerated</h4>
            <p className="text-xs text-[#F7F3E8]/70 mt-1 leading-relaxed">
              Raw extraction without excessive heat to protect delicate plant enzymes and polyphenols.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#E8D85B]/30 transition-colors">
            <span className="text-[#E8D85B] text-xs font-bold tracking-wider uppercase">02 • Balance</span>
            <h4 className="text-base font-semibold text-[#F7F3E8] mt-1">Mother of Vinegar</h4>
            <p className="text-xs text-[#F7F3E8]/70 mt-1 leading-relaxed">
              Unfiltered fermented apple cider vinegar naturally rich in beneficial enzymes and living cultures.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#E8D85B]/30 transition-colors">
            <span className="text-[#E8D85B] text-xs font-bold tracking-wider uppercase">03 • Integrity</span>
            <h4 className="text-base font-semibold text-[#F7F3E8] mt-1">Zero Additives</h4>
            <p className="text-xs text-[#F7F3E8]/70 mt-1 leading-relaxed">
              No refined sugars, artificial coloring, synthetic essences, or chemical preservatives.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#E8D85B]/30 transition-colors">
            <span className="text-[#E8D85B] text-xs font-bold tracking-wider uppercase">04 • Routine</span>
            <h4 className="text-base font-semibold text-[#F7F3E8] mt-1">Effortless Morning</h4>
            <p className="text-xs text-[#F7F3E8]/70 mt-1 leading-relaxed">
              Just 15ml in warm water with a touch of raw honey to begin each morning with clarity.
            </p>
          </div>
        </div>

        {/* Bottom CTA Actions */}
        <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => buyNow(originalConfigured, quantities[originalProduct.id] || 1)}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#E8D85B] via-[#D7A84B] to-[#E8D85B] text-[#0D1711] font-bold text-sm tracking-wide shadow-lg shadow-[#E8D85B]/20 hover:scale-105 transition-transform cursor-pointer"
          >
            Order Amrut Sanjeevani • ₹{originalConfigured.price}
          </button>
          <button
            onClick={() => {
              setActiveView('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-3.5 rounded-full glass-panel border border-white/20 text-[#F7F3E8] hover:text-[#E8D85B] font-semibold text-sm transition-colors cursor-pointer"
          >
            View All Packs & Bundles →
          </button>
        </div>
      </div>
    </section>
  );
};
