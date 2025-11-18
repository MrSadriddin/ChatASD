// components/ChatMessages.jsx
"use client"

import { useEffect, useRef, useState } from "react"
import ReactMarkdown from 'react-markdown'
import { Bot, User, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ChatMessages({ messages, aiTyping }) {
    const messagesEndRef = useRef(null)
    const [copiedMessageId, setCopiedMessageId] = useState(null)

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "end"
        })
    }, [messages, aiTyping])

    const formatTime = (timestamp) => {
        if (!timestamp) return ''
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const copyMessageToClipboard = async (content, messageId) => {
        try {
            await navigator.clipboard.writeText(content)
            setCopiedMessageId(messageId)
            setTimeout(() => setCopiedMessageId(null), 2000)
        } catch (err) {
            console.error('Failed to copy text: ', err)
        }
    }

    const CodeBlock = ({ inline, className, children, ...props }) => {
        const match = /language-(\w+)/.exec(className || '')
        const codeString = String(children).replace(/\n$/, '')

        if (inline) {
            return (
                <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono border border-gray-200" {...props}>
                    {children}
                </code>
            )
        }

        return (
            <div className="my-4 rounded-lg overflow-hidden border border-gray-300 bg-white">
                <div className="flex items-center justify-between bg-gray-100 px-4 py-2 border-b border-gray-300">
                    <span className="text-xs font-mono text-gray-600">
                        {match ? match[1] : 'Code'}
                    </span>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyMessageToClipboard(codeString, `code-${codeString}`)}
                        className={`h-6 px-2 text-xs ${copiedMessageId === `code-${codeString}` ? 'text-green-600' : 'text-gray-600'}`}
                    >
                        {copiedMessageId === `code-${codeString}` ? (
                            <Check className="h-3 w-3" />
                        ) : (
                            <Copy className="h-3 w-3" />
                        )}
                        <span className="ml-1">
                            {copiedMessageId === `code-${codeString}` ? 'Copied' : 'Copy'}
                        </span>
                    </Button>
                </div>
                <pre className="bg-gray-900 p-4 overflow-x-auto">
                    <code className="text-sm font-mono text-white">
                        {codeString}
                    </code>
                </pre>
            </div>
        )
    }

    return (
        <div className="flex-1 overflow-y-auto bg-white">
            <div className="max-w-4xl mx-auto py-6 px-4 md:px-6 space-y-6">
                {messages.length === 0 && !aiTyping && (
                    <div className="flex items-center justify-center h-96">
                        <div className="text-center max-w-md mx-auto space-y-6">
                            <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto">
                                <Bot className="w-10 h-10 text-white" />
                            </div>
                            <div className="space-y-3">
                                <h2 className="text-2xl font-bold text-black">Start a conversation</h2>
                                <p className="text-gray-600">Ask me anything and I'll help you out! I can assist with coding, writing, analysis, and more.</p>
                            </div>
                        </div>
                    </div>
                )}

                {messages.map((message, index) => {
                    const isUser = message.role === "user"
                    const messageId = message._id || `message-${index}`

                    return (
                        <div
                            key={messageId}
                            className={`flex gap-4 ${isUser ? "justify-end" : "justify-start"} group relative`}
                        >
                            {/* Avatar */}
                            {!isUser && (
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                                    <Bot className="w-4 h-4 text-white" />
                                </div>
                            )}

                            {/* Message Content */}
                            <div className={`max-w-full lg:max-w-2xl ${isUser ? "order-first" : ""}`}>
                                <div className="relative">
                                    <div
                                        className={`rounded-2xl px-4 py-3 ${isUser
                                            ? "bg-black text-white rounded-br-md"
                                            : "bg-gray-100 text-black rounded-bl-md border border-gray-200"
                                            }`}
                                    >
                                        <div className="prose prose-sm max-w-none">
                                            <ReactMarkdown
                                                components={{
                                                    code: CodeBlock,
                                                    p: ({ children }) => <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>,
                                                    ul: ({ children }) => <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>,
                                                    ol: ({ children }) => <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>,
                                                    li: ({ children }) => <li className="ml-2">{children}</li>,
                                                    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
                                                    em: ({ children }) => <em className="italic">{children}</em>,
                                                    h1: ({ children }) => <h1 className="text-xl font-bold mb-3 mt-4 first:mt-0">{children}</h1>,
                                                    h2: ({ children }) => <h2 className="text-lg font-bold mb-3 mt-4 first:mt-0">{children}</h2>,
                                                    h3: ({ children }) => <h3 className="text-base font-bold mb-3 mt-4 first:mt-0">{children}</h3>,
                                                    blockquote: ({ children }) => <blockquote className="border-l-4 border-gray-300 pl-4 my-3 text-gray-600">{children}</blockquote>,
                                                }}
                                            >
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>

                                    {/* Copy Button for entire message */}
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => copyMessageToClipboard(message.content, messageId)}
                                        className={`absolute top-2 ${isUser ? 'left-2' : 'right-2'} opacity-0 group-hover:opacity-100 transition-opacity duration-200 h-8 w-8 p-0 ${isUser
                                            ? 'bg-white/20 hover:bg-white/30 text-white'
                                            : 'bg-black/5 hover:bg-black/10 text-black'
                                            } ${copiedMessageId === messageId ? '!opacity-100' : ''}`}
                                    >
                                        {copiedMessageId === messageId ? (
                                            <Check className="h-4 w-4" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>

                                {/* Message Meta */}
                                <div className={`flex items-center gap-2 mt-2 px-1 ${isUser ? "justify-end" : "justify-start"}`}>
                                    <span className={`text-xs ${isUser ? "text-gray-600" : "text-gray-500"}`}>
                                        {isUser ? 'You' : 'Assistant'}
                                    </span>
                                    <span className="text-xs text-gray-400">•</span>
                                    <span className={`text-xs ${isUser ? "text-gray-600" : "text-gray-500"}`}>
                                        {formatTime(message.timestamp || message.createdAt)}
                                    </span>
                                </div>
                            </div>

                            {/* User Avatar */}
                            {isUser && (
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                                    <User className="w-4 h-4 text-white" />
                                </div>
                            )}
                        </div>
                    )
                })}

                {aiTyping && (
                    <div className="flex gap-4 justify-start">
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                            <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-gray-100 border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-full lg:max-w-2xl">
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1">
                                    <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                                    <span className="w-2 h-2 bg-black rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                                    <span className="w-2 h-2 bg-black rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                </div>
                                <p className="text-sm text-gray-600">AI is thinking...</p>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} className="h-4" />
            </div>
        </div>
    )
}