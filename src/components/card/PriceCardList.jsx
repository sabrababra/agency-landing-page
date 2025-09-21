import React from 'react';
import CardTickIcon from '../svg/CradTickIcon';

const PriceCardList = ({list}) => {
    return (
        <li className="flex items-center space-x-3">
            <CardTickIcon/>
            <span>{list}</span>
        </li>
    );
};

export default PriceCardList;