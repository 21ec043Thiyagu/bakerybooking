import mail from "../assets/mail.png"
import phone from "../assets/phone.png"
import linkedin from "../assets/linkedin.png"

const Footer = () => {
  return (
    <div className="bg-amber-900 text-white px-6 py-6">
    
      {/* Contact Info */}
      <div className="flex flex-col items-center gap-4 text-sm">
        
        <a href="tel:9677430709" className="flex items-center gap-3 hover:text-amber-300 transition">
          <img src={phone} alt="phone" className="w-5" />
          <span>+91 96774 30709</span>
        </a>

        <a href="mailto:syedthiyagu@gmail.com" className="flex items-center gap-3 hover:text-amber-300 transition">
          <img src={mail} alt="email" className="w-5" />
          <span>syedthiyagu@gmail.com</span>
        </a>

        <a
          href="https://linkedin.com/in/thiyagarajan-s-66036233a"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-amber-300 transition"
        >
          <img src={linkedin} alt="linkedin" className="w-5" />
          <span>LinkedIn Profile</span>
        </a>

      </div>

      {/* Bottom line */}
      <p className="text-center text-xs text-amber-200 mt-6">
        © 2026 All Rights Reserved
      </p>

    </div>
  )
}

export default Footer
