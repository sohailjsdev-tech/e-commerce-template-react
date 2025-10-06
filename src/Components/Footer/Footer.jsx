import logo from "./../../assets/logo.png"
import banner from "./../../assets//footer banner/a.jpg"
import { FaInstagramSquare } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { FaLocationArrow } from "react-icons/fa";
import { CiMobile4 } from "react-icons/ci";



const bannerimg = {
    backgroundImage: `url(${banner})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%"
}
const footerlink=[
  {
    title:"Home",
    link:"/#",
  },
  {
    title:"About",
    link:"/#about",
  },
  {
    title:"Contact",
    link:"/#contact",
  },
  {
    title:"Blog",
    link:"/#blog",
  },
]
const Footer = () => {
  return (
    <div style={bannerimg} className="text-white">
      <div className="container">
       <div data-aos="zoom-in" className="grid lg:grid-cols-3 grid-cols-1 pb-44 pt-4">
        {/* detale */}
        <div className="py-8 px-4">
          <h1 className="flex sm:text-3xl text-xl sm:text-left font-bold text-justify mb-3 items-center gap-3">
            <img src={logo} alt="" className="w-10"/>Shopsy</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing<br/> elit. Cum in beatae ea recusandae blanditiis veritatis</p>
        </div>
        {/* links */}
        <div className="grid grid-cols-2 sm:grid-cols-2">
          <div>
            <div className="py-8 px-4">
              <h1 className="flex sm:text-xl text-xl  font-bold text-justify mb-3">Important Links</h1>
              <ul className="flex flex-col gap-4 font-bold">
                {
                  footerlink.map((link)=>(
                    <li className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 gap-10 text-gray-200" 
                    key={link.title}> 
                        <span>{link.title}</span>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
          <div>
            <div className="py-8 px-4">
              <h1 className="flex sm:text-xl text-xl  font-bold text-justify mb-3">Links</h1>
              <ul className="flex flex-col gap-4 font-bold">
                {
                  footerlink.map((link)=>(
                    <li className="cursor-pointer hover:text-primary hover:translate-x-1 duration-300 gap-10 text-gray-200" 
                    key={link.title}> 
                        <span>{link.title}</span>
                    </li>
                  ))
                }
              </ul>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-3 mt-6">
            <a href=""><FaInstagramSquare className="text-3xl"/></a>
            <a href=""><CiFacebook className="text-3xl"/></a>
            <a href=""><CiLinkedin className="text-3xl"/></a>
          </div>
          <div className="mt-6">
            <div className="flex items-center gap-3">
            <FaLocationArrow />
              <p>Noida, uttar pradesh and sohail khan</p>
            </div>
            <div className="flex items-center gap-3 mt-3">
            <CiMobile4 />
              <p>+90 1234567890</p>
            </div>
          </div>
        </div>
       </div>
      </div>
    </div>
  )
}

export default Footer
