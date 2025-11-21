import { FaStar } from "react-icons/fa";


const Bannerboxes = ({ name, secondname, paragraph }:any) => {
    return (
        <div className="max-w-6xl mx-auto py-24 px-14">
            <div className="flex justify-center items-center gap-3">
                <FaStar className="fill-current text-yellow-500 " />
                <FaStar className="fill-current text-yellow-500 " />
                <FaStar className="fill-current text-yellow-500 " />
                <FaStar className="fill-current text-yellow-500 " />
                <FaStar className="fill-current text-yellow-500 " />
            </div>
            <div className="text-white text-center ">
                <h1 className="font-size mt-8 mb-9">{paragraph}</h1>
                <h2 className="text-xl font-bold">{name}</h2>
                <p className="text-sm font-normal mt-3">{secondname}</p>
            </div>
        </div>
    )
}

export default Bannerboxes
