import React from 'react';

const ServiceTwoCard = ({data}) => {
    return (
        <div>
                    {data.img}
                    <h3 className="mb-2 text-2xl font-bold dark:text-white">{data.title}</h3>
                    <p className="font-light text-gray-500 dark:text-gray-400">For {data.description}
                    </p>
                </div>
    );
};

export default ServiceTwoCard;