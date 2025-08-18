import React, { useMemo, useState } from 'react'
import { to24h } from '../utils/time24.js'
import data from '../indicators.json'

export default function Home({ observer, adminEmail, meta, setMeta, onStart }){
  // Use || not "or"
  const local = (()=>{ 
    try { 
      return JSON.parse(localStorage.getItem('appointments')) || [] 
    } catch { 
      return [] 
    } 
  })();

  const fallback = [
    {id:'APT-0001', observerEmail:'mbratschhines@ufl.edu', teacher:'Smith, Jane', district:'Alachua', school:'Pine Grove Elementary', address:'123 Oak St, Gainesville, FL', room:'104', gradeLevel:'VPK', date:'2025-09-16', startTime_24h:'09:00', endTime_24h:'12:00', obs:'Obs-O1'}
  ]
  const all = (local && local.length) ? local : fallback

  const isAdmin = (observer.email || '').toLowerCase() === (adminEmail || '').toLowerCase()
  const email = (observer.email || '').toLowerCase()

  // Use || not "or"
  const appts = useMemo(() => 
    isAdmin ? all : all.filter(a => (a.observerEmail || '').toLowerCase() === email)
  , [all, isAdmin, email])

  const sorted = useMemo(() => [...appts].sort((a,b) => a.date.localeCompare(b.date)), [appts])

  // Use || not "or"
  const [selected, setSelected] = useState(sorted[0]?.id || '')
  const [numOtherAdults, setNumOtherAdults] = useState(meta.numOtherAdults || 0)

  const onPick = (id)=>{
    setSelected(id)
    const a = sorted.find(x=>x.id===id)
    if(a){
      setMeta({
        ...meta,
        appointmentId:a.id, school:a.school, district:a.district, teacher:a.teacher, obsLabel:a.obs,
        address:a.address || '', room:a.room || '', gradeLevel:a.gradeLevel || '', numOtherAdults
      })
    }
  }

  const tip = (a)=>`Teacher: ${a.teacher}
District: ${a.district}
School: ${a.school}
Address: ${a.address||''}
Room#: ${a.room||''}
Grade Level: ${a.gradeLevel||''}
Observation: ${a.obs}`

  const firstName = observer.firstName || 'Data Collector'

  return (
    <div className="card grid">
      <h2>Hello, {firstName}</h2>
      <p>Select your upcoming appointment and enter the information below. Choose <strong>Continue</strong> or use the <strong>Menu</strong> in the upper right corner to proceed.</p>
      <div className="grid">
        <label>Scheduled appointment</label>
        <div className="tooltip">
          <select value={selected} onChange={e=>onPick(e.target.value)}>
            {sorted.map(a => (
              <option key={a.id} value={a.id}>
                {a.date} • {to24h(a.startTime_24h, a.endTime_24h)} • {a.teacher} • {a.school} • {a.obs}
              </option>
            ))}
          </select>
          <div className="tip">
            {selected ? tip(sorted.find(x=>x.id===selected)||{}) : 'Hover to see appointment details'}
          </div>
        </div>

        <label>Number of other adults present during the observation</label>
        <select value={numOtherAdults} onChange={e=>{ 
          const v=Number(e.target.value); 
          setNumOtherAdults(v); 
          setMeta({...meta, numOtherAdults:v}) 
        }}>
          {[0,1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>
      <div className="row right">
        <button className="btn" onClick={()=>onStart(Object.keys(data)[0])}>Continue</button>
      </div>
    </div>
  )
}
