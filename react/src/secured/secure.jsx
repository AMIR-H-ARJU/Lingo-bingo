import { useContext, useEffect, useState } from "react";
import { Await, useLocation, useNavigate } from "react-router-dom";
import { authContext } from "../layouts/auth";
import Loading from "../loading/loading";

const Private =  ({ children }) => {
    const { user, loading } = useContext(authContext);
    const navigate = useNavigate();
    const location = useLocation();
    if (loading === true) {
        return <Loading></Loading>
    }
    if (user && user?.email) {
        return children
    }
    return  navigate('/auth/signin')
};

export default Private;
