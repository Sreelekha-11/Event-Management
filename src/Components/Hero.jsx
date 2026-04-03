import React from 'react'

const Hero = () => {
    return (
        <div id='home'
            className="h-screen flex items-center justify-center text-center text-white relative"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1511795409834-ef04bbd61622')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >

            <div className="absolute inset-0 bg-black/60"></div>


            <div className="relative z-10 max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold mb-4">
                    Plan Your Perfect Event
                </h1>

                <p className="text-lg md:text-xl mb-6">
                    We create unforgettable experiences for weddings, parties & corporate events
                </p>

                <button className="bg-gradient-to-r from-pink-500 to-purple-600  px-6 py-3 
                rounded-lg font-semibold hover:text-purple-200 transition">
                    Explore Events
                </button>
            </div>
        </div>
    );
};

export default Hero