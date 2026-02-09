import axios from "axios"
import { useState } from "react"
import { useParams } from "react-router-dom"

const ShoopingMarket = () => {

  const [form,setForm]=useState({name:"",email:"",phone:""})
  const [errors, setErrors] = useState({})
  
  const clicked =(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
    
    if(errors[e.target.name]) {
      setErrors({...errors, [e.target.name]: ""})
    }
  }
 
  const[data]=useState([
   { img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400",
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

  const {id}=useParams()
  const datapocess =data.find(itmes=>itmes.id===Number(id))


  const submitted = async(e) => {
    e.preventDefault()

    // ✅ STEP 1: Validation FIRST (before API call)
    const newErrors = {}
    
    if(!form.name.trim()) {
      newErrors.name = "Name-a fill pannunga!"
    }
    
    if(!form.email.trim()) {
      newErrors.email = "Email-a fill pannunga!"
    } else if(!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Valid email-a kudunga!"
    }
    
    if(!form.phone.trim()) {
      newErrors.phone = "Phone number-a fill pannunga!"
    } else if(form.phone.length !== 10) {
      newErrors.phone = "10 digit number kudunga!"
    }
    
    // ✅ STEP 2: Check if errors exist
    if(Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      alert("Please fill all the fields correctly!")
      return  // ✅ Stop here, don't call API
    }
    
    // ✅ STEP 3: API call (only if no errors)
    try {
      const res = await axios.post("http://localhost:5000/api/demo/createdata", form)
      console.log("Response:", res.data)
      alert("Booking Successfully! ✅")
      setForm({name:"", email:"", phone:""})
      setErrors({})
    } catch (error) {
      console.error("Error:", error)
      alert("Booking Failed! Please try again.")
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-pink-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Product Details Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8">
          <div className="md:flex">
            {/* Image Section */}
            <div className="md:w-1/2">
              <img 
                src={datapocess.img} 
                alt={datapocess.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Details Section */}
            <div className="md:w-1/2 p-8">
              <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold mb-4">
                {datapocess.category}
              </span>
              <h1 className="text-4xl font-bold text-gray-800 mb-3">
                {datapocess.name}
              </h1>
              <p className="text-3xl font-bold text-orange-500 mb-4">
                {datapocess.price}
              </p>
              <p className="text-gray-600 leading-relaxed">
                {datapocess.para}
              </p>
            </div>
          </div>
        </div>

        {/* Booking Form Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            📝 Book Your Order
          </h2>
          
          <form onSubmit={submitted} className="max-w-md mx-auto">
            
            {/* Name Input */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2 text-left">
                Name
              </label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                onChange={clicked} 
                name="name"
                value={form.name}
                className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:border-orange-500 focus:shadow-lg"
                style={{
                  borderColor: errors.name ? '#ef4444' : '#e5e7eb',
                  backgroundColor: errors.name ? '#fef2f2' : 'white'
                }}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠️</span> {errors.name}
                </p>
              )}
            </div>

            {/* Email Input */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2 text-left">
                Email
              </label>
              <input 
                type="email" 
                placeholder="Enter your email" 
                onChange={clicked} 
                name="email"
                value={form.email}
                className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:border-orange-500 focus:shadow-lg"
                style={{
                  borderColor: errors.email ? '#ef4444' : '#e5e7eb',
                  backgroundColor: errors.email ? '#fef2f2' : 'white'
                }}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠️</span> {errors.email}
                </p>
              )}
            </div>

            {/* Phone Input */}
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-2 text-left">
                Phone Number
              </label>
              <input 
                type="number" 
                placeholder="Enter your number" 
                onChange={clicked}  
                name="phone"
                value={form.phone}
                className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:border-orange-500 focus:shadow-lg"
                style={{
                  borderColor: errors.phone ? '#ef4444' : '#e5e7eb',
                  backgroundColor: errors.phone ? '#fef2f2' : 'white'
                }}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠️</span> {errors.phone}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              🛒 Book Now
            </button>

          </form>

          {/* Contact Info */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <p className="text-center text-gray-600 mb-2">
              📞 Need help with your order?
            </p>
            <p className="text-center text-xl font-bold text-orange-500">
              Contact: 9677430709
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default ShoopingMarket