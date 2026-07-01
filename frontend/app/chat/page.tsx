"use client";
import {useParams} from "next/navigation";
import {useState} from "react";
import axios from "axios";

export default function ChatPage(){
    const params=useParams();
    const documentId=params?.id;
    const [question,setQuestion]=useState("");
    const [answer,setAnswer]=useState("");
    const[loading,setLoading]=useState(false);
    const askQuestion=async () => {
        if(!question.trim())return;
        try{
            setLoading(true);
            const response=await axios.post(
                "http://127.0.0.1:8000/chat/",{
                    document_id:Number(documentId),
                    question:question,
                }
            );
            setAnswer(response.data.answer);
        } catch(error){
            console.log(error);
            alert("Failed to get answer..");
        } finally{
            setLoading(false);
        }
    };
    return(
        <div className="min-h-screen bg-gray-100 p-10">
            <div className="max-w-4xl mx-auto bg-white rouded-2xl shadow-lg p-8">
                <h1 className="text-3xl font-bold mb-2">AI Document Chat</h1>
                <p className="text-gray-500 mb-6">Document ID:{documentId}</p>
                <textarea value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask any thing about the document.." className="w-full border rounded-lg p-4 h-32"/>
                    <button
                    onClick={askQuestion}
                    disabled={loading}
                    className="mt-4 bg-black text-white px-6 py-3 rounded-lg">{loading?"Thinking...":"Ask Question"}</button>
                    {answer && (
                        <div className="mt-8 bg-gray-100 p-6 rounded-lg">
                            <h2 className="font-bold mb-2">AI Answer</h2>
                            <p>{answer}</p>
                        </div>
                    )}

            </div>
        </div>
    );

}