import React, { useMemo, useState } from 'react'
export default function Welcome({ observer, setObserver, onContinue }){
  const [fullName, setFullName] = useState(observer.lastName && observer.firstName ? `${observer.lastName}, ${observer.firstName}` : '')
  const [email, setEmail] = useState(observer.email||'')
  const firstName = useMemo(()=>{
    const parts = fullName.split(',').map(s=>s.trim())
    return parts[1] || ''
  },[fullName])
  return (
    <div className="card grid">
      <h1>Welcome to the Micro Study Pre‑K Observation App.</h1>
      <p>Thank you for assisting in the evaluation of early literacy environments. This tool allows you to enter scores and notes for competency indicators based on classroom observations. Your scores will auto-populate the summary form and can be <strong>updated in the form</strong>.</p>
      <div className="grid two">
        <div><label>Your Full Name (ex., Black, Sydney)</label><input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your Full Name (ex., Black, Sydney)" /></div>
        <div><label>Your E-mail Address</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your E-mail Address" /></div>
      </div>
      <div className="row">
        <button className="btn" onClick={()=>{ setObserver({ firstName, lastName: (fullName.split(',')[0]||'').trim(), email }); onContinue(); }}>Continue</button>
      </div>
    </div>
  )
}
