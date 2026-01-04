import cake from "../assets/cake.jpg"
import browny from "../assets/browny.jpg"
import bun from "../assets/bun.jpg"

const Home = () => {
  return (
   <>
<div>




<div className="flex  bg-black text-white  "  >
    <img src={cake} alt=""  className="w-130 m-5 rounded-2xl" />
    <p className="text-center font-serif font-extralight p-10 m-25"  >No celebration is complete without cake. Whether you’re planning a birthday party, wedding, anniversary, or festive gathering, the right cake turns special moments into unforgettable memories. Our collection of celebration-worthy cake recipes is designed to impress, delight, and bring people together.
From rich chocolate layers to light and fruity classics, these cakes are easy to bake, beautifully presentable, and bursting with flavor—perfect for any joyful occasion.</p>
</div>






<div  className="flex  bg-black text-white  " >
    
    <p className="text-center font-serif font-extralight p-10 m-25"  >No celebration is complete without cake. Whether you’re planning a birthday party, wedding, anniversary, or festive gathering, the right cake turns special moments into unforgettable memories. Our collection of celebration-worthy cake recipes is designed to impress, delight, and bring people together.
From rich chocolate layers to light and fruity classics, these cakes are easy to bake, beautifully presentable, and bursting with flavor—perfect for any joyful occasion.</p>
    <img src={browny} alt=""  className="w-300 h-90 m-5 rounded-2xl"  />
</div>





<div className="flex  bg-black text-white  "   >

 <img src={bun} alt=""   className="w-150 h-90 m-5  rounded-2xl"  />
    <p className="text-center font-serif font-extralight p-10 m-25"  >No celebration is complete without cake. Whether you’re planning a birthday party, wedding, anniversary, or festive gathering, the right cake turns special moments into unforgettable memories. Our collection of celebration-worthy cake recipes is designed to impress, delight, and bring people together.
From rich chocolate layers to light and fruity classics, these cakes are easy to bake, beautifully presentable, and bursting with flavor—perfect for any joyful occasion.</p>

</div>





</div>
   
   </>
  )
}

export default Home
