import { useEffect, useRef, useState } from 'react'
import { MessageSquare, Send, X } from 'lucide-react'

const EMAIL = 'amansharma881023@gmail.com'
const ANSWERS = [
  [/down|band|nahi chal|not work|server|error|otp|login|log in|sign ?up|password/i, 'The server is paused right now, so login, signup and OTP are not working. Sorry for the inconvenience.'],
  [/paisa|kitna|price|pricing|free|cost|paid/i, 'GetSmark is free to try.'],
  [/feature|what can|task|project|team|dashboard/i, 'You can create projects, invite members, assign tasks with priority and due date, and track progress.'],
  [/secur|data|privacy/i, 'Passwords are stored as hashes. See the Privacy page for details.'],
  [/kisne|malik|who|owner|founder|built|made/i, 'GetSmark is built by Aman Sharma, a full stack developer.'],
  [/contact|email|support|help/i, `Email us at ${EMAIL}`],
  [/^(hi|hello|hey)\b/i, 'Hello! Ask me about features, pricing, security or contact.'],
]
const QUICK = ['Features', 'Pricing', 'Login not working', 'Contact']
const reply = text => ANSWERS.find(([pattern]) => pattern.test(text))?.[1] || `I do not have an answer for that yet. Please email ${EMAIL}`

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [msgs, setMsgs] = useState([{ bot: true, text: 'Hi! I am Smark. Pick a question or type your own.' }])
  const body = useRef(null)

  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight
  }, [msgs])

  const send = value => {
    const text = value.trim()
    if (!text) return
    const answer = reply(text)
    const link = answer.startsWith('I do not') ? `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=GetSmark%20question&body=${encodeURIComponent(text)}` : null
    setMsgs(list => [...list, { bot: false, text }, { bot: true, text: answer, link }])
    setInput('')
  }

  const round = { border: 'none', borderRadius: '50%', background: '#0f0f0f', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }

  return (
    <>
      <button aria-label="Support chat" onClick={() => setOpen(!open)} style={{ ...round, position: 'fixed', right: 20, bottom: 20, width: 52, height: 52, zIndex: 900 }}>
        {open ? <X size={20} color="#fff" /> : <MessageSquare size={20} color="#fff" />}
      </button>
      {open && (
        <div style={{ position: 'fixed', right: 20, bottom: 84, width: 'min(320px, calc(100vw - 40px))', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, overflow: 'hidden', zIndex: 900, boxShadow: '0 20px 60px rgba(0,0,0,0.16)' }}>
          <div style={{ background: '#0f0f0f', color: '#fff', padding: '12px 16px', fontWeight: 700 }}>GetSmark Support</div>
          <div ref={body} style={{ height: 240, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ maxWidth: '85%', padding: '8px 12px', borderRadius: 12, fontSize: 13, lineHeight: 1.5, wordBreak: 'break-word', alignSelf: m.bot ? 'flex-start' : 'flex-end', background: m.bot ? '#f3f4f6' : '#0f0f0f', color: m.bot ? '#0f0f0f' : '#fff' }}>{m.text}{m.link && <a href={m.link} target="_blank" rel="noreferrer" style={{ display: 'block', marginTop: 6, color: '#2563eb', fontWeight: 600 }}>Send this question by email</a>}</div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '0 12px 8px' }}>
            {QUICK.map(q => (
              <button key={q} onClick={() => send(q)} style={{ border: '1px solid #e5e7eb', background: '#fff', borderRadius: 40, padding: '4px 10px', fontSize: 12, cursor: 'pointer' }}>{q}</button>
            ))}
          </div>
          <form onSubmit={e => { e.preventDefault(); send(input) }} style={{ display: 'flex', gap: 6, padding: 10, borderTop: '1px solid #e5e7eb' }}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message" style={{ flex: 1, minWidth: 0, border: '1px solid #e5e7eb', borderRadius: 40, padding: '6px 12px', fontSize: 13 }} />
            <button type="submit" aria-label="Send" style={{ ...round, width: 32, height: 32 }}><Send size={14} color="#fff" /></button>
          </form>
        </div>
      )}
    </>
  )
}