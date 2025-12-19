import { createContext, useEffect, useState } from "react";

export const AuthContext=createContext();

const AuthProvider=({children})=>{
    const [user,setUser]=useState(null);
    useEffect(()=>{
        const currentuser=localStorage.getItem("user");
        if(currentuser)
            setUser(JSON.parse(currentuser));
    },[]);
    const login=(user,token)=>{
        localStorage.setItem("user",JSON.stringify(user));
        localStorage.setItem("token",token);
        setUser(user);
    }
    const updateUser=(user)=>{
        localStorage.setItem("user",JSON.stringify(user));
        setUser(user);
    }
    const logout=()=>{
        localStorage.clear();
        setUser(null);
    }
    return(
        <AuthContext.Provider value={{login,logout,user,updateUser}}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthProvider;