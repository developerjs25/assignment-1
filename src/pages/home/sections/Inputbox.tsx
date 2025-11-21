import Rightinput from "../../../components/Rightinput.tsx"

const Inputbox = () => {
    return (
        <>
            <div className="max-w-6xl mx-auto -mb-56">
                <div className="flex flex-col lg:flex-row items-center shadow-[0px_0px_3px_3px_rgb(0,0,0,0.1)] gap-9 py-5 bg-white relative z-10">
                    <div className=" mx-7 ">
                        <h1 className="lg:w-[470px] text-[39px]/10 font-bold mb-4">Let's Take Your Business to the Next Level!</h1>
                        <h2 className="text-[17px] font-medium footer-textcolor mb-2">Accelerate your digital transformation with our innovative IT solutions.</h2>
                        <h2 className="text-[17px] font-medium footer-textcolor mb-2">Please fill out the form or send us an email to</h2>
                        <p><a href="" className="text-[17px] font-medium">contact@contriwhiz.com</a></p>
                    </div>
                    <Rightinput heading="Connect with Us Today!"/>
                </div>
            </div>
        </>
    )
}

export default Inputbox
