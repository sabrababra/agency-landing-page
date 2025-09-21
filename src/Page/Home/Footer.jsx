import React from 'react';
import FooterCard from '../../components/card/FooterCard';
import SubFooter from '../../components/card/SubFooter';
const footerData = [
    {
        id: 1,
        title: "Company",
        lists: [
            "About", "Careers", "Brand Center", "Blog"
        ]
    },
    {
        id: 2,
        title: "Help center",
        lists: [
            "Discord Server", "Twitter", "Facebook", "Contact Us"
        ]
    },
    {
        id: 3,
        title: "Legal",
        lists: [
            "Privacy Policy", "Licensing", "Terms"
        ]
    },
    {
        id: 4,
        title: "Company",
        lists: [
            "About", "Careers", "Brand Center", "Blog"
        ]
    },
    {
        id: 5,
        title: "Download",
        lists: [
            "iOs", "Android", "Windows", "MacOS"
        ]
    },
]

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-gray-800">
            <div className="max-w-screen-xl p-4 py-6 mx-auto lg:py-16 md:p-8 lg:p-10">

                {/* <!-- Sub Footer 1 --> */}
                <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
                    {
                        footerData.map(data => <FooterCard
                            key={data.id}
                            data={data}
                        />)
                    }
                </div>
                <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                <SubFooter />

            </div>
        </footer>
    );
};

export default Footer;