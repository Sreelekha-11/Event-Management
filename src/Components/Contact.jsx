import React from 'react'

const Contact = () => {
    return (
        <div id="contact" className="py-16 px-6 md:px-12 bg-transparent">


            <h2 className="text-3xl font-bold text-center mb-10">
                Contact Us
            </h2>


            <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg">

                <div className="mb-4">
                    <label className="block mb-1 font-medium">Name</label>
                    <input
                        type="text"
                        placeholder="Enter your name"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-1 font-medium">Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                    />
                </div>

                <div className="mb-4">
                    <label className="block mb-1 font-medium">Message</label>
                    <textarea
                        placeholder="Write your message"
                        rows="4"
                        className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
                    ></textarea>
                </div>

                <button className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-lg hover:opacity-90">
                    Send Message
                </button>

            </div>
        </div>
    );
};

export default Contact;