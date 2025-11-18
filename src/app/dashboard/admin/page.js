"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Navbar from "@/components/Navbar"
import Sidebar from "@/components/Sidebar"

export default function AdminDashboard() {
    const router = useRouter()
    const [analytics, setAnalytics] = useState(null)
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [chats, setChats] = useState([])
    const [sidebarOpen, setSidebarOpen] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const userRes = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/me`, {
                    withCredentials: true,
                })

                if (userRes.data.user.role !== "admin") {
                    router.push("/dashboard/user")
                    return
                }

                setUser(userRes.data.user)

                const [analyticsRes, usersRes, chatsRes] = await Promise.all([
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/analytics`, { withCredentials: true }),
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/admin/users`, { withCredentials: true }),
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/list`, { withCredentials: true })
                ])

                setAnalytics(analyticsRes.data)
                setUsers(usersRes.data)
                setChats(chatsRes.data)
            } catch (error) {
                router.push("/login")
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [router])

    const handleNewChat = async () => {
        try {
            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/create`,
                {},
                { withCredentials: true }
            )
            router.push(`/chat/${res.data.chatId}`)
        } catch (error) {
            console.error("Failed to create chat:", error)
        }
    }

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen)
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="text-center space-y-4">
                    <div className="w-12 h-12 border-3 border-primary/30 border-t-primary rounded-full animate-spin mx-auto"></div>
                    <div className="space-y-2">
                        <p className="text-foreground font-medium">Loading admin dashboard</p>
                        <p className="text-sm text-muted-foreground">Please wait...</p>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            <Sidebar
                chats={chats}
                onNewChat={handleNewChat}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Navbar
                    user={user}
                    onToggleSidebar={toggleSidebar}
                    isSidebarOpen={sidebarOpen}
                />

                <main className="flex-1 overflow-auto p-6">
                    <div className="max-w-6xl mx-auto space-y-8">
                        {/* Header */}
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
                            <p className="text-muted-foreground">Manage users and monitor platform analytics</p>
                        </div>

                        {/* Analytics Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-card border rounded-xl p-6 shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Total Users</p>
                                        <p className="text-2xl font-bold text-foreground">{analytics?.totalUsers || 0}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card border rounded-xl p-6 shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Total Chats</p>
                                        <p className="text-2xl font-bold text-foreground">{analytics?.totalChats || 0}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-card border rounded-xl p-6 shadow-sm">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
                                        <p className="text-2xl font-bold text-foreground">{analytics?.totalMessages || 0}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Users Table */}
                        <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
                            <div className="p-6 border-b">
                                <h2 className="text-xl font-bold text-foreground">Users Management</h2>
                                <p className="text-sm text-muted-foreground mt-1">Manage all registered users</p>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-muted border-b">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">User</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Email</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Role</th>
                                            <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Joined</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {users.map((u) => (
                                            <tr key={u._id} className="hover:bg-muted/50 transition-colors">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                                            <span className="text-primary-foreground text-xs font-medium">
                                                                {u.fullname?.charAt(0)?.toUpperCase() || 'U'}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-medium text-foreground">{u.fullname}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-muted-foreground">{u.email}</td>
                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`px-3 py-1 rounded-full text-xs font-medium ${u.role === "admin"
                                                            ? "bg-blue-100 text-blue-700"
                                                            : "bg-gray-100 text-gray-700"
                                                            }`}
                                                    >
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-muted-foreground">
                                                    {new Date(u.createdAt).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}