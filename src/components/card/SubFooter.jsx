import React from 'react';
import logo from "../../assets/svg/logo.svg"
import FacebookIcon from '../svg/FacebookIcon';
import InstaIcon from '../svg/InstaIcon';
import TwitterIcon from '../svg/TwitterIcon';
import GithubIcon from '../svg/GithubIcon';
import DribbleIcon from '../svg/DribbleIcon';

const images = [
    {
        id: 1,
        img: <FacebookIcon />
    },
    {
        id: 2,
        img: <InstaIcon />
    },
    {
        id: 3,
        img: <TwitterIcon />
    },
    {
        id: 4,
        img: <GithubIcon />
    },
    {
        id: 5,
        img: <DribbleIcon />
    },
]

const SubFooter = () => {
    return (
        <div className="text-center">
            <a href="#"
                className="flex items-center justify-center mb-5 text-2xl font-semibold text-gray-900 dark:text-white">
                <img src={logo} className="h-6 mr-3 sm:h-9" alt="Learn with Sumit Logo" />Learn with Sumit </a>
            <span className="block text-sm text-center text-gray-500 dark:text-gray-400">© 2024-2025 Learn with Sumit. All Rights Reserved. Built with <a href="#" target="_blank"
                className="text-purple-600 hover:underline dark:text-purple-500">Flowbite</a> and <a href="#"
                    className="text-purple-600 hover:underline dark:text-purple-500">Tailwind CSS</a>.
            </span>
            <ul className="flex justify-center mt-5 space-x-5">
                {
                    images.map(image =>
                        <li key={image.id}>
                            <a href="#" className="text-gray-500 hover:text-gray-900 dark:hover:text-white dark:text-gray-400">
                                {image.img}
                            </a>
                        </li>
                    )
                }
            </ul>
        </div>
    );
};

export default SubFooter;