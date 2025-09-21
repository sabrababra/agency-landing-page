import React from 'react';
import TickIcon from '../svg/TickIcon';

const ServiceList = ({point}) => {
    return (
        <li className="flex space-x-3">
                            <TickIcon/>
                            <span className="text-base font-medium leading-tight text-gray-900 dark:text-white">
                                {point}
                                </span>
                        </li>
    );
};

export default ServiceList;