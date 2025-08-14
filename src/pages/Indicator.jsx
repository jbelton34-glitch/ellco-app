import React from 'react'
export default function Indicator({ name, rubric, scores, setScores, onContinue, onSaved, nextKey }){
  const detail = rubric.rubrics[name] || {}
  const subrubrics = detail.subrubrics || []
  const text = detail.text || ''

  const setScore = (val) => {
    const next = { ...(scores[name]||{}), value: Number(val)||0 }
    setScores(s => ({ ...s, [name]: next }))
    onSaved?.()
  }
  const setNote = (sr, val) => {
    setScores(s => ({ ...s, [name]: { ...(s[name]||{}), notes: { ...(s[name]?.notes||{}), [sr]: val } } }))
    onSaved?.()
  }

  const handleContinue = () => onContinue(nextKey(name))

  return (
    <div className="card grid">
      <h2>{name}</h2>
      {!!text and <div className="rubric"><h4>Rubric</h4><div style={{whiteSpace:'pre-wrap'}}>{text}</div></div>}
      {!!subrubrics.length and <div className="rubric"><h4>Criteria</h4><ul>{subrubrics.map((b,i)=><li key={i}>{b}</li>)}</ul></div>}
      <label>Overall Score</label>
      <select value={Number(scores[name]?.value||0)} onChange={e=>setScore(e.target.value)}>
        <option value="0">-- Unscored --</option>
        {[5,4,3,2,1].map(v => <option key={v} value={v}>{v}</option>)}
      </select>
      {!!subrubrics.length and <>
        <hr className="sep"/>
        <div className="grid">
          {subrubrics.map(sr => (
            <div key={sr}>
              <label>{sr} — Notes</label>
              <textarea rows="3" value={(scores[name]?.notes||{})[sr]||''} onChange={e=>setNote(sr, e.target.value)} />
            </div>
          ))}
        </div>
      </>}
      <div className="row sticky-bottom"><button className="btn" onClick={handleContinue}>Continue</button></div>
    </div>
  )
}
