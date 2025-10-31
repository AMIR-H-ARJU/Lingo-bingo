import { useContext, useRef, useState } from "react";
import Footer from "../components/footer/footer";
import Header from "../components/header/header";
import { authContext } from "../layouts/auth";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";
import { sendPasswordResetEmail } from "firebase/auth";
const SignIn = () => {
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const loaction = useLocation()
    const { user, signin, setUser, setToggle, toggle, passReset, setLoading } = useContext(authContext)
    const emailRef = useRef()
    const passwordRef = useRef()
    const toggling = () => {
        setToggle(!toggle)
    }
    const handleSignIn = (e) => {
        e.preventDefault()
        const form = new FormData(e.target)
        const email = form.get('email')
        const password = form.get('password')
        signin(email, password)
            .then((result) => {
                const user = result.user
                setUser(user)
                e.target.reset()
                toast(`Welcome ${user && user?.displayName || user?.email} to Lingo Bingo `)
                navigate('/home')
            })
            .catch((error) => {
                if (error.code === 'auth/wrong-password') {
                    toast('Wrong Password! Try again')
                }
                if (error.code === 'auth/user-not-found') {
                    toast('No user found')
                } else {
                    toast('Sign in failed please try again later')
                }
            }
            )
    }
    const handleForgetPass = () => {
        const email = emailRef.current.value
        if (!email) {
            toast('Please enter your email then tap to forgot password')
            return
        }
        passReset(email)
            .then(() => {
                toast.success("Password reset email sent")
            })
            .catch((error) => {
                const error1 = error.code
                const error2 = error.message
            })

    }
    return (
        <div className=' bg-[url(/register.webp)] bg-no-repeat bg-cover '>
           
            <div className="bg-black/70  md:py-40  lg:py-40">
                <div className="rounded md:mb-5  max-w-3xl mx-auto container  md:mt-5  bg-[url(/aurora2.jpg)] bg-no-repeat bg-cover">
                    <div className="bg-black/70  text-center py-20 lg:py-10 px-5 lg:px-18 rounded">
                        <div><h2 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-amber-500 "> <span className="text-slate-500">Lingo </span><span>Bingo!</span></h2></div>
                        <div><h2 className="text-slate-300 mt-2 md:text-xl sm:text-lg lg:text-2xl font-semibold">Please Sign in to your account</h2></div>
                        <form onSubmit={handleSignIn}>
                            <div className="flex flex-col justify-center gap-4 mt-10">
                                <div>
                                    <h2 className="text-left text-slate-200 text-xl py-2 pl-10 md:pl-40 lg:pl-18">Your Email</h2>
                                    <input ref={emailRef} className="bg-slate-200 rounded-lg w-80 md:w-100 lg:w-125 px-4 py-3 outline-0 shadow" type="email" name='email' placeholder='Please enter your email' />
                                </div>
                                <div>
                                    <h2 className="text-slate-200 text-left py-2 text-xl pl-10 md:pl-40 lg:pl-18">Your Password</h2>
                                    <input ref={passwordRef} name="password" className="relative text-left shadow px-4 py-3 w-80 md:w-100 lg:w-125
                                    bg-slate-200 rounded-lg outline-0" type={toggle === true ? 'text' : 'password'} placeholder="Your Password" /><span onClick={toggling} className="absolute">
                                        {
                                            toggle === true ? <FaEye className="cursor-pointer  -translate-x-10 translate-y-4 text-xl text-slate-500" /> : < FaEyeSlash className="cursor-pointer  -translate-x-10 translate-y-4 text-xl text-slate-500 0" />
                                        }
                                    </span>
                                </div>
                                <div className="cursor-pointer">
                                    <h2 onClick={handleForgetPass} className="text-left pl-10 md:pl-40 lg:pl-19 mb-2 font-asemibolds  text-amber-500">Forgot Password?</h2>
                                </div>
                                <div className="p-1"><h2 className="text-slate-200 font-semibold  md:text-xl">Don't have an accout yet? Please <Link to='/auth/register' className="text-amber-500 font-semibold">Sign-up</Link> </h2></div>
                                <div>
                                    <button type="submit" className="px-4 py-2 text-xl font-semibold cursor-pointer bg-amber-600 rounded-xl text-slate-100 hover:bg-amber-700 transition duration-300
                                ">Sign-In</button>
                                </div>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;