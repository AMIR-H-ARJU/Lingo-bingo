import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DynamicTitle =()=>{
    const location=useLocation()
    useEffect(()=>{
        const titles={
            '/home':'Lingo Bingo | Home',
            '/aboutus':'Lingo Bingo | About us',
            '/tutorials':'Lingo Bingo | Tutorials',
            '/learnmore':'Lingo Bingo | Lets Learn',
            '/auth/register':'Lingo Bingo | Register',
            '/auth/signin':'Lingo Bingo | Signin',
            '/auth/profile':"Lingo Bingo | Profile"
        }
        document.title=titles[location.pathname]||'Lingo Bingo'
    },[location.pathname])
}

export default DynamicTitle;