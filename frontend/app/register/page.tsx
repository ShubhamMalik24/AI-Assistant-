"use client";
import api from"../../services/api";
import {useRouter} from "next/navigation";
import {useState} from "react";

export default function RegisterPage(){
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const router=useRouter();
    const handleRegister=async () =>{
        try{
            await api.post("/auth/register",{
                name,
                email,
                password,
            });
            alert("Registeration Successfull");
            router.push("/login");
        } catch(error:any){
            console.log("Register Error:",error);
            alert(
                error.response?.data?.detail || "Registeration failed"
            );
        }
    };
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-xlshadow-lg w-full max-w-md">
                <h1 className="text-3xl font-bold text-center mb-2">AI Knowledge Assistant</h1>
                <p className="text-center text-gray-500 mb-6">Create your account</p>
                <input
                type="text"
                placeholder="Name"
                className="w-full border p-3 rounded-lg mb-4"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                />
                <input
                type="email"
                placeholder="Email"
                className="w-full border p-3 rounded-lg mb-4"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                />
                <input
                type="password"
                placeholder="Password"
                className="w-full border p-3 rounded-lg mb-4"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                />
                <button onClick={handleRegister}
                className="w-full bg-black text-white p-3 rounded-lg">
                    Register
                </button>
                <p className="text-center mt-4">Already have an Account?
                <span className="text-blue-500 cursor-pointer ml-1" onClick={()=>router.push("/login")}>Login</span>
                </p>

            </div>
        </div>
    );

}
