import { Route, Routes } from "react-router-dom"
import Nav from "./components/Nav"
import Home from "./components/Home"
import About from "./components/About"
import Shop from "./components/Shop"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ShoopingMarket from "./components/ShopingMarket"


const App = () => {
  return (
   <>
  <Nav/>

  <main>
    <Routes>

     <Route  path="/" element={<Home/>}  />
       <Route  path="about" element={<About/>}  />
         <Route  path="shop" element={<Shop/>}  />
           <Route  path="contact" element={<Contact/>}  />
           <Route path="/data/:id" element={<ShoopingMarket/>}  />
          

    </Routes>
  </main>

   </>
  )
}

export default App
