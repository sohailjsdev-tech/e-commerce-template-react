import logo from "./../../assets/banner/a.jpg"
import { GrSecure } from "react-icons/gr";
import { IoFastFood } from "react-icons/io5";
import { GiFoodTruck } from "react-icons/gi";

const Banner = () => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
        <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
                <div data-aos="zoom-in">
                    <img src={logo} alt="" className="max-w-[500px] h-[400px] w-full mx-auto 
                    drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover rounded-sm"/>
                </div>
                <div className="flex flex-col justify-center gap-5 sm:pt-0">
                    <h1 data-aos="fade-up" className="text-2xl sm:text-5xl font-bold">Winter Sale upto 50% off</h1>
                    <p data-aos="fade-up" className="text-sm text-gray-500">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore
                     <br/> iste ratione ex alias quis magni at optio
                     </p>
                     <div className="flex flex-col gap-4">
                        <div data-aos="fade-up" className="flex gap-4 items-center">
                          <GrSecure  className="text-4xl w-12 h-12 shadow-sm p-4 bg-violet-200 rounded-full dark:bg-violet-400"/>
                          <p className="text-2xl font-bold">Quality Products</p>
                        </div>
                        <div data-aos="fade-up" className="flex gap-4 items-center">
                          <IoFastFood className="text-4xl w-12 h-12 shadow-sm p-4 bg-orange-200 rounded-full dark:bg-orange-400"/>
                          <p className="text-2xl font-bold">Fast Delivery</p>
                        </div>
                        <div data-aos="fade-up" className="flex gap-4 items-center">
                          <GiFoodTruck className="text-4xl w-12 h-12 shadow-sm p-4 bg-green-200 rounded-full dark:bg-green-400"/>
                          <p className="text-2xl font-bold">Easy payment method</p>
                        </div>
                        <div data-aos="fade-up" className="flex gap-4 items-center">
                          <GiFoodTruck className="text-4xl w-12 h-12 shadow-sm p-4 bg-yellow-200 rounded-full dark:bg-yellow-400"/>
                          <p className="text-2xl font-bold">Gets Offers</p>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Banner
