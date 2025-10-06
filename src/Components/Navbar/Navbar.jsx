import logo from "./../../assets/logo.png"
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import Darkmode from './Darkmode';
import { FaCaretDown } from "react-icons/fa6";


const Menu = [
    {
        id: 1,
        name: "Home",
        link: "/#",
    },
    {
        id: 2,
        name: "Top Rated",
        link: "/#service",
    },
    {
        id: 3,
        name: "Kide Wear",
        link: "/#",
    },
    {
        id: 4,
        name: "Menu Wear",
        link: "/#",
    },
    {
        id: 5,
        name: "Electronics",
        link: "/#",
    },
];

const Dropdownlink = [
    {
        id: 1,
        name: "Trending product",
        link: "/#",
    },
    {
        id: 2,
        name: "Best Selling",
        link: "/#",
    },
    {
        id: 3,
        name: "Top Rated",
        link: "/#",
    },
]


const Navbar = ({handleOrderPopup}) => {
    return (
        <>
            <div className='shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200 relative z-40'>
                {/* upper navbar */}
                <div className='bg-primary/40 py-2'>
                    <div className='container flex justify-between items-center'>
                        <div>
                            <a href="#" className='font-bold text-2xl sm:text-3xl flex gap-2'>
                                <img src={logo} alt="logo" className='w-10' />
                                shopsy
                            </a>
                        </div>
                        {/* search bar */}
                        <div className='flex justify-between items-center gap-4'>
                            <div className='group relative hidden sm:block'>
                                <input type="text" placeholder='search' className='w-[200px] sm:w-[200px] 
                                 group-hover:w-[300px] translate-all duration-300 rounded-full border
                                border-gray-300 px-2 py-1 focus:outline-none focus:border-1
                                 focus:border-primary dark:border-gray-500 dark:bg-gray-800'/>
                                <IoMdSearch className='text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3' />
                            </div>
                            {/* button */}
                            <button onClick={() => handleOrderPopup()}
                                className='bg-gradient-to-r from-primary to-secondary transition-all duration-200
                                 text-white py-1 px-2 rounded-full flex items-center gap-3 group'>
                                <span className='group-hover:block hidden transition-all duration-200'>Order</span>
                                <FaCartShopping className='text-xl text-white drop-shadow-sm cursor-pointer' />
                            </button>
                            {/* darkmode button */}
                            <div>
                                <Darkmode />
                            </div>
                        </div>
                    </div>
                </div>
                {/* lower navbar */}
                <div data-aos = "zoon-in" className='flex justify-center font-bold text-[20px]'>
                    <ul className='sm:flex hidden gap-4 py-2'>
                        {
                            Menu.map((data) => (
                                <li key={data.id} >
                                    <a href={data.link} className='inline-block px-4 hover:text-primary duration-200'>
                                        {data.name}
                                    </a>
                                </li>
                            ))
                        }
                        <li className='group relative cursor-pointer'>
                            <a href="" className='flex items-center gap-[2px]'>
                                Trending Product
                                <span>
                                    <FaCaretDown className='transition-all duration-200 group-hover:rotate-180' />
                                </span>
                            </a>
                            <div className='absolute z-40 hidden group-hover:block w-[150px] rounded-lg
                               bg-white p-2 text-black shadow-md'>
                                <ul>
                                    {
                                        Dropdownlink.map((data) => (
                                            <li key={data.id}>
                                                <a href={data.link} className='inline-block w-full rounded-md p-2 hover:bg-primary/20'>
                                                    {data.name}
                                                    </a>
                                            </li>
                                        ))
                                    }
                                </ul>
                            </div>
                        </li>
                    </ul>
                </div>

            </div>
        </>

    )
}

export default Navbar
