import React from 'react';

const FooterCard = ({data}) => {
    const {title,lists}=data
    return (
        <div>
                    <h3 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">{title}</h3>
                    <ul className="text-gray-500 dark:text-gray-400">
                        {
                            lists.map(list=>
                                <li className="mb-4">
                            <a href="#" className=" hover:underline">{list}</a>
                        </li>
                            )
                        }
                        
                        
                    </ul>
                </div>
    );
};

export default FooterCard;