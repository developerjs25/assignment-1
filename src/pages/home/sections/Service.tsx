import icon1 from '../../../assets/icon-1.svg'
import icon2 from '../../../assets/icon-2.svg'
import icon3 from '../../../assets/icon-3.svg'
import icon4 from '../../../assets/icon-4.svg'
import icon5 from '../../../assets/icon-5.svg'
import icon6 from '../../../assets/icon-6.svg'
import icon7 from '../../../assets/icon-7.svg'
import icon8 from '../../../assets/icon-8.svg'
import Servicebox from '../../home/components/Servicebox.tsx'
import '../../../App.css'
import { motion } from "motion/react"

const Service = () => {
    const Servicecontant = [
        {
            image: icon1,
            heading: "Browser Extensions Development",
            paragraph: "Creating custom browser extensions to enhance user experience and functionality.",
            bgColor: 'bg-[#EFF4F9]',
            hoverColor: 'hover:bg-[#102542]'
        },
        {
            image: icon2,
            heading: "Website Design And Development",
            paragraph: "Tailored design and development services that bring your vision to life",
            bgColor: "bg-[#F9F2F2]",
            hoverColor: 'hover:bg-[#B82525]'
        },
        {
            image: icon3,
            heading: "Artificial Intelligence Development",
            paragraph: "Leveraging AI to create smart solutions that elevate your business.",
            bgColor: "bg-[#EDEEF8]",
            hoverColor: 'hover:bg-[#394193]'
        },
        {
            image: icon4,
            heading: "E-Commerce Application Development",
            paragraph: "Building powerful and scalable e-commerce apps to drive your business forward.",
            bgColor: "bg-[#FAF7F4]",
            hoverColor: 'hover:bg-[#B28557]'
        },
        {
            image: icon5,
            heading: "Saas Development Services",
            paragraph: "Building scalable and secure SaaS solutions to power your business growth.",
            bgColor: "bg-[#FAF7F4]",
            hoverColor: 'hover:bg-[#B28557]'
        },
        {
            image: icon6,
            heading: "Browser Extensions Development",
            paragraph: "Creating custom browser extensions to enhance user experience and functionality.",
            bgColor: "bg-[#F9F2F2]",
            hoverColor: 'hover:bg-[#B82525]'
        },
        {
            image: icon7,
            heading: "Enterprise Software Development",
            paragraph: "Our Website migration services ensure a smooth transfer of your website to a new platform or server.",
            bgColor: 'bg-[#EDEEF8]',
            hoverColor: 'hover:bg-[#394193]'
        },
        {
            image: icon8,
            heading: "Custom Applications and Plugins Development",
            paragraph: "Tailored Solutions, Infinite Possibilities: Custom Apps & Plugins Crafted for Your Needs",
            bgColor: "bg-[#EFF4F9]",
            hoverColor: 'hover:bg-[#102542]'
        },
    ]

    return (
        <section className='background'>
            <div className="max-w-6xl mx-auto">
                <motion.div
                    className="text-center pt-11  "
                    initial={{ opacity: 0, y: -110 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9 }}
                >
                    <h1 className="text-2xl md:text-3xl lg:text-3xl footer-textcolor line-height font-bold mb-2">Our Services</h1>
                    <h2 className="text-lg font-bold footer-textcolor mb-6">Empowering businesses with custom web development solutions for a future-ready digital presence</h2>
                </motion.div>
                <motion.div
                    className="grid grid-row-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-12 "
                    initial={{ opacity: 0, y: 90 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {Servicecontant.map((Servicecontant, ind) => {
                        return (<Servicebox key={ind} hoverColor={Servicecontant.hoverColor} bgColor={Servicecontant.bgColor} image={Servicecontant.image} heading={Servicecontant.heading} paragraph={Servicecontant.paragraph} />)
                    })}
                </motion.div>
            </div>
        </section>
    )
}

export default Service
