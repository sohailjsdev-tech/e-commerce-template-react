import banner from "./../../assets/yellow banner/yellow.jpg"

const bannerimg = {
    backgroundImage: `url(${banner})`,
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%"
}
const Subscribe = () => {
    return (
        <div data-aos="zoom-in"
            className="mb-10 bg-gray-100 dark:bg-gray-800 text-white " style={bannerimg}>
            <div className="container backdrop-blur-sm py-10">
                <div className="space-y-6 max-w-xl mx-auto">
                    <h1 className="text-2xl !text-center sm:text-left sm:text-4xl font-semibold">Get Notified About New Product</h1>
                    <input data-aos="zoom-in"
                     type="text" placeholder="Enter your Name" className="w-full p-3 items-center text-black" />
                </div>
            </div>
        </div>
    )
}

export default Subscribe
