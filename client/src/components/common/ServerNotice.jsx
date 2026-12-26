import { useRef, useState } from 'react'

const SERVER_DOWN = true // server chalu ho to false
const MAIL_URL = 'https://mail.google.com/mail/?view=cm&fs=1&to=amansharma881023@gmail.com&su=GetSmark%20Backend%20Paused&body=Hi%20Aman%2C%20the%20backend%20is%20paused.'

export default function ServerNotice() {
  const [pos, setPos] = useState(null)
  const grab = useRef(null)
  if (!SERVER_DOWN) return null

  const start = (e) => {
    if (e.target.closest('a')) return // link par click drag nahi karega
    const box = e.currentTarget.getBoundingClientRect()
    grab.current = { x: e.clientX - box.left, y: e.clientY - box.top, w: box.width, h: box.height }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const move = (e) => {
    const g = grab.current
    if (!g) return
    setPos({
      left: Math.max(0, Math.min(e.clientX - g.x, window.innerWidth - g.w)),
      top: Math.max(0, Math.min(e.clientY - g.y, window.innerHeight - g.h)),
    })
  }

  const stop = () => { grab.current = null }

  return (
    <div
      role="status"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={stop}
      onPointerCancel={stop}
      style={{
        position: 'fixed',
        ...(pos || { left: 16, bottom: 16 }),
        zIndex: 9999,
        width: 'max-content',
        maxWidth: 'min(260px, calc(100vw - 110px))',
        padding: '10px 14px',
        borderRadius: 10,
        background: '#1f2937',
        color: '#fff',
        borderLeft: '4px solid #f59e0b',
        fontSize: 13,
        lineHeight: 1.4,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        cursor: 'move',
        touchAction: 'none',
        userSelect: 'none',
      }}
    >
      <strong style={{ display: 'block', marginBottom: 4, color: '#f9fafb' }}>
        Backend Paused (Cost Optimization)
      </strong>
      Server is paused to save cloud costs.{' '}
      <a
        href={MAIL_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#fbbf24', textDecoration: 'underline', fontWeight: 600, cursor: 'pointer' }}
      >
        Contact the developer
      </a>
    </div>
  )
}