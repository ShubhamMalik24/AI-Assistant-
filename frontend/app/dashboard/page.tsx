import Sidebar from "../../components/Sidebar";
export default function Dashboard(){
    return(
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-8 bg-gray-100 min-h-screen">
                <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
                <div className="grid grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold">Upload Pdf</h2>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold">Documents</h2>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow">
                        <h2 className="text-xl font-semibold">Chat</h2>

                    </div>
                </div>

            </div>
        </div>
    );
}