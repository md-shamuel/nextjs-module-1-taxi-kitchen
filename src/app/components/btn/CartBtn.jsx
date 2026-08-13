"use client"
import React from 'react';
import { useCart } from '../../context/CartContext';

const CartBtn = ({ food }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
      addToCart(food);
    }
    return (
        <div>
            <button onClick={handleAddToCart} className="flex-1 cursor-pointer rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400">
            Add to Cart
          </button>
        </div>
    );
};

export default CartBtn;