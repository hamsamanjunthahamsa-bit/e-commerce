import React from 'react';

const Hero = () => {
    return (
        <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-gray-900">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000" 
                    alt="Luxury Interior" 
                    className="w-full h-full object-cover opacity-60 scale-105 hover:scale-100 transition-transform duration-[10s]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="max-w-2xl text-white">
                    <span className="inline-block px-4 py-1 mb-6 text-xs font-bold tracking-[0.3em] uppercase bg-amber-600/20 text-amber-500 border border-amber-500/30 rounded-full">
                        Exclusive Collection 2026
                    </span>
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight mb-6 tracking-tight">
                        Elegance <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 italic">
                            Redefined
                        </span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed font-light">
                        Discover the essence of modern luxury. Curated pieces designed to elevate your lifestyle and define your presence.
                    </p>
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                        <button className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold uppercase tracking-widest text-sm transition-all duration-300 rounded-none shadow-2xl hover:shadow-amber-600/20">
                            Explore Shop
                        </button>
                        <button className="px-8 py-4 border border-white/30 hover:bg-white hover:text-black text-white font-bold uppercase tracking-widest text-sm transition-all duration-300 rounded-none backdrop-blur-sm">
                            View Lookbook
                        </button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50 animate-bounce">
                <span className="text-[10px] uppercase tracking-[0.4em] text-white">Scroll</span>
                <div className="w-[1px] h-12 bg-white/50"></div>
            </div>
        </section>
    );
};

export default Hero;
