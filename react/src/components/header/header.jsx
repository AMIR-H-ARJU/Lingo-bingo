import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import './header.css';
import { CgProfile } from "react-icons/cg";
import { useContext, useEffect, useState } from "react";
import Aos from "aos";
import 'aos/dist/aos.css';
import { authContext } from "../../layouts/auth";
import { IoMdMenu } from "react-icons/io";
import { MdOutlineClose } from "react-icons/md";

const Header = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [togg, setTogg] = useState(false);
    const { user, logout } = useContext(authContext);

    // Handle Sign Out
    const handleSignOut = (e) => {
        e.preventDefault();
        logout()
            .then(() => {
                navigate('/auth/signin');
            }

            );
        useEffect(() => {
            if (process.env.NODE_ENV === 'production') {
                Aos.init({
                    duration: 800,
                    delay: 300,
                    once: true
                });
            }
            Aos.refresh()
        }, []);

        // AOS Animation Setup - Production Only

        // Collapse mobile nav on route change

        // Navigation Helpers

    }
    const handleNavLr = (e) => {
        e.preventDefault();
        setTogg(false)
        navigate(user?.email ? '/learnmore' : '/auth/signin');

    };
    const handleNav = (e) => {
        e.preventDefault();
        setTogg(false)
        navigate(user?.email ? '/tutorials' : '/auth/signin');
    };
    return (

        <div className=" lg:bg-gradient-to-r from-amber-400 to-slate-200 overflow-x-hidden ">
            <div className="container mx-auto overflow-x-">
                <div className="navbar position-fixed  bg-gradient-to-r from-amber-400 to-slate-200 px-2 rounded">
                    {/* Navbar Start - Left */}
                    <div className="navbar-start ">
                        {/* Mobile Toggle */}
                        <div className="lg:hidden pr-1 relative text-2xl text-white" onClick={() => setTogg(!togg)}>
                            {togg ? <MdOutlineClose /> : <IoMdMenu />}
                        </div>

                        {/* Mobile Menu  */}
                        {togg && (
                            <ul className=" lg:hidden flex flex-col gap-4 text-2xl absolute top-12 left-0 transition duration-1000 bg-gradient-to-r from-amber-400 to-slate-200 w-full z-20 px-4 py-2">
                                <NavLink to="/home" onClick={() => setTogg(false)} className="text-white font-semibold hover:text-amber-600">Home</NavLink>
                                <NavLink onClick={handleNavLr} to="/learnmore" className="text-white font-semibold hover:text-amber-600">Let's Learn</NavLink>
                                <NavLink onClick={handleNav} to="/tutorials" className="text-white font-semibold hover:text-amber-600">Tutorials</NavLink>
                                <NavLink to="/aboutus" onClick={() => setTogg(false)} className="text-white font-semibold hover:text-amber-600">About Us</NavLink>
                            </ul>
                        )}

                        {/* Desktop Menu */}
                        <ul className="get hidden lg:flex lg:gap-5 px-1 items-center">
                            <NavLink to="/home" className="text-white font-semibold hover:text-amber-600">Home</NavLink>
                            <NavLink onClick={handleNavLr} to="/learnmore" className="text-white font-semibold hover:text-amber-600">Let's Learn</NavLink>
                            <NavLink onClick={handleNav} to="/tutorials" className="text-white font-semibold hover:text-amber-600">Tutorials</NavLink>
                            <NavLink to="/aboutus" className="text-white font-semibold hover:text-amber-600">About Us</NavLink>
                        </ul>
                    </div>
                    {/* Navbar Center - Logo */}
                    <div className={`navbar-center flex justify-center mx-auto items-center ${user?.email ? '-translate-x-10 md:-translate-x-60 lg:translate-x-0' : ''}`}>
                        <div data-aos="fade-out" className="flex gap-1 items-center">
                            <div className="sp-1">
                                <Link to="/home">
                                    <img src="/logo bingo.ico" className="lg:h-8 h-5 w-5 lg:w-8 rounded" alt="Logo" />
                                </Link>
                            </div>
                            <div >
                                <Link to="/home">
                                    <h2 className="text-amber-500 md:text-2xl lg:text-4xl font-bold">
                                        <span className="text-slate-500">Lingo</span> Bingo
                                    </h2>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Navbar End - User Info and Auth Buttons */}
                    <div className="navbar-end flex gap-2 justify-end">
                        <h2 className="text-sm sm:text-2xl mr-2 ml-2 text-slate-500 font-semibold">
                            {user?.displayName || user?.email}
                        </h2>
                        {
                            user && user?.photoURL ? <Link to="/auth/profile" title="Profile" className=" text-2xl lg:text-5xl sm:mr-2 text-amber-500">
                                <img className="h-8 w-8 md:h-10 md:w-10  rounded-full mr-8 md:mr-0" src={user?.photoURL} alt="" />
                            </Link> :
                                <Link to="/auth/profile" title="Profile" className=" text-2xl lg:text-5xl sm:mr-2 text-amber-500">
                                    <CgProfile className="md:h-12 md:w-12 h-10 w-10 rounded-full mr-4" />
                                </Link>
                        }



                        {
                            user?.email ? (
                                <Link onClick={handleSignOut} className="btn text-slate-100 bg-amber-500 py-0 hover:bg-amber-600 hover:text-slate-100 transition duration-300 text-sm sm:text-2xl rounded-xl sm:font-bold">
                                    Sign-Out
                                </Link>
                            ) : (
                                <Link to="/auth/signin" className="btn text-slate-100 bg-amber-500 hover:bg-white hover:text-amber-500 font-semibold text-sm px-2 sm:text-2xl py-0 sm:font-bold rounded-xl">
                                    Sign-In
                                </Link>
                            )
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Header
