"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import axios from "axios"
import Sidebar from "@/components/Sidebar"
import Navbar from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { MessageSquare, Plus, Sparkles, Clock, Zap, Users, Activity } from "lucide-react"

export default function UserDashboard() {
    const router = useRouter()
    const [user, setUser] = useState(null)
    const [chats, setChats] = useState([])
    const [loading, setLoading] = useState(true)
    const [sidebarOpen, setSidebarOpen] = useState(false)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, chatsRes] = await Promise.all([
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/me`, { withCredentials: true }),
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/list`, { withCredentials: true })
                ])
                setUser(userRes.data.user)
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

    const recentChats = chats.slice(0, 3)
    const todayChats = chats.filter(chat => {
        if (!chat.updatedAt) return false
        const chatDate = new Date(chat.updatedAt).toDateString()
        return chatDate === new Date().toDateString()
    })

    if (loading) {
        return <LoadingSkeleton />
    }

    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <Navbar
                user={user}
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                isSidebarOpen={sidebarOpen}
            />

            <div className="flex">
                {/* Sidebar */}
                <Sidebar
                    chats={chats}
                    onNewChat={handleNewChat}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Main Content */}
                <div className="flex-1 container mx-auto px-4 py-8">
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-black mb-2">
                            Welcome back, {user?.name || "User"}!
                        </h1>
                        <p className="text-lg text-gray-600">
                            Ready to continue your conversations?
                        </p>
                    </div>

                    <div className="grid gap-6 lg:grid-cols-3">
                        {/* Main Chat Card */}
                        <div className="lg:col-span-2">
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader className="text-center pb-4">
                                    <div className="w-20 h-20 bg-black rounded-2xl flex items-center justify-center mx-auto mb-4">
                                        <MessageSquare className="h-10 w-10 text-white" />
                                    </div>
                                    <CardTitle className="text-2xl text-black">Start a New Conversation</CardTitle>
                                    <CardDescription className="text-base text-gray-600">
                                        Begin chatting with our AI assistant
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid gap-4 sm:grid-cols-3">
                                        <FeatureCard
                                            icon={<Zap className="h-5 w-5" />}
                                            title="Fast Responses"
                                            description="Get instant AI-powered answers"
                                        />
                                        <FeatureCard
                                            icon={<Sparkles className="h-5 w-5" />}
                                            title="Smart AI"
                                            description="Advanced reasoning capabilities"
                                        />
                                        <FeatureCard
                                            icon={<Clock className="h-5 w-5" />}
                                            title="24/7 Available"
                                            description="Always ready to help"
                                        />
                                    </div>
                                    <Button
                                        onClick={handleNewChat}
                                        className="w-full h-12 text-lg bg-black hover:bg-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-200"
                                        size="lg"
                                    >
                                        <Plus className="h-5 w-5 mr-2" />
                                        Start New Chat
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Stats Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Stats */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-black">
                                        <Activity className="h-5 w-5" />
                                        Quick Stats
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <StatItem
                                        icon={<MessageSquare className="h-4 w-4" />}
                                        label="Total Chats"
                                        value={chats.length}
                                    />
                                    <StatItem
                                        icon={<Users className="h-4 w-4" />}
                                        label="Active Today"
                                        value={todayChats.length}
                                    />
                                    <StatItem
                                        icon={<Clock className="h-4 w-4" />}
                                        label="Recent"
                                        value={recentChats.length}
                                    />
                                </CardContent>
                            </Card>

                            {/* Recent Chats */}
                            <Card className="border border-gray-200 bg-white shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-black">
                                        <MessageSquare className="h-5 w-5" />
                                        Recent Chats
                                    </CardTitle>
                                    <CardDescription className="text-gray-600">
                                        Your latest conversations
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3">
                                        {recentChats.map((chat, index) => (
                                            <RecentChatItem key={chat._id || index} chat={chat} />
                                        ))}
                                        {recentChats.length === 0 && (
                                            <div className="text-center py-4 text-gray-500">
                                                <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                                <p className="text-sm">No recent chats</p>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function FeatureCard({ icon, title, description }) {
    return (
        <Card className="text-center p-4 border border-gray-200 bg-white">
            <CardContent className="p-0">
                <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mx-auto mb-3 text-white">
                    {icon}
                </div>
                <h3 className="font-semibold mb-1 text-sm text-black">{title}</h3>
                <p className="text-xs text-gray-600">{description}</p>
            </CardContent>
        </Card>
    )
}

function StatItem({ icon, label, value }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-white">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-black">
                    {icon}
                </div>
                <span className="text-sm font-medium text-black">{label}</span>
            </div>
            <Badge variant="secondary" className="text-lg font-bold px-3 py-1 bg-gray-100 text-black">
                {value}
            </Badge>
        </div>
    )
}

function RecentChatItem({ chat }) {
    const formatDate = (dateString) => {
        if (!dateString) return 'Recently'
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        })
    }

    const truncateTitle = (title, maxLength = 20) => {
        if (!title || title === 'New Chat') return 'New Conversation'
        if (title.length <= maxLength) return title
        return title.substring(0, maxLength) + '...'
    }

    return (
        <div className="flex items-center gap-3 p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors cursor-pointer">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
                <MessageSquare className="h-3 w-3" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="font-medium text-sm text-black truncate">
                    {truncateTitle(chat.title)}
                </p>
                <p className="text-xs text-gray-600">
                    {formatDate(chat.updatedAt)}
                </p>
            </div>
        </div>
    )
}

function LoadingSkeleton() {
    return (
        <div className="min-h-screen bg-white">
            <div className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <Skeleton className="h-10 w-64 mb-2 bg-gray-200" />
                    <Skeleton className="h-6 w-96 bg-gray-200" />
                </div>
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <Card className="border border-gray-200">
                            <CardHeader className="text-center pb-4">
                                <Skeleton className="w-20 h-20 rounded-2xl mx-auto mb-4 bg-gray-200" />
                                <Skeleton className="h-8 w-64 mx-auto mb-2 bg-gray-200" />
                                <Skeleton className="h-5 w-48 mx-auto bg-gray-200" />
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="grid gap-4 sm:grid-cols-3">
                                    {[1, 2, 3].map(i => (
                                        <Skeleton key={i} className="h-32 rounded-lg bg-gray-200" />
                                    ))}
                                </div>
                                <Skeleton className="h-12 w-full rounded-lg bg-gray-200" />
                            </CardContent>
                        </Card>
                    </div>
                    <div className="space-y-6">
                        <Card className="border border-gray-200">
                            <CardHeader>
                                <Skeleton className="h-6 w-32 mb-2 bg-gray-200" />
                                <Skeleton className="h-4 w-24 bg-gray-200" />
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {[1, 2, 3].map(i => (
                                        <Skeleton key={i} className="h-16 rounded-lg bg-gray-200" />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border border-gray-200">
                            <CardHeader>
                                <Skeleton className="h-6 w-32 bg-gray-200" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {[1, 2].map(i => (
                                    <Skeleton key={i} className="h-12 rounded-lg bg-gray-200" />
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}