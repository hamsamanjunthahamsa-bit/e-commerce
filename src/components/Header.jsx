import React, { useState, useEffect } from 'react';
import { FiShoppingBag, FiSearch, FiMenu, FiX, FiUser } from 'react-icons/fi';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Detect scroll for header styling changes
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Top Announcement Bar */}
            <div className="bg-black text-white text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] py-2 text-center z-50 relative">
                Complimentary global shipping on orders over $200
            </div>

            {/* Main Header */}
            <header 
                className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
                    scrolled 
                        ? 'top-0 bg-white/95 backdrop-blur-lg shadow-sm py-3' 
                        : 'top-8 sm:top-7 bg-white/60 backdrop-blur-sm py-5'
                }`}
            >
                <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                    
                    {/* Mobile Menu Button (Left aligned on mobile) */}
                    <div className="md:hidden flex items-center">
                        <button 
                            className="hover:text-amber-600 transition-colors duration-200"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle Menu"
                        >
                            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>

                    {/* Logo (Centered on mobile, Left on desktop) */}
                    <div className="flex items-center absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0">
                        <h1 className="text-3xl font-black tracking-tighter text-black uppercase cursor-pointer hover:opacity-80 transition-opacity">
                            Hamsa<span className="text-amber-500">.</span>
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-10 text-xs font-bold uppercase tracking-[0.15em] text-gray-800">
                        <a href="#" className="relative group overflow-hidden pb-1">
                            Shop
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        </a>
                        <a href="#" className="relative group overflow-hidden pb-1">
                            New Arrivals
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        </a>
                        <a href="#" className="relative group overflow-hidden pb-1">
                            Collections
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        </a>
                        <a href="#" className="relative group overflow-hidden pb-1">
                            Journal
                            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></span>
                        </a>
                    </nav>

                    {/* Right Icons */}
                    <div className="flex items-center space-x-4 sm:space-x-6 text-gray-900">
                        <button className="hover:text-amber-500 transition-transform duration-200 hover:scale-110 hidden md:flex" aria-label="Search">
                            <FiSearch size={22} strokeWidth={1.5} />
                        </button>
                        <button className="hover:text-amber-500 transition-transform duration-200 hover:scale-110 hidden sm:flex" aria-label="Account">
                            <FiUser size={22} strokeWidth={1.5} />
                        </button>
                        <button className="relative hover:text-amber-500 transition-transform duration-200 hover:scale-110 flex items-center" aria-label="Cart">
                            <FiShoppingBag size={22} strokeWidth={1.5} />
                            <span className="absolute -top-1.5 -right-2 bg-amber-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-[1.5px] border-white shadow-sm">
                                0
                            </span>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                <div 
                    className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 ease-in-out ${
                        isMenuOpen ? 'opacity-100 visible h-auto border-b' : 'opacity-0 invisible h-0'
                    }`}
                >
                    <nav className="flex flex-col space-y-6 px-8 py-10 text-sm font-bold uppercase tracking-[0.1em] text-gray-800">
                        <a href="#" className="flex justify-between items-center hover:text-amber-500 transition-colors border-b border-gray-100 pb-2">
                            <span>Shop</span>
                            <span className="text-amber-500">+</span>
                        </a>
                        <a href="#" className="flex justify-between items-center hover:text-amber-500 transition-colors border-b border-gray-100 pb-2">
                            <span>New Arrivals</span>
                            <span className="text-amber-500">+</span>
                        </a>
                        <a href="#" className="flex justify-between items-center hover:text-amber-500 transition-colors border-b border-gray-100 pb-2">
                            <span>Collections</span>
                            <span className="text-amber-500">+</span>
                        </a>
                        <a href="#" className="flex justify-between items-center hover:text-amber-500 transition-colors border-b border-gray-100 pb-2">
                            <span>Journal</span>
                        </a>
                        <div className="pt-4 flex space-x-6 text-gray-500">
                            <a href="#" className="flex items-center space-x-2 hover:text-amber-500 transition-colors">
                                <FiUser size={18} />
                                <span className="text-xs">Account</span>
                            </a>
                            <a href="#" className="flex items-center space-x-2 hover:text-amber-500 transition-colors">
                                <FiSearch size={18} />
                                <span className="text-xs">Search</span>
                            </a>
                        </div>
                    </nav>
                </div>
            </header>
        </>
    );
};

export default Header;
