"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";

const CartView = () => {
  const { cart, removeFromCart, clearCart } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + (item.price / 100) * item.qty,
    0
  );

  if (cart.length === 0) {
    return (
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Browse the menu and add something tasty.
        </p>
        <Link
        prefetch={false}
          href="/foods"
          className="mt-6 rounded-full bg-teal-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
        >
          View Foods
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-100">
        Your Cart
      </h1>

      <div className="mt-8 flex flex-col gap-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4"
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
              <Image
                src={item.foodImg}
                alt={item.title}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-100">{item.title}</p>
              <p className="text-sm text-slate-400">
                Qty: {item.qty} · ${(item.price / 100).toFixed(2)} each
              </p>
            </div>
            <span className="font-semibold text-teal-400">
              ${((item.price / 100) * item.qty).toFixed(2)}
            </span>
            <button
              onClick={() => removeFromCart(item.id)}
              className="cursor-pointer rounded-full border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-red-500/40 hover:text-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-6">
        <span className="text-lg font-semibold text-slate-100">
          Subtotal: ${subtotal.toFixed(2)}
        </span>
        <button
          onClick={clearCart}
          className="cursor-pointer rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-red-500/40 hover:text-red-400"
        >
          Clear Cart
        </button>
      </div>
    </section>
  );
};

export default CartView;
