import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  CartEntry,
  CustomerOrderDetails,
  formatPKR,
  getCartSubtotal,
  OrderMode,
  OrderValidationErrors,
  validateOrderDetails,
} from '../utils/cartLogic';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartEntry[];
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

const ORDER_MODES: OrderMode[] = ['Delivery', 'Takeaway', 'Dine-In'];

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [details, setDetails] = useState<CustomerOrderDetails>({
    name: '',
    phone: '',
    location: '',
    note: '',
    orderMode: 'Delivery',
  });
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);
  const [readyMessage, setReadyMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const subtotal = getCartSubtotal(cart);

  // Lock background scroll cleanly while cart drawer is open
  useEffect(() => {
    if (isOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    setReadyUrl(null);
  }, [cart]);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const validation = validateOrderDetails(details);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    const url = buildWhatsAppOrderUrl(cart, details);
    const message = buildWhatsAppOrderMessage(cart, details);
    setReadyUrl(url);
    setReadyMessage(message);
  };

  const handleCopySummary = async () => {
    if (!readyMessage) return;
    try {
      await navigator.clipboard.writeText(readyMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your DASH Order"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Silky slide-over drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-[#0D0D10]/96 backdrop-blur-2xl border-l border-[#D4AF37]/20 flex flex-col h-full shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/15">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-[#E5B84B]" />
                <h2 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                  Your Order
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order drawer"
                className="w-9 h-9 rounded-full flex items-center justify-center border border-[#D4AF37]/25 text-[#A19E95] hover:text-[#F5F2EB] hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#16161A] border border-[#D4AF37]/20 flex items-center justify-center">
                    <ShoppingBag className="w-6 h-6 text-[#D4AF37]/70" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-serif text-xl text-[#F5F2EB]">
                      Your table order is empty
                    </p>
                    <p className="text-sm text-[#A19E95]">
                      Select dishes from the DASH menu to build your WhatsApp
                      order.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Itemized Dish List */}
                  <ul className="space-y-4">
                    {cart.map(({ item, quantity }) => (
                      <li
                        key={item.id}
                        className="flex items-center gap-3.5 p-3 rounded-xl bg-[#16161A] border border-[#D4AF37]/15"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          style={{
                            objectPosition: item.imagePosition ?? '50% 50%',
                          }}
                          className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#09090B]"
                        />

                        <div className="flex-1 min-w-0">
                          <h3 className="font-serif text-base font-semibold text-[#F5F2EB] truncate">
                            {item.name}
                          </h3>
                          <p className="font-mono text-xs text-[#E5B84B] tabular-nums mt-0.5">
                            {formatPKR(item.price)} × {quantity} ={' '}
                            {formatPKR(item.price * quantity)}
                          </p>

                          <div className="flex items-center gap-2 mt-2">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease ${item.name} in cart`}
                              className="w-6 h-6 rounded-full bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#F5F2EB] hover:border-[#D4AF37] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-mono text-xs tabular-nums text-[#F5F2EB] min-w-[18px] text-center">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase ${item.name} in cart`}
                              className="w-6 h-6 rounded-full bg-[#09090B] border border-[#D4AF37]/30 flex items-center justify-center text-[#F5F2EB] hover:border-[#D4AF37] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-2 text-[#A19E95] hover:text-[#EF4444] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  {/* Order Mode & Guest Details Form */}
                  <form
                    id="whatsapp-order-form"
                    onSubmit={handleSubmitOrder}
                    noValidate
                    className="space-y-4 pt-4 border-t border-[#D4AF37]/15"
                  >
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-wider text-[#D4AF37] mb-2">
                        Order Type
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#16161A] border border-[#D4AF37]/15">
                        {ORDER_MODES.map((mode) => {
                          const active = details.orderMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => {
                                setDetails((d) => ({ ...d, orderMode: mode }));
                                setErrors((prev) => ({
                                  ...prev,
                                  location: undefined,
                                }));
                                setReadyUrl(null);
                              }}
                              className={`py-2 px-2 rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                active
                                  ? 'bg-[#D4AF37] text-[#09090B] font-semibold'
                                  : 'text-[#A19E95] hover:text-[#F5F2EB]'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-name"
                        className="block text-xs font-medium text-[#F5F2EB] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        value={details.name}
                        onChange={(e) => {
                          setDetails((d) => ({ ...d, name: e.target.value }));
                          setErrors((prev) => ({ ...prev, name: undefined }));
                          setReadyUrl(null);
                        }}
                        placeholder="e.g. Hamza Tariq"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#16161A] border border-[#D4AF37]/20 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F5F2EB] placeholder:text-[#A19E95]/50"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-[#EF4444]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block text-xs font-medium text-[#F5F2EB] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        value={details.phone}
                        onChange={(e) => {
                          setDetails((d) => ({ ...d, phone: e.target.value }));
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                          setReadyUrl(null);
                        }}
                        placeholder="e.g. 0330 0233995"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#16161A] border border-[#D4AF37]/20 focus:border-[#D4AF37] focus:outline-none text-sm font-mono text-[#F5F2EB] placeholder:text-[#A19E95]/50"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-[#EF4444]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {details.orderMode !== 'Takeaway' && (
                      <div>
                        <label
                          htmlFor="order-location"
                          className="block text-xs font-medium text-[#F5F2EB] mb-1.5"
                        >
                          {details.orderMode === 'Dine-In'
                            ? 'Table Number'
                            : 'Delivery Address'}
                        </label>
                        <input
                          id="order-location"
                          type="text"
                          value={details.location}
                          onChange={(e) => {
                            setDetails((d) => ({
                              ...d,
                              location: e.target.value,
                            }));
                            setErrors((prev) => ({
                              ...prev,
                              location: undefined,
                            }));
                            setReadyUrl(null);
                          }}
                          placeholder={
                            details.orderMode === 'Dine-In'
                              ? 'e.g. Table 07'
                              : 'e.g. House 14, Begum Kot Shahdara Town'
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#16161A] border border-[#D4AF37]/20 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F5F2EB] placeholder:text-[#A19E95]/50"
                        />
                        {errors.location && (
                          <p className="mt-1 text-xs text-[#EF4444]">
                            {errors.location}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="order-note"
                        className="block text-xs font-medium text-[#F5F2EB] mb-1.5"
                      >
                        Kitchen Note (Optional)
                      </label>
                      <textarea
                        id="order-note"
                        rows={2}
                        value={details.note}
                        onChange={(e) => {
                          setDetails((d) => ({ ...d, note: e.target.value }));
                          setReadyUrl(null);
                        }}
                        placeholder="Spice level, allergies, or special request..."
                        className="w-full px-3.5 py-2 rounded-xl bg-[#16161A] border border-[#D4AF37]/20 focus:border-[#D4AF37] focus:outline-none text-sm text-[#F5F2EB] placeholder:text-[#A19E95]/50 resize-none"
                      />
                    </div>
                  </form>

                  {/* WhatsApp Ready Confirmation Panel */}
                  {readyUrl && (
                    <div
                      data-testid="whatsapp-ready-panel"
                      className="p-4 rounded-xl bg-[#16161A] border border-[#D4AF37]/45 space-y-3"
                    >
                      <p className="text-xs font-mono uppercase tracking-wider text-[#E5B84B]">
                        WhatsApp Receipt Ready
                      </p>
                      <pre className="text-xs text-[#F5F2EB]/85 whitespace-pre-wrap font-sans leading-relaxed max-h-36 overflow-y-auto">
                        {readyMessage}
                      </pre>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <a
                          href={readyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37] text-[#09090B] text-xs font-semibold tracking-wide hover:brightness-110 transition-all"
                        >
                          <span>Send on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-[#09090B] border border-[#D4AF37]/30 text-xs text-[#F5F2EB] hover:border-[#D4AF37] cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#E5B84B]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer Totals & Submit */}
            {cart.length > 0 && (
              <div className="px-6 py-5 border-t border-[#D4AF37]/15 bg-[#09090B]/90 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#A19E95]">Grand Total</span>
                  <span
                    data-testid="cart-subtotal"
                    className="font-mono text-xl font-semibold tabular-nums text-[#F5F2EB]"
                  >
                    {formatPKR(subtotal)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="submit"
                    form="whatsapp-order-form"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37] text-[#09090B] font-semibold text-sm tracking-wide hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
                  >
                    <span>Order on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClearCart}
                    aria-label="Clear cart"
                    className="px-4 py-3.5 rounded-full bg-[#16161A] border border-[#D4AF37]/20 hover:border-[#EF4444]/60 text-xs text-[#A19E95] hover:text-[#EF4444] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
