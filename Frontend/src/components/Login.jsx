import { useState } from "react";
import { Eye, Loader2 } from "lucide-react";
import { EyeOff } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { NavLink, useNavigate } from "react-router-dom";
import { getData } from "../context/userContext.jsx";

export default function Login() {
  const {setUser} = getData();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email : "",
    password : ""
  });
  
  const handelChange = (e)=>{
    const {name, value} = e.target;
    setFormData((prev)=>({
      ...prev,
      [name] : value
    }));
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    // console.log(formData);
    
    try {
      setIsLoading(true);
      const res = await axios.post(`http://localhost:8000/user/login`, formData,{
        headers :{
          "Content-Type" : "application/json"
        }
      })
      if(res.data.success){
        navigate('/');
        setUser(res.data.user);
        localStorage.setItem("accessToken", res.data.accessToken);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    } finally{
      setIsLoading(false);
    }

  }
  return (
    <div className={`min-h-screen flex flex-col items-center justify-center bg-gray-800 text-white`}>
      <h1 className="font-bold text-3xl text-green-500 font-sans">
        Login into Your Account
      </h1>
      <p className="text-sm mt-1">
        Start organizing your thoughts and ideas today
      </p>
      <form
        className="bg-white text-black max-w-xl rounded-lg mt-4 flex flex-col p-8"
        action=""
      >
        <h2 className="text-center mt-2 font-bold mb-2 text-green-500 text-2xl font-sans">
          Login
        </h2>
        <p className="text-sm mb-2 font-sans text-center">
          Login into your account to get started with Kartique
        </p>
        
        <div className="mb-2 flex flex-col">
          <label className="block mb-1 font-semibold" htmlFor="">
            Email
          </label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handelChange}
            required
            placeholder="Enter your email"
            className="w-full border-2 rounded-lg px-3 border-gray-200 outline-none py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="mb-2 flex flex-col">
          <label className="block mb-1 font-semibold" htmlFor="">
            <div className="flex space-x-40">
              <div>Password</div>
              <div className="underline text-blue-500"><NavLink to={"/forgot-password"}> Forgot Password </NavLink></div>
            </div>
          </label>
          <div className="flex relative">
            <input
              name="password"
              value={formData.password}
              onChange={handelChange}
              type={showPassword ? "text" : "password"}
              required
              placeholder="Enter password"
              className="w-full border-2 rounded-lg px-3 border-gray-200 outline-none py-2 focus:ring-2 focus:ring-blue-500 pr-10"
              
            />{" "}
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              disabled = {isLoading}
              aria-label="toggle password"
              className="p-1 right-2 absolute top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-gray-800" />
              ) : (
                <Eye className="w-4 h-4 text-gray-800" />
              )}
            </button>
          </div>
        </div>
        <button type="submit" className="bg-blue-500 rounded-2xl py-1 px-2 mt-2 font-medium cursor-pointer" onClick={handleSubmit}>
          {
            isLoading? (<>
            <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
            Login your account...
            </> ): "Login"
          }
        </button>
        <p className="text-center text-sm mt-2">
          No account?{" "}
          <a className="text-blue-600 hover:underline" href="/signup">
            register
          </a>
        </p>
      </form>
    </div>
  );
}
