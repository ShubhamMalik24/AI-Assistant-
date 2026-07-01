"use client";
import {useEffect,useState} from "react";
import api from "../../services/api";
export default function AdminPage(){
    const [tasks,setTasks]=useState<any[]>([]);
    const [stats,setStats]=useState({
        total_users:0,
        total_tasks:0,
        pending_tasks:0,
        completed_tasks:0
    })
    const [showModal,setshowModal]=useState(false);
    const [title,setTitle]=useState("");
    const [description,setDescription]=useState("");
    const [assignedTo,setAssignedTo]=useState("");
    const [recentSubmissions,setRecentSubmissions]=useState<any[]>([]);
    // const [user,setUsers]=useState<any[]>([]);
    useEffect(()=>{
        fetchTasks();
        fetchDashboard();
        fetchRecentSubmissions();
        
    },[]);



    const fetchDashboard=async ()=>{
        try{
            const token=localStorage.getItem("token");
            const res=await api.get("/dashboard/admin",{
                headers:{
                    Authorization:`Bearer ${token}`,
                },
            })
            setStats(res.data);

        } catch(error){
            console.log(error);
        }
    };

    const fetchRecentSubmissions = async ()=>{
        try{
            const token=localStorage.getItem("token");
            const res=await api.get("/dashboard/recent-submissions",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            setRecentSubmissions(res.data);
        } catch(error){
            console.log(error);
        }
    };
    const fetchTasks= async () =>{
        try{
            const token=localStorage.getItem("token");
            const res=await api.post(
                "/tasks/all",
            {},
        {
            headers:{Authorization:`Bearer ${token}`,},

        });
    setTasks(res.data);
        } catch(error){
            console.log(error);
        }
    };
    return(
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>
            <div className="grid md:grid-cols-4 gap-5 mb-8">
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-gray-600">Total Users</h2>
                    <p className="text-3xl font-bold">{stats.total_users}</p>
                </div>
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-gray-600">Total Tasks</h2>
                    <p className="text-3xl font-bold">{stats.total_tasks}</p>
                </div>
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-gray-600">Pending Tasks</h2>
                    <p className="text-3xl font-bold">{stats.pending_tasks}</p>
                </div>
                <div className="bg-white shadow rounded-xl p-6">
                    <h2 className="text-gray-600">Completed Tasks</h2>
                    <p className="text-3xl font-bold">{stats.completed_tasks}</p>
                </div>
            </div>

            <div className="bg-white shadow rounded-xl p-6 mb-8">
                <h2 className="text-2xl font-bold mb-6">Recent Submissions</h2>
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left p-3">User</th>
                            <th className="text-left p-3">Task</th>
                            <th className="text-left p-3">AI Score</th>
                            <th className="text-left p-3">Status</th>

                        </tr>
                    </thead>
                    <tbody>
                        {recentSubmissions.map((submission)=>(
                            <tr key={submission.submission_id} className="border-b">
                                <td className="p-3">{submission.user}</td>
                                <td className="p-3">{submission.task}</td>
                                <td className="p-3">{submission.score}</td>
                                <td className="p-3"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">{submission.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="bg-white shadow rounded-xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Assigned Tasks</h2>
                    <button  onClick={()=>setshowModal(true)}className="bg-black text-white px-5 py-2 rounded-lg">+ Assign Task</button>
                </div>
                <div className="space-y-4">
                    {tasks.map((task)=>(
                        <div key={task.id} className="border rounded-lg p-4 flex justify-between items-center">
                            <div>
                                <h3 className="font-bold">{task.title}</h3>
                                <p className="text-gray-500">{task.description}</p>
                            </div>
                            <span className="bg-gray-200 px-3 py-1 rounded">User ID:{task.assigned_to}</span>
                        </div>
                    ))}
                </div>
            </div>
            {
                showModal && (
                    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                        <div className="bg-white rounded-xl p-8 w[500px]">
                            <h2 className="text-2xl font-bold mb-6">Assign New Task</h2>
                            <input
                            className="border w-full p-3 rounded mb-4"
                            placeholder="Task Title"
                            value={title}
                            onChange={(e)=>setTitle(e.target.value)}
                            />
                            <textarea
                            className="border w-full p-3 runded mb-4"
                            placeholder="Description"
                            rows={4}
                            value={description}
                            onChange={(e)=>setDescription(e.target.value)}
                            />
                            <input
                            className="border w-full p-3 rounded mb-6"
                            placeholder="Assign User ID"
                            value={assignedTo}
                            onChange={(e)=>setAssignedTo(e.target.value)}
                            />
                            <div className="flex justify-end gap-3">
                                <button onClick={()=>setshowModal(false)} className="border px-5 py-2 rounded">Cancel</button>
                                <button className="bg-black text-white px-5 py-2 rounded">Assign</button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div>
    );
}