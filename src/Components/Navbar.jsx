import logo from "../assets/logo.png";
import { useState, useEffect } from "react";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed w-full top-0 z-50 px-8 py-4 flex justify-between items-center transition-all duration-300 
      ${scrolled
                    ? "bg-black/30 backdrop-blur-md shadow-lg"
                    : "bg-transparent"}`}
        >


            <div className="flex items-center gap-2">
                <img src={logo} alt="logo" className="w-10 h-10 object-contain" />

                <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                    Eventify
                </h1>
            </div>


            <ul className="flex gap-6 font-medium">

                <li>
                    <a href="#home" className={`transition ${scrolled ? "text-white" : "text-white"} hover:text-pink-400`}>
                        Home
                    </a>
                </li>

                <li>
                    <a href="#events" className={`transition ${scrolled ? "text-white" : "text-white"} hover:text-pink-400`}>
                        Events
                    </a>
                </li>

                <li>
                    <a href="#about" className={`transition ${scrolled ? "text-white" : "text-white"} hover:text-pink-400`}>
                        About
                    </a>
                </li>

                <li>
                    <a href="#contact" className={`transition ${scrolled ? "text-white" : "text-white"} hover:text-pink-400`}>
                        Contact
                    </a>
                </li>

            </ul>

        </nav>
    );
};

export default Navbar;