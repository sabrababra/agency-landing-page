import React from 'react';
import PrimaryBtn from '../btn/PrimaryBtn';
import PriceCardList from './PriceCardList';
import CardTickIcon from '../svg/CradTickIcon';

const PricingCard = ({ card }) => {
    const { cardTitle, cardDescription, price, lists,teamSize,supportTime,updateTime } = card;
    return (
        <div
            className="flex flex-col max-w-lg p-6 mx-auto text-center text-gray-900 bg-white border border-gray-100 rounded-lg shadow dark:border-gray-600 xl:p-8 dark:bg-gray-800 dark:text-white">
            <h3 className="mb-4 text-2xl font-semibold">{cardTitle}</h3>
            <p className="font-light text-gray-500 sm:text-lg dark:text-gray-400">{cardDescription}</p>
            <div className="flex items-baseline justify-center my-8">
                <span className="mr-2 text-5xl font-extrabold">${price}</span>
                <span className="text-gray-500 dark:text-gray-400">/month</span>
            </div>

            <ul role="list" className="mb-8 space-y-4 text-left">
                {
                        lists.map((list,i)=><PriceCardList
                                key={i}
                                list={list}
                            />
                        )
                    }
                <li class="flex items-center space-x-3">
                    <CardTickIcon/>
                    <span>Team size: <span class="font-semibold">{teamSize} developer</span></span>
                </li>
                <li class="flex items-center space-x-3">
                    <CardTickIcon/>
                    <span>Premium support: <span class="font-semibold">{supportTime} months</span></span>
                </li>
                <li class="flex items-center space-x-3">
                    <CardTickIcon/>
                    <span>Free updates: <span class="font-semibold">{updateTime} months</span></span>
                </li>

            </ul>

            <PrimaryBtn buttonTitle="Get
                        started" />
        </div>
    );
};

export default PricingCard;