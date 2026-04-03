import React from 'react'

const Events = () => {
    const events = [
        {
            name: 'Wedding Events',
            desc: 'Elegant wedding planning with beautiful decorations',
            img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
        },
        {
            name: 'Birthday Parties',
            desc: 'Fun and colorful birthday celebrations for all ages',
            img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',

        },
        {
            name: 'Corporate Events',
            desc: 'Professionalevent management for business meetins',
            img: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
        },
        {
            name: 'Music Concerts',
            desc: ' Exciting live music events with amazing setups',
            img: 'https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2',
        },
        {
            name: 'Engagement Events',
            desc: 'Memorable engagement ceremonies with stylish themes',
            img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf',

        },
        {

            name: "Destination Events",
            desc: "Beautiful destination events planned at stunning locations",
            img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        }

    ];

    return (
        <div id='events' className='pt-8 pb-10 py-16 px-6 md:px-10 bg-transparent'>

            <h2 className='text-3xl font-bold text-center mb-12'>
                Our Events🎉
            </h2>

            <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-8'>
                {events.map((event, index) => (
                    <div
                        key={index}
                        className='bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300'
                    >
                        <img
                            src={event.img}
                            alt={event.name}
                            className='w-full h-48 object-cover'
                        />

                        <div className='p-5 text-center'>
                            <h3 className='text-xl font-semibold mb-2'>
                                {event.name}
                            </h3>

                            <p className='text-gray-600 text-sm mb-4'>
                                {event.desc}
                            </p>

                            <div className='flex justify-center gap-3'>
                                <button className='bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:opacity-90'>
                                    Book Now
                                </button>

                                <button className='border border-purple-600 text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-600 hover:text-white transition'>
                                    Know More
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Events