// components/ChatInput.jsx
"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, Loader2 } from "lucide-react"

export default function ChatInput({ onSendMessage, disabled }) {
    const [input, setInput] = useState("")
    const textareaRef = useRef(null)

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
        }
    }, [input])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (input.trim() && !disabled) {
            onSendMessage(input.trim())
            setInput("")
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto'
            }
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit(e)
        }
    }

    const handleInputChange = (e) => {
        setInput(e.target.value)
    }

    return (
        <div className="border-t border-gray-200 bg-white">
            <form onSubmit={handleSubmit} className="p-4 md:p-6 max-w-4xl mx-auto">
                <div className="flex gap-3 items-end">
                    <div className="flex-1 relative">
                        <textarea
                            ref={textareaRef}
                            value={input}
                            onChange={handleInputChange}
                            onKeyDown={handleKeyPress}
                            disabled={disabled}
                            placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-black bg-white disabled:bg-gray-100 disabled:cursor-not-allowed pr-12 transition-all duration-200 resize-none min-h-[60px] max-h-[200px] text-black placeholder-gray-500"
                            rows={1}
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm pointer-events-none">
                            ⏎
                        </div>
                    </div>

                    <Button
                        type="submit"
                        disabled={disabled || !input.trim()}
                        className="px-6 py-3 bg-black text-white rounded-xl hover:bg-gray-800 font-medium min-w-[100px] h-[52px] transition-all duration-200 disabled:bg-gray-300 disabled:cursor-not-allowed"
                    >
                        {disabled ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                <span className="hidden sm:inline">Sending</span>
                            </>
                        ) : (
                            <>
                                <Send className="h-4 w-4 mr-2" />
                                <span className="hidden sm:inline">Send</span>
                            </>
                        )}
                    </Button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-3">
                    Press Enter to send • Shift + Enter for new line
                </p>
            </form>
        </div>
    )
}