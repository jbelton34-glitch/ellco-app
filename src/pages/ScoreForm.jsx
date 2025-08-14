import React, { useMemo } from 'react'
import * as XLSX from 'xlsx'

export default function ScoreForm({ rubric, scores, onGotoIndicator, onSubmit }){
  const sections = rubric.sections
  const get = (n)=>Number(scores[n]?.value||0)
  const totals = useMemo(()=>{
    const secRows = Object.entries(sections).map(([sec, inds])=>{
      const subtotal = inds.reduce((a,n)=>a+get(n),0)
      const avg = inds.length ? (subtotal/inds.length) : 0
      return {sec, inds, subtotal, avg: Number(avg.toFixed(2))}
    })
    const total = Object.values(sections).flat().reduce((a,n)=>a+get(n),0)
    return { secRows, total }
  }, [scores, sections])

  const exportCSV = () => {
    const lines = []
    lines.push(['Indicator','Score'].join(','))
    Object.entries(scores).forEach(([ind, val])=>{
      lines.push([ind, Number(val.value||0)].join(','))
    })
    const blob = new Blob([lines.join('\n')], {type:'text/csv;charset=utf-8;'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ellco_observations.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  const exportXLSX = () => {
    const rows = []
    Object.entries(scores).forEach(([ind, val])=> rows.append({ Indicator: ind, Score: Number(val.value||0) }))
    const ws = XLSX.utils.json_to_sheet(rows)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Observations')
    XLSX.writeFile(wb, 'ellco_observations.xlsx')
  }

  return (
    <div className="card grid">
      <h2>Score Form</h2>
      {totals.secRows.map(s => (
        <div key={s.sec} className="card">
          <div className="row" style={{justifyContent:'space-between'}}>
            <h3 style={{margin:'0 0 8px 0'}}>{s.sec}</h3>
            <div>
              <strong>Subtotal:</strong> {s.subtotal} &nbsp; | &nbsp; <strong>Average Subscale Score:</strong> {s.avg}
            </div>
          </div>
          <ul style={{marginTop:8}}>
            {s.inds.map(n => (
              <li key={n} style={{margin:'6px 0'}}>
                {n} — <em>Score:</em> <strong>{get(n)}</strong> &nbsp;
                <button className="btn secondary" onClick={()=>onGotoIndicator(n)}>Edit</button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="row">
        <button className="btn secondary" onClick={exportCSV}>Export CSV</button>
        <button className="btn secondary" onClick={exportXLSX}>Export Excel</button>
        <button className="btn success" onClick={onSubmit}>Submit Scores</button>
      </div>
    </div>
  )
}
