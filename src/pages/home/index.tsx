import Banner from "../../pages/home/sections/Banner.tsx";
import Ourteam from "../../pages/home/sections/Ourteam.tsx";
import Service from "../../pages/home/sections/Service.tsx";
import Testimonials from "../../pages/home/sections/Testimonials.tsx";
import Mission from "../../pages/home/sections/Mission.tsx";
import Questions from "../../pages/home/sections/Question.tsx";
import Inputbox from "../../pages/home/sections/Inputbox.tsx";
import Layout from "../../layout/Layout";
import '../../App.css'



const Home: React.FC = () => {

    return (
        <Layout>
            <Banner />
            <Mission/>
            <Service />
            <Testimonials/>
            <Ourteam />
            <Questions/>
            <Inputbox/>
        </Layout>
    );
};

export default Home;