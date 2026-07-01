"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import api from "../../services/api";


export default function MyTasksPage(){
    const[tasks,setTasks]=useState<any[]>([]);
    useEffect(()=>{
        fetchTasks();
    },[]);
    const fetchTasks=async () =>{
        try{
            const token=localStorage.getItem("token");
            const res=await api.get("/tasks/my-tasks",{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });
            setTasks(res.data);
        } catch (error){
            console.log(error);
        }
    };
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-4xl font-bold mb-8">My Tasks</h1>
            <div className="space-y-5">
                {tasks.map((task)=>(
                    <div key={task.id} className="bg-white rounded-xl shadow-lg p-6">
                        <h2 className="text-2xl font-bold">{task.title}</h2>
                        <p className="text-gray-600 mt-2">{task.description}</p>
                        <div className="mt-4">
                            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                                Pending
                            </span>
                        </div>
                        <Link href={`/task/${task.id}`}>
                        <button className="mt-6 bg-black text-white px-5 py-2 rounded-lg">Uplaod Solution</button>
                        </Link>        
            </div>
                ))}
            </div>
        </div>
    );
}

