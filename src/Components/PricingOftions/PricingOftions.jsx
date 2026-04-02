import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingOftions = ({ pricingPromiss }) => {
    const pricingData = use(pricingPromiss);
    return (
        <div>
            <h2 className='text-3xl font-bold text-center mt-15'>Get Our Membership</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mx-10 mt-10'>
                {
                    pricingData.map(pricing => <PricingCard 
                        pricing={pricing}
                        key={pricing.id}
                        ></PricingCard>)
                }
            </div>
        </div>
    );
};

export default PricingOftions;