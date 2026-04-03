import React from 'react'
import aboutImg from "../assets/about.jpg";

const About = () => {
    return (
        <div id='about' className="py-16 px-6 md:px-12 bg-transparent">

            <div className="grid md:grid-cols-2 gap-10 items-center">


                <img
                    src={aboutImg}
                    alt="about"
                    className="w-full h-[350px] object-cover rounded-xl shadow-lg"
                />


                <div>
                    <h2 className="text-3xl font-bold mb-4 text-pink-500">
                        About Us
                    </h2>

                    <p className="text-gray-900  mb-4">
                        We are passionate about creating memorable events with unique designs and seamless execution.
                        From weddings to corporate gatherings, we handle every detail with care and creativity.
                        Our goal is to turn your ideas into reality and make every moment special.
                        With a dedicated team, we ensure quality, innovation, and customer satisfaction in every event.
                        With dedication and innovation, we ensure quality and customer satisfaction in every event we manage.
                    </p>

                    <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-2 rounded-lg hover:opacity-90">
                        Know More
                    </button>
                </div>

            </div>
        </div>
    );
};

export default About;