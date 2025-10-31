import { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css"
const RootBanner = () => {
    // useEffect(() => {
    //     AOS.init({
    //         duration: 800, // animation duration (optional)
    //         delay: 500,
    //         // whether animation should happen only once
    //     });
    // }, []);
    return (
        <>
            <div className="px-2 max-w-5xls container mx-auto">
                <div className="bg-[url(/aurora2.jpg)] bg-no-repeat bg-cover">
                    <div className=" flex flex-col lg:flex-row gap-5 lg:gap-15 justify-center  lg:p-8 items-center bg-black/80 lg:py-22 rounded lg:w-4/4 py-5">
                        <div className=" w-full lg:w-2/4 flex justify-center items-center ">
                            <div className="px-2 py-10 lg:py-20 ">
                                <div className="py-2 lg:py-10">
                                    <div data-aos="zoom-out" className=" text-center lg:text-left"><h2 className="text-amber-400 font-bold py-5 text-3xl md:text-3xl lg:text-5xl  "><span className="border-2 border-amber-400  rounded-xl p-2">Start learning</span></h2></div>
                                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 items-center justify-center gap-5 mt-5">
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70  rounded-xl bg-slate-500/40"> <h2 title="English" className="text-center">English</h2> </div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Spanish" className="text-center">Español</h2></div>
                                        <div className="text-xl lg:text-right lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8  border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Arabian" className="text-center">الإسبانية</h2> </div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Japanese" className="text-center">日本語</h2></div>
                                        <div className="text-xl lg:text-2xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40 text-left"> <h2 title="Indonesian" className="text-center">Indonesia</h2></div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Bangali" className="text-center">বাংলা</h2></div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Korean" className="text-center">한국어</h2></div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 border-2 border-amber-200/70 my-auto rounded-xl bg-slate-500/40"> <h2 title="Norweigian" className="text-center">Norsk</h2></div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold border-2 border-amber-200/70 p-4 md:p-6 lg:p-8 my-auto bg-slate-500/40 rounded-xl"> <h2 title="Russian" className="text-center">русский</h2></div>
                                        <div className="text-xl lg:text-3xl text-amber-300 font-bold p-4 md:p-6 lg:p-8 my-auto border-2 border-amber-200/70 bg-slate-500/40 justify-center rounded-xl"> <h2 title="Turkish" className="text-center">Türkçe</h2> </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-3/4 lg:w-1/4 px-8">
                            <img className=" w-auto lg:w-4/4  rounded-xl animate-pulse" src="/ChatGPT Image Apr 24, 2025, 02_17_09 AM.png" alt="image is coming soon" /></div>
                    </div>
                </div>
                <div className=" bg-gradient-to-r from-amber-100 to-slate-100 py-10 text-center lg:text-left lg:py-40">
                    <div className="flex flex-col lg:flex-row lg:gap-20  items-center justify-evenly">
                        <div className="py-5">
                            <h2 className="mx-2 lg:px-5 mb-2 lg:mb-5"><span className="  text-2xl lg:text-5xl font-bold p-2 text-amber-500 border-2 border-amber-400 rounded-xl">Introduction</span></h2>
                            <div className="mt-7 lg:p-2 text-lg lg:text-3xl text-center lg:text-left font-bold  px-5"><h2 className="text-slate-500 lg:font-bold
                             lg:p-3 ">Lets Start Learning With Lingo Bingo, and get spectacular results</h2>
                            </div>
                            <div className="text-2xl text-center lg:text-left font-bold py- p-2">
                                <h2 className=" p-3 text-slate-400 font-poppins">This new online site is made for those, <br /> who wants to learn a language quickly by focusing <br /> on what really matters:  key vocabulary and fundamental grammar. <br />With its intuitive approach and outstanding design, innovative method helps you build a natural,<br /> lasting connection with the language—making learning enjoyable, quicker, most-effective, and proudly.</h2>
                            </div>
                        </div>
                        <div className="px-5 w-2/4 lg:w-1/4 text-center mx-auto">
                            <img data-aos="fade-out" src="/logo bingo.ico" className="w-full h-auto lg:w-3/4 rounded" alt="coming soon" />
                        </div>
                    </div>
                </div>
            </div >
        </>
    );
};

export default RootBanner;