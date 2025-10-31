import React, { useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { LiaInstagram } from "react-icons/lia";
import { BsTwitterX } from "react-icons/bs";
import { FaExternalLinkSquareAlt } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa"; import { FaSquarePhone } from "react-icons/fa6";
import Aos from 'aos';
import "aos/dist/aos.css"
import { authContext } from '../../layouts/auth';
const Footer = () => {
  const {user}=useContext(authContext)
  useEffect(() => {
    Aos.init({
      duration: 800, // animation duration (optional)
      delay: 300,
      multiple: true,     // whether animation should happen only once
    });

  }, [])
  return (
    <div className="container mx-auto overflow-x-hidden w-full py-5 lg:py-20 px-5  lg:px-5 bg-gradient-to-r from-slate-100 via-amber-100 to-slate-100">
      <div className="">
        {/* Logo Section */}
        <div className="px-1 lg:px-4 flex gap-1 w-4/4 lg:w-1/4 justify-center lg:justify-start items-center">
          <div data-aos="fade-in" className="shadow bg-gradient-to-r from-amber-300 to-slate-100 rounded-xl flex items-center p-2 lg:p-4">
            <div className="text-center lg:text-left">
              <h2  className="text-amber-500 font-bold text-2xl lg:text-4xl">
                <span className="text-slate-500 font-bold">Lingo</span> Bingo
              </h2>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:flex lg:gap-10 justify-around w-4/4">

          {/* Find Us On */}
          <div className="mt-6 lg:mt-10 px-2 w-full lg:w-1/4">
            <h2 className="text-xl lg:text-4xl font-bold text-slate-400 mb-4 text-center lg:text-left">Find Us On</h2>
            <div className="flex justify-center lg:justify-start flex-wrap gap-3">
              <div title="Play Store" className="p-2 rounded-xl bg-slate-200/40">
                <Link><FaGooglePlay className="text-xl lg:text-3xl" /></Link>
              </div>
              <div title="Facebook" className="p-2 rounded-xl bg-slate-200">
                <Link><FaFacebook className="text-blue-600 text-xl lg:text-3xl" /></Link>
              </div>
              <div title="Instagram" className="p-2 rounded-xl bg-slate-200">
                <Link><LiaInstagram className="text-red-500 text-xl lg:text-3xl" /></Link>
              </div>
              <div title="Apple Store" className="p-2 rounded-xl bg-slate-200">
                <Link><FaAppStoreIos className="text-blue-600 text-xl lg:text-3xl" /></Link>
              </div>
              <div title="X-Twitter" className="p-2 rounded-xl bg-slate-200">
                <Link><BsTwitterX className="text-xl lg:text-3xl" /></Link>
              </div>
            </div>
          </div>

          {/* Footer Links Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10  lg:w-3/4 mt-10 lg:mt-0 w-4/4">

            {/* Quick Links */}
            <div className='mx-auto '>
              <div className="flex gap-2 items-center">
                <h2 className="text-2xl text-slate-400 mb-4 ">Quick Links</h2>
                <FaExternalLinkSquareAlt className="text-xl mb-2 text-amber-500 " />
              </div>
              <ul className="flex flex-col gap-2 justify-center text-center lg:text-left">
                <li className="text-xl font-semibold text-amber-500"><Link to="/home">Home</Link></li>
                <li className="text-xl font-semibold text-amber-500"><Link to={user?.email?'/learnmore':'/auth/signin'}>Start-Learning</Link></li>
                <li className="text-xl font-semibold text-amber-500"><Link to={user?.email?'/tutorials':'/auth/signin'}>Tutorials</Link></li>
                <li className="text-xl font-semibold text-amber-500"><Link to="/aboutus">About us</Link></li>
              </ul>
            </div>

            {/* Supported Languages */}
            <div className='mx-auto'>
              <div className="flex items-center gap-2 w-4/4 lg:w-4/4 ">
                <h2 className="text-2xl text-slate-400 mb-4">Supported Languages</h2>
                <FaGlobeAmericas className="text-xl text-blue-500 mb-2" />
              </div>
              <ul className="grid grid-cols-2 gap-3 text-center">
                {[
                  'Bangladeshi', 'Russian', 'Norwegian', 'Spanish',
                  'Arabic', 'English', 'Indonesian', 'Japanese',
                  'Korean', 'Turkish'
                ].map((lang, idx) => (
                  <li key={idx}>
                    <Link className="text-xl text-amber-500">{lang}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col gap-5 mx-auto">
              <div className="flex gap-2 items-center">
                <h2 className="text-2xl text-slate-400">Contact Details</h2>
                <FaSquarePhone className="text-xl text-green-500 mt-2" />
              </div>
              <div className='text-center lg:text-left'>
                <li className="text-xl text-amber-500">+3587895215102</li>
                <li className="text-xl text-amber-500">+25489</li>
              </div>
            </div>
          </div>
        </div>
        {/* Footer Bottom */}

      </div>
      <div className="flex justify-center mt-20 w-4/4">
        <h2 className="text-slate-400 text-sm text-center">
          All Rights Reserved By Mohammad Amir 2025 <span className="text-amber-500">&copy;</span>
        </h2>
      </div>
    </div>

  );
};

export default Footer;