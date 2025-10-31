import AOS from "aos";
import './after.css'
import 'aos/dist/aos.css'
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { LiaInstagram } from "react-icons/lia";
import { BsTwitterX } from "react-icons/bs";
import { FaExternalLinkSquareAlt } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa"; import { FaSquarePhone } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';
import { HiSpeakerWave } from "react-icons/hi2";
const RootAfter = () => {
    const location = useLocation()
    const [lang, setLang] = useState([])
    const [rus, setRus] = useState([])
    const [tur, setTur] = useState([])
    const [jpn, setJpn] = useState([])
    const [kor, setKor] = useState([])
    const [indo, setIndo] = useState([])
    const [nor, setNor] = useState([])
    const [spn, setSpn] = useState([])
    const [ara, setAra] = useState([])
    const [bng, setBng] = useState([])
    useEffect(() => {
        fetch('/english.json')
            .then(res => res.json())
            .then(res => setLang(res))

    }, [])
    useEffect(() => {
        fetch('/russian.json')
            .then(res => res.json())
            .then(res => setRus(res))

    }, [])
    useEffect(() => {
        fetch('/arabic.json')
            .then(res => res.json())
            .then(res => setAra(res))

    }, [])
    useEffect(() => {
        fetch('/indonesian.json')
            .then(res => res.json())
            .then(res => setIndo(res))

    }, [])
    useEffect(() => {
        fetch('/japanese.json')
            .then(res => res.json())
            .then(res => setJpn(res))

    }, [])
    useEffect(() => {
        fetch('/korean.json')
            .then(res => res.json())
            .then(res => setKor(res))

    }, [])
    useEffect(() => {
        fetch('/norwegian.json')
            .then(res => res.json())
            .then(res => setNor(res))

    }, [])
    useEffect(() => {
        fetch('/spanish.json')
            .then(res => res.json())
            .then(res => setSpn(res))

    }, [])
    useEffect(() => {
        fetch('/turkish.json')
            .then(res => res.json())
            .then(res => setTur(res))

    }, [])
    useEffect(() => {
        fetch('/bangali.json')
            .then(res => res.json())
            .then(res => setBng(res))

    }, [])
    useEffect(() => {
        AOS.init(
            {
                duration: 1000,
                delay: 300
            });
    }, []);
    const playAudio = (audio_url) => {
        const audio = new Audio(audio_url);
        audio.play();
    }
    const playAudioo = (audio) => {
        const audioo = new Audio(audio);
        audioo.play();
    }
    return (
        <>
            <div className=" container mx-auto">
                <div className="bg-gradient-to-r py-5 lg:py-35 lg:px-5  from-slate-100 to-amber-100 ">
                    <div className=" text-center lg:text-left lg:w-4/4 flex-start px-5">
                        <h2 className=" text-2xl lg:text-5xl mb-10 font-bold text-amber-500">The Importance of Language Learning?</h2>
                        <p className="text-2xl text-slate-400 font-bold">Language learning has become increasingly important in today’s interconnected society. As globalization continues <br /> to bring people from different cultures and backgrounds closer together, the ability   to communicate across linguistically <br /> boundaries has become a crucial skill.  Learning a new language not only enhances cognitive abilities such as make memorized  <br />and problem-solving,  but also opens up opportunities for travel, education, and career advancement.  Furthermore, it  fosters empathy and <br /> understanding by allowing individuals to engage more deeply with other cultures. In this context, language learning is not just an academic pursuit only.</p>
                    </div>
                </div>
                <div  className="py-30 px-5  bg-gradient-to-r  from-slate-100 to-amber-100 ">
                    <div className=" gap-15 w-3/4 mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 items-center justify-center">
                        <div  className="lg:w-2/4  shadow-xl  rounded">
                            <Link title="Bangladesh"><img className="shadow h-20 rounded" src="/bd.jpg" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4   rounded">
                            <Link title="Russia"><img className="shadow h-20 rounded" src="/russia.webp" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4   rounded">
                            <Link title="Norway"><img className="shadow h-20 rounded" src="/norway.jpg" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Spain"><img className="shadow h-20 rounded" src="/spain.jpg" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Saudi Arabia"><img className="shadow h-20 rounded" src="/saudi.webp" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="United States Of America"><img className="shadow h-20 rounded" src="/usa.webp" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Indonesia"> <img className="shadow h-20 rounded" src="/Flag_of_Indonesia.svg.png" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Japan"><img className="shadow h-20 rounded" src="/Japan-Patriot.webp" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Korea"><img className=" shadow h-20 rounded" src="/images (1).png" alt="" /></Link>
                        </div>
                        <div  className="lg:w-2/4  rounded">
                            <Link title="Turkey"><img className="shadow h-20 rounded" src="/Flag-Turkey.webp" alt="" /></Link>
                        </div>
                    </div>
                </div>
                <div className="bg-gradient-to-r  from-slate-100 to-amber-100 ">
                    <div className="bg-[url(/4.jpg)]  bg-no-repeat bg-cover">
                        <div className=" bg-black/60 lg:bg-black/85 py-30  lg:px-10 text-center lg:text-left">
                            <h2 className="text-amber-500 text-center lg:text-left text-2xl lg:text-5xl font-bold  lg:pl-4"><span className="rounded-xl border-2 border-amber-400 p-2">Your Journey Has Started</span></h2>
                            <h3 className="text-xl lg:text-3xl mt-8 text-slate-200 px-2 text-center lg:text-left  font-semibold lg:ml-4">It's began <span className="text-amber-500 font-bold animate-pulse">...</span></h3>
                            <div className="px-2">
                                <div>

                                    <div className=" mascare bg-slate-500/10    mt-30 lg:w-4/4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-2 rounded-xl px-2">
                                        <div className="text-lg lg:text-3xl text-amber-500 hover:bg-amber-500/80 hover:text-white py-4 text-center m-5 rounded-xl shadow-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/english"
                                            className="flex   justify-center px-2 items-center gap-1 lg:gap-5">English 
                                            <img className=" h-4 lg:h-8 rounded" src="/usa.webp" alt="" />
                                        </NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold "><NavLink to="/learnmore/russian" className="flex  justify-center px-2 items-center gap-0 lg:gap-5">Russian-  <img className=" h-4 lg:h-8 rounded" src="/russia.webp" alt="" /></NavLink></div>
                                        <div className="text-sm lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-5 md:p-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/indonesian" className="flex  justify-center items-center gap-2 lg:gap-5">Indonesian <img className="h-4 lg:h-8 w-auto rounded" src="/Flag_of_Indonesia.svg.png" alt="" /></NavLink></div>
                                        <div className="text-sm lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-5 md:p-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/japanese" className="flex  justify-center items-center  lg:gap-5">Japanese-  <img className="h-4 lg:h-8 rounded" src="/japan-Patriot.webp" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/turkish" className="flex  justify-center items-center gap-1 lg:gap-5">Turkish <img className="h-4 lg:h-8 rounded" src="/Flag-Turkey.webp" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/saudiarabian" className="flex  justify-center items-center gap-1 lg:gap-5"> Arabian <img className="h-4 lg:h-8 rounded" src="/saudi.webp" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/norwegian" className="flex  justify-center items-center gap-1 lg:gap-5">Norway <img className="h-4 lg:h-8 rounded" src="/norway.jpg" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/spanish" className="flex  justify-center items-center gap-1 lg:gap-5">Spanish <img className="h-4 lg:h-8 rounded" src="/spain.jpg" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/korean" className="flex  justify-center items-center gap-1 lg:gap-5">Korean <img className="h-4 lg:h-8 rounded" src="/korean-flag.jpg" alt="" /></NavLink></div>
                                        <div className="text-lg lg:text-2xl hover:bg-amber-500/80 hover:text-white text-amber-500 py-4 shadow-xl text-center m-5 rounded-xl bg-slate-500/40 font-semibold"><NavLink to="/learnmore/bengali" className="flex  justify-center items-center gap-1 lg:gap-5">Bengali <img className="h-4 lg:h-8 rounded" src="/bd.jpg" alt="" /></NavLink></div>
                                    </div>
                                </div>
                                <div  className=" grid grid-cols-1 lg:grid-cols-4 gap-7 lg:gap-10 mt-30 py-10  md:px-10 w-full text-left ">
                                    {location.pathname === '/learnmore/russian' ? rus.map(russia => <div key={russia.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                        <div data-aos="fade-out" className="px-2 lg:px-2 py-2">
                                            <h2 className="text-sm lg:text-lg font-bold  text-slate-200">Lesson no : <span className="text-sm lg:text-lg  text-slate-200"> {russia.lesson_no}</span></h2>
                                            <div className="flex gap-2 lg:gap-10 justify-between  items-center">
                                                <div><h2 className="text-sm lg:text-lg font-semibold text-slate-200">Difficulty : <span className={`lg:text-lg  `}> {russia.difficulty}</span></h2></div>
                                                <div className={` ${russia.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${russia.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                            </div>
                                            <div className="py-2 flex flex-col gap-2 ">
                                                <h2 className="text-sm lg:text-lg text-slate-200">Word : <span className={`text-sm lg:text-xl font-bold `}>{russia.word}</span> </h2>
                                                <div className="flex justify-left items-center gap-1 lg:gap-5"><h2 className="text-lg text-slate-200">Pronounciation : <span className=" text-lg lg:text-xl font-semibold text-slate-200">{russia.pronunciation}</span> </h2>
                                                    <button onClick={() => playAudioo(russia.audio)} className={`text-xl lg:text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>

                                                </div>
                                                <h2 className=" text-lg lg:text-xl text-slate-200">Meaning : <span className="text-lg lg:text-xl font-semibold text-slate-200">{russia.meaning}</span></h2>
                                                <h2 className="text-lg lg:text-xl text-slate-200">Part Of Speech : <span className="lg:text-lg text-xl font-semibold text-slate-200">{russia.part_of_speech}</span></h2>
                                                <h2 className="text-lg lg:text-xl text-slate-200">Example : <span className="text-lg lg:text-xl font-semibold text-slate-200">{russia.example}</span></h2>
                                                <h2 className="text-lg lg:text-xl text-slate-200">When To Say : <span className="text-lg lg:text-xl font-semibold text-slate-200">{russia.when_to_say}</span></h2>
                                            </div>
                                        </div>
                                    </div>) : ''}
                                   
                                        {location.pathname === '/learnmore/english' ? lang.map(usa => <div key={usa.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4  lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {usa.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {usa.difficulty}</span></h2></div>
                                                    <div className={` ${usa.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${usa.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{usa.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{usa.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudio(usa.audio_url)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>

                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{usa.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{usa.part_of_speech}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{usa.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{usa.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/indonesian' ? indo.map(indonesia => <div  key={indonesia.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div className="px-4 py-2 ">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {indonesia.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {indonesia.difficulty}</span></h2></div>
                                                    <div className={` ${indonesia.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${indonesia.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{indonesia.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{indonesia.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(indonesia.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{indonesia.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{indonesia.part_of_speech}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{indonesia.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{indonesia.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/japanese' ? jpn.map(japan => <div  key={japan.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {japan.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {japan.difficulty}</span></h2></div>
                                                    <div className={` ${japan.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${japan.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{japan.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{japan.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(japan.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{japan.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{japan.part_of_speech}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{japan.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{japan.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/turkish' ? tur.map(turkey => <div  key={turkey.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className="px-4 lg:px-2 py-2 ">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {turkey.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {turkey.difficulty}</span></h2></div>
                                                    <div className={` ${turkey.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${turkey.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{turkey.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{turkey.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(turkey.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{turkey.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{turkey.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{turkey.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{turkey.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/saudiarabian' ? ara.map(saudi => <div  key={saudi.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {saudi.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {saudi.difficulty}</span></h2></div>
                                                    <div className={` ${saudi.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${saudi.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl  text-slate-200">Word : <span className={`text-xl font-bold text-right ml-8`}>{saudi.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{saudi.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(saudi.audio_url)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{saudi.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{saudi.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{saudi.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{saudi.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/norwegian' ? nor.map(norway => <div  key={norway.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {norway.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {norway.difficulty}</span></h2></div>
                                                    <div className={` ${norway.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${norway.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{norway.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{norway.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(norway.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{norway.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{norway.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{norway.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{norway.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/korean' ? kor.map(korea => <div  key={korea.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {korea.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {korea.difficulty}</span></h2></div>
                                                    <div className={` ${korea.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${korea.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{korea.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{korea.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(korea.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{korea.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{korea.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{korea.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{korea.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/spanish' ? spn.map(spain => <div  key={spain.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-2">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {spain.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {spain.difficulty}</span></h2></div>
                                                    <div className={` ${spain.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${spain.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{spain.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{spain.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(spain.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{spain.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{spain.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{spain.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{spain.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                        {location.pathname === '/learnmore/bengali' ? bng.map(bangla => <div  key={bangla.id} className={'rounded-xl bg-slate-200/10   border-1 border-amber-500 py-8 lg:px-2'}>
                                            <div  data-aos="fade-out" className=" px-4 lg:px-2 py-0">
                                                <h2 className="text-xl font-bold  text-slate-200">Lesson no : <span className="text-xl  text-slate-200"> {bangla.lesson_no}</span></h2>
                                                <div className="flex gap-10 justify-between items-center">
                                                    <div><h2 className="text-xl font-semibold text-slate-200">Difficulty : <span className={`text-xl  `}> {bangla.difficulty}</span></h2></div>
                                                    <div className={` ${bangla.difficulty === 'easy' ? 'bg-green-400' : 'bg-amber-400'} ${bangla.difficulty === 'hard' ? 'bg-red-500' : ''} w-10 h-2 rounded-xl`}></div>
                                                </div>
                                                <div className="py-4 flex flex-col gap-2 ">
                                                    <h2 className="text-xl text-slate-200">Word : <span className={`text-xl font-bold `}>{bangla.word}</span> </h2>
                                                    <div className="flex items-center gap-5"><h2 className="text-xl text-slate-200">Pronounciation : <span className="text-xl font-semibold text-slate-200">{bangla.pronunciation}</span> </h2>
                                                        <button onClick={() => playAudioo(bangla.audio)} className={`text-2xl  cursor-pointer text-slate-200`}><HiSpeakerWave /></button>
                                                    </div>
                                                    <h2 className="text-xl text-slate-200">Meaning : <span className="text-xl font-semibold text-slate-200">{bangla.meaning}</span></h2>
                                                    <h2 className="text-xl text-slate-200">Part Of Speech : <span className="text-xl font-semibold text-slate-200">{bangla.part_of_speech}</span></h2>
                                                    <h2 className="text-xturkeyl text-slate-200">Example : <span className="text-xl font-semibold text-slate-200">{bangla.example}</span></h2>
                                                    <h2 className="text-xl text-slate-200">When To Say : <span className="text-xl font-semibold text-slate-200">{bangla.when_to_say}</span></h2>
                                                </div>
                                            </div>
                                        </div>) : ''}
                                </div>
                                {location.pathname === '/learnmore/english' || '/learnmore/russian' || '/learnmore/turkish' || '/learnmore/korean' || '/learnmore/japanese' || '/learnmore/spanish' || '/learnmore/bangali' || '/learnmore/saudiarabian' || '/learnmore/norwagian' || '/learnmore/indonesian' ? <div>
                                    <hr data-aos="fade-right" className="w-50 md:w-70 lg:w-150 mt-8 lg:mt-15  mx-auto lg:mx-80  lg:p-4 text-amber-500 " />
                                    <hr data-aos="fade-left" className="hidden lg:block lg:w-150  lg:mx-130  text-amber-500" />
                                </div> : ''}
                            </div>
                        </div>
                    </div>
                </div >
            </div>
        </>
    );
};

export default RootAfter;