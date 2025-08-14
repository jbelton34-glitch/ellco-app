import React, { useEffect, useState } from 'react'
import rubric from './rubric.json'
import Welcome from './pages/Welcome.jsx'
import Home from './pages/Home.jsx'
import Indicator from './pages/Indicator.jsx'
import ScoreForm from './pages/ScoreForm.jsx'
import Logout from './pages/Logout.jsx'
import LogoutConfirm from './pages/LogoutConfirm.jsx'
import logo from './assets/LL_Logo.jpg'

const allIndicators = Object.values(rubric.sections).flat().sort()

export default function App(){
  const [page, setPage] = useState('welcome')
  const [observer, setObserver] = useState({ firstName:'', lastName:'', email:'' })
  const [scores, setScores] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('scores')) || {} }catch{ return {} }
  })
  const [toast, setToast] = useState('')
  useEffect(()=>{ localStorage.setItem('scores', JSON.stringify(scores)) },[scores])

  const menu = [{key:'', label:'Please select'}, {key:'home', label:'Home'}, ...allIndicators.map(n=>({key:`ind:${n}`, label:n})), {key:'score', label:'Score Form'}, {key:'logout', label:'Logout'}]
  const showMenu = !['welcome','logout','logout-confirm'].includes(page)
  const handleNav = (val)=>{ if(!val) return; setPage(val) }
  const showToast = (msg)=>{ setToast(msg); setTimeout(()=>setToast(''), 1200) }

  return (
    <>
      <header>
        <div className="brand">
          <img src={logo} alt="Lastinger Learning logo" />
          <span>Micro Study Pre‑K Observation App</span>
        </div>
        {showMenu && (
          <div className="menu" aria-label="Navigation menu">
            <span className="icon" aria-hidden="true">☰</span>
            <select value={page} onChange={e=>handleNav(e.target.value)}>
              {menu.map(m => <option key={m.key} value={m.key}>{m.label}</option>)}
            </select>
          </div>
        )}
      </header>
      <div className="container">
        {page==='welcome' && <Welcome observer={observer} setObserver={setObserver} onContinue={()=>setPage('home')} />}
        {page==='home' && <Home observer={observer} onStart={()=>setPage(`ind:${allIndicators[0]}`)} />}
        {page.startsWith('ind:') && (
          <Indicator 
            name={page.slice(4)} rubric={rubric} scores={scores} setScores={setScores}
            onContinue={(next)=>setPage(next)} onSaved={()=>showToast('Changes saved')}
            nextKey={(name)=>{ const i = allIndicators.indexOf(name); return i>=0 && i<allIndicators.length-1 ? `ind:${allIndicators[i+1]}` : 'score' }}
          />
        )}
        {page==='score' && <ScoreForm rubric={rubric} scores={scores} onGotoIndicator={(n)=>setPage(`ind:${n}`)} onSubmit={()=>setPage('logout')} />}
        {page==='logout' && <Logout onBeginNext={()=>setPage('home')} onLogout={()=>setPage('logout-confirm')} />}
        {page==='logout-confirm' && <LogoutConfirm />}
      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}
