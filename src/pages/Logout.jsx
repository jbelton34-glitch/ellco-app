import React from 'react'
export default function Logout({ onBeginNext, onLogout }){
  return (
    <div className="card grid">
      <h2>Logout</h2>
      <p>Your scores have been submitted. Would you like to begin your next observation session or log out?</p>
      <div className="row">
        <button className="btn secondary" onClick={onBeginNext}>Begin Next Session</button>
        <button className="btn warn" onClick={onLogout}>Log Out</button>
      </div>
    </div>
  )
}
