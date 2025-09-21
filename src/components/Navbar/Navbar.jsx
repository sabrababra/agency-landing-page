import React from 'react';
import SingleMenu from './SingleMenu';
import PrimaryBtn from '../btn/PrimaryBtn';
import logoIcon from "../../assets/svg/logo.svg"

const Navbar = () => {
    const menuList = [
        {
            id: 1,
            title: 'Home',
            path: '#',
            active:true
        },
        {
            id: 2,
            title: 'Company',
            path: '#'
        },
        {
            id: 3,
            title: 'Marketplace',
            path: '#'
        },
        {
            id: 4,
            title: 'Features',
            path: '#'
        },
        {
            id: 5,
            title: 'Team',
            path: '#'
        },
        {
            id: 6,
            title: 'Contact',
            path: '#'
        },
    ]
    return (
        <>
            <header className="fixed w-full">
                <nav className="bg-white border-gray-200 py-2.5 dark:bg-gray-900">
                    <div className="flex flex-wrap items-center justify-between max-w-screen-xl px-4 mx-auto">
                        <a href="#" className="flex items-center">
                            <img src={logoIcon} className="h-6 mr-3 sm:h-9"
                            alt="Landwind Logo" />
                            <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Learn with
                                Sumit</span>
                        </a>


                        <div className="flex items-center lg:order-2">
                            <PrimaryBtn 
                            buttonTitle='Download'/>

                        </div>
                        <div className="items-center justify-between hidden w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
                            <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                                {
                                    menuList.map(menu => <SingleMenu
                                        key={menu.id}
                                        menu={menu}
                                    />)
                                }

    
                                

                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default Navbar;