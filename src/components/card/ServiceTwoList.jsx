import React from 'react';
import ArrowIcon from '../svg/ArrowIcon';


const ServiceTwoList = ({point}) => {
    return (
        <div>
            <a href="#"
                className="inline-flex items-center text-base font-medium text-purple-600 hover:text-purple-800 dark:text-purple-500 dark:hover:text-purple-700">
                {point.title}
                <ArrowIcon/>
            </a>
        </div>
    );
};

export default ServiceTwoList;