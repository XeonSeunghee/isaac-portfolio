import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/client'
import { Section } from '../types/api'

/* ── 로그인 폼 ─────────────────────────────── */
function LoginForm({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.post<{ access_token: string }>('/admin/login', {
        username,
        password,
      })
      localStorage.setItem('admin_token', res.data.access_token)
      onLogin()
    } catch {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white font-mono">
      <form
        onSubmit={submit}
        className="border-2 border-black p-8 w-full max-w-sm"
        data-testid="login-form"
      >
        <h1 className="text-2xl font-black mb-6 uppercase">ADMIN_LOGIN</h1>
        {error && (
          <div className="border-2 border-black bg-red-50 p-3 mb-4 text-sm text-red-700">
            {error}
          </div>
        )}
        <label className="block text-xs font-black uppercase mb-1">USERNAME</label>
        <input
          className="w-full border-2 border-black px-3 py-2 mb-4 font-mono text-sm focus:outline-none focus:ring-4 focus:ring-accent"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="admin"
          name="username"
          data-testid="username-input"
        />
        <label className="block text-xs font-black uppercase mb-1">PASSWORD</label>
        <input
          type="password"
          className="w-full border-2 border-black px-3 py-2 mb-6 font-mono text-sm focus:outline-none focus:ring-4 focus:ring-accent"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          name="password"
          data-testid="password-input"
        />
        <button
          type="submit"
          className="w-full bg-black text-white py-3 font-mono text-xs font-black uppercase hover:bg-accent hover:text-black transition-colors"
          data-testid="login-submit"
        >
          LOGIN
        </button>
      </form>
    </div>
  )
}

/* ── 대시보드 ─────────────────────────────── */
function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [sections, setSections] = useState<Section[]>([])
  const [editing, setEditing] = useState<Section | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editBody, setEditBody] = useState('')
  const [saveMsg, setSaveMsg] = useState('')

  // 비밀번호 변경
  const [showPwForm, setShowPwForm] = useState(false)
  const [currPw, setCurrPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [pwMsg, setPwMsg] = useState('')

  useEffect(() => {
    api.get<Section[]>('/admin/sections').then((r) => setSections(r.data))
  }, [])

  const startEdit = (s: Section) => {
    setEditing(s)
    setEditTitle(s.title)
    setEditBody(s.body)
    setSaveMsg('')
  }

  const saveEdit = async () => {
    if (!editing) return
    await api.put(`/admin/sections/${editing.key}`, { title: editTitle, body: editBody })
    setSections((prev) =>
      prev.map((s) => (s.key === editing.key ? { ...s, title: editTitle, body: editBody } : s))
    )
    setSaveMsg('저장 완료!')
    setEditing(null)
  }

  const changePw = async (e: React.FormEvent) => {
    e.preventDefault()
    setPwMsg('')
    try {
      await api.post('/admin/change-password', {
        current_password: currPw,
        new_password: newPw,
      })
      setPwMsg('비밀번호 변경 완료! 다시 로그인하세요.')
      localStorage.removeItem('admin_token')
      setTimeout(onLogout, 1500)
    } catch {
      setPwMsg('현재 비밀번호가 올바르지 않습니다.')
    }
  }

  return (
    <div className="min-h-screen bg-white font-mono p-6">
      <header className="flex justify-between items-center border-2 border-black p-4 mb-6">
        <h1 className="text-xl font-black uppercase">ADMIN_DASHBOARD</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setShowPwForm((v) => !v)}
            className="border-2 border-black px-4 py-2 text-xs font-black uppercase hover:bg-accent transition-colors"
            data-testid="change-pw-toggle"
          >
            CHANGE_PASSWORD
          </button>
          <button
            onClick={() => { localStorage.removeItem('admin_token'); onLogout() }}
            className="border-2 border-black px-4 py-2 text-xs font-black uppercase hover:bg-black hover:text-white transition-colors"
            data-testid="logout-btn"
          >
            LOGOUT
          </button>
        </div>
      </header>

      {/* 비밀번호 변경 폼 */}
      {showPwForm && (
        <form
          onSubmit={changePw}
          className="border-2 border-black p-6 mb-6"
          data-testid="pw-change-form"
        >
          <h2 className="font-black uppercase mb-4">CHANGE_PASSWORD</h2>
          {pwMsg && (
            <div className="border-2 border-black p-3 mb-4 text-sm bg-surface-dim">{pwMsg}</div>
          )}
          <input
            type="password"
            placeholder="현재 비밀번호"
            className="border-2 border-black px-3 py-2 mr-3 font-mono text-sm focus:outline-none"
            value={currPw}
            onChange={(e) => setCurrPw(e.target.value)}
            data-testid="curr-pw-input"
          />
          <input
            type="password"
            placeholder="새 비밀번호"
            className="border-2 border-black px-3 py-2 mr-3 font-mono text-sm focus:outline-none"
            value={newPw}
            onChange={(e) => setNewPw(e.target.value)}
            data-testid="new-pw-input"
          />
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 text-xs font-black uppercase hover:bg-accent hover:text-black transition-colors"
            data-testid="pw-change-submit"
          >
            APPLY
          </button>
        </form>
      )}

      {/* 섹션 에디터 */}
      {editing ? (
        <div className="border-2 border-black p-6 mb-6" data-testid="section-editor">
          <h2 className="font-black uppercase mb-4">EDIT: {editing.key.toUpperCase()}</h2>
          {saveMsg && <div className="border-2 border-black p-3 mb-4 text-sm bg-accent">{saveMsg}</div>}
          <input
            className="w-full border-2 border-black px-3 py-2 mb-3 font-mono text-sm focus:outline-none"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="섹션 제목"
            data-testid="edit-title-input"
          />
          <textarea
            className="w-full border-2 border-black px-3 py-2 mb-4 font-mono text-sm h-48 focus:outline-none resize-none"
            value={editBody}
            onChange={(e) => setEditBody(e.target.value)}
            data-testid="edit-body-input"
          />
          <div className="flex gap-3">
            <button
              onClick={saveEdit}
              className="bg-black text-white px-6 py-2 text-xs font-black uppercase hover:bg-accent hover:text-black transition-colors"
              data-testid="save-section-btn"
            >
              SAVE
            </button>
            <button
              onClick={() => setEditing(null)}
              className="border-2 border-black px-6 py-2 text-xs font-black uppercase hover:bg-gray-100"
            >
              CANCEL
            </button>
          </div>
        </div>
      ) : null}

      {/* 섹션 목록 */}
      <div className="border-2 border-black divide-y-2 divide-black">
        <div className="bg-black text-white p-4 font-black text-xs uppercase">
          PORTFOLIO_SECTIONS
        </div>
        {sections.map((s) => (
          <div key={s.key} className="p-4 flex items-center justify-between hover:bg-gray-50">
            <div>
              <span className="font-black uppercase text-sm mr-3">{s.key}</span>
              <span className="text-xs opacity-60">{s.title}</span>
            </div>
            <button
              onClick={() => startEdit(s)}
              className="border-2 border-black px-4 py-1 text-xs font-black uppercase hover:bg-accent transition-colors"
              data-testid={`edit-btn-${s.key}`}
            >
              EDIT
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── 메인 Admin 페이지 ─────────────────────── */
export default function Admin() {
  const navigate = useNavigate()
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('admin_token'))

  const handleLogout = () => {
    setLoggedIn(false)
    navigate('/admin')
  }

  if (!loggedIn) return <LoginForm onLogin={() => setLoggedIn(true)} />
  return <Dashboard onLogout={handleLogout} />
}
