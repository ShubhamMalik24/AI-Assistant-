"use client";
import {useEffect,useState} from "react";
import {useParams} from "next/navigation";
import Link from "next/link";
import api from "../../../services/api";

export default function TaskDetailsPage(){
    const params=useParams();
    const [task,setTask]=useState<any>(null);
    useEffect(()=>{fetchTask();},[]);
    const fetchTask=async () => {
        try{
            const token=localStorage.getItem("token");
            const res=await api.get(`/tasks/${params.id}`,{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });
            setTask(res.data);
        } catch(error){
            console.log(error);
        }
    };
    if(!task){
        return(
            <div className="min-h-screen flex items-center justify-center">Loading....</div>
        );
    }
    return(
        <div className="min-h-screen bg-gray-100 p-10">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold mb-6"> Task Details</h1>
                <h2 className="text-2xl font-semibold">{task.title}</h2>
                <p className="mt-4 text-gray-700">{task.description}</p>
                <div className="mt-6 space-y-2">
                    <p><strong>Status:</strong>{task.status}</p>
                    <p><strong>Deadline:</strong>{task.deadline}</p>
                </div>
                <Link href={`/submit-task/${task.id}`}>
                <button className="mt-8 bg-black text-white px-6 py-3 rounded-lg">Submit Work</button>
                </Link>
            </div>
        </div>
    );
}