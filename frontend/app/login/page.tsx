"use client";
import api from "../../services/api"
import {useRouter} from "next/navigation"
import {useState} from "react";
export default function LoginPage(){
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const router=useRouter();
    const handleLogin=async()=>{
        try{
            const response=await api.post("/auth/login",{
                email,password,
            });
            localStorage.setItem(
                "token",
                response.data.access_token
            );
            alert("Login Successfull");
            router.push("/dashboard");
        } catch(error:any){
            console.error("Login Error:", error);
            alert(
                error.response?.data?.detail||"Login Failed"
            );
        }
    };
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-2">AI Knowledge Assistant</h1>
                <p className="text-center text-gray-500 mb-6">Login to continue</p>
                <input type="email" placeholder="Email" className="w-full border p-3 rounded-lg mb-4" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <input type="password" placeholder="Password" className="w-full border p-3 rounded-lg mb-4" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <button onClick={handleLogin}className="w-full bg-black text-white p-3 rounded-lg">Login</button>
                <p className="text-center mt-4">Don't have an Account?
                <span className="text-blue-500 cursor-pointer ml-1" onClick={()=>router.push("/register")}>Regsiter</span>
                </p>
            </div> 
        </div>
    );
}