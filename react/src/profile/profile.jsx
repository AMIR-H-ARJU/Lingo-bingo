import { useContext, useEffect } from "react";
import { authContext } from "../layouts/auth";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import { GiPodiumWinner } from "react-icons/gi";
import { FaUpRightFromSquare, } from "react-icons/fa6";
import { TiTickOutline } from "react-icons/ti";
import Aos from "aos";
import 'aos/dist/aos.css'
import { MdOutlineSmartDisplay } from "react-icons/md";
import { MdPlaylistAdd } from "react-icons/md";
import { Helmet } from "react-helmet-async";
const Profile = () => {
    const { user } = useContext(authContext)
    useEffect(() => {
        Aos.init({
            duration: 800,
            delay: 300
        })
    }, [])
    return (
        <div className="mx-auto container max-w-5xls  ">
          
            <div className="bg-gradient-to-r from-slate-100 to-amber-300/80  lg:py-20 px-2 lg:px-10 rounded-xl ">
                <div className="flex flex-col lg:flex-row mx-auto text-center lg:text-left justify-center items-center gap-2 lg:gap-10 w-1/4 py-4 lg:w-full px-2 py-10">
                    <div className="bg-amber-100 rounded-full justify-center">
                        {user && user?.photoURL ? <img className=" h-20 w-20 lg:h-50 lg:w-50 rounded-full" src={user?.photoURL} alt="" /> : <FaUserCircle className="h-20 w-20 lg:w-50  lg:h-50" />}
                    </div>
                    <div className="flex flex-col gap-2">
                        <h2 className="text-slate-400 font-bold text-xl lg:text-4xl">{user && user?.displayName || 'Mohammad Amir'}</h2>
                        <h2 className="text-slate-500 font-semibold text-sm lg:text-2xl">{user && user?.email}</h2>
                        <h2 className="text-sm lg:text-2xl">{user && user?.phoneNumber}</h2>
                        {
                            user?.emailVerified === false ? <Link ><span className="text-sm lg:text-xl text-white bg-amber-500 px-2 py-1 font-semibold rounded-xl animate-pulse">Please Verify Your Email</span></Link> : ''
                        }
                    </div>

                </div>
                <div className=" py-2 lg:py-8  px-2  lg:px-4 ">
                    <div>
                        <div className="py-2">
                            <div className=" lg:w-full  shadow-xl mt-5 lg:mt-20 mx-auto  flex gap-2 lg:gap-8 py-2 lg:py-4 justify-center items-center rounded lg:rounded-t-2xl"><div><h2 className="text-xl lg:text-2xl  font-semibold text-slate-400 text-center"><span className="">{user && user?.displayName || "Mohammad Amir"}</span></h2></div>
                                <div data-aos="fade-out" className="flex items-center gap-4 px-1"><progress className="progress w-50 lg:w-150  progress-success pr-0 lg:pr-40" value={70} max={100}></progress>
                                    <h3 className="text-sm lg:text-xl font-bold text-green-500">70%</h3>
                                </div>
                            </div>

                        </div>
                    </div>
                    <div className="px-5 rounded py-5 lg:py-30  mt-2 md:mt-0 lg:rounded-b-2xl bg-green-300/30">
                        <div className="flex py-10 flex-col lg:flex-row items-center justify-center lg:justify-evenly gap-5 md:gap-10">
                            <div>
                                <div className="flex flex-col gap-4  text-center mx-auto w-4/4">
                                    <div className="flex gap-1 justify-left items-center ">
                                        <div className="lg:pr-2">
                                            <h2 className="text-left  px-2 lg:px-10 text-slate-400 text-xl flex gap-4 items-center font-semibold"><span className="text-amber-500 "><FaUpRightFromSquare /></span>Greetings & Introduction </h2></div>
                                    </div>
                                    <div className="">
                                        <div className="">
                                            <h2 className="text-left  px-2 lg:px-10 text-slate-400 text-xl flex gap-4 items-center font-semibold"><span className="text-amber-500"><FaUpRightFromSquare /></span>Common basic Vocabulary</h2></div>
                                    </div>
                                    <div className="">
                                        <div>
                                            <h2 className="text-left  px-2 lg:px-10 text-slate-400 text-xl flex gap-4 items-center font-semibold"><span className="text-amber-500"><FaUpRightFromSquare /></span>Practice Speaking</h2></div>


                                    </div>
                                    <div className=" ">
                                        <div>
                                            <h2 className="text-left  px-2 lg:px-10 text-slate-400 text-xl flex gap-4 items-center font-semibold"><span className="text-amber-500"><FaUpRightFromSquare /></span>Counting Numbers </h2></div>


                                    </div>
                                    <div className="">
                                        <div className="">
                                            <h2 className="text-left  px-2 lg:px-10 text-slate-400 text-xl flex gap-4 items-center font-semibold"><span className="text-amber-500"><FaUpRightFromSquare /></span>Physical Conversation  </h2></div>


                                    </div>

                                </div>


                            </div>
                            <div className="hidden lg:block lg:flex  flex-col gap-4 justify-left ">
                                <div className="">
                                    <h2 className="flex items-center font-semibold  text-xl gap-4 text-green-400 "><span className="text-green-500 bg-white rounded-full"><TiTickOutline /></span>   Completed</h2>
                                </div>
                                <div className="">
                                    <h2 className="flex gap-4 items-center font-semibold  text-xl text-green-400   font-"><span className="text-green-500 "><MdOutlineSmartDisplay /></span>Continue</h2>
                                </div>
                                <div className="mr-8">
                                    <h2 className="flex items-center  font-semibold text-xl gap-4 text-green-400  "><span className="text-green-500 "><MdOutlineSmartDisplay /></span>Continue</h2>
                                </div>
                                <div className="">
                                    <h2 className="flex items-center font-semibold justify-left  text-xl gap-3 text-green-400 mr-10 "><span className="text-green-500 bg-white rounded-xl"><MdPlaylistAdd /></span>Start Lesson</h2>
                                </div>
                                <div className="">
                                    <h2 className="flex items-center font-semibold text-xl gap-3 text-green-400  "><span className="text-green-500 bg-white rounded-full "><TiTickOutline /></span>   Completed</h2>
                                </div>
                            </div>
                            <div className="bg-gradient-to-r  from-amber-100/50 to-amber-100/20 py-5 lg:py-10 rounded-xl px-2 mt-5 md:mt-0 lg:px-20">
                                <h2 className="text-center text-2xl lg:text-4xl font-bold text-amber-500"><span className="animate-pulse">🎯</span> Achievements</h2>
                                <div className="text-center mt-5">
                                    <h2 className=" text-lg lg:text-xl text-slate-400 font-semibold"><li>🏆 First Tutorial Completed</li></h2>
                                    <h2 className="text-lg lg:text-xl ml-8 mt-5 text-slate-400 font-semibold"><li>🔐 50% Course Badge (Locked)</li></h2>
                                </div>
                                <h2 className="flex gap-2 lg:gap-4 justify-center mx-auto items-center mt-5 lg:mt-10 text-lg lg:text-xl text-green-500 font-bold ">Keep Your Progress UP! <span className="text-amber-400 bg-white p-1 rounded"><GiPodiumWinner /></span></h2>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>


    );
};
export default Profile;
