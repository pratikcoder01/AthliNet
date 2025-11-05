import { useEffect, useMemo, useState } from 'react'
import { io } from 'socket.io-client'

export function ChatPanel() {
  const [roomId] = useState('global')
  const [text, setText] = useState('')
  const [messages, setMessages] = useState([])
  const serverUrl = import.meta.env.VITE_SERVER_URL
  const socket = useMemo(() => {
    if (!serverUrl) return null
    try {
      return io(serverUrl, { autoConnect: true })
    } catch {
      return null
    }
  }, [serverUrl])

  useEffect(() => {
    if (!socket) return
    socket.emit('join', roomId)
    socket.on('chat:message', (m) => setMessages((prev) => [...prev, m]))
    return () => { socket.off('chat:message') }
  }, [roomId, socket])

  const send = async () => {
    if (!serverUrl) return
    await fetch(serverUrl + '/api/chat/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roomId, message: text })
    })
    setText('')
  }

  return (
    <div className="rounded-2xl p-4 bg-white/5 border border-white/10 h-96 flex flex-col">
      <div className="font-semibold mb-2">Realtime Chat</div>
      {!serverUrl && (
        <div className="text-xs opacity-70 mb-2">Server not connected. UI preview only.</div>
      )}
      <div className="flex-1 overflow-auto space-y-1 text-sm">
        {messages.map((m, i) => (<div key={i} className="opacity-90">{m.message}</div>))}
      </div>
      <div className="mt-2 flex gap-2">
        <input disabled={!serverUrl} value={text} onChange={e => setText(e.target.value)} placeholder="Say hi" className="flex-1 bg-white/10 rounded px-3 py-2 outline-none disabled:opacity-50" />
        <button disabled={!serverUrl} onClick={send} className="px-4 py-2 rounded bg-neonBlue/80 hover:bg-neonBlue text-white disabled:opacity-50">Send</button>
      </div>
    </div>
  )
}

