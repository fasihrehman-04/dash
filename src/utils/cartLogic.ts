import { MenuItem, WHATSAPP_NUMBER } from '../data/menuData';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export type OrderMode = 'Delivery' | 'Takeaway' | 'Dine-In';

export interface CustomerOrderDetails {
  name: string;
  phone: string;
  location: string;
  note: string;
  orderMode: OrderMode;
}

export interface OrderValidationErrors {
  name?: string;
  phone?: string;
  location?: string;
}

export function addToCart(cart: CartEntry[], item: MenuItem): CartEntry[] {
  const existing = cart.find((entry) => entry.item.id === item.id);
  if (existing) {
    return cart.map((entry) =>
      entry.item.id === item.id
        ? { ...entry, quantity: entry.quantity + 1 }
        : entry
    );
  }
  return [...cart, { item, quantity: 1 }];
}

export function updateCartQuantity(
  cart: CartEntry[],
  itemId: string,
  delta: number
): CartEntry[] {
  return cart
    .map((entry) =>
      entry.item.id === itemId
        ? { ...entry, quantity: entry.quantity + delta }
        : entry
    )
    .filter((entry) => entry.quantity > 0);
}

export function removeFromCart(cart: CartEntry[], itemId: string): CartEntry[] {
  return cart.filter((entry) => entry.item.id !== itemId);
}

export function getCartTotalCount(cart: CartEntry[]): number {
  return cart.reduce((sum, entry) => sum + entry.quantity, 0);
}

export function getCartSubtotal(cart: CartEntry[]): number {
  return cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );
}

export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-US')}`;
}

export function validateOrderDetails(
  details: CustomerOrderDetails
): OrderValidationErrors {
  const errors: OrderValidationErrors = {};
  if (!details.name.trim() || details.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const digitsOnly = details.phone.replace(/\D/g, '');
  if (digitsOnly.length < 10) {
    errors.phone = 'Please enter a valid 10+ digit phone number.';
  }

  if (details.orderMode !== 'Takeaway' && !details.location.trim()) {
    errors.location =
      details.orderMode === 'Dine-In'
        ? 'Please enter your table number.'
        : 'Please enter your delivery address.';
  }

  return errors;
}

export function buildSingleItemWhatsAppMessage(
  item: MenuItem,
  quantity: number = 1
): string {
  const lineTotal = formatPKR(item.price * quantity);
  return [
    'Assalam-o-Alaikum DASH! I would like to order:',
    `• ${quantity}x ${item.name} — ${lineTotal}`,
    '',
    'Please confirm availability & delivery time.',
  ].join('\n');
}

export function buildSingleItemWhatsAppUrl(
  item: MenuItem,
  quantity: number = 1,
  whatsappNumber: string = WHATSAPP_NUMBER
): string {
  const message = buildSingleItemWhatsAppMessage(item, quantity);
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppOrderMessage(
  cart: CartEntry[],
  details: CustomerOrderDetails
): string {
  const subtotal = getCartSubtotal(cart);
  const lines: string[] = [
    '*NEW ORDER — DASH MODERN CHINESE*',
    '',
    `*Order Mode:* ${details.orderMode}`,
    `*Guest Name:* ${details.name.trim()}`,
    `*Phone:* ${details.phone.trim()}`,
  ];

  if (details.orderMode === 'Dine-In') {
    lines.push(`*Table No.:* ${details.location.trim()}`);
  } else if (details.orderMode === 'Delivery') {
    lines.push(`*Delivery Address:* ${details.location.trim()}`);
  }

  lines.push('', '*Order Items:*');
  for (const entry of cart) {
    const lineTotal = formatPKR(entry.item.price * entry.quantity);
    lines.push(`• ${entry.quantity}x ${entry.item.name} — ${lineTotal}`);
  }

  lines.push('', `*Grand Total:* ${formatPKR(subtotal)}`);

  if (details.note.trim()) {
    lines.push(`*Kitchen Note:* ${details.note.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  cart: CartEntry[],
  details: CustomerOrderDetails,
  whatsappNumber: string = WHATSAPP_NUMBER
): string {
  const message = buildWhatsAppOrderMessage(cart, details);
  const cleanNumber = whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
