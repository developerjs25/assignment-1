import Particle from '../../../components/Particals.tsx'
import '../../../App.css'

const Banner = () => {
    return (

        <div className="bg-linear-to-r  to-[#421643] from-[#130E1F] h-[430px] w-full relative">
            <div className="max-w-6xl mx-auto">
                <div className='sm:block hidden '>
                    <Particle id='tsparticles' />
                </div>
                <div className="p-5">
                    <h1 className='text-white text-3xl md:text-4xl lg:text-6xl font-bold pt-16'>Unlock the Power of the web <br /> with Cutting-Edge <br /> Development</h1>
                    <button className='banner-button text-white py-2 px-6 font-medium rounded-xl bg-black mt-10 relative z-10'>Contact us</button>
                </div>
            </div>
        </div>
    )
}

export default Banner