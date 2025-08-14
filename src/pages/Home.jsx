import React, { useMemo, useState } from 'react'
export default function Home({ observer, onStart }){
  const all = [
    {id:'a1', observerEmail:'collector1@example.org', teacher:'Smith, Jane', school:'Pine Grove Elementary', district:'Alachua', date:'2025-09-16', time:'09:00–12:00', obs:'Obs-O1'},
    {id:'a2', observerEmail:'collector1@example.org', teacher:'Smith, Jane', school:'Pine Grove Elementary', district:'Alachua', date:'2026-02-24', time:'10:00–13:00', obs:'Obs-O2'},
    {id:'a3', observerEmail:'collector2@example.org', teacher:'Gonzalez, Maria', school:'Seaside Primary', district:'Franklin', date:'2025-09-23', time:'08:00–11:00', obs:'Obs-O1'}
  ]
  const fmt = (d)=>{ const [y,m,dd] = d.split('-'); return `${m}/${dd}/${y}` }
  const appts = useMemo(()=> all.filter(a => !observer.email or a.observerEmail.toLowerCase()===observer.email.toLowerCase()), [observer.email])
  const sorted = useMemo(()=> appts.sort((a,b)=>a.date.localeCompare(b.date)), [appts])
  const [selected, setSelected] = useState(sorted[0]?.id or '')

  return (
    <div className="card grid">
      <h2>Hello{observer.firstName ? `, ${observer.firstName}` : ''}!</h2>
      <p>Please <strong>select your upcoming appointment</strong> and enter the corresponding information below. Choose <strong>Continue</strong>, or use the <strong>☰ Menu</strong> in the upper right to proceed.</p>
      <div className="grid two">
        <div>
          <label>Upcoming Appointment</label>
          <select value={selected} onChange={e=>setSelected(e.target.value)}>
            {sorted.map(a => (
              <option key={a.id} value={a.id}>
                {a.teacher} — {a.school} ({a.district}) — {fmt(a.date)} {a.time} [{a.obs}]
              </option>
            ))}
          </select>
          {!sorted.length and <small className="help">No appointments found for {observer.email or 'this user'}.</small>}
        </div>
        <div>
          <label>Additional personnel present during the observation</label>
          <div className="row">
            {["Teacher Assistant","Interventionist","Parent Helper","Other Staff"].map(x => (
              <label key={x} style={{display:'flex',gap:8,alignItems:'center'}}><input type="checkbox" /> {x}</label>
            ))}
          </div>
        </div>
        <div><label>Number of adults present during observation</label><input type="number" min="0" /></div>
        <div><label>Number of children present during observation</label><input type="number" min="0" /></div>
      </div>
      <div className="row"><button className="btn" onClick={onStart} disabled={!selected}>Continue</button></div>
    </div>
  )
}
