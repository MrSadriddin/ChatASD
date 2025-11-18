// components/Sidebar.jsx
"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageSquare, Plus, Home, ChevronLeft, Calendar, Clock } from "lucide-react"

export default function Sidebar({ chats, onNewChat, isOpen, onClose }) {
    const router = useRouter()
    const pathname = usePathname()
    const [isMobile, setIsMobile] = useState(false)

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 768
            setIsMobile(mobile)
            if (mobile && isOpen) {
                document.body.style.overflow = 'hidden'
            } else {
                document.body.style.overflow = 'unset'
            }
        }

        checkMobile()
        window.addEventListener('resize', checkMobile)
        return () => {
            window.removeEventListener('resize', checkMobile)
            document.body.style.overflow = 'unset'
        }
    }, [isOpen])

    const formatDate = (dateString) => {
        if (!dateString) return 'Recently'
        const date = new Date(dateString)
        const now = new Date()
        const diffTime = Math.abs(now - date)
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

        if (diffDays === 0) return 'Today'
        if (diffDays === 1) return 'Yesterday'
        if (diffDays < 7) return `${diffDays}d ago`
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }

    const truncateTitle = (title, maxLength = 28) => {
        if (!title || title === 'New Chat') return 'New Conversation'
        if (title.length <= maxLength) return title
        return title.substring(0, maxLength) + '...'
    }

    const handleLinkClick = () => {
        if (isMobile) onClose()
    }

    const handleNewChatClick = () => {
        onNewChat()
        if (isMobile) onClose()
    }

    // Mobile Sidebar Component
    if (isMobile) {
        return (
            <Sheet open={isOpen} onOpenChange={onClose}>
                <SheetContent side="left" className="w-80 sm:w-96 p-0 bg-white border-r border-gray-200">
                    <SheetHeader className="p-4 border-b border-gray-200">
                        <div className="flex items-center justify-between">
                            <SheetTitle className="flex items-center gap-2 text-black">
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                    <MessageSquare className="h-4 w-4 text-white" />
                                </div>
                                <span className="font-bold">ChatASD</span>
                            </SheetTitle>
                            <Badge variant="secondary" className="bg-gray-100 text-black">
                                {chats.length}
                            </Badge>
                        </div>
                    </SheetHeader>

                    <div className="p-4">
                        <Button
                            onClick={handleNewChatClick}
                            className="w-full bg-black hover:bg-gray-800 text-white shadow-sm"
                            size="lg"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            New Chat
                        </Button>
                    </div>

                    <ScrollArea className="flex-1 px-4">
                        {chats.length === 0 ? (
                            <Card className="border border-gray-200 bg-white">
                                <CardContent className="p-6 text-center">
                                    <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                    <p className="text-sm text-gray-600 mb-1">No conversations yet</p>
                                    <p className="text-xs text-gray-500">Start a new chat to begin</p>
                                </CardContent>
                            </Card>
                        ) : (
                            <div className="space-y-2 pb-4">
                                {chats.map((chat) => (
                                    <Link
                                        key={chat._id}
                                        href={`/chat/${chat._id}`}
                                        onClick={handleLinkClick}
                                    >
                                        <Card className={`
                                            transition-all duration-200 cursor-pointer border border-gray-200
                                            ${pathname === `/chat/${chat._id}`
                                                ? "bg-black text-white border-black"
                                                : "bg-white hover:bg-gray-50 text-black"
                                            }
                                        `}>
                                            <CardContent className="p-3">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-sm mb-1 truncate">
                                                            {truncateTitle(chat.title)}
                                                        </p>
                                                        <div className={`flex items-center gap-2 text-xs ${pathname === `/chat/${chat._id}`
                                                            ? "text-gray-300"
                                                            : "text-gray-500"
                                                            }`}>
                                                            <Calendar className="h-3 w-3" />
                                                            {formatDate(chat.updatedAt)}
                                                        </div>
                                                    </div>
                                                    <MessageSquare className={`h-4 w-4 flex-shrink-0 mt-1 ${pathname === `/chat/${chat._id}`
                                                        ? "text-white"
                                                        : "text-gray-400"
                                                        }`} />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </ScrollArea>

                    <div className="p-4 border-t border-gray-200">
                        <Link href="/dashboard/user" onClick={handleLinkClick}>
                            <Button variant="outline" className="w-full border-gray-200 hover:bg-gray-50">
                                <Home className="h-4 w-4 mr-2" />
                                Back to Dashboard
                            </Button>
                        </Link>
                    </div>
                </SheetContent>
            </Sheet>
        )
    }

    // Desktop Sidebar Component
    return (
        <div className={`
            hidden md:flex flex-col h-full bg-white border-r border-gray-200
            transition-all duration-300 ease-in-out
            ${isOpen ? "w-80" : "w-20"}
        `}>
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between min-h-[64px]">
                {isOpen ? (
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                            <MessageSquare className="h-4 w-4 text-white" />
                        </div>
                        <div>
                            <h2 className="font-bold text-black">ChatASD</h2>
                            <p className="text-xs text-gray-600">Conversations</p>
                        </div>
                    </div>
                ) : (
                    <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center mx-auto">
                        <MessageSquare className="h-4 w-4 text-white" />
                    </div>
                )}

                {isOpen && (
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClose}
                        className="h-8 w-8 hover:bg-gray-100"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                )}
            </div>

            {/* New Chat Button */}
            <div className="p-4">
                {isOpen ? (
                    <Button
                        onClick={handleNewChatClick}
                        className="w-full bg-black hover:bg-gray-800 text-white shadow-sm"
                        size="lg"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        New Chat
                    </Button>
                ) : (
                    <Button
                        onClick={handleNewChatClick}
                        className="w-full aspect-square p-0 bg-black hover:bg-gray-800 text-white"
                        size="icon"
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                )}
            </div>

            {/* Chats List */}
            <ScrollArea className="flex-1 px-3">
                {chats.length === 0 ? (
                    <div className="text-center p-4">
                        <MessageSquare className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-xs text-gray-600">No chats</p>
                    </div>
                ) : (
                    <div className="space-y-1 py-2">
                        {chats.map((chat) => (
                            <Link
                                key={chat._id}
                                href={`/chat/${chat._id}`}
                                onClick={handleLinkClick}
                                className={`
                                    block p-2 rounded-lg transition-all duration-200 group
                                    ${pathname === `/chat/${chat._id}`
                                        ? "bg-black text-white"
                                        : "hover:bg-gray-100 text-black"
                                    }
                                `}
                            >
                                {isOpen ? (
                                    <div className="space-y-1">
                                        <div className="font-medium text-sm leading-tight truncate">
                                            {truncateTitle(chat.title)}
                                        </div>
                                        <div className={`text-xs flex items-center gap-1 ${pathname === `/chat/${chat._id}`
                                            ? "text-gray-300"
                                            : "text-gray-600"
                                            }`}>
                                            <Clock className="h-3 w-3" />
                                            {formatDate(chat.updatedAt)}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center space-y-1">
                                        <MessageSquare className={`
                                            h-4 w-4 transition-colors
                                            ${pathname === `/chat/${chat._id}`
                                                ? "text-white"
                                                : "text-gray-600"
                                            }
                                        `} />
                                        <div className={`
                                            text-[10px] text-center leading-tight
                                            ${pathname === `/chat/${chat._id}`
                                                ? "text-gray-300"
                                                : "text-gray-600"
                                            }
                                        `}>
                                            {formatDate(chat.updatedAt)}
                                        </div>
                                    </div>
                                )}
                            </Link>
                        ))}
                    </div>
                )}
            </ScrollArea>

            {/* Footer */}
            <div className="p-4 border-t border-gray-200 space-y-3">
                {isOpen && (
                    <div className="text-center">
                        <Badge variant="secondary" className="w-full justify-center bg-gray-100 text-black">
                            {chats.length} conversation{chats.length !== 1 ? 's' : ''}
                        </Badge>
                    </div>
                )}

                <Link href="/dashboard/user" onClick={handleLinkClick}>
                    {isOpen ? (
                        <Button variant="outline" className="w-full border-gray-200 hover:bg-gray-50">
                            <Home className="h-4 w-4 mr-2" />
                            Dashboard
                        </Button>
                    ) : (
                        <Button variant="outline" className="w-full aspect-square p-0 border-gray-200 hover:bg-gray-50">
                            <Home className="h-4 w-4" />
                        </Button>
                    )}
                </Link>
            </div>
        </div>
    )
}