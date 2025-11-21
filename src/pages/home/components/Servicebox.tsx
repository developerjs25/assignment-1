import { GoArrowRight } from "react-icons/go";
import "../../../App.css"

const Servicebox = ({ image, heading, paragraph,  hoverColor, bgColor }:any) => {

    return (
        <div className={`p-4 relative h-72 overflow-hidden group ${bgColor} ${hoverColor}`}>
            <div className="absolute inset-0 p-4  mt-6 transition-transform duration-400 group-hover:-translate-y-7">
                <img src={image} alt="" className='icon-1 p-3 group-hover:bg-white rounded-md' />
                <h1 className="text-lg group-hover:text-white font-bold footer-textcolor mt-5">{heading}</h1>
                <h2 className="box-paragraph group-hover:text-white mt-5">{paragraph}</h2>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 transition-opacity duration-400 group-hover:opacity-100">
                <div className='flex justify-start items-center gap-1' >
                    <span className="text-sm font-semibold text-white">LEARN MORE</span><GoArrowRight className='text-white' />
                </div>
            </div>
        </div>
    )
}

export default Servicebox
