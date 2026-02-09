import React from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

// Import your actual images
// import cake from "../assets/cake.jpg"
// import browny from "../assets/browny.jpg"
// import bun from "../assets/bun.jpg"

const Home = () => {
  const navigate =useNavigate()
  const movedshop=()=>{
    navigate("/shop")
  }



  return (
    <>
      <div className="bg-black min-h-screen">
        
        {/* Hero Section */}
        <div className="relative h-screen overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=1600')`,
            }}
          >
            <div className="absolute inset-0 bg-black/60" />
          </div>
          
          <div className="relative h-full flex flex-col items-center justify-center text-white px-4 text-center">
            <h1 className="text-6xl md:text-8xl font-serif font-bold mb-6 animate-fade-in">
              THIYAGU BAKERY
            </h1>
            <p className="text-xl md:text-3xl font-light mb-8 max-w-3xl">
              Where Every Bite Tells a Story of Passion and Perfection
            </p>
            <div className="flex gap-4 flex-wrap justify-center">
              <button onClick={movedshop} className="bg-amber-600 hover:bg-amber-700 text-white font-bold px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105">
                Order Now
              </button>
            </div>
          </div>
        </div>

        {/* Welcome Section */}
        <div className="py-20 px-4 bg-gradient-to-b from-black to-amber-950">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-5xl font-serif font-bold text-white mb-6">
              Welcome to Our Bakery
            </h2>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto leading-relaxed">
              At Thiyagu Bakery, we believe that every celebration deserves the perfect cake. 
              For over a decade, we've been crafting memories one slice at a time, using only the 
              finest ingredients and time-honored recipes passed down through generations.
            </p>
          </div>
        </div>

      

        {/* Feature Section 2 - Brownies & Desserts */}
        <div className="flex flex-col md:flex-row-reverse bg-black text-white">
          <div className="md:w-1/2 p-0">
            <img 
              src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800" 
              alt="Brownies" 
              className="w-120 ml-50  p-3 h-60 rounded-full  object-cover min-h-96"
            />
            {/* Replace with: <img src={browny} alt="Brownies" className="w-full h-full object-cover min-h-96" /> */}
          </div>
          <div className="md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gradient-to-l from-black to-amber-950">
            <div className="max-w-xl">
              <h3 className="text-4xl font-serif font-bold mb-6 text-amber-400">
                Decadent Desserts
              </h3>
              <p className="text-lg font-light leading-relaxed mb-6">
                Indulge in our signature brownies and desserts that melt in your mouth. Each piece 
                is crafted with premium chocolate and the perfect balance of fudgy and cakey textures.
              </p>
              <p className="text-lg font-light leading-relaxed">
                From classic chocolate brownies to innovative flavor combinations, our desserts are 
                made fresh daily. Whether it's a quick treat for yourself or a gift for someone special, 
                our desserts never disappoint.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Section 3 - Fresh Baked Goods */}
        <div className="flex flex-col md:flex-row bg-black text-white">
          <div className="md:w-1/2 p-0">
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800" 
              alt="Fresh Buns" 
              className="w-120 ml-20 p-3 rounded-full h-60 object-cover min-h-96"
            />
            {/* Replace with: <img src={bun} alt="Fresh Buns" className="w-full h-full object-cover min-h-96" /> */}
          </div>
          <div className="md:w-1/2 flex items-center justify-center p-8 md:p-16 bg-gradient-to-r from-black to-amber-950">
            <div className="max-w-xl">
              <h3 className="text-4xl font-serif font-bold mb-6 text-amber-400">
                Freshly Baked Daily
              </h3>
              <p className="text-lg font-light leading-relaxed mb-6">
                Wake up to the aroma of freshly baked bread and buns. Our bakers start their day at 
                4 AM to ensure you get the warmest, softest, and most delicious baked goods every morning.
              </p>
              <p className="text-lg font-light leading-relaxed">
                From crusty artisan loaves to soft dinner rolls, every item is made with premium flour, 
                natural ingredients, and a whole lot of love. Perfect for breakfast, lunch, or any time 
                you crave something fresh and delicious.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="py-20 px-4 bg-gradient-to-b from-amber-950 to-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-serif font-bold text-white text-center mb-16">
              Why Choose Thiyagu Bakery?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-amber-900/20 rounded-2xl hover:bg-amber-900/40 transition-all">
                <div className="text-6xl mb-4">🥖</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Fresh & Quality</h3>
                <p className="text-gray-300">
                  Everything is baked fresh daily using only premium ingredients. No preservatives, 
                  no shortcuts—just pure, delicious goodness.
                </p>
              </div>
              
              <div className="text-center p-8 bg-amber-900/20 rounded-2xl hover:bg-amber-900/40 transition-all">
                <div className="text-6xl mb-4">👨‍🍳</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Master Bakers</h3>
                <p className="text-gray-300">
                  Our skilled bakers have decades of experience and passion. Every recipe is perfected 
                  to bring you the best taste and texture.
                </p>
              </div>
              
              <div className="text-center p-8 bg-amber-900/20 rounded-2xl hover:bg-amber-900/40 transition-all">
                <div className="text-6xl mb-4">⭐</div>
                <h3 className="text-2xl font-bold text-amber-400 mb-4">Customer Love</h3>
                <p className="text-gray-300">
                  Thousands of happy customers trust us for their celebrations. Your satisfaction 
                  is our biggest achievement and motivation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="py-20 px-4 bg-black">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-5xl font-serif font-bold text-white text-center mb-16">
              What Our Customers Say
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-amber-900/30 p-8 rounded-2xl border-2 border-amber-600/30">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-2xl">⭐</span>
                  ))}
                </div>
                <p className="text-white text-lg mb-4 italic">
                  "The best bakery in town! Their chocolate cake made my daughter's birthday 
                  absolutely magical. Everyone loved it and kept asking where we got it from."
                </p>
                <p className="text-amber-400 font-bold">- Priya Sharma</p>
              </div>
              
              <div className="bg-amber-900/30 p-8 rounded-2xl border-2 border-amber-600/30">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-2xl">⭐</span>
                  ))}
                </div>
                <p className="text-white text-lg mb-4 italic">
                  "Fresh bread every morning! I've been coming here for 5 years and the quality 
                  never disappoints. The staff is friendly and the prices are reasonable."
                </p>
                <p className="text-amber-400 font-bold">- Rajesh Kumar</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="py-20 px-4 bg-gradient-to-t from-amber-950 to-black text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl font-serif font-bold text-white mb-6">
              Visit Us Today
            </h2>
            <p className="text-xl text-amber-100 mb-8">
              Open Daily: 9:00 AM - 10:00 PM
            </p>
          </div>
        </div>

      </div>
      <div>
        
      </div>
    </>
  );
};

export default Home;