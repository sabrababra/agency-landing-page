import React from 'react';
import ServiceDetail from '../../components/card/ServiceDetail';
import img1 from "../../assets/features/feature-1.png"
import img2 from "../../assets/features/feature-2.png"

const Service = () => {
    return (
        <section className="bg-gray-50 dark:bg-gray-800">
        <div className="max-w-screen-xl px-4 py-8 mx-auto space-y-12 lg:space-y-20 lg:py-24 lg:px-6">

            {/* Sub Service 1 */}
            <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
                <ServiceDetail
                title="Work with tools you already use"
                description="Deliver great service experiences fast - without the complexity of traditional ITSM solutions. Accelerate critical development work, eliminate toil, and deploy changes with ease."
                bottomDescription="Deliver great service experiences fast - without the complexity of traditional ITSM solutions."
                keyPoints={[
                    "Continuous integration and deployment",
                    "Development workflow",
                    "Knowledge management"
                ]}
                />
                <img className="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex" src={img1} alt="dashboard feature image"/>
            </div>

            {/* <!-- Sub Service 2 --> */}
            <div className="items-center gap-8 lg:grid lg:grid-cols-2 xl:gap-16">
                <img className="hidden w-full mb-4 rounded-lg lg:mb-0 lg:flex" src={img2} alt="feature image 2"/>
                <ServiceDetail
                title="We invest in the world’s potential"
                description="Deliver great service experiences fast - without the complexity of traditional ITSM solutions. Accelerate critical development work, eliminate toil, and deploy changes with ease."
                bottomDescription="Deliver great service experiences fast - without the complexity of traditional ITSM solutions."
                keyPoints={[
                    "Dynamic reports and dashboards",
                    "Templates for everyone",
                    "Development workflow",
                    "Limitless business automation",
                    "Knowledge management"
                ]}
                />
            </div>
        </div>
    </section>
    );
};

export default Service;