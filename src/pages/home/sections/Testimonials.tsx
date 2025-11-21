import '../../../App.css';

import { SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import Bannerboxes from "../../../pages/home/components/Sliderbox.tsx"
import Swiperslider from "../../../components/Swiperslider.tsx";


export default () => {
    const mySlidesData = [
        {
            paragraph: `"Implementing the AI Player for our project required a strong grasp of front-end web techniques, including animation and media handling. The Contriwhiz team delivered the work on time and to specification. They were always available when needed and remained flexible in adapting to shifting priorities and evolving requirements. It was a pleasure working with them, and I will definitely choose them again for future projects."`,
            name: "Gil Sideman",
            secondname: "CEO at Oddcast Inc",
        },
        {
            paragraph: `"I worked with Contriwhiz team recently to create a couple Google Chrome plugins and they delivered spectacular results on-time and on-budget. They are incredibly easy to work with and clearly knows their stuff. They quickly implemented changes as the product evolved and I couldn't be happier with the results. I look forward to working with them more on future projects without hesitation. Thanks for the great work, Contriwhiz team!"`,
            name: "Shawn H.",
            secondname: "Owner at Opie Productions",
        },
        {
            paragraph: `"I hired the Contriwhiz team to develop a plugin for the monetization of our WordPress site. They successfully structured the work and developed the tool efficiently. They are diligent and excellent communicators. I would not hesitate to recommend Contriwhiz as a full-stack software engineering team for any full-stack web development project."`,
            name: "Pietro C.",
            secondname: "President at Francesco's Coffee Company Inc.",
        },
        {
            paragraph: `"Working with the Contriwhiz team on a Chrome extension project was a fantastic experience. Their problem-solving skills and technical expertise truly stand out. They tackled complex subscription-related payment gateway issues with deep research and well-thought-out solutions. Their ability to anticipate various scenarios ensured a robust and reliable implementation. Their proactive approach, creativity, and commitment to delivering high-quality results make them an exceptional agency. Highly recommended!"`,
            name: "Sachin B.",
            secondname: "Co-Founder &amp; Business Growth Manager at Superlio.ai",
        },
        {
            paragraph: `"Contriwhiz Technologies has been associated with us for the past two years, consistently delivering excellent solutions. They have a strong understanding of technology and quickly grasp domain knowledge. Wishing the team all the best!"`,
            name: "Shivam N.",
            secondname: "Product Manager at Quixy",
        },
        
    ]
    return (
        <>
            <div className="bg-[#282D41]">
                <div className=" max-w-6xl mx-auto ">
                <h1 className="text-center text-3xl text-white font-semibold pt-7">TESTIMONIALS</h1>
                <Swiperslider modules={[Navigation, Pagination]} slidesPerView={1} navigation pagination={{ clickable: true }} >
                    {mySlidesData.map((mySlidesData, ind) => {
                        return (
                            <SwiperSlide>
                                <Bannerboxes key={ind} name={mySlidesData.name} paragraph={mySlidesData.paragraph} secondname={mySlidesData.secondname} />
                            </SwiperSlide>
                        )
                    })}
                </Swiperslider>
                </div>
            </div>
        </>
    );
};