"use client";

import { useRef, useSyncExternalStore } from "react";
import { dishes, formatPrice, type Price } from "@/data/menu";

// Dish name -> quantity
type Cart = Record<string, number>;

const STORAGE_KEY = "hanannana-cart";
const EMPTY: Cart = {};
const listeners = new Set<() => void>();
let cart: Cart | null = null;

function readCart(): Cart {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    return saved && typeof saved === "object" ? (saved as Cart) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function getCart() {
  return (cart ??= readCart());
}

function subscribe(listener: () => void) {
  // Keeps several open tabs in sync
  const onStorage = () => {
    cart = readCart();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function setQuantity(name: string, quantity: number) {
  const next = { ...getCart(), [name]: quantity };
  if (quantity <= 0) delete next[name];
  cart = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked: the cart still works until the page is closed
  }
  listeners.forEach((listener) => listener());
}

function useCart() {
  return useSyncExternalStore(subscribe, getCart, () => EMPTY);
}

export function AddToCartButton({ name }: { name: string }) {
  const quantity = useCart()[name] ?? 0;

  return (
    <button className="add" onClick={() => setQuantity(name, quantity + 1)}>
      Add to cart{quantity > 0 && ` (${quantity})`}
    </button>
  );
}

export function CartButton() {
  const saved = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  // Dishes that were removed from the menu are left out
  const items = dishes
    .filter((dish) => saved[dish.name] > 0)
    .map((dish) => ({ ...dish, quantity: saved[dish.name] }));
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  // Kisses add up with kisses, hugs with hugs, and so on
  const totals = new Map<Price[1], number>();
  for (const { price, quantity } of items) {
    const [amount, currency] = price;
    totals.set(currency, (totals.get(currency) ?? 0) + amount * quantity);
  }
  const total = Array.from(totals, ([currency, amount]) =>
    formatPrice([amount, currency]),
  ).join(" + ");

  return (
    <>
      <button
        className="corner-button cart-button"
        onClick={() => dialog.current?.showModal()}
        aria-label={`Open cart, ${count} items`}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d="M2 3h3l2.6 12h11l2.4-8H6" />
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="17" cy="20" r="1.5" />
        </svg>
        {count > 0 && <span className="badge">{count}</span>}
      </button>

      <dialog
        ref={dialog}
        className="drawer cart"
        aria-labelledby="cart-title"
        onClick={(event) => {
          // A click on the dimmed background closes the cart
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="drawer-panel">
          <div className="drawer-header">
            <h2 id="cart-title">Your cart</h2>
            <button onClick={() => dialog.current?.close()}>Close</button>
          </div>

          {items.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <ul>
                {items.map((item) => (
                  <li key={item.name}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{formatPrice([item.price[0] * item.quantity, item.price[1]])}</p>
                    </div>
                    <div className="quantity">
                      <button
                        onClick={() => setQuantity(item.name, item.quantity - 1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => setQuantity(item.name, item.quantity + 1)}
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="total">
                <span>Total</span>
                <span>{total}</span>
              </p>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
