"use client";
import {useState,useEffect} from "react";
import {useParams} from "next/navigation"
import api from "../../../services/api"

export default function ReportPage(){
    const params=useParams();
    const [report,setReport]=useState<any>(null);
    useEffect(()=>{
        fetchReport();
    },[]);
    const fetchReport=async () =>{
        try{
            const token=localStorage.getItem("token");
            const res=await api.get(`submissions/${params.submissionId}`,{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            });
            setReport(res.data);
        } catch (error){
            console.log(error);
        }
    };
    if (!report){
        return (
            <div className="min-h-screen flex justify-center item-center">Loading.....</div>
        );

    }
    return(
        <div className="min-h-screen bg-gray-100 p-10">
            <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-4xl font-bold mb-8">AI Evaluation Report </h1>
                <div className="bg-green-100 rounded-lg p-6 mb-8">
                    <h2 className="text-xl font-semibold">AI Score</h2>
                    <p className="text-5xl font-bold mt-2">{report.ai_score}/100</p>
                </div>
                <div className="mb-8">
                    <h2 className="text-2xl font-bold mb-3">Strengths</h2>
                    <p className="whitespace-pre-line">{report.strengths}</p>
                </div>
                <div className=" mb-8">
                    <h2 className="text-2xl font-bold mb-3">Weaknesses</h2>
                    <p className="whitespace-pre-line">{report.weaknesses}</p>
                </div>
                <div className=" mb-8">
                    <h2 className="text-2xl font-bold mb-3">Feedback</h2>
                    <p className="whitespace-pre-line">{report.feedback}</p>
                </div>

            </div>
        </div>
    );
}