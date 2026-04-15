import React from 'react';
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiArrowRight } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-[#0a0a0a] text-white border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-8 bg">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-2 lg:col-span-1">
                        <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6">
                            Hamsa<span className="text-amber-600">.</span>
                        </h2>
                        <p className="text-gray-400 font-light leading-relaxed mb-8">
                            Curating elegance and defining modern luxury since 2026. Explore our collection of premium fashion, accessories, and lifestyle essentials.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-300">
                                <FiInstagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-300">
                                <FiTwitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-300">
                                <FiFacebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full border border-gray-800 flex items-center justify-center hover:bg-amber-600 hover:border-amber-600 hover:text-white transition-all duration-300">
                                <FiYoutube size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Categories</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Watches</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Jewelry</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Bags & Leather</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Fragrances</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Apparel</a></li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Customer Care</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Contact Us</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Shipping & Returns</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">FAQ</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Track Order</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-amber-500 transition-colors text-sm hover:pl-2 duration-300 block">Size Guide</a></li>
                        </ul>
                    </div>

                    {/* Newsletter Section */}
                    <div>
                        <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-white">Newsletter</h4>
                        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                            Subscribe to receive updates, access to exclusive deals, and more.
                        </p>
                        <form className="relative" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="Enter your email address" 
                                className="w-full bg-transparent border-b border-gray-700 py-3 pr-10 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-600 transition-colors"
                                required
                            />
                            <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 hover:text-amber-600 transition-colors">
                                <FiArrowRight size={20} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-gray-600 text-xs tracking-wider">
                        &copy; {new Date().getFullYear()} HAMSA. All Rights Reserved.
                    </p>
                    <div className="flex space-x-6 text-xs text-gray-600 tracking-wider">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
