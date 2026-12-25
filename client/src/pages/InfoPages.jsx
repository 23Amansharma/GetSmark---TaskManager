import { useEffect } from 'react'

const EMAIL = 'amansharma881023@gmail.com'
const MAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`
const SOON = 'This page is under development and will be updated soon.'

const PAGES = {
  'task-management': ['Task Management', ['Create tasks, set priority and due date, and track their status.', SOON]],
  'project-teams': ['Project & Teams', ['Create projects, invite members and give them roles.', SOON]],
  'live-dashboard': ['Live Dashboard', ['See progress, overdue tasks and team workload.', SOON]],
  'secure-auth': ['Secure Auth', ['Sign up with email OTP and reset your password when needed.', SOON]],
  about: ['About GetSmark', ['GetSmark is a task and work management tool for teams.', 'It is built by Aman Sharma, a full stack developer.']],
  contact: ['Contact Us', ['Questions or feedback? Email us.']],
  faq: ['FAQ', [SOON]],
  privacy: ['Privacy Policy', [
    'We collect your name, email, password (stored as a hash), and the projects, tasks and invitations you create.',
    'We use this to run your account and to send OTP, password reset and invitation emails.',
    'We use MongoDB Atlas, Brevo, Vercel and Railway to run the service.',
    'Your login token and basic profile are kept in your browser local storage.',
    'Email us to see, correct or delete your data.',
  ]],
  terms: ['Terms of Use', [
    'Give accurate details, keep your password safe, and do not misuse the service or access data that is not yours.',
    'Your projects and tasks remain yours.',
    'The service is provided as is and may be unavailable at times.',
    'We may update these terms.',
  ]],
}

export default function InfoPage({ page }) {
  const [title, lines] = PAGES[page]
  useEffect(() => { window.scrollTo(0, 0) }, [page])
  return (
    <main style={{ maxWidth: 640, margin: '0 auto', padding: '32px 20px 140px', color: '#0f0f0f', lineHeight: 1.7 }}>
      <a href="/" style={{ display: 'inline-block', padding: '8px 16px', borderRadius: 40, background: '#0f0f0f', color: '#fff', textDecoration: 'none', fontSize: 14 }}>&larr; Home</a>
      <h1 style={{ fontSize: 28, fontWeight: 800, margin: '28px 0 16px' }}>{title}</h1>
      {lines.map(line => <p key={line} style={{ marginBottom: 14, color: '#4b5563' }}>{line}</p>)}
      {page === 'contact' && (
        <ul style={{ listStyle: 'none', padding: 0, marginTop: 20 }}>
          {[['Portfolio', 'https://www.aman-sharma.me/'], ['Blog', 'https://23amansharma.medium.com/'], ['GitHub', 'https://github.com/23Amansharma'], ['LinkedIn', 'https://www.linkedin.com/in/aman-sharma-4aa314251/'], ['X', 'https://x.com/AmanSha57475309']].map(([name, url]) => (
            <li key={name} style={{ marginBottom: 10, wordBreak: 'break-all' }}>
              <strong>{name}: </strong>
              <a href={url} target="_blank" rel="me noreferrer" style={{ color: '#2563eb' }}>{url}</a>
            </li>
          ))}
        </ul>
      )}
      <p style={{ marginTop: 28 }}>
        <a href={MAIL_URL} target="_blank" rel="noreferrer" style={{ color: '#2563eb' }}>{EMAIL}</a>
      </p>
    </main>
  )
}