import { Outlet, useLocation } from "react-router-dom";
import Footer from "../components/footer/footer";
import Header from "../components/header/header";
import RootAfter from "../components/root banner after/rootafter";
import RootBanner from "../components/root banner/rootbanner";
import Secure from "../secured/secure";

const LearnMore = () => {
    return (
        <>
            <RootBanner></RootBanner>
             <RootAfter></RootAfter> 
        </>
    );
};

export default LearnMore;