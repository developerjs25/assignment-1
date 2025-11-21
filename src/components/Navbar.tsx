import { useState, useEffect } from 'react';
import logoLight from '../assets/contriwhiz-img.png';
import logoDark from '../assets/navbarimage2.png';
import Contantus from './Contantus-button'
import '../App.css'
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false);

    const handleScroll = () => {
        setScrolled(window.scrollY > 90);
    };

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            {/* Navbar start */}
            <nav className={`w-full ${scrolled ? 'bg-white  sticky top-0 left-0 z-50 ' : 'bg-[#130E1F]'}`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between py-5">
          <div className="">
            {/* Navbar logo  */}
            <img src={scrolled ? logoDark : logoLight} alt="Logo" className="w-40 h-12 px-5 " />
          </div>
          <ul className="hidden lg:flex ">
            {/* Navbar links start */}
            <li><Link to="/" className={`relative font-normal text-[17px] hover:text-[#FA9609] before:absolute before:left-0 before:-bottom-1 before:h-[3px] before:bg-[#FA9609] px-5 py-2 hover:before:w-full ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Home</Link></li>
            <li><Link to="#" className={`relative font-normal text-[17px] hover:text-[#FA9609] before:absolute before:left-0 before:-bottom-1 before:h-[3px] before:bg-[#FA9609] px-5 py-2 hover:before:w-full ${scrolled ? 'text-[#0f0b18]' : 'text-white'} `}>Company</Link></li>
            <div className="relative group">
              <li><Link to="#" className={`relative font-normal text-[17px] hover:text-[#FA9609] before:absolute before:left-0 before:-bottom-1 before:h-[3px] before:bg-[#FA9609] px-5 py-2 hover:before:w-full ${scrolled ? 'text-[#0f0b18]' : 'text-white'} `}> Services ▾</Link></li>
              <div className={`absolute hidden group-hover:block  mt-3 w-60 z-10  ${scrolled ? 'bg-white shadow-md' : 'bg-[#130E1F]'}`}>
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Browser Extension Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Web Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Artificial Intalligence Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>ecommerce Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>SaaS Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-norma hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Enterprise Software Development</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Website Migration services</Link>
                <hr />
                <Link to="#" className={`block px-6 py-5 text-[17px] font-normal hover:text-[#FA9609] ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Custom Application and Plugins Development</Link>
              </div>
            </div>
            <li><a href="#" className={`relative font-normal text-[17px] hover:text-[#FA9609] before:absolute before:left-0 before:-bottom-1 before:h-[3px] before:bg-[#FA9609] px-5 py-2 hover:before:w-full ${scrolled ? 'text-[#0f0b18]' : 'text-white'} `}>Career</a></li>
            <a href=""></a>
            {/* Navbar links end  */}
          </ul>
          {/* Contant buton of Navbar */}
          <div className="hidden lg:block">
            <Contantus />
          </div>
          {/* Svg from responsive Navbar */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="  focus:outline-none mr-11 ">
              <svg className={`w-7 h-9 fill-current ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /> </svg>
            </button>
          </div>
        </div>
        {/* Links for responsive navbar  */}
        {
          isOpen && (

            <div className="lg:hidden px-4 pb-4">
              <ul className="flex flex-col  space-y-2">
                <li><Link to="#" className={`font-normal text-sm py-2 px-4 links ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Home</Link></li>
                <li><Link to="#" className={`font-normal text-sm py-2 px-4 links ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Company</Link></li>
                <li><Link to="#" className={`font-normal text-sm py-2 px-4 links ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Services</Link></li>
                <li><Link to="#" className={`font-normal text-sm py-2 px-4 links ${scrolled ? 'text-[#0f0b18]' : 'text-white'}`}>Career</Link></li>
              </ul>
            </div>
          )
        }
      </nav>
            {/* Navbar end */}
        </>
    );
};

export default Navbar;
