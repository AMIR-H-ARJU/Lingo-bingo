import { Link, Navigate, useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Aos from "aos";
import 'aos/dist/aos.css'
import './register.css'
import { authContext } from "../auth";
import { updateProfile } from "firebase/auth";
import { toast } from "react-toastify";



const passwordlength = 6
const Register = () => {
    const [password, setPassword] = useState('')
    const [warning, setWarning] = useState('')
    const [valid, setValid] = useState(false)
    const navigate= useNavigate()
    const { google, setUser, registerr, setToggle, toggle, setLoading, auth } = useContext(authContext)
    useEffect(() => {
        Aos.init({
            duration: 800,
            delay: 300
        })
    }, [])
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

    const handlePasswordValidation = (e) => {
        const password = e.target.value
        setPassword(password)
        if (!passwordRegex.test(password)) {
            setTimeout(() => {
                setWarning('Password should must contain an uppercase a lowercase and a special character!')
            }, 500)
            setValid(false)
        } else {
            setWarning('✅ Strong password')
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const form = new FormData(e.target)
        const name = form.get("name")
        const photo = form.get("photo")
        const email = form.get("email")
        const password = form.get('password')
        const profile = {
            displayName: name,
            photoURL: photo
        }
        registerr(email, password)
            .then((result) => {
                const user = result.user
                setUser(user)
                navigate('/home')
                e.target.reset()
                updateProfile(auth.currentUser, profile)
                    .then(() => {
                        console.log("User Profile Updated")
                    })
                console.log("UID:", user);
            })
            .catch((error) => {
                const error1 = error.code
                const error2 = error.messages
                alert(error2)
            })

            .catch((error) => {
                const error1 = error.code
                const error2 = error.message
                console.log(error1)
            })
    }

    const handleGoogle = () => {
        google()
            .then((result) => {
                  const user = result.user
                    setUser(user)
                    toast(`Welcome ${user && user?.displayName || user?.email} to Lingo Bingo `)
                    navigate('/home')
                if (window.innerWidth < 330 && window.innerWidth < 768 && result && result?.user) {

                    const user = result.user
                    setUser(user)
                    toast(`Welcome ${user && user?.displayName || user?.email} to Lingo Bingo `)
                    navigate('/home')
                }
            }
            )
            .catch((error) => {
                const ecode = error.code
                alert(ecode)
            })
    }
    const toggling = () => {
        setToggle(!toggle)
    }

    return (
        <div className="lg:py-5">

            <div className=" container mx-auto overflow-x-hidden">
                <div className="bg-no-repeat bg-cover bg-center bg-[url('/register.webp')] mx-auto shadow-xl rounded-xl">
                    <div className="bg-black/80 py-8 lg:py-13 px-2 lg:px-20  lg:rounded-xl">
                        <h2 data-aos="zoom-in" className="text-lg w-full lg:w-2/4 md:text-xl lg:text-3xl font-bold text-amber-500 mr-20 md:mr-0  lg:ml-0"><span className="lg:text-left border-2 border-amber-400 p-1 lg:p-2 rounded-xl ml-21 md:ml-60 lg:ml-28">Sign Up with <span className="text-slate-500 ">Lingo</span> Bingo!</span></h2>
                        <h3 className="mt-6 text-lg lg:text-xl text-gray-500 font-semibold ml-18 md:ml-60 lg:ml-30">Already have an accout?
                            <Link to='/auth/signin'><span className="text-xl lg:text-2xl font-semibold text-amber-500"> Login</span></Link>
                        </h3>
                        <div className=" flex flex-col lg:flex-row lg:justify-evenly items-center px-2  lg:gap-10">
                            <form className="" onSubmit={handleSubmit}>
                                <div className="">
                                    <div className="mt-4 lg:mt-10 flex flex-col  gap-5 justify-center">
                                        <div><h2 className="w-full text-lg lg:text-xl text-left mb-2 ml-1 text-slate-200 font-semibold">Username</h2>
                                            <input name="name" className=" shadow p-3 lg:p-4 w-full lg:w-150 bg-slate-200 rounded-xl outline-0 " type="text" placeholder="Your Name" required /></div>
                                        <div><h2 className="w-full text-lg lg:text-xl text-left text-slate-200 mb-2 ml-1 font-semibold">Photo Url</h2>
                                            <input name="photo" className=" shadow p-3 lg:p-4 w-full lg:w-150 bg-slate-200 rounded-xl outline-0" type="text" placeholder="Your Photo" /></div>
                                        <div><h2 className="w-full text-lg lg:text-xl text-left mb-2 ml-1 text-slate-200 font-semibold">Email</h2>
                                            <input name="email" className=" shadow p-3 lg:p-4 w-full lg:w-150 bg-slate-200 rounded-xl outline-0" type="email" placeholder="Your Email" /></div>
                                        <div><h2 className="w-full text-lg lg:text-xl text-left mb-2 ml-1 text-slate-200 font-semibold">Password</h2>
                                            <div className="flex "><input onChange={handlePasswordValidation} name="password" className="relative text-left shadow p-3 lg:p-4 w-full  lg:w-150 bg-slate-200 rounded-xl outline-0" type={toggle === true ? 'text' : 'password'} placeholder="Your Password" /><Link onClick={toggling} className="absolute">
                                                {
                                                    toggle === true ? <FaEye className="cursor-pointer translate-x-80 md:translate-x-110 md:translate-y-4 translate-y-4 lg:translate-x-140 lg:translate-y-5 text-xl text-slate-500" /> : < FaEyeSlash className="cursor-pointer  md:translate-x-110 md:translate-y-4 translate-x-80 lg:translate-x-140 translate-y-4 lg:translate-y-5 text-xl text-slate-500 0" />
                                                }
                                            </Link></div></div>
                                        <p className={`p-1 ${valid === true ? 'text-green-500' : 'text-amber-500'}`}>{warning}</p>
                                    </div>
                                    <div className="text-center w-4/4">
                                        <div className="text-center text-slate-500 font-semibold mt-2"><h2>By clicking the Submit , you agree to <span className="text-slate-500 text-lg lg:text-xl font-semibold">Lingo</span> <span className="text-amber-500 text-lg lg:text-xl">Bingo's</span><span className=" text-slate-600"> User Agreement ,</span> <br />
                                            <span className="text-slate-600"> Privacy Policy</span> & <span className="text-slate-600">Cookie Policy</span></h2></div>
                                        <button className="shadow-xl btn text-slate-100 font-semibold text-lg lg:text-xl bg-amber-600 rounded-xl w-30 mt-4 lg:mt-7  hover:bg-amber-700 transaition duration-300" type="submit">Sign-Up</button>
                                    </div>
                                </div>
                            </form>
                            <div className="py-5">

                                <div className="text-center mt-2"><h2 className="animate-pulse text-xl lg:text-3xl text-amber-500 font-bold">Or</h2>
                                    <h2 className="text-xl lg:text-2xl font-semibold text-slate-200">Sign Up With</h2>
                                    <div className="mt-5 lg:mt-4 ">
                                        <div className="">
                                            <button onClick={handleGoogle} className=" cursor-pointer shadow-xl rounded-xl transition duration-500 hover:bg-slate-500/20 bg-slate-500/50 flex items-center gap-2 p-2 lg:p-4 justify-center w-full lg:w-100  text-slate-200 font-semibold" to='/'><span className=" text-xl lg:text-3xl border-2 border-slate-400 p-1 text-green-600 rounded-full"><FaGoogle /></span><span className="text-2xl">Google</span></button></div>
                                        <div className=" mt-4 lg:mt-7 ">
                                            <div className="">
                                                <button className="cursor-pointer shadow-xl rounded-xl flex items-center gap-2 p-2 lg:p-4 justify-center hover:bg-slate-500/20 transition duration-500 w-100 bg-slate-500/50 text-slate-200 font-semibold" to='/'><span className="lg:text-3xl border-2 border-slate-400 text-blue-500 p-1 rounded-full"><FaFacebook /></span><span className="text-2xl">Facebook</span></button></div>
                                        </div>
                                    </div>
                                    <div>
                                    </div>
                                </div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;