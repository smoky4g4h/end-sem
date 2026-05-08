import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Bot, User, Sparkles, Trash2 } from 'lucide-react'
import { sendChatMessage } from '../services/aiService'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Button } from '../components/ui/Button'
import toast from 'react-hot-toast'

const SUGGESTIONS = [
  'How fast does the ISS travel? 🚀',
  'What is a black hole? 🕳️',
  'Tell me about the James Webb Telescope 🔭',
  'How many planets are in our solar system? 🪐',
  'What is dark matter? 🌌',
]

function TypingIndicator() {
  return (
    <div className="flex gap-2 items-start">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
        <Bot size={14} className="text-white" />
      </div>
      <div className="chat-bubble-ai px-4 py-3">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-slate-400"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ChatMessage({ msg }) {
  const isUser = msg.role === 'user'
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-2 items-end ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          background: isUser
            ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)'
            : 'linear-gradient(135deg, #06b6d4, #8b5cf6)',
        }}
      >
        {isUser ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
      </div>
      <div
        className={`max-w-[75%] px-4 py-2.5 text-sm leading-relaxed text-slate-200 ${
          isUser ? 'chat-bubble-user' : 'chat-bubble-ai'
        }`}
      >
        {msg.content}
      </div>
    </motion.div>
  )
}

export default function AIChatbot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: '🚀 Hello, space explorer! I\'m SpaceScope AI. Ask me anything about space, astronomy, NASA missions, or the ISS!',
    },
  ])
  const [input, setInput]       = useState('')
  const [loading, setLoading]   = useState(false)
  const bottomRef               = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const send = async (text) => {
    const userText = (text || input).trim()
    if (!userText) return
    setInput('')

    const userMsg = { role: 'user', content: userText }
    setMessages((prev) => [...prev, userMsg])
    setLoading(true)

    try {
      const history = [...messages, userMsg].map(({ role, content }) => ({ role, content }))
      const reply = await sendChatMessage(history)
      setMessages((prev) => [...prev, { role: 'assistant', content: reply }])
    } catch {
      toast.error('Failed to get AI response')
      setMessages((prev) => [...prev, { role: 'assistant', content: '⚠️ Sorry, I ran into an issue. Please try again!' }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: '🚀 Chat cleared! What would you like to explore?',
    }])
    toast.success('Chat cleared')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
      style={{ maxWidth: 800, margin: '0 auto' }}
    >
      <SectionHeader
        title="AI Chatbot"
        subtitle="Ask anything about space & astronomy"
        action={
          <Button variant="ghost" size="sm" icon={Trash2} onClick={clearChat}>
            Clear
          </Button>
        }
      />

      {/* Chat Window */}
      <div
        className="glass flex flex-col"
        style={{ height: 'calc(100vh - 280px)', minHeight: 400 }}
      >
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <ChatMessage key={i} msg={msg} />
            ))}
            {loading && <TypingIndicator key="typing" />}
          </AnimatePresence>
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="px-5 pb-2">
            <p className="text-xs text-slate-500 mb-2 flex items-center gap-1">
              <Sparkles size={11} /> Try asking…
            </p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-cyan-500/20 text-cyan-400/80 hover:bg-cyan-500/10 hover:text-cyan-300 transition-all cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <div className="flex gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask about space, ISS, black holes…"
              rows={1}
              className="space-input resize-none flex-1"
              style={{ minHeight: 44, maxHeight: 120 }}
              disabled={loading}
            />
            <Button
              onClick={() => send()}
              disabled={loading || !input.trim()}
              loading={loading}
              icon={Send}
              className="flex-shrink-0 h-11"
            />
          </div>
          <p className="text-[11px] text-slate-600 mt-1.5 ml-1">Press Enter to send · Shift+Enter for new line</p>
        </div>
      </div>
    </motion.div>
  )
}
