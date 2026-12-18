import { useState, useRef } from 'react'
import { X, Github, ArrowUpRight, Loader2, Plus, Pencil, Trash2, LogOut, Lock, Save } from 'lucide-react'
import { defaultProjects, sanitizeProjects } from '../../data/portfolioData'

const emptyProject = {
  title: '', sem: '', desc: '', highlights: [''], tech: [''],
  image: '', demoType: null, demoUrl: '', githubLink: '', liveLink: '', order: 999,
}

export default function AdminPanel({ onClose, addToast }) {
  const [authed, setAuthed] = useState(false)
  const [password, setPassword] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ ...emptyProject })
  const [saving, setSaving] = useState(false)
  const [githubSyncing, setGithubSyncing] = useState(false)
  const storedPass = useRef('')

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!password.trim()) return
    setAuthLoading(true)
    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: password.trim() }),
      })
      if (!res.ok) throw new Error('Invalid password')
      storedPass.current = password.trim()
      setAuthed(true)
      addToast('Welcome, Admin!', 'success')
      fetchProjects()
    } catch {
      if (import.meta.env.DEV && (password.trim() === 'admin' || password.trim() === 'rishu123')) {
        storedPass.current = 'admin'
        setAuthed(true)
        addToast('Local mode: Welcome!', 'success')
        fetchProjects()
      } else {
        addToast('Invalid password or API unavailable', 'error')
      }
    } finally {
      setAuthLoading(false)
    }
  }

  const handleGithubSync = async () => {
    if (!window.confirm('This will fetch your public repositories from GitHub and add them as projects. Proceed?')) return
    setGithubSyncing(true)
    try {
      const res = await fetch('https://api.github.com/users/Arisha18-glitch/repos?sort=updated&per_page=15')
      if (!res.ok) throw new Error('Failed to fetch from GitHub')
      const repos = await res.json()

      let addedCount = 0
      for (const repo of repos) {
        if (repo.fork) continue
        const exists = projects.find(p => p.githubLink === repo.html_url)
        if (exists) continue

        const body = {
          title: repo.name.replace(/-/g, ' '),
          sem: 'GitHub Repo',
          desc: repo.description || 'No description provided.',
          highlights: [],
          tech: repo.language ? [repo.language] : [],
          image: '',
          demoType: null,
          demoUrl: '',
          githubLink: repo.html_url,
          liveLink: repo.homepage || null,
          order: 999,
        }

        await fetch('/api/projects', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${storedPass.current}`,
          },
          body: JSON.stringify(body),
        })
        addedCount++
      }

      addToast(`Imported ${addedCount} new projects from GitHub!`, 'success')
      fetchProjects()
    } catch (err) {
      addToast(err.message || 'GitHub sync failed', 'error')
    } finally {
      setGithubSyncing(false)
    }
  }

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/projects')
      const text = await res.text()
      try {
        const data = JSON.parse(text)
        setProjects(data.projects || [])
      } catch {
        throw new Error('Local API unavailable')
      }
    } catch {
      const local = localStorage.getItem('local_projects')
      if (local) {
        const fixed = sanitizeProjects(JSON.parse(local))
        localStorage.setItem('local_projects', JSON.stringify(fixed))
        setProjects(fixed)
      } else {
        const initial = defaultProjects.map((p, i) => ({ ...p, _id: 'def_' + i }))
        localStorage.setItem('local_projects', JSON.stringify(initial))
        setProjects(initial)
      }
    } finally {
      setLoading(false)
    }
  }

  const startEdit = (p) => {
    setEditing(p._id || 'existing')
    setForm({
      ...emptyProject,
      ...p,
      highlights: p.highlights && p.highlights.length ? p.highlights : [''],
      tech: p.tech && p.tech.length ? p.tech : [''],
    })
  }

  const startNew = () => {
    setEditing('new')
    setForm({ ...emptyProject, highlights: [''], tech: [''] })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    if (!form.title.trim() || !form.desc.trim()) {
      addToast('Title and description are required', 'error')
      return
    }
    setSaving(true)
    const isNew = editing === 'new'
    const body = {
      ...form,
      highlights: form.highlights.filter(h => h.trim()),
      tech: form.tech.filter(t => t.trim()),
    }
    try {
      const res = await fetch('/api/projects', {
        method: isNew ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${storedPass.current}`,
        },
        body: JSON.stringify(isNew ? body : { _id: form._id, ...body }),
      })
      if (!res.ok) { const d = await res.json(); throw new Error(d.error) }
      addToast(isNew ? 'Project added!' : 'Project updated!', 'success')
      setEditing(null)
      fetchProjects()
    } catch {
      const local = JSON.parse(localStorage.getItem('local_projects') || '[]')
      if (isNew) {
        body._id = 'local_' + Date.now()
        local.push(body)
      } else {
        const idx = local.findIndex(p => p._id === (form._id || body._id))
        if (idx !== -1) local[idx] = { ...local[idx], ...body }
      }
      localStorage.setItem('local_projects', JSON.stringify(local))
      addToast(isNew ? 'Saved locally!' : 'Updated locally!', 'success')
      setEditing(null)
      fetchProjects()
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project permanently?')) return
    try {
      const res = await fetch('/api/projects', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${storedPass.current}`,
        },
        body: JSON.stringify({ _id: id }),
      })
      if (!res.ok) throw new Error()
      addToast('Project deleted', 'success')
      fetchProjects()
    } catch {
      const local = JSON.parse(localStorage.getItem('local_projects') || '[]')
      const filtered = local.filter(p => p._id !== id)
      localStorage.setItem('local_projects', JSON.stringify(filtered))
      addToast('Deleted locally', 'success')
      fetchProjects()
    }
  }

  const updateArrayField = (field, index, value) => {
    setForm(f => {
      const arr = [...f[field]]
      arr[index] = value
      return { ...f, [field]: arr }
    })
  }
  const addArrayField = (field) => setForm(f => ({ ...f, [field]: [...f[field], ''] }))
  const removeArrayField = (field, index) => {
    setForm(f => {
      const arr = f[field].filter((_, i) => i !== index)
      return { ...f, [field]: arr.length ? arr : [''] }
    })
  }

  if (!authed) {
    return (
      <div className="admin-backdrop" onClick={onClose}>
        <div className="admin-panel admin-login" onClick={e => e.stopPropagation()}>
          <button className="admin-close" onClick={onClose}><X size={18} /></button>
          <div className="admin-login-icon"><Lock size={26} /></div>
          <h2 className="admin-title">Project Manager</h2>
          <p className="admin-subtitle">Enter admin password to manage projects</p>
          <form onSubmit={handleLogin} className="admin-login-form">
            <input
              type="password" className="finp admin-pass-input" placeholder="Password"
              value={password} onChange={e => setPassword(e.target.value)} autoFocus
            />
            <button type="submit" className="btn-ink admin-login-btn" disabled={authLoading}>
              {authLoading ? <><Loader2 size={15} className="spin" /> Verifying…</> : <>Sign In <ArrowUpRight size={14} /></>}
            </button>
          </form>
        </div>
      </div>
    )
  }

  if (editing !== null) {
    return (
      <div className="admin-backdrop" onClick={onClose}>
        <div className="admin-panel admin-wide" onClick={e => e.stopPropagation()}>
          <div className="admin-header">
            <h2 className="admin-title">{editing === 'new' ? 'Add Project' : 'Edit Project'}</h2>
            <button className="admin-close" onClick={() => setEditing(null)}><X size={18} /></button>
          </div>
          <form onSubmit={handleSave} className="admin-form">
            <div className="admin-form-grid">
              <div className="admin-field">
                <label className="flbl">Title *</label>
                <input className="finp" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Project title" />
              </div>
              <div className="admin-field">
                <label className="flbl">Semester / Tag</label>
                <input className="finp" value={form.sem} onChange={e => setForm(f => ({ ...f, sem: e.target.value }))} placeholder="e.g. Featured, 2026" />
              </div>
              <div className="admin-field admin-full">
                <label className="flbl">Description *</label>
                <textarea className="farea" value={form.desc} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} placeholder="Project description" />
              </div>
              <div className="admin-field">
                <label className="flbl">Card Image URL</label>
                <input className="finp" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} placeholder="/demos/project.png" />
              </div>
              <div className="admin-field">
                <label className="flbl">GitHub Link</label>
                <input className="finp" value={form.githubLink} onChange={e => setForm(f => ({ ...f, githubLink: e.target.value }))} placeholder="https://github.com/..." />
              </div>
              <div className="admin-field">
                <label className="flbl">Live Link (optional)</label>
                <input className="finp" value={form.liveLink || ''} onChange={e => setForm(f => ({ ...f, liveLink: e.target.value || null }))} placeholder="https://..." />
              </div>
              <div className="admin-field">
                <label className="flbl">Display Order</label>
                <input className="finp" type="number" value={form.order} onChange={e => setForm(f => ({ ...f, order: Number(e.target.value) }))} />
              </div>
              <div className="admin-field admin-full">
                <label className="flbl">Demo Preview</label>
                <div className="admin-demo-row">
                  <select className="finp admin-select" value={form.demoType || ''} onChange={e => setForm(f => ({ ...f, demoType: e.target.value || null }))}>
                    <option value="">None (Coming Soon)</option>
                    <option value="image">Image Screenshot</option>
                    <option value="gif">GIF / Animation</option>
                    <option value="link">Live Link (external)</option>
                  </select>
                  {(form.demoType === 'image' || form.demoType === 'gif') && (
                    <input className="finp" value={form.demoUrl} onChange={e => setForm(f => ({ ...f, demoUrl: e.target.value }))}
                      placeholder={form.demoType === 'gif' ? 'URL to .gif file' : 'URL to screenshot image'} style={{ flex: 1 }} />
                  )}
                  {form.demoType === 'link' && (
                    <input className="finp" value={form.demoUrl || form.liveLink || ''} onChange={e => setForm(f => ({ ...f, demoUrl: e.target.value }))}
                      placeholder="https://live-demo-url.com" style={{ flex: 1 }} />
                  )}
                </div>
                {form.demoType && form.demoUrl && (form.demoType === 'image' || form.demoType === 'gif') && (
                  <div className="admin-demo-preview">
                    <img src={form.demoUrl} alt="Demo preview" className="admin-demo-thumb" />
                  </div>
                )}
              </div>
              <div className="admin-field admin-full">
                <label className="flbl">Highlights</label>
                {form.highlights.map((h, i) => (
                  <div key={i} className="admin-array-row">
                    <input className="finp" value={h} onChange={e => updateArrayField('highlights', i, e.target.value)} placeholder={`Highlight ${i + 1}`} />
                    <button type="button" className="admin-arr-btn admin-arr-del" onClick={() => removeArrayField('highlights', i)}><X size={14} /></button>
                  </div>
                ))}
                <button type="button" className="admin-arr-btn admin-arr-add" onClick={() => addArrayField('highlights')}><Plus size={14} /> Add highlight</button>
              </div>
              <div className="admin-field admin-full">
                <label className="flbl">Tech Stack</label>
                {form.tech.map((t, i) => (
                  <div key={i} className="admin-array-row">
                    <input className="finp" value={t} onChange={e => updateArrayField('tech', i, e.target.value)} placeholder={`Tech ${i + 1}`} />
                    <button type="button" className="admin-arr-btn admin-arr-del" onClick={() => removeArrayField('tech', i)}><X size={14} /></button>
                  </div>
                ))}
                <button type="button" className="admin-arr-btn admin-arr-add" onClick={() => addArrayField('tech')}><Plus size={14} /> Add tech</button>
              </div>
            </div>
            <div className="admin-form-actions">
              <button type="button" className="btn-outline" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="btn-ink" disabled={saving}>
                {saving ? <><Loader2 size={15} className="spin" /> Saving…</> : <><Save size={15} /> Save Project</>}
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-backdrop" onClick={onClose}>
      <div className="admin-panel admin-wide" onClick={e => e.stopPropagation()}>
        <div className="admin-header">
          <h2 className="admin-title">Project Manager</h2>
          <div className="admin-header-actions">
            <button className="btn-outline admin-add-btn" onClick={handleGithubSync} disabled={githubSyncing}>
              {githubSyncing ? <Loader2 size={15} className="spin" /> : <Github size={15} />} Sync GitHub
            </button>
            <button className="btn-ink admin-add-btn" onClick={startNew}><Plus size={15} /> Add Project</button>
            <button className="admin-close" onClick={() => { setAuthed(false); onClose() }}><LogOut size={16} /></button>
          </div>
        </div>
        {loading ? (
          <div className="admin-loading"><Loader2 size={24} className="spin" /> Loading projects…</div>
        ) : projects.length === 0 ? (
          <div className="admin-empty">
            <p>No projects in database yet.</p>
            <p className="admin-empty-hint">Projects from code are used as defaults. Add projects here to manage them dynamically.</p>
          </div>
        ) : (
          <div className="admin-list">
            {projects.map(p => (
              <div key={p._id} className="admin-project-row">
                <div className="admin-project-info">
                  {p.image && <img src={p.image} alt="" className="admin-project-thumb" />}
                  <div>
                    <div className="admin-project-title">{p.title}</div>
                    <div className="admin-project-meta">
                      {p.sem && <span className="tag-pill">{p.sem}</span>}
                      {p.demoType && (
                        <span className="admin-demo-badge">
                          {p.demoType === 'gif' ? 'GIF' : p.demoType === 'image' ? 'Image' : 'Link'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="admin-project-actions">
                  <button className="admin-action-btn" onClick={() => startEdit(p)} title="Edit"><Pencil size={15} /></button>
                  <button className="admin-action-btn admin-action-del" onClick={() => handleDelete(p._id)} title="Delete"><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
