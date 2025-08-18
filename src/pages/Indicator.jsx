import React from 'react'
import JustificationPanel from '../components/JustificationPanel.jsx'
import ExemplarHover from '../components/ExemplarHover.jsx'
import indicators from '../indicators.json'

export default function Indicator({ name, value, onScore, justifications, onJustifications, exemplars, onContinue }){
  const subareas = indicators[name] || []
  const cleanName = name.replace(/^\d+\s+/, '') // e.g., "8 Discourse Climate" -> "Discourse Climate"
  return (
    <div className="card grid">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>{name}</h2>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <ExemplarHover indicatorName={cleanName} exemplars={exemplars} />
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <label style={{margin:0}}>Score</label>
            <select className="small" value={value||''} onChange={e=>onScore(e.target.value)}>
              <option value="">—</option>
              {[1,2,3,4,5].map(n=><option key={n} value={n}>{n}</option>)}
            </select>
          </div>
        </div>
      </div>

      <JustificationPanel subareas={subareas} value={justifications} onChange={onJustifications} />

      <div className="row sticky-bottom" style={{justifyContent:'space-between'}}>
        <button className="btn secondary" onClick={()=>onContinue('logout')}>Save & Exit</button>
        <button className="btn" onClick={()=>onContinue()}>Continue</button>
      </div>
    </div>
  )
}
