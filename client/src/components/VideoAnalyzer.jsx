import { useState } from 'react'

export function VideoAnalyzer() {
  const [videoUrl, setVideoUrl] = useState('')
  const [insights, setInsights] = useState(null)
  const serverUrl = import.meta.env.VITE_SERVER_URL

  const analyze = async () => {
    if (!serverUrl) {
      setInsights({ note: 'Server not connected. UI preview only.' })
      return
    }
    const res = await fetch(serverUrl + '/api/ai/pose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ videoUrl })
    })
    const data = await res.json()
    setInsights(data.insights)
  }

  return (
    <div className="rounded-2xl p-4 bg-white/5 border border-white/10">
      <div className="font-semibold mb-2">Video Analyzer</div>
      <input value={videoUrl} onChange={e => setVideoUrl(e.target.value)} placeholder="Paste video URL" className="w-full bg-white/10 rounded px-3 py-2 outline-none mb-3" />
      <button onClick={analyze} className="px-4 py-2 rounded bg-neonGreen/80 hover:bg-neonGreen text-black font-semibold">Analyze</button>
      {insights && (
        <pre className="mt-3 text-xs opacity-80 overflow-auto max-h-48">{JSON.stringify(insights, null, 2)}</pre>
      )}
    </div>
  )
}

