import React from 'react';
import ProductCard from './ProductCard';

const products = [
    {
        id: 1,
        name: 'The Obsidian Chronograph',
        category: 'Watches',
        price: 349.99,
        oldPrice: 450.00,
        image: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
        isNew: true,
        discount: 22
    },
    {
        id: 2,
        name: 'Aura Minimalist Rings',
        category: 'Jewelry',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1605100804763-247f66120585?auto=format&fit=crop&q=80&w=800',
        isNew: true
    },
    {
        id: 3,
        name: 'Midnight Leather Tote',
        category: 'Bags',
        price: 289.00,
        image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=800',
        isNew: false
    },
    {
        id: 4,
        name: 'Velvet Noir Perfume',
        category: 'Fragrance',
        price: 185.00,
        oldPrice: 200.00,
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800',
        isNew: false,
        discount: 7
    },
    {
        id: 5,
        name: 'Silk Blend Scarf',
        category: 'Accessories',
        price: 85.00,
        image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&q=80&w=800',
        isNew: true
    },
    {
        id: 6,
        name: 'Lumina Aviator Sunglasses',
        category: 'Eyewear',
        price: 150.00,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800',
        isNew: false
    },
    {
        id: 7,
        name: 'Onyx Dial Watch',
        category: 'Watches',
        price: 420.00,
        image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=800',
        isNew: true
    },
    {
        id: 8,
        name: 'Cashmere Winter Coat',
        category: 'Apparel',
        price: 590.00,
        oldPrice: 750.00,
        image: 'https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?auto=format&fit=crop&q=80&w=800',
        isNew: false,
        discount: 21
    }
];

const ProductSection = () => {
    return (
        <section className="py-24 bg-black">
            <div className="container mx-auto px-4 md:px-8">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gray-800 pb-8">
                    <div className="max-w-2xl">
                        <span className="text-amber-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Curated Selection</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                            Trending <span className="font-light italic text-gray-400">Now</span>
                        </h2>
                    </div>
                    <a href="#" className="mt-6 md:mt-0 text-sm font-bold uppercase tracking-widest text-white hover:text-amber-500 transition-colors flex items-center space-x-2 group">
                        <span>View All Products</span>
                        <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                    </a>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
