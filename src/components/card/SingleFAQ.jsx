import React, { useState } from 'react';
import FaqUpArrowIcon from '../svg/FaqUpArrowIcon';
import FaqDownArrowIcon from '../svg/FaqDownArrowIcon';

const SingleFAQ = ({ faq }) => {
    const { id, question, answer, active } = faq;
    const [isOpen, setIsOpen] = useState(active || false);
    return (
        <>
            <h3 id={`accordion-flush-heading-${id}`}>
                <button type="button"
                    className={`flex items-center justify-between w-full py-5 font-medium text-left text-gray-900 bg-white border-b border-gray-200 dark:border-gray-700 dark:bg-gray-900 dark:text-white ${isOpen ? '!text-white' : '!text-gray-500'}`}
                    data-accordion-target={`#accordion-flush-body-${id}`} aria-expanded={isOpen ? "true" : "false"}
                    aria-controls={`accordion-flush-body-${id}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span>
                        {question}
                    </span>
                    {isOpen ? <FaqUpArrowIcon /> : <FaqDownArrowIcon />}
                </button>
            </h3>
            <div id={`accordion-flush-body-${id}`}
                className={isOpen ? " " : "hidden"}
                aria-labelledby={`accordion-flush-heading-${id}`}>
                <div className="py-5 border-b border-gray-200 dark:border-gray-700">
                    <p className="mb-2 text-gray-500 dark:text-gray-400">
                        {answer}
                    </p>
                    <p className="text-gray-500 dark:text-gray-400">Check out this guide to learn how to <a href="#"
                        className="text-purple-600 dark:text-purple-500 hover:underline">get started</a> and
                        start
                        developing websites even faster with components on top of Tailwind CSS.</p>
                </div>
            </div>
        </>
    );
};

export default SingleFAQ;