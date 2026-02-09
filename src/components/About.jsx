import React from 'react';
import { useNavigate } from 'react-router-dom';

// IMPORTANT: Uncomment these imports to use your actual images
// import time from "../assets/time.png"
// import aboutmage from "../assets/aboutmage.jpg"

const About = () => {

  const timelineSteps = [
    {
      time: "4:00 AM",
      icon: "🌙",
      title: "Early Morning Prep",
      description: "While the city sleeps, our master bakers arrive. The ovens are preheated to perfection, and the first batch of sourdough starter comes to life."
    },
    {
      time: "6:00 AM",
      icon: "🌅",
      title: "Dough Rising",
      description: "Fresh dough is carefully kneaded and shaped. Each loaf receives the attention and care it deserves."
    },
    {
      time: "8:00 AM",
      icon: "🥐",
      title: "First Bake",
      description: "The aroma of freshly baked bread fills the air. Golden croissants and crusty baguettes emerge from our ovens."
    },
    {
      time: "9:00 AM",
      icon: "☕",
      title: "Doors Open",
      description: "We welcome our first customers of the day with warm smiles and fresh pastries straight from the oven."
    },
    {
      time: "12:00 PM",
      icon: "☀️",
      title: "Lunch Rush",
      description: "Our kitchen buzzes with activity as we prepare fresh sandwiches and lunch specials for our valued customers."
    },
    {
      time: "3:00 PM",
      icon: "🍰",
      title: "Afternoon Treats",
      description: "Specialty cakes and desserts are crafted with precision. Every detail matters in creating the perfect treat."
    },
    {
      time: "7:00 PM",
      icon: "🌆",
      title: "Evening Service",
      description: "As the day winds down, we continue serving with the same passion and quality that started our morning."
    },
    {
      time: "10:00 PM",
      icon: "🌙",
      title: "Closing Time",
      description: "We clean, prepare for tomorrow, and rest knowing we've given our best to every customer."
    }
  ];

  return (
    <>
      <div className="min-h-screen bg-amber-50">
        
        {/* Hero Section */}
        <div className="bg-black rounded-2xl m-4 p-8 text-center text-white font-serif">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">A DAY IN OUR BAKERY</h1>
          <p className="text-lg md:text-xl mb-6">
            Follow us through 24 hours of passion, precision, and perfection
          </p>
          <div className="flex items-center justify-center gap-2 text-amber-200">
            <span className="text-2xl">⏰</span>
            <p className="text-lg">From dawn to closing, every moment matters</p>
          </div>
        </div>

        {/* Main Image Section */}
        <div className="px-4 py-8 ">
          <div className="max-w-5xl mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200" 
              alt="Bakery display" 
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
            {/* Replace above line with your image: */}
            {/* <img src={aboutmage} alt="Bakery display" className="w-full h-96 object-cover rounded-2xl shadow-lg" /> */}
          </div>
        </div>

        {/* Opening Description */}
        <div className="px-4 pb-12">
          <div className="max-w-4xl mx-auto">
            <p className="text-2xl font-serif leading-relaxed text-gray-800 mb-8">
              While the city sleeps, our master bakers arrive. The ovens are preheated to perfection, and the first batch of sourdough starter comes to life. The aroma of possibility fills the air.
            </p>
            
            {/* Hours Display */}
            <div className="bg-white rounded-2xl p-8 shadow-md">
              <div className="flex flex-col md:flex-row justify-around items-center gap-6">
                <div className="text-center">
                  <p className="text-amber-600 font-semibold uppercase tracking-wide mb-2">Opening Time</p>
                  <p className="text-4xl font-bold text-black">9:00 AM</p>
                </div>
                <div className="hidden md:block w-px h-16 bg-gray-300"></div>
                <div className="text-center">
                  <p className="text-amber-600 font-semibold uppercase tracking-wide mb-2">Closing Time</p>
                  <p className="text-4xl font-bold text-black">10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline Section */}
        <div className="px-4 py-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12 text-black">
              Our Daily Journey
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {timelineSteps.map((step, index) => (
                <div 
                  key={index}
                  className="bg-amber-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-amber-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-black text-white p-3 rounded-xl flex-shrink-0 text-2xl">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-black">{step.title}</h3>
                        <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                          {step.time}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="px-4 py-12 bg-amber-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-center mb-12 text-black">
              What Makes Us Special
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🥖</div>
                <h3 className="text-2xl font-bold mb-3 text-black">Fresh Daily</h3>
                <p className="text-gray-700">
                  Everything is baked fresh each morning using traditional methods and premium ingredients.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="text-2xl font-bold mb-3 text-black">Made with Love</h3>
                <p className="text-gray-700">
                  Every loaf, every pastry is crafted with passion and dedication by our skilled bakers.
                </p>
              </div>
              
              <div className="bg-white rounded-2xl p-8 text-center shadow-md hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">⭐</div>
                <h3 className="text-2xl font-bold mb-3 text-black">Quality First</h3>
                <p className="text-gray-700">
                  We never compromise on quality. Only the finest ingredients make it into our products.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="px-4 py-16 bg-black text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Visit Us Today
            </h2>
            <p className="text-xl mb-8 text-amber-200">
              Experience the warmth, taste the passion, become part of our story
            </p>
          </div>
        </div>

      </div>
    </>
  );
};

export default About;


//  </div>
//            {/* Call to Action */}
//         <div className=" p-4 bg-white text-black">
//           <div className="text-center ">
//             <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
//               Visit Us Today
//             </h2>
//             <p className="font-serif"  >Thanks for visiting our bakery! </p>
//           </div>
//         </div>