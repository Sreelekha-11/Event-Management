import logo from "../assets/logo.png";
import { FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-black/80 text-white py-10 px-6">


            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-4 text-left">


                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <img src={logo} alt="logo" className="w-10 h-10" />


                        <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                            Eventify
                        </h1>
                    </div>

                    <p className="text-sm text-gray-300">
                        Creating memorable events with creativity and perfection.<br />
                        We make your special moments unforgettable.
                    </p>
                    <p className="text-gray-300 text-sm mt-4">📍 Markapuram</p>
                    <p className="text-gray-300 text-sm">📧 yourmail@gmail.com</p>
                </div>


                <div>
                    <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
                    <ul className="space-y-1 text-gray-300">
                        <li><a href="#home" className="hover:text-pink-400">Home</a></li>
                        <li><a href="#events" className="hover:text-pink-400">Events</a></li>
                        <li><a href="#about" className="hover:text-pink-400">About</a></li>
                        <li><a href="#contact" className="hover:text-pink-400">Contact</a></li>
                    </ul>
                </div>


                <div>
                    <h2 className="text-lg font-semibold mb-3">Follow Us</h2>

                    <div className="flex flex-col items-start gap-3 text-gray-300">

                        <a href="#" className="flex items-center gap-2 hover:text-pink-400">
                            <FaInstagram /> Instagram
                        </a>

                        <a href="#" className="flex items-center gap-2 hover:text-pink-400">
                            <FaFacebook /> Facebook
                        </a>

                        <a href="#" className="flex items-center gap-2 hover:text-pink-400">
                            <FaTwitter /> Twitter
                        </a>

                    </div>


                </div>

            </div>


            <div className="text-center mt-8 border-t border-gray-600 pt-4 text-sm text-gray-400">
                © 2026 Eventify. All rights reserved.
            </div>

        </footer>
    );
};

export default Footer;