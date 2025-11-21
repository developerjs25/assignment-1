import Rightinput from "../../../components/Rightinput"
import Layout from "../../../layout/Layout"
//  import { Link } from "react-router-dom"


const Contact: React.FC = () => {
  return (
    <>
      <Layout>
      <div className="max-w-6xl mx-auto my-12">
        <div className="flex flex-col lg:flex-row justify-center items-center shadow-[0px_0px_3px_3px_rgb(0,0,0,0.1)] py-6 bg-white relative z-10">
          <div className="w-full  ">
            <div className="leading-5 ml-7">
              <h1 className="address">ADDRESS:</h1>
              <a href="#" className="text-sm">F-29, Phase-8, Industrial Area, Sector 73, Sahibzada Ajit Singh Nagar, Punjab 160055</a>
            </div>
            <div className="mt-4 leading-5 ml-7">
              <h1 className="address">Email:</h1>
              <a href="#" className="text-sm">contact@contriwhiz.com</a>
            </div>
            <div className="mt-4 leading-5 ml-7">
              <h1 className="address">Phone Number:</h1>
              <a href="#" className="text-sm">+91 9041352530</a>
            </div>
            <div className="mt-4  md:w-[570px] ml-7">
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6860.521302762854!2d76.705753!3d30.711072!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fef1128a0bf2b%3A0xfd6333265c84eb16!2sContriwhiz%20Technologies%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1761300765174!5m2!1sen!2sin" className="lg:w-[530px] h-[470px] w-full" loading="lazy" ></iframe>
            </div>
          </div>
          <Rightinput heading="Have a Question? Contact Us" />
        </div>
      </div>
     
      </Layout>
    </>
  )
}

export default Contact;
