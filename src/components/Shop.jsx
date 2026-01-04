import { useState } from "react"
import image1 from "../assets/image1.jpg"
import image2 from "../assets/image2.jpg"
import image3 from "../assets/image3.jpg"
import image4 from "../assets/image4.jpg"
import image5 from "../assets/image5.jpg"
import image6 from "../assets/image6.jpg"
import image7 from "../assets/image7.jpg"
import image8 from "../assets/image8.jpg"
import image9 from "../assets/image9.jpg"
import image10 from "../assets/image10.jpg"
import image11 from "../assets/image11.jpg"
import image12 from "../assets/image12.jpg"


const Shop = () => {
  const [shop,setShop]=useState([{
    img:image1 ,
    id:1,
    name:" bread Cake",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
  },
{
  img:image2,
  id:2,
  name:"Cokkies",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
  img:image3,
  id:3,
  name:"Browny",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
   img:image4,
  id:3,
  name:"Veg Puffs",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},
{
  img:image5,
  id:3,
  name:"Ice cakes",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
   img:image6,
  id:3,
  name:"Straw breey cake",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},
{
   img:image7,
  id:3,
  name:"Pistha cake",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
   img:image8,
  id:3,
  name:"veg Homey Cake",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
  img:image9,
  id:3,
  name:"Black Cutlet",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
  img:image10,
  id:3,
  name:" flavour cake",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
   img:image11,
  id:3,
  name:"Roll Choculate",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
},{
     img:image12,
  id:3,
  name:"Chrispy Bun",
    para:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sequi totam iure facilis ",
    but:"Order"
}
])
  return (
<>

<div className="bg-black  p-5  flex justify-evenly items-center gap-5 w-full  flex-wrap  "  >


{shop.map((e)=>(

<div  key={e.id} className="bg-amber-600 w-80  p-3 h-95" >
  <img src={e.img}  className="w-80  p-2 rounded-2xl "  />
  <h1 className="text-2xl text-center"  >{e.name}</h1>
  <p>{e.para} </p><br />
  <button className="bg-black text-white w-30 p-1 rounded-2xl ml-19"  >{e.but}</button>
</div>


))}

</div>

</>
  )
}

export default Shop
