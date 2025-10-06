import { useEffect, useState } from 'react'
import lightbutton from "./../../assets/wbsite/222.png"
import darkbutton from "./../../assets/wbsite/dark-mode-button-85jBkhOs.png"

const Darkmode = () => {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    );
const element = document.documentElement;

useEffect(() => {
    setTheme(theme)
    if (theme == "dark") {
        element.classList.add("dark");
        localStorage.setItem("theme", "dark");
        
        
    } else {
        element.classList.remove("dark");
        localStorage.setItem("theme", "light");
    }
}, [theme]);

return (
    <div className='relative'>
        <img src={lightbutton} alt=""
            onClick={() => setTheme(theme == "light" ? "dark" : "light")}
            className={`w-12 cursor-pointer drop-shadow-[1px-1px-1px-rgba(0,0,0,0,1)]
             translate-all duration-300 absolute right-0 z-10 ${theme == "dark" ? "opacity-0" : "opacity-100"}`} />
        <img src={darkbutton} alt=""
            onClick={() => setTheme(theme == "light" ? "dark" : "light")}
            className='w-12 cursor-pointer drop-shadow-[1px-1px-1px-rgba(0,0,0,0,1)]
             translate-all duration-300'/>
    </div>
)
}

export default Darkmode
