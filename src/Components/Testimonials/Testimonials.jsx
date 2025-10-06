import Slider from "react-slick"
import sohail from "./../../assets/img/sohail.jpeg"


const test = [
    {
        id: 1,
        name: "victory",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img: sohail,
    },
    {
        id: 2,
        name: "Satya Nadella",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img: sohail,
    },
    {
        id: 3,
        name: "sohail khan",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img: sohail,
    },
    {
        id: 4,
        name: "yaseen zeb",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img: sohail,
    },
    {
        id: 5,
        name: "waleed khan",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio",
        img: sohail,
    },
]
const Testimonials = () => {
    var settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slideToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
        responsive: [
            {
                breakpoint: 10000,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                    infinite: true,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ]
    }
    return (
        <div className="py-10 mb-10">
            <div className="container">
                {/* header section */}
                <div className='text-center mb-10 max-w-[700px] mx-auto'>
                    <p data-aos="fade-up" className='text-2xl text-primary'>What our customers are saying</p>
                    <h1 data-aos="fade-up" className='text-3xl font-bold'>Testimonials</h1>
                    <p data-aos="fade-up" className='text-sm text-gray-400'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit asperiores modi Sit asperiores modi</p>
                </div>
                {/* card section */}
                <div data-aos="zoom-in">
                    <Slider {...settings}>
                        {
                            test.map((data) => (
                                <div key={data.id} className="my-6" >
                                    <div className="flex flex-col gap-4 shadow-lg py-8 px-4 
                                rounded-xl p-4 dark:bg-gray-800 bg-primary/10 relative">
                                        <div>
                                            <img src={data.img} alt="" className="rounded-full w-20 h-20" />
                                        </div>
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="space-y-3">
                                                <p className="text-xs text-gray-500">{data.text}</p>
                                                <h1 className="text-2xl font-bold">{data.name}</h1>
                                            </div>
                                        </div>
                                        <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">,,</p>
                                    </div>
                                </div>
                            ))
                        }
                    </Slider>
                </div>
            </div>
        </div>
    )
}

export default Testimonials
