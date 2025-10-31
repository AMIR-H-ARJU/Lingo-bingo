import { Link, useNavigate, useRouteError } from "react-router-dom";
import { IoMdHome } from "react-icons/io";

const ErrorElement = () => {
    const navigate = useNavigate()
    const error = useRouteError()
    return (
        <div className=" flex flex-col text-center gap-2 items-center py-75">
            <div className="  flex flex-col gap-2 ">
                <h2 className="text-5xl lg:text-7xl font-bold text-amber-500">Oooops!!!</h2>
                <h2>{error ? <h2 className=" font-bold text-2xl lg:text-5xl text-slate-500">{error.statusText}</h2> : ''}</h2>
            </div>
            <div className="">
                <h2 className="text-xl lg:text-3xl  text-slate-500 font-bold">Want to back home? </h2>
                <div className="flex gap-4 justify-center mt-2"><Link to='/home' className=" text-2xl lg:text-4xl text-amber-600 bg-white p-2 font-bold rounded shadow "><IoMdHome /></Link></div>
            </div>
        </div>
    );
};

export default ErrorElement;