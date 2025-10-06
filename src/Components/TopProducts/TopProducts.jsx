import img1 from "./../../assets/shirts/1.png"
import img2 from "./../../assets/shirts/2.png"
import img3 from "./../../assets/shirts/3.png"
import { FaStar } from "react-icons/fa";


const product = [
    {
        id: 1,
        img: img1,
        title: "Casual Wear",
        decsription: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        id: 2,
        img: img2,
        title: "printed shirt",
        decsription: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
        id: 3,
        img: img3,
        title: "woman shirt",
        decsription: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
]
const TopProducts = ({handleOrderPopup}) => {
    return (
        <div>
            <div className="container">
                {/* header section */}
                <div className='text-left mb-24'>
                    <p data-aos="fade-up" className='text-2xl text-primary'>Top Rated product for you</p>
                    <h1 data-aos="fade-up" className='text-3xl font-bold'>Best Products</h1>
                    <p data-aos="fade-up" className='text-xs text-gray-400'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>
                </div>
                {/* body section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-5 place-items-center">
                    {
                        product.map((data) => (
                            <div 
                            data-aos= "zoom-in"
                            key={data.id} className="rounded-2xl bg-white dark:bg-gray-800
                            hover:bg-black/80 dark:hover::bg-primary hover:text-white relative shadow-xl
                            duration-300 group max-w-[300px]">
                                <div className="h-[100px]">
                                    <img src={data.img} alt="" className="max-w-[150px]  block mx-auto
                                    transform -translate-y-20 group-hover:scale-110 duration-300 drop-shadow-md"/>
                                </div>
                                <div className="p-4 text-center">
                                    <div className="w-full flex items-center justify-center gap-1">
                                        <FaStar className="text-yellow-400" />
                                        <FaStar className="text-yellow-400" />
                                        <FaStar className="text-yellow-400" />
                                        <FaStar className="text-yellow-400" />
                                    </div>
                                    <h1 className="text-2xl font-bold">{data.title}</h1>
                                    <p className="text-sm text-gray-400 group-hover:text-white duration-300">{data.decsription}</p>
                                    <button className="bg-primary hover:scale-110 py-2 px-4 rounded-full duration-300
                                     text-white mt-4 group-hover:bg-white group-hover:text-primary"
                                     onClick={handleOrderPopup}>
                                        Order Now</button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default TopProducts
