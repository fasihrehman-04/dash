import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/menuData';
import {
  addToCart,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatPKR,
  getCartSubtotal,
  getCartTotalCount,
  removeFromCart,
  updateCartQuantity,
  validateOrderDetails,
} from './cartLogic';

test('addToCart adds new item and increments existing item quantity', () => {
  const dishA = MENU_ITEMS[0];
  const dishB = MENU_ITEMS[1];

  let cart = addToCart([], dishA);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);

  cart = addToCart(cart, dishA);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 2);

  cart = addToCart(cart, dishB);
  assert.equal(cart.length, 2);
  assert.equal(getCartTotalCount(cart), 3);
  assert.equal(getCartSubtotal(cart), dishA.price * 2 + dishB.price);
});

test('updateCartQuantity adjusts quantities and removes at zero', () => {
  const dishA = MENU_ITEMS[0];
  let cart = addToCart([], dishA);
  cart = updateCartQuantity(cart, dishA.id, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartQuantity(cart, dishA.id, -3);
  assert.equal(cart.length, 0);
});

test('removeFromCart deletes matching item cleanly', () => {
  const dishA = MENU_ITEMS[0];
  const dishB = MENU_ITEMS[1];
  let cart = addToCart([], dishA);
  cart = addToCart(cart, dishB);
  cart = removeFromCart(cart, dishA.id);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].item.id, dishB.id);
});

test('formatPKR formats currency with tabular comma grouping', () => {
  assert.equal(formatPKR(1650), 'Rs. 1,650');
  assert.equal(formatPKR(980), 'Rs. 980');
});

test('validateOrderDetails enforces name, 10-digit phone, and location when not Takeaway', () => {
  const invalid = validateOrderDetails({
    name: '',
    phone: '1234',
    location: '',
    note: '',
    orderMode: 'Delivery',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.location);

  const validTakeaway = validateOrderDetails({
    name: 'Dawood',
    phone: '0300-1234567',
    location: '',
    note: 'Extra chili oil',
    orderMode: 'Takeaway',
  });
  assert.deepEqual(validTakeaway, {});
});

test('buildWhatsAppOrderMessage & URL encode complete structured order', () => {
  const dish = MENU_ITEMS[0];
  const cart = addToCart([], dish);
  const details = {
    name: 'Shoaib',
    phone: '+92 300 5551234',
    location: 'Table 07',
    note: 'No peanuts on side',
    orderMode: 'Dine-In Table' as const,
  };

  const msg = buildWhatsAppOrderMessage(cart, details);
  assert.match(msg, /NEW ORDER — DASH MODERN CHINESE/);
  assert.match(msg, /1x DASH Imperial Kung Pao Chicken/);
  assert.match(msg, /Table 07/);
  assert.match(msg, /No peanuts on side/);

  const url = buildWhatsAppOrderUrl(cart, details, '923001112233');
  assert.ok(url.startsWith('https://wa.me/923001112233?text='));
  assert.ok(url.includes(encodeURIComponent('Shoaib')));
});
