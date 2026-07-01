"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Sidebar() {
    const router = useRouter();

    const handleLogout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div className="w-64 h-screen bg-black text-white p-5 flex flex-col justify-between">
            <div>
                <h1 className="text-2xl font-bold mb-10">
                    AI Assistant
                </h1>

                <div className="flex flex-col gap-2">
                    <Link href="/dashboard">
                        <div className="cursor-pointer hover:text-gray-300">
                            Dashboard
                        </div>
                    </Link>

                    <Link href="/upload">
                        <div className="cursor-pointer hover:text-gray-300">
                            Upload PDF
                        </div>
                    </Link>

                    <Link href="/documents">
                        <div className="cursor-pointer hover:text-gray-300">
                            Documents
                        </div>
                    </Link>

                    <Link href="/chat">
                        <div className="cursor-pointer hover:text-gray-300">
                            Chat
                        </div>
                    </Link>
                </div>
            </div>
            <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded"
            >
                Logout
            </button>
        </div>
    );
}

// The new One is here 

