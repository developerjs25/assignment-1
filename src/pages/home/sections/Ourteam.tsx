import ourteam from "../../../assets/ourteam.webp"
import { motion } from "motion/react"

const Ourteam = () => {
  return (
    <div>
      <motion.div
        className="max-w-6xl mx-auto py-14"
        initial={{ opacity: 0, x: 110 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-center text-3xl font-bold ">We’re Excited to Bring Your Vision to Life!</h1>
        <p className="text-center text-[22px] font-semibold mt-1">Our team is flexible and ready to tailor our resources to bring your concept to life.</p>
        <div className="flex justify-center items-center mt-9">
          <img src={ourteam} alt="ourteam" />
        </div>
      </motion.div>
    </div>
  )
}

export default Ourteam
