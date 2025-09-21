import React from 'react';
import AirbnbIcon from '../../components/svg/AirbnbIcon';
import GoogleIcon from '../../components/svg/GoogleIcon';
import MicrosoftIcon from '../../components/svg/MicrosoftIcon';
import SpotifyIcon from '../../components/svg/SpotifyIcon';
import MailchimpIcon from '../../components/svg/MailchimpIcon';
import MashableIcon from '../../components/svg/MashableIcon';

const CompanyLogo = () => {
    return (
        <section className="bg-white dark:bg-gray-900">
        <div className="max-w-screen-xl px-4 pb-8 mx-auto lg:pb-16">
            <div
                className="grid grid-cols-2 gap-8 text-gray-500 sm:gap-12 sm:grid-cols-3 lg:grid-cols-6 dark:text-gray-400">
                <a href="#" className="flex items-center lg:justify-center">
                    <AirbnbIcon/>
                </a>
                <a href="#" className="flex items-center lg:justify-center">
                    <GoogleIcon/>
                </a>
                <a href="#" className="flex items-center lg:justify-center">
                    <MicrosoftIcon/>
                </a>
                <a href="#" className="flex items-center lg:justify-center">
                    <SpotifyIcon/>
                </a>
                <a href="#" className="flex items-center lg:justify-center">
                    <MailchimpIcon/>
                </a>
                <a href="#" className="flex items-center lg:justify-center">
                    <MashableIcon/>
                </a>
            </div>
        </div>
    </section>
    );
};

export default CompanyLogo;