import React from 'react'
import Tittle from "./Tittle"
import { assets } from '../assets/Assets/assets';

function Testimonial() {

    const testimonials = [
        { id: 1, name: "Emma Rodriguez", location: "Barcelona, Spain", image: assets.testimonial_image_1, rating: 5, testimonial: "i rented car from variose companies, but the experiance with car rental was execptional" },
        { id: 2, name: "Johan Smith", location: "New York, USA", image: assets.testimonial_image_2, rating: 4, testimonial: "car rental make my rtip so easir .the car was deliver right to my door, and the customer service was fantastic!" },
        { id: 3, name: "Ava Johsan", location: "Seoul, South Korea", image: assets.testimonial_image_1, rating: 5, testimonial: "A highly recommended Carrental, their feet is amazing and i am  always fee like i am getting the best deal wiht excelent service." }
    ];
    return (
        <div>
            <div className="  py-20 px-6 md:px-16 lg-px-24 xl:px-44">
                {/* tiitle */}
                <Tittle className=""
                    Tittle="What Our Customers Say"
                    subTittle="Discover why discerning travelers choose Stayventure for their luxury accommodations around the world."
                />
                {/* cutomer reviews cards */}


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-18 place-items-center">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:translate-y-1 transition-all duration-500 max-w-xs">
                            <div className="flex items-center gap-3">
                                <img className="w-12 h-12 rounded-full" src={testimonial.image} alt={testimonial.name} />
                                <div>
                                    <p className="  text-xl">{testimonial.name}</p>
                                    <p className="text-gray-500">{testimonial.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-1 mt-4">
                                {Array(5)
                                    .fill(0)
                                    .map((_, index) => (

                                        <img src={assets.star_icon} alt="star" />


                                    ))}
                            </div>
                            <p className="text-gray-500 max-w-90 mt-4">"{testimonial.testimonial}"</p>
                        </div>
                    ))}
                </div>
            </div>


        </div>

    )
}

export default Testimonial
