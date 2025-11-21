import { Routes, Route } from 'react-router-dom';
import Contact from "./pages/home/contant/index.tsx";
import Home from "./pages/home/index.tsx";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App: React.FC = () => {
  return(
  <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <ToastContainer />
  </> 
  );
}

export default App;
