import image1 from "./../../assets/image/1.png"
import image2 from "./../../assets/image/2.png"
import image3 from "./../../assets/image/3.png"
import Slider from "react-slick"

const imagelist = [
  {
    id: 1,
    img: image1,
    title: "Upto 50% off all Mens Wear",
    description: " lorem His Life will forever be Changed dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",

  },
  {
    id: 2,
    img: image2,
    title: "30% off all Womans Wear",
    description: "Who's there lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",

  },
  {
    id: 3,
    img: image3,
    title: "70% off on all product sale",
    description: "consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",

  },
]
const Hero = ({ handleOrderPopup}) => {
  var settings = {
    dots: false,
    arrow: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  }
  return (
    <div className="relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex
        justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      <div className="h-[700px] w-[700px] bg-primary/40 absolute rounded-3xl rotate-45 
         right-0 -z-9 -top-1/2">
      </div>
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {imagelist.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* Text Section */}
                <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                  <h1
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                    className="text-5xl sm:text-2xl lg:text-7xl font-bold">{data.title}</h1>
                  <p
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                    className="text-sm">{data.description}</p>
                  <div
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                  >
                    <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 
                      duration-200 text-white py-2 px-4 rounded-full" onClick={handleOrderPopup}>
                      Order Now
                    </button>
                  </div>
                </div>

                {/* Image Section */}
                <div className="order-1 sm:order-2">
                  <div
                    data-aos="zoom-in"
                    data-aos-once="true"
                    className="relative z-10">
                    <img
                      src={data.img}
                      className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] sm:scale-125 lg:scale-120 object-contain mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>

      </div>
    </div>
  )
}

export default Hero
