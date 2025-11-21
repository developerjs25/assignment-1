import 'react-toastify/dist/ReactToastify.css';
import '../App.css'

  
    import { toast } from 'react-toastify';
    import 'react-toastify/dist/ReactToastify.css';
    
    import React, { useState } from 'react';
    
    interface FormData {
      username: string;
      email: string;
      phonenumber: string;
      textarea: string;
    }
    
    interface FormErrors {
      username?: string;
      email?: string;
      phonenumber?: string;
      textarea?: string;
    }
    
    const Rightinput: React.FC = ({heading}:any) => {
      const [formData, setFormData] = useState<FormData>({ username: '', email: '' ,phonenumber:'', textarea:'' });
      const [errors, setErrors] = useState<FormErrors>({});
      
     const validateForm = (data: FormData): FormErrors => {
        const newErrors: FormErrors = {};
        if (!data.username) {
          newErrors.username = 'Please fill out this field.';
        }
        if (!data.email) {
          newErrors.email = 'Please fill out this field.';
        }
        if (!data.phonenumber) {
          newErrors.phonenumber = 'Please fill out this field.';
        }
        if (!data.textarea) {
          newErrors.textarea = 'Please fill out this field.';
        }
        return newErrors;
      };
     
     const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
          setErrors(validationErrors);
        } else {
          setErrors({}); 
           toast.success("Form is submitted successfully!");
        }
      };
     
      return (
        <>
        <form onSubmit={handleSubmit} className="w-full">
          <div className="">
            <h1 className="text-[30px] font-bold text-center">{heading}</h1>
          </div>
          <div className="w-full lg:pl-0 pl-6 pr-6 py-3">
            <div className="relative w-full">
              <input type="text"  name="Name"  value={formData.username} onChange={(e) => setFormData({ ...formData, username: e.target.value })} className="peer border-2 border-[#ccc] rounded-md py-3 px-3 placeholder-transparent w-full  my-3 focus:outline-none " placeholder="" />
              <label className="absolute left-3 top-1 pointer-events-none text-gray-600 text-xs transition-all peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-7 peer-focus:top-1 peer-focus:text-black peer-focus:bg-white">
                Name
              </label>
               {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
            </div>
            <div className="relative w-full">
              <input type="emial" id="myInput" name="email" value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="peer border-2 border-[#ccc] rounded-md py-3 px-3 placeholder-transparent w-full  my-3 focus:outline-none " placeholder="" />
              <label  className="absolute left-3 top-1 pointer-events-none text-gray-600 text-xs transition-all peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-7 peer-focus:top-1 peer-focus:text-black peer-focus:bg-white">
                Email
              </label>
               {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
            </div>
            <div className="relative w-full">
              <input type="text" value={formData.phonenumber} onChange={(e) => setFormData({ ...formData, phonenumber: e.target.value })} className="peer border-2 border-[#ccc] rounded-md py-3 px-3 placeholder-transparent w-full ] my-3 focus:outline-none " placeholder="name " />
              <label  className="absolute left-3 top-1 pointer-events-none text-gray-600 text-xs transition-all peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-7 peer-focus:top-1 peer-focus:text-black peer-focus:bg-white">
                Phone Number
              </label>
              {errors.phonenumber && (
                <p style={{ color: "red", margin: "5px 0 0" }}>{errors.phonenumber}</p>
              )}
            </div>
            <div className="relative w-full">
              <textarea value={formData.textarea} onChange={(e) => setFormData({ ...formData, textarea: e.target.value })} name="textarea" className="peer  border-2 border-[#ccc] rounded-md py-3 px-3 placeholder-transparent w-full  h-40 my-3 focus:outline-none " placeholder="name " />
              <label  className="absolute left-3 top-1 pointer-events-none text-gray-600 text-xs transition-all peer-placeholder-shown:text-[14px] peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-7 peer-focus:top-1 peer-focus:text-black peer-focus:bg-white">
                Tell us more about requirement
              </label>
              {errors.textarea && (
                <p style={{ color: "red", margin: "5px 0 0" }}>{errors.textarea}</p>
              )}
            </div>
            <div className="flex justify-center items-center">
              <button type="submit" className="submit-button h-12 w-36 font-medium text-lg mt-4 rounded">Submit</button>
            </div>
          </div>
        </form>
     
    </>
    );
}

export default Rightinput;