import picture1 from "./../../assets/woman/1.png"
import picture2 from "./../../assets/woman/2.jpg"
import picture3 from "./../../assets/woman/3.jpg"
import picture4 from "./../../assets/woman/4.jpg"
import picture5 from "./../../assets/woman/5.jpg"
import { FaStar } from "react-icons/fa";

const productdata = [
    {
        id: 1,
        img: picture1,
        title: "Women Ethnic",
        rating: 5.0,
        color: "white",
        aosDelay: "0",
    },
    {
        id: 2,
        img: picture2,
        title: "Women Western",
        rating: 4.5,
        color: "Red",
        aosDelay: "200",
    },
    {
        id: 3,
        img: picture3,
        title: "Goggles",
        rating: 4.7,
        color: "brown",
        aosDelay: "400",
    },
    {
        id: 4,
        img: picture4,
        title: "printed T-Shirt",
        rating: 4.4,
        color: "yellow",
        aosDelay: "600",
    },
    {
        id: 5,
        img: picture5,
        title: "Fashion T-Shirt",
        rating: 4.5,
        color: "pint",
        aosDelay: "800",
    },
]
const Product = () => {
    return (
        <div className='mt-10 mb-12'>
            <div className='container'>
                {/* header section */}
                <div className='text-center mb-10 max-w-[700px] mx-auto'>
                    <p data-aos="fade-up" className='text-2xl text-primary'>Top selling product for you</p>
                    <h1 data-aos="fade-up" className='text-3xl font-bold'>Products</h1>
                    <p data-aos="fade-up" className='text-sm text-gray-400'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>
                </div>
                {/* body section */}
                <div>
                    <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5'>
                        {
                            productdata.map((data) => (
                                <div
                                    data-aos="fade-up"
                                    data-aos-delay={data.aosDelay}
                                    key={data.id} className='space-y-3'>
                                    <img src={data.img} alt="" className='h-[220px] w-[150px] object-cover rounded-md' />
                                    <div>
                                        <h3 className='font-bold text-[20px]'>{data.title}</h3>
                                        <p className='text-sm font-bold text-gray-600'>{data.color}</p>
                                        <div className='flex items-center gap-1 font-bold'>
                                            <FaStar className='text-yellow-400' />
                                            <span>{data.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                    <div className='text-center'>
                <button className="text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md font-bold">View All Button</button>
                </div>
                </div>
               
            </div>
        </div>
    )
}

export default Product
