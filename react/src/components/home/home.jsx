import { Link, Outlet } from "react-router-dom";
import Footer from "../footer/footer";
import Header from "../header/header";
import { useContext, useEffect } from "react";
import Aos from "aos";
import 'aos/dist/aos.css'
import CountUp from "react-countup";
import { CiUser } from "react-icons/ci";
import { FaBook } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { TbVocabulary } from "react-icons/tb";
import { MdSlowMotionVideo } from "react-icons/md";
import { authContext } from "../../layouts/auth";
const Home = () => {
  const { user } = useContext(authContext)
  useEffect(() => {
    Aos.init({
      once: true,
      duration: 500,
      delay: 400
    })
    Aos.refresh()
  }, [])
  const count = [
    { title: 'Users', end: 7000, suffix: '+' },
    { title: ' Lessons', end: 15000, },
    { title: 'Daily  Learners', suffix: '+', end: 4000 },
    { title: 'Tutorials', end: 12000, suffix: '+' },
  ]
  
  return (
    <div className="overflow-x-hidden">
    
      <div className=" max-w-5xls mx-auto container ">
        <div >
          <div className="  ">
            <div className="mt-2 rounded carousel ">
              <div id="slide1" className="carousel-item relative w-full  ">
                <img
                  src="/bn.webp"
                  className="lg:w-4/4 w-4/4 lg:h-200 md:h-120 h-100" />
                <div className="absolute bg-black/70 lg:w-full md:h-120 h-100 w-full p-5 lg:h-200 flex justify-center items-center  lg:p-10">
                  <div>
                    <div data-aos='zoom-out' className=" lg:p-2 p-2 w-full md:w-120  lg:w-full rounded-xl text-center bg-gradient-to-r from-slate-200/30 via-slate-200/60 to-slate-200/50">
                      <h2 className="lg:p-5  font-bold  text-gray-50 text-2xl md:text-4xl  lg:text-7xl">Welcome To <span className="lg:text-7xl text-2xl md:text-4xl text-slate-600"> Lingo</span>
                        <span className="text-amber-500"> Bingo</span><span className="text-amber-500 font-bold">!</span></h2>
                    </div>
                    <div className="flex justify-center gap-1 md:gap-2 lg:gap-5 py-5">
                      <div><a href="#slide2"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/usa.webp" alt="" /></a></div>
                      <div><a href="#slide3"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/russia.webp" alt="" /></a></div>
                      <div><a href="#slide4"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/Flag_of_Indonesia.svg.png" alt="" /></a></div>
                      <div><a href="#slide5"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/japan.png" alt="" /></a></div>
                      <div><a href="#slide6"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/Flag-Turkey.webp" alt="" /></a></div>
                      <div><a href="#slide7"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/saudi.webp" alt="" /></a></div>
                      <div><a href="#slide8"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/norway.jpg" alt="" /></a></div>
                      <div><a href="#slide9"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/spain.jpg" alt="" /></a></div>
                      <div><a href="#slide10"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/korean-flag.jpg" alt="" /></a></div>
                      <div><a href="#slide11"><img className="w-6 h-6 md:w-9 lg:w-16 md:h-9 lg:h-16 rounded-xl" src="/bddd.jpg" alt="" /></a></div>
                    </div>
                    <hr data-aos="zoom-out" className="lg:p-2 text-amber-400 w-65 md:w-100 lg:w-200 mx-auto" />
                    <p className=" text-center rounded-xl text-xs md:text-lg mt-1 lg:text-3xl  font-semibold  text-amber-500  from-amber-400 via-amber-200 to-slate-200/80">Your journey to fluent speaking starts here...</p>
                  </div>
                </div>

                <div className="absolute left-5 right-5 top-0  flex translate-y-50 md:translate-y-55 lg:translate-y-100 transform justify-between">
                  <a href="#slide11" className="btn btn-circle w-6 h-6 md:w-7 md:h-7  lg:w-9 lg:h-9">❮</a>
                  <a href="#slide2" className="btn btn-circle w-6 h-6 md:w-7 md:h-7  lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide2" className="carousel-item relative w-full ">
                <img
                  src="/english2.jpg"
                  className="w-4/4 lg:h-200 md:h-120 h-100 " />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/usa.webp" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">English<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                  <div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide1" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide3" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide3" className="carousel-item relative w-full ">
                <img
                  src="/russian.jpg"
                  className="w-4/4 lg:h-200 md:h-120 h-100 " />

                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/russia.webp" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Russian<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                  <div>

                    <div>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide2" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide4" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>

                </div>
              </div>
              <div id="slide4" className="carousel-item relative w-full ">
                <img
                  src="/indonesian.webp"
                  className="w-4/4 lg:h-200 md:h-120 h-100 " />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/Flag_of_Indonesia.svg.png" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Indonesian<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                  <div>
                    <div>
                    </div>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide3" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide5" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>

                </div>
              </div>
              <div id="slide5" className="carousel-item relative w-full">
                <img
                  src="/japanese2.png"
                  className="w-full lg:h-200 md:h-120 h-100 " />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/japan flag.webp" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Japanese<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide4" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide6" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide6" className="carousel-item relative w-full">
                <img
                  src="/turkish.webp"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/Flag-Turkey.webp" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Turkish<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide5" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide7" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide7" className="carousel-item relative w-full">
                <img
                  src="/arabian.jpg"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/saudi.webp" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Arabic<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide6" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide8" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide8" className="carousel-item relative w-full">
                <img
                  src="/noweigian.avif"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/norway.jpg" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Norwegian<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide7" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide9" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide9" className="carousel-item relative w-full">
                <img
                  src="/spanish.jpg"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/spain.jpg" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Spanish<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide8" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide10" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide10" className="carousel-item relative w-full">
                <img
                  src="/korean.webp"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/korean-flag.jpg" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Korea<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide9" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide11" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
              <div id="slide11" className="carousel-item relative w-full">
                <img
                  src="/bengali.jpg"
                  className="w-full lg:h-200 md:h-120 h-100" />
                <div className="absolute 
             w-full lg:h-200 md:h-120 h-100 flex justify-center  items-center bg-black/70 p-10 ">
                  <div className=" p-2 flex gap-2 mx-auto text-center rounded-xl items-center  bg-slate-500/40 border-2 border-amber-500">
                    <img src="/bddd.jpg" alt="" className=" lg:h-40 lg:w-50 h-10 w-10 md:h-15 md:w-20   rounded" />
                    <h2 className="lg:p-4 text-center items-center text-xl md:text-4xl lg:text-8xl lg:font-bold text-white ">Bangla<br /><span className="text-2xl "> <p className="lg:py-5 text-slate-20"></p></span>
                    </h2>
                  </div>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                  <a href="#slide10" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❮</a>
                  <a href="#slide1" className="btn btn-circle w-6 md:w-7 md:h-7 h-6 lg:w-9 lg:h-9">❯</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className=" lg:flex-row flex flex-col  gap-2 md:py-5 lg:py-30  bg-gradient-to-r from-amber-100 to-slate-100 items-center lg:gap-4 ">
          <div className=" py-2 px-1 text-center lg:text-left">
            <h2 className="lg:px-5  text-2xl md:text-3xl lg:text-5xl text-amber-500 font-bold py-7"><span className="border-2 border-amber-400 p-2 rounded-xl">About Lingo Bingo!</span></h2>
            <div className=" py-1 md:py-3 lg:py-15 w-4/4 lg:w-4/4">
              <p className="lg:text-xl text-slate-400 text-center md:text-left lg:text-left lg:font-semibold lg:px-5 px-2  "> <span className="text-7xl ">O</span>ur Language Learning App is a modern , user-friendly web application designed to help users     their vocabulary and pronounciation  through interactive lessons and multimedia content.   This platform is<br /> personalized learnings and experiences with features such as user authentication   via Firebase, private(rts) <br /> for lesson access , speech synthesis for pronunciation practice, and YouTube  tutorial integration  for visual <br /> learning.  Users can track their progress to update their profiles, and even reset passwords.Whether  you're <br />beginner or brushing up on new language, this app provides seamless and engaging way to learn , <br />  anywhere. A standout feature of the app is speech synthesis, to allow users to hear.<br /> each  word or sentences that makes your learning massive , which is helping you to improve speaking skills. <br /></p>
            </div>
          </div>
          <div className="mt-5 py-15 px-6 md:px-10 mx-auto">
            <img data-aos="fade-out" className="rounded-xl " src="/depositphotos_59977559-stock-illustration-hands-holding-word-about-us.webp" alt="" />
          </div>
        </div>






        <div className=" bg-gradient-to-r from-slate-100 to-amber-100 overflow-x-hidden">
          <div className="h-auto bg-cover bg-[url(/360_F_613659564_ODhrXgoDjFE0DLWm5VK58tihGSRoKLeR.jpg)]">
            <div className="bg-black/80 h-auto text-center py-15 px-5">
              <h2 data-aos="fade-out" className=" text-2xl lg:text-5xl text-slate-200 font-bold mt-12"><span className="border-2 p-2 rounded-xl border-amber-500">Our Impact</span></h2>
              <div className="mt-22 lg:py-20">
                <div className="grid md:grid-cols-2 grid-cols-2 lg:flex items-center  gap-5 justify-evenly ">
                  {
                    count.map((coun, idx) => (
                      <div className="mt-12">
                        <div className="overflow-x-hidden flex justify-center lg:px-4 items-center gap-2 lg:gap-4  bg-slate-40/30 shadow-xl  rounded-xl py-4 lg:py-10 s border-2 border-amber-400/40 bg-slate-500/40">
                          <div className="">
                            {
                              idx === 0 ? <CiUser className="md:text-4xl text-4xl lg:text-6xl text-green-500" /> : ''
                            }
                            {
                              idx === 1 ? <FaBook className="md:text-4xl text-3xl lg:text-6xl text-amber-200" /> : ''
                            }
                            {
                              idx === 2 ? <FaUsers className="md:text-4xl text-3xl lg:text-6xl text-blue-500" /> : ''
                            }
                            {
                              idx === 3 ? <MdSlowMotionVideo className="md:text-3xl text-6xl lg:text-5xl rouneded-full text-red-600" /> : ''
                            }
                          </div>
                          <div> <h2 className="lg:text-4xl md:text-3xl text-2xl text-white font-bold">
                            <CountUp end={coun.end} duration={3} suffix={coun?.suffix || ''}></CountUp>
                          </h2>
                            <h3 className="lg:text-2xl md:text-xl text-lg text-center font-semibold mt-3 text-amber-400">{coun.title}</h3></div>
                        </div>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
            <div>
            </div>

          </div>
        </div>



        <div className="flex px-10 flex-col lg:flex-row  bg-gradient-to-r from-slate-100 to-amber-100 items-center ">
          <div className=" p-2 py-10 lg:py-30 text-center lg:text-left ">
            <h2 className=" text-2xl lg:text-6xl font-bold mt-3 text-center lg:text-left"><span className="p-2 border-2 border-amber-400 text-amber-500 rounded-xl ">Key Features</span></h2>
            <h2 className="mt-10 text-lg lg:text-2xl font-semibold text-center lg:text-left text-amber-500">Our app is packed with features that makes learning easy, interactive, and enjoyable.</h2>
            <div className="mt-5 py-5">
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">🔐 Secured Authentication – Login and register with email/password/google</h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">📚 Topic-Based Lessons – Vocabulary grouped by categories for efficient learning.</h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">🔊 Speech Synthesis – Hear the correct pronunciation of every word or sentence.</h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">📺 YouTube Tutorials – Learn visually with educational videos inside each lesson.</h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">🔒 Private Routes – User-specific content access for personalization.
              </h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">🧠 Progress-Oriented Design – Improve gradually lessons to rebuild knowledge</h3>
              <h3 className=" text-xl lg:text-2xl font-bold text-slate-400 mt-2 lg:mt-4">🧑‍💼 Profile Management – Update user profiles and reset passwords easily.
              </h3>
            </div>
          </div>
          <div className="py-4 px-4">
            <img data-aos="fade-out" className="rounded-xl" src="/features-roadmaps.jpg" alt="" />
          </div>
        </div>





        <div>
          <div className=" bg-gradient-to-r from-amber-100 to-slate-100 px-5">
            <div className=" py-20  px-5">
              <h2 data-aos="fade-out" className="text-2xl lg:text-5xl text-amber-500 font-bold text-center lg:text-left"><span className="border-2 border-amber-400 rounded-xl p-2">How It Works?</span></h2>
              <h3 className="mt-10 text-lg lg:text-2xl font-semibold text-amber-500 text-center lg:text-left">LingoBingo depends on authentication service with gmail user have to must be registered. </h3>
              <h2 className="mt-2 text-lg lg:text-2xl text-amber-500 font-semibold text-center lg:text-left">Below there described the process, how to get registered or login system works.</h2>
              <div className="mt-15 ">
                <ul className="steps w-full text-center">
                  <li className="step step-warning text-amber-500 font-semibold text-sm lg:text-2xl">Register/Google</li>
                  <li className="step step-warning text-amber-500 text-sm lg:text-2xl font-semibold">Processing</li>
                  <li className="step step-warning text-amber-500 text-sm lg:text-2xl font-semibold"> You're In!</li>
                </ul>
                <div>
                  <div className="py-20 px-5 flex  flex-col lg:flex-row justify-around items-center gap-5">
                    <div>
                      <img className="rounded-xl shadow-xl" src="/userformregister.png" alt="" />
                    </div>
                    <div>
                      <img className="rounded-xl shadow-xl" src="/authpicture.png" alt="" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-left items-center gap-10">
                  <div className="text-center">
                    <h2 className=" text-lg lg:text-xl text-amber-500 font-semibold">There you have to Sign Up to get the application access to learn language. <br />
                      There has also Google to continue with us.</h2></div>
                  <div className="shadow">
                    <Link to="/auth/register" className="shadow p-2 rounded-xl text-lg lg:text-2xl text-white bg-amber-500 hover:bg-amber-400 hover:text-white font-bold">Sign Up/Register</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>




        <div className="flex flex-col lg:flex-row justify-around bg-gradient-to-r from-slate-100 to-amber-100  items-center px-5 py-10 lg:py-20">
          <div className="py-4 px-2 lg:px-5 lg:py-20 text-left">
            <div className=" ">
              <h2 data-aos="fade-out" className=" mb-14 text-center lg:text-left"><span className="text-2xl lg:text-5xl font-bold text-amber-500 p-4 border-2 border-amber-400 rounded-xl ">🌍Why Choose Us?</span></h2>
              <h3 className=" text-lg text-center lg:text-left lg:text-2xl font-semibold mt-10 text-amber-500">Whether you’re learning a new language for travel, study, or personal growth.</h3>
              <div className=" text-center lg:text-left flex-col mx-auto mt-15">
                <h3 className="text-slate-400 font-bold text-xl lg:text-2xl mt-5">✅ Beginner-Friendly Interface – Simple design with no distractions.</h3>
                <h3 className="text-slate-400 font-bold text-xl lg:text-2xl mt-5">✅ Responsive Across Devices – Learn on mobile, tablet, or desktop.</h3>
                <h3 className="text-slate-400 font-bold text-xl lg:text-2xl mt-5">✅ Real-Time  (FeedB) – Practice pronunciation for instant playback.</h3>
                <h3 className="text-slate-400 font-bold text-xl lg:text-2xl mt-5">✅ Free and Accessible – Start learning anytime, its completely free.</h3>
                <h3 className="text-slate-400 font-bold text-xl lg:text-2xl mt-5">✅ Designed for those who understand  learning challenges as well .</h3>
              </div>
            </div>
          </div>
          <div className="pr-24 md:pr-43 w-auto lg:w-2/4 h-auto">
            <img src="/8629-[Converted].png" className="w-full h-auto" alt="" />
          </div>
        </div>



        
            <div className="px-10 py-10 lg:py-25 bg-gradient-to-r from-amber-100 to-slate-100">
              <div>
                <h2 className=" text-center lg:text-left font-bold text-amber-500"><span className="border-2 border-amber-400 p-2 lg:ml-4 rounded-xl text-2xl lg:text-5xl ">(FAQs)</span></h2>
              </div>
              <div className="flex flex-col-reverse lg:flex-row lg:gap-10 justify-between items-center lg:px-5 py-2">
                <div className="py-2">
                  <div className=" mt-20 collapse collapse-arrow bg-amber-200/50 border border-base-300">
                    <input type="radio" name="my-accordion-2" defaultChecked />
                    <div className="collapse-title font-semibold text-amber-500 text-xl">How do I need to create an account?</div>
                    <div className="collapse-content text-lg text-slate-400 p-2"><span className="lg:border-1 p-2 lg:border-amber-500 rounded">Click the "Sign Up/Register" button and follow the registration process.</span></div>
                  </div>
                  <div className="collapse collapse-arrow bg-amber-200/50 border-0 lg:border lg:border-base-300">
                    <input type="radio" name="my-accordion-2" />
                    <div className="collapse-title font-semibold text-amber-500 text-xl">Is this app free to use?</div>
                    <div className="collapse-content text-lg text-slate-400"><span className="lg:border-1 p-2 border-amber-500 rounded">Yes this app is totally free yet .But there you have to must create an account to learn</span></div>
                  </div>
                  <div className="collapse collapse-arrow bg-amber-200/50 border border-base-300">
                    <input type="radio" name="my-accordion-2" />
                    <div className="collapse-title font-semibold text-xl text-amber-500">Can I reset my password if I forget it?</div>
                    <div className="collapse-content text-lg text-slate-400"><span className="lg:border-1 p-2 border-amber-500 rounded">Yes, click on "Forgot Password" on the login page and follow the instructions to reset your password via email.</span></div>
                  </div>
                  <div className="collapse collapse-arrow bg-amber-200/50 border border-base-300">
                    <input type="radio" name="my-accordion-2" />
                    <div className="collapse-title font-semibold text-xl text-amber-500">What languages can I learn using this app?</div>
                    <div className="collapse-content text-lg text-slate-400"><span className="lg:border-1 p-2 border-amber-500 rounded">We currently support English, Spanish, Russian, Korean, and more are coming soon.</span></div>
                  </div>
                  <div className="collapse collapse-arrow bg-amber-200/50 border border-base-300">
                    <input type="radio" name="my-accordion-2" />
                    <div className="collapse-title font-semibold text-xl text-amber-500"> Is there a certificate after completing lessons?</div>
                    <div className="collapse-content text-lg text-slate-400"><span className="lg:border-1 p-2 border-amber-500 rounded">At this stage, we do not offer certificates, but we are working on introducing them soon.</span></div>
                  </div>
                </div>
                <div className="pt-15 px-7">
                  <img data-aos="fade-out" className="rounded-xl " src="/faqs2.jpg " alt="" />
                </div>
              </div>
              <div className="py-10">
                {user && user?.email ? <Link to='/learnmore'><h2 className="text-center animate-pulse"><span className="bg-amber-500 text-lg lg:text-3xl border-2 border-amber-500 p-2 rounded-xl font-bold text-white  outline-0">Lets Start Your Journey</span></h2></Link> : <Link to='/auth/register'><h2 className="text-center animate-pulse"><span className="bg-amber-500 text-lg lg:text-3xl border-2 border-amber-500 p-2 rounded-xl font-bold text-white  outline-0">Lets sign up to start journey</span></h2></Link>}
              </div>
            </div>
          </div>
        </div>
  );
};

export default Home;