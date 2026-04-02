import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({ pricing }) => {
    // const [name, price, duration, description, features] = pricing;
    return (
        // <div className='border bg-blue-200 rounded-2xl text-black p-5 space-y-2.5 flex flex-col'>
        //     <div>
        //         <h1 className='text-5xl text-primary font-bold'>{pricing.name}</h1>
        //         <h3 className='text-3xl text-red-500 mt-5'>$ {pricing.price}/{pricing.duration}</h3>

        //     </div>
        //     <div className='bg-blue-100 p-3 rounded-2xl mt-8 '>
        //         <p className='text-secondary font-semibold'>{pricing.description}</p>
        //         <ul className='text-amber-600 flex-1'>
        //             {
        //                 pricing.features.map((feature, index) => <PricingFeature
        //                     key={index}
        //                     feature={feature}
        //                 ></PricingFeature>)
        //             }
        //         </ul>

        //     </div>
        //      <button className="btn btn-success rounded-2xl w-full flex flex-col mt-5">Subscribe</button>
        // </div>

        <div className="group relative flex flex-col justify-between rounded-3xl border border-base-300 bg-base-100 p-6 shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">

            {/* Top Section */}
            <div>
                <h2 className="text-3xl md:text-4xl font-bold text-primary">
                    {pricing.name}
                </h2>

                <h3 className="mt-4 text-4xl font-extrabold text-success">
                    ${pricing.price}
                    <span className="text-lg font-medium text-base-content/60">
                        /{pricing.duration}
                    </span>
                </h3>

                <p className="mt-4 text-base-content/70">
                    {pricing.description}
                </p>
            </div>

            {/* Features */}
            <ul className="mt-6 space-y-3 flex-1">
                {
                    pricing.features.map((feature, index) => (
                        <PricingFeature
                            key={index}
                            feature={feature}
                        />
                    ))
                }
            </ul>

            {/* Button */}
            <button className="btn btn-primary w-full rounded-xl mt-8 text-lg font-semibold transition-all duration-300 group-hover:scale-105">
                Subscribe Now 🚀
            </button>

        </div>
    );
};

export default PricingCard;