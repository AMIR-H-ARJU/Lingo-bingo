import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signInWithRedirect, signOut, } from "firebase/auth";
import { app } from "../firebase.config";
import Loading from "../loading/loading";
export const authContext = createContext()
const auth = getAuth(app)
const AuthProvider = ({ children }) => {
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [toggle, setToggle] = useState(false)
    const provider = new GoogleAuthProvider();
    const google = () => {
        
          
            return signInWithPopup(auth, provider)
       
    };

    const signin = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }
    const registerr = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    const logout = () => {
        setLoading(true)
        return signOut(auth)

    };
    const passReset = (email) => {
        setLoading(true)
        return sendPasswordResetEmail(auth, email)
    }
    const authCred = {
        toggle,
        google,
        setUser,
        registerr,
        setToggle,
        signin,
        user,
        logout,
        passReset,
        setLoading,
        loading,
        auth
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return () => {
            unsubscribe()
        }
    }, [])
    return (
        <div>
            <authContext.Provider value={authCred}> {children}</authContext.Provider>
        </div>
    );
};

export default AuthProvider;