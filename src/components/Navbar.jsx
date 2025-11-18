// components/Navbar.jsx
"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Menu, Trash2, LogOut, User, ChevronDown, MessageSquare, Settings } from "lucide-react"

export default function Navbar({ user, chatId, onToggleSidebar, isSidebarOpen }) {
    const router = useRouter()
    const pathname = usePathname()
    const [isLoggingOut, setIsLoggingOut] = useState(false)

    const handleLogout = async () => {
        setIsLoggingOut(true)
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/logout`,
                {},
                { withCredentials: true }
            )
            router.push("/login")
        } catch (error) {
            console.error("Logout failed:", error)
            setIsLoggingOut(false)
        }
    }

    const handleDeleteChat = async () => {
        if (!chatId) return
        if (!confirm("Are you sure you want to delete this chat? This action cannot be undone.")) return

        try {
            await axios.delete(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/${chatId}`, {
                withCredentials: true,
            })
            router.push("/dashboard/user")
        } catch (error) {
            alert("Failed to delete chat")
        }
    }

    const isChatPage = pathname.includes('/chat/')
    const isDashboard = pathname.includes('/dashboard')

    return (
        <nav className="border-b border-gray-200 bg-white/95 backdrop-blur-sm sticky top-0 z-40">
            <div className="px-4 md:px-6 py-3">
                <div className="flex items-center justify-between">
                    {/* Left section */}
                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={onToggleSidebar}
                            className="md:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>

                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                <MessageSquare className="h-4 w-4 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-black">ChatASD</h1>
                                {user && (
                                    <p className="text-xs text-gray-600 hidden sm:block">
                                        {user.role === 'admin' ? 'Admin Dashboard' : 'Welcome back'}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center gap-2">
                        {isChatPage && chatId && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleDeleteChat}
                                className="hidden sm:flex items-center gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                            >
                                <Trash2 className="h-4 w-4" />
                                <span className="hidden lg:inline">Delete Chat</span>
                            </Button>
                        )}

                        {isDashboard && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={onToggleSidebar}
                                className="hidden md:flex items-center gap-2"
                            >
                                <Menu className="h-4 w-4" />
                                <span className="hidden lg:inline">
                                    {isSidebarOpen ? 'Hide' : 'Show'} Sidebar
                                </span>
                            </Button>
                        )}

                        {/* User Menu */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 data-[state=open]:bg-gray-100"
                                    disabled={isLoggingOut}
                                >
                                    {isLoggingOut ? (
                                        <div className="w-6 h-6 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                                <span className="text-white text-sm font-medium">
                                                    {user?.fullname?.charAt(0)?.toUpperCase() || 'U'}
                                                </span>
                                            </div>
                                            <div className="hidden sm:block text-left">
                                                <div className="text-sm font-medium text-black">
                                                    {user?.fullname || 'User'}
                                                </div>
                                                <div className="text-xs text-gray-600">
                                                    {user?.role || 'User'}
                                                </div>
                                            </div>
                                            <ChevronDown className="h-4 w-4 text-gray-600" />
                                        </>
                                    )}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56 bg-white border border-gray-200">
                                <div className="px-2 py-1.5 border-b border-gray-200">
                                    <div className="text-sm font-medium text-black">{user?.fullname || 'User'}</div>
                                    <div className="text-xs text-gray-600 truncate">{user?.email}</div>
                                    <Badge
                                        variant="secondary"
                                        className="mt-1 text-xs"
                                    >
                                        {user?.role || 'User'}
                                    </Badge>
                                </div>

                                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer hover:bg-gray-100">
                                    <User className="h-4 w-4" />
                                    <span>Profile</span>
                                </DropdownMenuItem>

                                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer hover:bg-gray-100">
                                    <Settings className="h-4 w-4" />
                                    <span>Settings</span>
                                </DropdownMenuItem>

                                {isChatPage && chatId && (
                                    <>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            className="flex items-center gap-2 cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700 sm:hidden"
                                            onClick={handleDeleteChat}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                            <span>Delete Chat</span>
                                        </DropdownMenuItem>
                                    </>
                                )}

                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                    className="flex items-center gap-2 cursor-pointer hover:bg-gray-100"
                                    onClick={handleLogout}
                                >
                                    <LogOut className="h-4 w-4" />
                                    <span>Logout</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            </div>
        </nav>
    )
}