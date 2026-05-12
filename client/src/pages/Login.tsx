import { useState } from "react"
import { heroSectionData } from "../assets/assets";
import { Link } from "react-router-dom";
import { BikeIcon, UserIcon,MailIcon, LockIcon, Loader2Icon } from "lucide-react";

const Login = () => {
  const [isLoginState, setIsLoginState] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading , setLoading] = useState(false);

  const handleSubmit = (e:React.SubmitEvent)=>{
    e.preventDefault();
    setLoading(true);
    setTimeout(()=>window.location.href = '/',1000);
  }
  return (
    <div className="min-h-screen flex">
      {/* left */}

      <div className="hidden lg:flex lg:w-1/2 bg-app-green relative justify-center items-center">
        <img src={heroSectionData.hero_image} alt="" className="absolute inset-0 object-cover h-full bg-center opacity-10" />
        <div className="relative text-center px-12">
          <h1 className="text-white font-semibold text-4xl mb-4 tracking-wide">Welcome back to instacart</h1>
          <p className="text-white/60 text-xl font-serif max-w-sm mx-auto">Fresh grocries and organic produce, delivered to your doorstep</p>
        </div>
      </div>

      {/* right */}
      <div className="flex-1 flex-center py-12 px-4 bg-app-cream">
        <div className="w-full max-w-md">
          {/* form header message */}
          <div className="text-center mb-8">
            <Link className="inline-flex gap-2 items-center mb-6" to="/"><BikeIcon className="size-8 text-app-green"/> <span className="text-2xl font-semibold text-app-green">Instacart</span></Link>
            <h1 className="text-2xl font-semibold mb-2 text-app-green">{isLoginState?'Sign in to your account':'Sign up for an account'}</h1>
            <p className="text-app-text-light text-sm">{isLoginState?"Don't have an account?":"Already have an account?"} <button onClick={()=>{setIsLoginState(!isLoginState)}} className="text-orange-500 font-semibold ml-1 hover:text-orange-600 transition-colors">{isLoginState?"create one":"Sign in"}</button></p>
          </div>

          {/* Login/Register Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLoginState && (
              <label className="text-sm flex flex-col gap-1">
                Name
                <div className="relative">
                  <UserIcon className="absolute left-3 top-0.5 translate-y-2 size-4 text-app-text-light"/>
                  <input 
                    type="text"
                    value={name}
                    onChange={(e)=>{setName(e.target.value)}}
                    placeholder="Your name"
                    required
                    className="w-full bg-white text-sm py-2 pl-12 rounded-lg border not-focus:border-app-border transition-all"
                  />
                </div>
              </label>
            )}

            <label className="text-sm flex flex-col gap-1">
                Email
                <div className="relative">
                  <MailIcon className="absolute left-3 top-0.5 translate-y-2 size-4 text-app-text-light"/>
                  <input 
                    type="email"
                    value={email}
                    onChange={(e)=>{setEmail(e.target.value)}}
                    placeholder="youremail@gmail.com"
                    required
                    className="w-full bg-white text-sm py-2 pl-12 rounded-lg border not-focus:border-app-border transition-all"
                  />
                </div>
              </label>

              <label className="text-sm flex flex-col gap-1">
                Password
                <div className="relative">
                  <LockIcon className="absolute left-3 top-0.5 translate-y-2 size-4 text-app-text-light"/>
                  <input 
                    type="password"
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                    placeholder="●●●●●●●"
                    required
                    className="w-full bg-white text-sm py-2 pl-12 rounded-lg border not-focus:border-app-border transition-all"
                  />
                </div>
              </label>

              <button type="submit" disabled={loading} className="bg-app-green-light w-full border py-2 px-4 text-center text-white rounded-lg">{loading ? <Loader2Icon className="animate-spin"/>:isLoginState?"sign in":"sign up"}</button>

          </form>

        </div>
      </div>
    </div>
  )
}

export default Login
