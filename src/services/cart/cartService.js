// SHOPORA Cart Service
// Demo implementation - replace with real cart integration

let cartItems = [];
let listeners = [];

function notifyListeners() {
  listeners.forEach((cb) => cb([...cartItems]));
}

export function getCart() {
  return [...cartItems];
}

export function getCartCount() {
  return cartItems.reduce((sum, item) => sum + item.quantity, 0);
}

export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function addToCart({ productId, productName, price, size, variant = "default", quantity = 1, image }) {
  const existingIndex = cartItems.findIndex(
    (item) => item.productId === productId && item.size === size && item.variant === variant
  );

  if (existingIndex >= 0) {
    cartItems[existingIndex].quantity += quantity;
  } else {
    cartItems.push({
      id: `${productId}-${size}-${variant}-${Date.now()}`,
      productId,
      productName,
      price,
      size,
      variant,
      quantity,
      image,
      addedAt: new Date().toISOString(),
    });
  }

  notifyListeners();
  return { success: true, cart: [...cartItems] };
}

export function removeFromCart(itemId) {
  cartItems = cartItems.filter((item) => item.id !== itemId);
  notifyListeners();
  return { success: true, cart: [...cartItems] };
}

export function updateQuantity(itemId, quantity) {
  const item = cartItems.find((i) => i.id === itemId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    notifyListeners();
    return { success: true, cart: [...cartItems] };
  }
  return { success: false, error: "Item not found" };
}

export function clearCart() {
  cartItems = [];
  notifyListeners();
  return { success: true, cart: [] };
}