import { useState } from "react"
import { Link } from "react-router-dom"



const Shopping = () => {
  const[data]=useState([
   { img:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
      id: 1,
      name: "Bread Cake",
      price: "₹120",
      category: "Cakes",
      para: "Soft and fluffy bread-style cake with a perfect golden crust. Made with premium flour and fresh ingredients for that homemade taste.",
      but: "Order"},
    { img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400",
      id: 2,
      name: "Cookies",
      price: "₹80",
      category: "Cookies",
      para: "Crispy on the outside, chewy inside. Our signature cookies are baked fresh daily with real butter and chocolate chips.",
      but: "Order"},
    {img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
      id: 3,
      name: "Browny",
      price: "₹150",
      category: "Desserts",
      para: "Rich, fudgy chocolate brownies that melt in your mouth. Topped with a glossy ganache and crunchy walnuts.",
      but: "Order"},
    {
      img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400",
      id: 4,
      name: "Veg Puffs",
      price: "₹60",
      category: "Snacks",
      para: "Flaky, buttery puff pastry filled with spiced vegetable mixture. Perfect tea-time snack that's crispy and delicious.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
      id: 5,
      name: "Ice Cakes",
      price: "₹200",
      category: "Cakes",
      para: "Layers of moist cake with creamy frosting. Beautifully decorated and perfect for celebrations and special occasions.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400",
      id: 6,
      name: "Strawberry Cake",
      price: "₹180",
      category: "Cakes",
      para: "Fresh strawberries layered with vanilla sponge and whipped cream. Light, fruity and absolutely delightful.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=400",
      id: 7,
      name: "Pista Cake",
      price: "₹220",
      category: "Cakes",
      para: "Aromatic pistachio cake with rich nutty flavor. Made with ground pistachios and topped with chopped nuts.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1586985289906-406988974504?w=400",
      id: 8,
      name: "Veg Honey Cake",
      price: "₹190",
      category: "Cakes",
      para: "Naturally sweetened with pure honey. Moist, tender crumb with a subtle floral sweetness that's not overpowering.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=400",
      id: 9,
      name: "Black Cutlet",
      price: "₹70",
      category: "Snacks",
      para: "Crispy fried cutlets with a savory black pepper coating. Crunchy exterior with soft, flavorful filling inside.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
      id: 10,
      name: "Flavour Cake",
      price: "₹160",
      category: "Cakes",
      para: "Multi-layered cake bursting with different flavors. Each slice is a surprise with vanilla, chocolate and fruit layers.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400",
      id: 11,
      name: "Roll Chocolate",
      price: "₹140",
      category: "Desserts",
      para: "Swiss-style chocolate roll with creamy filling. Soft sponge rolled with rich chocolate ganache for the perfect bite.",
      but: "Order"
    },
    {
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
      id: 12,
      name: "Crispy Bun",
      price: "₹50",
      category: "Bread",
      para: "Freshly baked golden buns with a crispy crust. Perfect for breakfast or as a side with your favorite meal.",
      but: "Order"
    }
  ])
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 py-10 px-4">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-12">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-3">
          🍰 Our Delicious Menu
        </h1>
        <p className="text-center text-gray-600 text-lg">
          Fresh baked goods made with love, delivered to your door
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        
        {data.map((e) => (
          <div 
            key={e.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden h-56">
              <img 
                src={e.img} 
                alt={e.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <span className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
                {e.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5">
              {/* Title and Price */}
              <div className="flex justify-between items-start mb-3">
                <h2 className="text-xl font-bold text-gray-800 flex-1">
                  {e.name}
                </h2>
                <span className="text-2xl font-bold text-orange-500 ml-2">
                  {e.price}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {e.para}
              </p>

              {/* Order Button */}
              <Link 
                to={`/data/${e.id}`}
                className="block w-full text-center bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                🛒 {e.but} Now
              </Link>
            </div>
          </div>
        ))}

      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-16 text-center">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">
            📞 Need Help?
          </h3>
          <p className="text-gray-600 mb-2">
            Contact us for bulk orders or custom requests
          </p>
          <p className="text-xl font-bold text-orange-500">
            Call: 9677430709
          </p>
        </div>
      </div>

    </div>
  )
}

export default Shopping