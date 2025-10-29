import React, { useState } from 'react'
import axios from 'axios'

export default function App(){
  const [prompt, setPrompt] = useState('')
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(false)

  async function generate(){
    setLoading(true)
    try {
      const res = await axios.post('/api/generate', { prompt })
      setImages(res.data.images)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{maxWidth: 900, margin:'2rem auto', fontFamily:'Inter, system-ui, sans-serif'}}>
      <h1>VisionBoard.ai</h1>
      <p>Turn a text prompt into a mood board. Backend returns mock images by default.</p>
      <div style={{display:'flex', gap:8}}>
        <input value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="e.g., modern workspace, soft lighting, wood + plants" style={{flex:1, padding:8}} />
        <button onClick={generate} disabled={!prompt || loading}>{loading ? 'Generating...' : 'Generate'}</button>
      </div>
      <div style={{marginTop:16, display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8}}>
        {images.map((src, i) => (
          <img key={i} src={src} alt={"board "+i} style={{width:'100%', borderRadius:12}} />
        ))}
      </div>
    </div>
  )
}
