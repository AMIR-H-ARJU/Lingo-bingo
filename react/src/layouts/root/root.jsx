import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import Footer from "../../components/footer/footer";
import Header from "../../components/header/header";
import { useContext, } from "react";
import { authContext } from "../auth";
import Loading from "../../loading/loading";
import DynamicTitle from "../../dynamictitle/dynamic";
const Root = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const { loading, user } = useContext(authContext)
    return (
        <div className="">
            <DynamicTitle></DynamicTitle>
            <Header></Header>
            <main>
                <Outlet></Outlet>
                {
                    location.pathname === '/auth/signin' ? '' : <Footer></Footer>
                }
                {
                    location.pathname === "/" ? <Navigate to='/home'></Navigate> : ''
                }
            </main>
        </div>
    );
};
export default Root
