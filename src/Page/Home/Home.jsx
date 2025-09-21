import React from 'react';
import Banner from './Banner';
import CompanyLogo from './CompanyLogo';
import Service from './Service';
import ServiceTwo from './ServiceTwo';
import Testimonial from './Testimonial';
import Pricing from './Pricing';
import Faq from './Faq';
import Trial from './Trial';
import Footer from './Footer';


const Home = () => {
    return (
        <div>
            <Banner />
            <CompanyLogo />
            <Service />
            <ServiceTwo />
            <Testimonial />
            <Pricing />
            <Faq />
            <Trial/>
            <Footer/>
        </div>
    );
};

export default Home;