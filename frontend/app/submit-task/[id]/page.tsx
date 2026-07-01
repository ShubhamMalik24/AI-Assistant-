"use client";
import {useState} from "react";
import {useParams,useRouter} from "next/navigation";
import api from "../../../services/api";

export default function SubmitTaskPage(){
    const params=useParams();
    const router=useRouter();
    const[file,setFile]=useState<File |null>(null)
    const uploadPDF=async () =>{
        if(!file){
            alert("Please select a PDF first.");
            return;
        }
        const formData=new FormData();
        formData.append("file",file);
        const token=localStorage.getItem("token");
        try{
            const res=await api.post(`/submissions/upload/${params.id}`,
                formData,{
                    headers:{
                        Authorization:`Bearer ${token}`,
                        "Content-Type":"multipart/form-data",
                    },
                }
            );
            // alert("PDF Uploaded Successfull");
            router.push(`/report/${res.data.submission_id}`);
            console.log(res.data);
        } catch(error){
            console.log(error);
            alert("Upload Failed");
        }

    };
    return (
        <div className="min-h-screen bg-gray-100 p-10">
            <h1 className="text-4xl font-bold mb-6">Submit Task</h1>
            <p className="mb-8">Task ID: {params.id}</p>
            <input
            type="file"
            accept=".pdf"
            onChange={(e)=>{
                if(e.target.files){
                    setFile(e.target.files[0]);
                }
            }}
            className="border p-3 rounded w-full mb-6"
            />
            <button onClick={uploadPDF} className="bg-black text-white px-6 py-3 rounded-lg">Upload PDF</button>
        </div>
    );
}
