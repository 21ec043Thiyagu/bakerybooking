import mail from "../assets/mail.png"
import phone from "../assets/phone.png"
import linkedin from "../assets/linkedin.png"

const Footer = () => {
  return (
   <>
   <div  className="bg-amber-900 h-50 text-white" >
    <div className="flex gap-4 p-1 " >
      <img src={phone} alt="" className="w-8" />
      Contact : 9677430709
    </div>

    <div className="flex gap-5  m-2 p-1"  >
      <img src={mail} alt=""  className="w-5" />
      Email : syedthiyagu@gmail.com
    </div>
    <div  className="flex gap-5 p-2 m-2 "   >
       <img src={linkedin} alt="" className="w-5" />
      Linkedin : linkedin.com/in/thiyagarajan-s-66036233a
    </div>
   </div>
   
   </>
  )
}

export default Footer
