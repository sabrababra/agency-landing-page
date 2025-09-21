import React from 'react';
import PricingCard from '../../components/card/PricingCard';

const Pricing = () => {
    const cards = [
        {
            id: 1,
            cardTitle: "Starter",
            cardDescription: "Best option for personal use & for your next project.",
            price: "29",
            lists: [
                "Individual configuration",
                "No setup, or hidden fees",
            ],
            teamSize:1,
            supportTime:6,
            updateTime:6
        },
        {
            id: 2,
            cardTitle: "Company",
            cardDescription: "Relevant for multiple users, extended & premium support.",
            price: "99",
            lists: [
                "Individual configuration",
                "No setup, or hidden fees",
            ],
            teamSize:10,
            supportTime:24,
            updateTime:24
        },
        {
            id: 3,
            cardTitle: "Enterprise",
            cardDescription: "Best for large scale uses and extended redistribution rights.",
            price: "499",
            lists: [
                "Individual configuration",
                "No setup, or hidden fees",
            ],
            teamSize:"100+",
            supportTime:36,
            updateTime:36
        },
    ]
    return (
        <section className="bg-white dark:bg-gray-900">
            <div className="max-w-screen-xl px-4 py-8 mx-auto lg:py-24 lg:px-6">
                <div className="max-w-screen-md mx-auto mb-8 text-center lg:mb-12">
                    <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Designed for business teams like yours</h2>
                    <p className="mb-5 font-light text-gray-500 sm:text-xl dark:text-gray-400">Here at Landwind we focus on markets where technology, innovation, and capital can unlock long-term value and drive economic growth.</p>
                </div>
                <div className="space-y-8 lg:grid lg:grid-cols-3 sm:gap-6 xl:gap-10 lg:space-y-0">
                    { 
                        cards.map(card=><PricingCard
                            key={card.id}
                            card={card}
                            />
                        )
                    }
                </div>
            </div>
        </section>
    );
};

export default Pricing;