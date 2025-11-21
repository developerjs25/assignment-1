import Footerlogo from '../assets/footer-logo.webp'
import { FaLocationDot } from "react-icons/fa6";  
import { TfiEmail } from "react-icons/tfi"; 
import { FaPhoneAlt } from "react-icons/fa"; 
import"../App.css"
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className='bg-brown pt-72 '>
            <div className='max-w-6xl mx-auto footer-map '>
                <div className=" flex flex-col md:flex-row">
                    <div  className="w-auto md:w-[350px] px-5">
                        <img src={Footerlogo} alt="" width={120} />
                        <p className='text-sm font-semibold footer-text mt-4'>A leading offshore IT outsourcing company offers Custom Web, Mobile App & Software development services all over the globe. Also, we allocate dedicated expert teams to help agencies and businesses scale their Development, Design & Digital Marketing capabilities.</p>
                    </div>
                <div className="w-auto md:w-[270] px-5">
                        <h1 className="text-2xl font-extrabold footer-textcolor mb-4">Useful Links</h1>
                        <ul>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Home</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Company</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Contact</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Career</Link></li>
                        </ul>
                    </div>
                    <div className="w-auto md:w-[350px] px-5">
                        <h1 className="text-2xl font-extrabold footer-textcolor mb-4 ">Offerings  </h1>
                        <ul>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="/" >Browser Extension Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Website Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Artificial Intelligence Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">eCommerce Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">SaaS Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Enterprise Software Development</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Website Migration Services</Link></li>
                            <li className=' pb-2'><Link className='text-sm font-bold footer-text hover:text-black hover:underline' to="#">Custom App and Plugins Development</Link></li>
                        </ul>
                    </div>
                    <div className="w-auto md:w-[260px] px-5">
                        <h1 className="text-2xl font-extrabold footer-textcolor ">Queries for:</h1>
                        <div className="flex justify-start items-center gap-3 p-3">
                            <FaLocationDot className='w-12 h-12' />
                            <p className="text-sm font-bold footer-text">F-29, Phase-8, Industrial Area, Sector 73, Sahibzada Ajit Singh Nagar, Punjab 160055</p>
                        </div>
                        <div className="flex justify-start items-center gap-3 p-3">
                            <TfiEmail className='w-10 h-10'/>
                            <p className="text-sm font-bold footer-text">contact@contriwhiz.com</p>
                        </div>
                        <div className="flex justify-start items-center gap-3 p-3">
                            <FaPhoneAlt className='w-6 h-6'/>
                            <p className="text-sm font-bold footer-text">+91 9041352530</p>
                        </div>
                    </div>
                </div>
                <div className="">
                    <p className="text-xs font-medium footer-text text-center mt-3 py-3">Copyright © 2025 All rights reserved Contriwhiz Technologies Pvt Ltd.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer