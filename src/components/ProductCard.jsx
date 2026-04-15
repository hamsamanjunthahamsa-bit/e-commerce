import React from 'react';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
    return (
        <div className="group relative bg-[#1a1a1a] shadow-lg rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-800">
            {/* Image Container */}
            <div className="relative h-80 overflow-hidden bg-gray-900">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                {/* Badges */}
                {product.isNew && (
                    <div className="absolute top-4 left-4 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-bl-lg rounded-tr-lg">
                        New
                    </div>
                )}
                {product.discount && (
                    <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg shadow-md">
                        -{product.discount}%
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex justify-between space-x-2 bg-gradient-to-t from-black/80 to-transparent">
                    <button className="flex-1 bg-white text-black font-semibold py-3 flex justify-center items-center space-x-2 hover:bg-amber-500 hover:text-white transition-colors duration-200">
                        <FiShoppingBag />
                        <span className="text-sm uppercase tracking-wider">Add to Cart</span>
                    </button>
                    <button className="w-12 bg-[#1a1a1a] text-white flex justify-center items-center hover:text-red-500 transition-colors duration-200 border border-gray-700">
                        <FiHeart />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{product.category}</p>
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
                <div className="flex items-center space-x-3">
                    <span className="text-xl font-bold text-amber-500">${product.price.toFixed(2)}</span>
                    {product.oldPrice && (
                        <span className="text-sm text-gray-500 line-through">${product.oldPrice.toFixed(2)}</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
