"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import ChatMessages from "@/components/ChatMessages";
import ChatInput from "@/components/ChatInput";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquare } from "lucide-react";

export default function ChatPage() {
    const router = useRouter();
    const params = useParams();
    const chatId = params.chatId;

    const [chat, setChat] = useState(null);
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [aiTyping, setAiTyping] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        let mounted = true;

        const fetchData = async () => {
            try {
                const [userRes, chatsRes, chatRes] = await Promise.all([
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/me`, { withCredentials: true }),
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/list`, { withCredentials: true }),
                    axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/${chatId}`, { withCredentials: true }),
                ]);

                if (!mounted) return;

                setUser(userRes.data.user);
                setChats(chatsRes.data);
                setChat(chatRes.data);
            } catch (error) {
                console.error("Failed to fetch data:", error);
                router.replace("/login");
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchData();

        return () => {
            mounted = false;
        };
    }, [chatId, router]);

    const handleNewChat = async () => {
        try {
            const res = await axios.post(
                `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/create`,
                {},
                { withCredentials: true }
            );
            router.push(`/chat/${res.data.chatId}`);
        } catch (error) {
            console.error("Failed to create new chat:", error);
        }
    };

    const handleSendMessage = async (message) => {
        if (!message.trim()) return;

        // Add user message immediately
        const userMsg = {
            role: "user",
            content: message.trim(),
            _id: `user-${Date.now()}`,
            timestamp: new Date(),
        };

        setChat((prev) => ({
            ...prev,
            messages: [...(prev?.messages ?? []), userMsg],
            title: prev?.messages?.length === 0 ? message.trim().slice(0, 50) + (message.trim().length > 50 ? "..." : "") : prev?.title
        }));

        setAiTyping(true);

        try {
            // Socket.io for streaming AI response
            const { io } = await import("socket.io-client");
            const socket = io(process.env.NEXT_PUBLIC_BACKEND_URL, {
                withCredentials: true,
                transports: ["websocket", "polling"],
            });

            const aiMsg = {
                role: "assistant",
                content: "",
                _id: `ai-${Date.now()}`,
                timestamp: new Date()
            };

            socket.on("connect", () => {
                socket.emit("user_message", { chatId, message: message.trim() });
            });

            socket.on("ai_typing", (state) => {
                setAiTyping(state);
            });

            socket.on("ai_stream", (data) => {
                setChat((prev) => {
                    const existingMessages = prev?.messages ?? [];
                    const aiMessageIndex = existingMessages.findIndex((m) => m._id === aiMsg._id);

                    if (aiMessageIndex >= 0) {
                        // Update existing AI message
                        const updatedMessages = [...existingMessages];
                        updatedMessages[aiMessageIndex] = {
                            ...updatedMessages[aiMessageIndex],
                            content: updatedMessages[aiMessageIndex].content + data.part
                        };
                        return { ...prev, messages: updatedMessages };
                    } else {
                        // Add new AI message
                        return {
                            ...prev,
                            messages: [...existingMessages, { ...aiMsg, content: data.part }]
                        };
                    }
                });
            });

            socket.on("ai_stream_end", () => {
                setAiTyping(false);
                socket.disconnect();

                // Refresh chats list to update the sidebar
                axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/list`, { withCredentials: true })
                    .then(res => setChats(res.data))
                    .catch(console.error);
            });

            socket.on("error", (error) => {
                console.error("Socket error:", error);
                setAiTyping(false);
                socket.disconnect();
            });

            socket.on("connect_error", (error) => {
                console.error("Socket connection error:", error);
                setAiTyping(false);
            });

        } catch (error) {
            console.error("Failed to send message:", error);
            setAiTyping(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex">
                <Sidebar
                    chats={[]}
                    onNewChat={handleNewChat}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />
                <div className="flex-1 flex flex-col">
                    <Navbar
                        user={null}
                        chatId={chatId}
                        onToggleSidebar={() => setSidebarOpen((v) => !v)}
                        isSidebarOpen={sidebarOpen}
                    />
                    <div className="flex-1 flex items-center justify-center">
                        <div className="text-center space-y-4">
                            <div className="w-12 h-12 border-2 border-gray-300 border-t-black rounded-full animate-spin mx-auto"></div>
                            <div className="space-y-2">
                                <p className="text-black font-medium">Loading conversation</p>
                                <p className="text-sm text-gray-600">Please wait...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-white">
            <Sidebar
                chats={chats}
                onNewChat={handleNewChat}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <Navbar
                    user={user}
                    chatId={chatId}
                    onToggleSidebar={() => setSidebarOpen((v) => !v)}
                    isSidebarOpen={sidebarOpen}
                />

                <ChatMessages
                    messages={chat?.messages || []}
                    aiTyping={aiTyping}
                />

                <ChatInput
                    onSendMessage={handleSendMessage}
                    disabled={aiTyping}
                />
            </div>
        </div>
    );
}