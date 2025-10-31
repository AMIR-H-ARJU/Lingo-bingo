import Aos from "aos";
import { useEffect, useState } from "react";
import 'aos/dist/aos.css'
import './about.css'
const AboutUs = () => {
    const [member, setMember] = useState([])
    useEffect(() => {
        fetch('/membersof team.json')
            .then(res => res.json())
            .then(data => setMember(data))
    }, [])
    useEffect(() => {
        Aos.init({
            duration: 600,
            delay: 200
        })
    }, [])
    return (
        <div className="container max-w-5xls mx-auto overflow-x-hidden">
        
            <div className="bg-gradient-to-r from-slate-100 to-amber-100 lg:text-left flex flex-col lg:flex-row px-1 md:px-3 lg:px-4 py-8 lg:py-30 text-center items-center">

                {/* Text Section */}
                <div className="w-full lg:w-3/4 ">
                    <h2 className="text-2xl md:text-3xl lg:text-5xl text-amber-500 font-bold lg:pb-8">
                        <span className="p-1 lg:p-2 rounded-xl border-2 border-amber-400">Our Mission</span>
                    </h2>
                    <h3 className=" px-4 mt-10 text-base md:text-xl lg:text-3xl text-center lg:text-left font-semibold text-slate-500">
                        At <span className="text-xl md:text-2xl lg:text-4xl text-slate-500 font-semibold lg:font-bold">Lingo</span>
                        <span className="text-amber-500 font-semibold lg:font-bold text-lg md:text-xl lg:text-4xl">Bingo</span>,
                        our mission is to make language learning accessible, engaging, and effective for everyone, no matter their background, age, or location.
                        We believe that language is more than just words; it's a bridge to understanding new cultures, connecting with people, and opening doors
                        to global opportunities. By combining cutting-edge technology with proven teaching methods, we strive to create a platform where learners
                        can grow confidently, at their own pace.
                    </h3>
                </div>

                {/* Image Section */}
                <div className="w-4/4 lg:w-2/4 animate-pulse  mt- lg:mt-0">
                    <img
                        src="/mission.gif"
                        alt="Mission GIF"
                        className="w-4/4 text-center h-auto object-contain"
                    />
                </div>

            </div>

            <div className=" bg-gradient-to-r  from-slate-100 to-amber-100 ">
                <div className="about 0">
                    <div className="bg-black/80 px-5 py-10">
                        <h2 className="
                text-center lg:text-left py-15 text-2xl lg:text-5xl font-bold text-amber-500"><span className="border-2 border-amber-400 rounded-xl p-2">Meet Our Team Members</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-15 ">
                            {
                                member.map((memb, idx) => <div data-aos="fade-out" className=" rounded-xl shadow flex gap-2 lg:gap-2 justify-left items-center py-4 lg:py-7 lg:px-2  bg-gradient-to-b from-slate-100/50 to-amber-100/30">
                                    <div className="p-2  lg:py-8 lg:px-4">
                                        <img className="w-10 h-10 lg:w-18  lg:h-18 rounded-full" src={memb.photo} alt="" /></div>
                                    <div>
                                        <h2 className=" text-lg lg:text-3xl font-bold text-slate-100">{memb.name}</h2>
                                        <h3 className="text-lg lg:text-xl font-semibold text-amber-400">{memb.role}</h3>
                                        <h3 className="text-slate-200 ">{memb.bio}</h3>
                                    </div>
                                </div>)
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-gradient-to-r  from-amber-100 to-slate-100 px-5 py-4 lg:py-10">
                <div className="flex flex-col lg:flex-row gap-10 justify-around items-center py-10 lg:py-35">
                    <div className="w-full lg:w-3/4 text-center lg:text-left">
                        <h2 className="text-2xl lg:text-5xl font-bold text-amber-500 mb-10"><span className="border-2 border-amber-400 p-2  rounded-xl">Story Of Us</span></h2>
                        <h3 className="mt-10 lg:mt-18 text-xl lg:text-3xl font-semibold text-slate-500">The idea for <span className=" text-lg lg:text-4xl text-slate-500 font-bold">Lingo</span><span className="text-amber-500 font-bold text-lg lg:text-4xl">Bingo</span>  was born out of a simple question: Why is language learning still so difficult, expensive, and outdated for so many people ?  As  the - learners and educators ourselves, we faced to the same challenges—limited of - resources, rigid systems, and a lack of  real-life practice. That’s when we decided to build something better.What started as a small project has now grown into a full-fledged platform designed to make language learning intuitive, fun, and - truly useful. From our first prototype to the app you see today, every feature - was built with learners in mind—especially those who maynot have access to - traditional classrooms.
                            We're proud to be part of a global movement that - believes learning should be a lifelong,borderless experience.</h3></div>
                    <div className=" w-full lg:w-2/4 justify-items-center">
                        <img className="rounded-xl shadow" src="/our-story.jpg" alt="" />
                    </div>
                </div>
            </div>
            <div className=" bg-no-repeat bg-cover  bg-[url(/stancui.jpg)]" >
                <div className="px-5 py-20 bg-black/60 text-center lg:text-left">
                    <h2><span className="p-2 border-2 rounded-xl border-amber-500 text-2xl lg:text-5xl text-amber-500 font-bold ">Our Learners say</span></h2>
                    <div data-aos="zoom-in" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-10 mt-15">
                        <div className="p-5 text-left rounded-xl bg-gradient-to-r  from-amber-100/40 to-slate-100/40">
                            <p className="text-xl text-slate-100">“Before discovering this app, I struggled for months trying to learn French through textbooks and random YouTube videos. This platform changed everything for me. The lessons are practical, the speech tools are super helpful, and I finally feel confident holding a real conversation. I’m so thankful I found this!”
                            </p>
                            <h3 className="text-lg text-amber-500 font-semibold"> — Amina K., Morocco</h3>
                        </div>
                        <div className="text-left  p-5 rounded-xl bg-gradient-to-r  from-amber-100/40 to-slate-100/40">
                            <p className="text-xl text-slate-100">“I wanted to learn English to improve my job prospects, but most apps were either too boring or too expensive. This one is different. It’s interactive, easy to use, and actually makes learning fun. I passed my interview with confidence—thank you!”
                            </p>
                            <h3 h3 className="text-lg text-amber-500 font-semibold mt-4">— Carlos M., Colombia</h3>
                        </div>
                        <div className="text-left p-5 rounded-xl bg-gradient-to-r  from-amber-100/40 to-slate-100/40">
                            <p className="text-xl text-slate-100">“As a busy mom, I didn’t think I had time to learn a new language. But this app fits perfectly into my schedule. I can learn at my own pace, even while doing chores or putting my baby to sleep. The speech feature is my favorite!”
                            </p>
                            <h3 h3 className="text-lg text-amber-500 font-semibold mt-10">— Farzana N., Bangladesh</h3>
                        </div>
                        <div className="text-left p-5 rounded-xl bg-gradient-to-r  from-slate-100/40 to-amber-100/40">
                            <p className="text-xl text-slate-100">“The YouTube tutorials combined with vocabulary lessons are brilliant. I’ve tried other language apps, but none offered such a complete experience. It feels like I have a personal tutor in my pocket.”
                            </p>
                            <h3 h3 className="text-lg text-amber-500 font-semibold mt-6">— Leo D., Italy</h3>
                        </div>
                        <div className="text-left p-5 rounded-xl bg-gradient-to-r  from-slate-100/40 to-amber-100/40">
                            <p className="text-xl text-slate-100">“I used to think language learning apps were all the same—until I tried this one. The mix of structured lessons, real-life examples, and pronunciation tools helped me speak with confidence in just a few weeks. Highly recommended!”

                            </p>
                            <h3 h3 className="text-lg text-amber-500 font-semibold mt-6">— Hana T., Japan</h3>
                        </div>
                        <div className="text-left p-5  rounded-xl bg-gradient-to-r  from-slate-100/40 to-amber-100/40">

                            <p className="text-xl text-slate-100">“Learning a new language always felt overwhelming, but this app made it feel achievable. The step-by-step lessons, progress tracking, and supportive community kept me motivated. I'm now teaching basic Spanish to my little brother!”
                            </p>
                            <h3 h3 className="text-lg text-amber-500 font-semibold">— Yusuf A., Egypt</h3>
                        </div>


                    </div>
                </div>
            </div>
            <div className="bg-gradient-to-r  from-slate-100 to-amber-100 py-10 text-center lg:text-left">
                <h2 data-aos="fade-out" className="p-5"><span className="p-4 font-bold rounded-xl text-2xl lg:text-5xl text-amber-500 border-2 border-amber-500 ">Our Values</span></h2>
                <div className="py-8 px-5 flex flex-col gap-10 lg:text-left">
                    <h2 className="text-amber-500 text-2xl font-bold text-center lg:text-left">At the heart of our platform are values that guide every decision we make and every feature we build;</h2>
                    <div><h2 className="text-xl lg:text-3xl font-semibold text-slate-100 "><span className="bg-slate-500/60 p-2 rounded-xl">Accessibility for All</span></h2>
                        <h3 className="mt-5  text-2xl text-slate-500">We believe language learning should be a right, not a privilege. Our app is designed to be inclusive and usable for learners of all ages, backgrounds, and abilities.</h3>
                    </div>
                    <div><h2 className="text-xl lg:text-3xl font-semibold text-slate-100"><span className="bg-slate-500/60 p-2 rounded-xl">
                        Cultural Respect & Diversity</span></h2>
                        <h3 className="mt-5  text-2xl text-slate-500">Language is more than grammar—it’s culture. We honor the diversity of global languages and aim to teach them with authenticity and cultural sensitivity.</h3></div>
                    <div><h2 className="text-xl lg:text-3xl font-semibold text-slate-100"><span className="bg-slate-500/60 p-2 rounded-xl">
                        Empowerment Through Education</span></h2>
                        <h3 className="mt-5  text-2xl text-slate-500">Learning a language opens doors to new opportunities. We’re committed to helping our users grow with confidence, purpose, and a lifelong love of learning.</h3></div>
                    <div><h2 className="text-xl lg:text-3xl font-semibold text-slate-100"><span className="bg-slate-500/60 p-2 rounded-xl">
                        Community-Driven Growth </span></h2>
                        <h3 className="mt-5  text-2xl text-slate-500">Our users are more than just learners—they're part of a supportive, global community. We listen to feedback, celebrate progress, and grow together.</h3></div>
                    <div><h2 className="text-xl lg:text-3xl font-semibold text-slate-100"><span className="bg-slate-500/60 p-2 rounded-xl">
                        Simplicity and innovation</span></h2>
                        <h3 className="mt-5  text-2xl text-slate-500">We blend intuitive design with smart technology to make learning effective, enjoyable, and engaging—anytime, anywhere.</h3></div>

                </div>
            </div>
            <div className="bg-gradient-to-r  from-amber-100 to-slate-100 px-10 py-20 text-center lg:text-left">
                <h2 data-aos="fade-in" className=""><span className=" text-2xl lg:text-5xl text-amber-500 border-2 border-amber-500 p-4 font-bold rounded-xl text-center lg:text-left">Testimonials</span></h2>
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-30 justify-center items-center py-20 px-5 mt-10">
                    <div className="p-4 lg:p-7 flex flex-col lg:flex-row gap-5 rounded-xl bg-gradient-to-r  from-slate-200  to-amber-200">
                        <div>
                            <img className="w-20 h-auto lg:h-18 rounded-full" src="/dami men.jpg" alt="" />
                        </div>
                        <div>
                            <h3 className=" text-lg lg:text-xl text-slate-500 text-left p-1">"The platform's user-centric design, from effortless onboarding <br />to intelligently sequenced lessons, reflects exceptional attention  <br /> to detail. The ability to reinforce learning through pronunciation  <br /> tools and multimedia resources sets a new standard in digital  <br /> language education."</h3>
                            <h2 className=" mt-2 lg:mt-4 text-amber-500 font-semibold">— Thomas Nguyen, EdTech Consultant & ESL Curriculum Designer, USA</h2>
                            <h2 className="text-slate-500">Rating- <span className="text-amber-400 text-xl">★★★★★</span></h2>
                        </div>
                    </div>
                    <div className=" flex flex-col lg:flex-row gap-2 lg:gap-5 rounded-xl bg-gradient-to-r  from-slate-200  to-amber-200 p-4 lg:p-7">
                        <div>
                            <img className="w-20 h-auto lg:h-18  rounded-full" src="/dummy-woman.webp" alt="" />
                        </div>
                        <div>
                            <h3 className="p-1 text-lg lg:text-xl text-slate-500 text-left">"As an educator with over a decade of experience, I’ve tested countless<br /> language platforms—but  this one stands out. The seamless integration <br /> of structured lessons, speech synthesis, and real-world video content <br /> demonstrates a deep understanding of how people actually learn.<br /> It’s not just smart tech—it’s smart teaching."</h3>
                            <h2 className=" mt-2 lg:mt-4 text-amber-500 font-semibold">— Dr. Elena Márquez, Language Education Specialist, Spain</h2>
                            <h2 className="text-slate-500">Rating-<span className="text-amber-400 text-xl">★★★★★</span></h2>
                        </div>
                    </div>
                </div>

            </div>
        </div >
    );
};
// {*What Our Learners Say
//     “Before discovering this app, I struggled for months trying to learn French through textbooks and random YouTube videos. This platform changed everything for me. The lessons are practical, the speech tools are super helpful, and I finally feel confident holding a real conversation. I’m so thankful I found this!”
//     — Amina K., Morocco

//     Would you like 2–3 more testimonials or one tailored to a specific feature like the speech tool or YouTube lessons?







//     You said:
//     give it more 3


//     ChatGPT said:
//     Absolutely! Here are three more testimonials you can include on your About Us page:

//     “I wanted to learn English to improve my job prospects, but most apps were either too boring or too expensive. This one is different. It’s interactive, easy to use, and actually makes learning fun. I passed my interview with confidence—thank you!”
//     — Carlos M., Colombia

//     “As a busy mom, I didn’t think I had time to learn a new language. But this app fits perfectly into my schedule. I can learn at my own pace, even while doing chores or putting my baby to sleep. The speech feature is my favorite!”
//     — Farzana N., Bangladesh

//     “The YouTube tutorials combined with vocabulary lessons are brilliant. I’ve tried other language apps, but none offered such a complete experience. It feels like I have a personal tutor in my pocket.”
//     — Leo D., Ital
export default AboutUs;