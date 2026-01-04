import { Link } from "react-router-dom"
import images from "../assets/cofee.jpg"



const Nav = () => {
  return (
   <>
   <div className="bg-amber-900 text-white p-2 flex justify-between items-center  "  >
   
  <div className="text-2xl font-serif text-shadow-black text-center  flex" >
      <img src={images} alt="" className="w-15  rounded-full" />
    <h1 className="m-6"  >THIYAGU BAKERY</h1>
  </div>
  <div className="flex gap-15 "  >
    <Link to="/" className="bg-black p-2 text-center rounded-2xl w-25 hover:bg-amber-50 hover:text-black" >Home</Link>
    {/* <Link to="about" className="bg-black p-2 text-center rounded-2xl w-25 hover:bg-amber-50 hover:text-black"  >About</Link> */}
    <Link to="shop" className="bg-black p-2 text-center rounded-2xl w-25 hover:bg-amber-50 hover:text-black"   >Shop</Link>
    <Link to="contact"  className="bg-black p-2 text-center rounded-2xl w-25 hover:bg-amber-50 hover:text-black"   >Contact</Link>
  </div>



   </div>
   
   
   </>
  )
}

export default Nav
