"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState<any>(null);

  useEffect(() => {
    fetchDocuments();
  }, []);

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://127.0.0.1:8000/documents/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDocuments(Array.isArray(res.data) ? res.data : []);
    } catch (error) {
      console.log(error);
    } finally{

    setLoading(false);}
  };

  const handleDelete=async (documentId:number)=>{
    const confirmed =window.confirm(
      "Are you sure wnat to delete this document?"
    );
    if(!confirmed)return;
    try{
      const token=localStorage.getItem("token");
      await axios.delete(
        `http://127.0.0.1:8000/documents/${documentId}`,
        {
          headers:{
            Authorization:`Bearer ${token}`,
          },
        }
      );
      setDocuments((prev)=>
        prev.filter((doc)=>doc.id!== documentId)
      );

      if(selectedDoc?.id==documentId){
        setSelectedDoc(null);
      }
      alert("Document deleted successfully.");

    } catch(error){
      console.error(error);
      alert("Failed to delete document.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-8">
        My Documents
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h2 className="text-xl font-bold mb-4">
                {doc.filename}
              </h2>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedDoc(doc)}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Details
                </button>

                <button className="bg-black text-white px-4 py-2 rounded">
                  Chat with Document
                </button>

                <button onClick={()=>handleDelete(doc.id)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w[600px] rounded-xl p-6 relative">
            <button
              onClick={() => setSelectedDoc(null)}
              className="absolute top-4 right-4 text-2xl"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold mb-6">
              {selectedDoc.filename}
            </h2>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">
                Summary
              </h3>
              <p className="text-gray-700">
                {selectedDoc.summary}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">
                Topics
              </h3>
              <p className="text-gray-700">
                {selectedDoc.topics}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}