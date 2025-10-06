import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Product from "./Components/Products/Product";
import AOS from "aos";
import "aos/dist/aos.css"
import TopProducts from "./Components/TopProducts/TopProducts";
import Banner from "./Components/Banner/Banner";
import Subscribe from "./Components/Subscribe/Subscribe";
import Testimonials from "./Components/Testimonials/Testimonials";
import Footer from "./Components/Footer/Footer";
import Popup from "./Components/Popup/Popup";

const App = () => {
    const [orderPopup,setorderPopup] = React.useState(false);
    const handleOrderPopup = ()=>{
        setorderPopup(!orderPopup)
    }
    React.useEffect(()=>{
        AOS.init({
            offset:100,
            duration:800,
            easing:"ease-in-sine",
            delay:100,
        });
        AOS.refresh();
    },[])
    return (
    <>
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200">
        <Navbar handleOrderPopup={handleOrderPopup}/>
        <Hero  handleOrderPopup={handleOrderPopup}/>
        <Product/>
        <TopProducts handleOrderPopup={handleOrderPopup}/>
        <Banner/>
        <Subscribe/>
        <Product/>
        <Testimonials/>
        <Footer/>
        <Popup orderPopup={orderPopup} setorderPopup={setorderPopup}/>
    </div>
    </>
    )
}
export default App