"use client";
import api from "../../services/api"
import {useState} from "react";
export default function UploadPage(){
    const[file,setFile]=useState<File | null>(null);
    const[uploadResult,setUploadResult]=useState<any>(null);
    const[loading,setLoading]=useState(false);
    const handleUpload=async()=>{
        if(!file){
            alert("Select PDF First");
            return;
        }
        try{
            setLoading(true);
            const token=localStorage.getItem("token");
            const formData=new FormData();
            formData.append("file",file);
            console.log("TOKEN=",localStorage.getItem("token"));
            const response=await api.post("/documents/upload",formData,{headers:{Authorization:`Bearer ${token}`}});
            setUploadResult(response.data);
        } catch (error: any) {
    console.log("FULL ERROR:", error);

    if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response Data:", error.response.data);
        console.log("Headers:", error.response.headers);

        alert(
            `Status: ${error.response.status}\n` +
            JSON.stringify(error.response.data, null, 2)
        );
    } else if (error.request) {
        console.log("No response received:", error.request);
        alert("No response received from backend");
    } else {
        console.log("Error Message:", error.message);
        alert(error.message);
    }
} 
    };
    return(
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Upload PDF</h1>
            <input type="file" accept=".pdf" onChange={(e)=>{if(e.target.files){setFile(e.target.files[0]);}}}/>
            <button onClick={handleUpload} className="bg-black text-white px-6 py-3 rounded-lg ml-4">{loading ? "Uploading..." : "Upload"}</button>
            {
            uploadResult && (
            <div className="mt-8 bg-white shadow p-6 rounded-xl">
                <h2 className="text-xl font-bold mb-4">Upload Result</h2>
                <p><strong>File:</strong>{" "}{uploadResult.filename}</p>
                <p><strong>Characters:</strong>{" "}{uploadResult.characters}</p>
                <p className="mt-4"><strong>Summary:</strong></p>
                <p>{uploadResult.summary}</p>
            </div>

            )
            }

        </div>
    );

}