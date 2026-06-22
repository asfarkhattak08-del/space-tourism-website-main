import { useState } from 'react'         
import './App.css'

import { Hero }        from './component/Hero'          
import { Distination } from './component/Distination'   
import { Crew }        from './component/Crew'          
import { Technology }  from './component/Techinology'   

function App() {
  const [page, setPage] = useState('home')

  return (
    <>
      <nav className="navbar">
        <div className="nav-logo">
          <svg viewBox="0 0 48 48" fill="none" width="48" height="48">
            <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="2"/>
            <circle cx="24" cy="24" r="8" fill="white"/>
            <line x1="24" y1="1"  x2="24" y2="16" stroke="white" strokeWidth="2"/>
            <line x1="24" y1="32" x2="24" y2="47" stroke="white" strokeWidth="2"/>
            <line x1="1"  y1="24" x2="16" y2="24" stroke="white" strokeWidth="2"/>
            <line x1="32" y1="24" x2="47" y2="24" stroke="white" strokeWidth="2"/>
          </svg>
        </div>
        <div className="nav-line"></div>
        <ul className="nav-links">
          {/* FIX 4: active class is now dynamic */}
          <li className={page === 'home' ? 'active' : ''}>
            <button onClick={() => setPage('home')}>
              <span>00</span> HOME
            </button>
          </li>
          <li className={page === 'destination' ? 'active' : ''}>
            <button onClick={() => setPage('destination')}>
              <span>01</span> DESTINATION
            </button>
          </li>
          <li className={page === 'crew' ? 'active' : ''}>
            <button onClick={() => setPage('crew')}>
              <span>02</span> CREW
            </button>
          </li>
          <li className={page === 'technology' ? 'active' : ''}>
            <button onClick={() => setPage('technology')}>
              <span>03</span> TECHNOLOGY
            </button>
          </li>
        </ul>
      </nav>

      {page === 'home'        && <Hero />}
      {page === 'destination' && <Distination />}
      {page === 'crew'        && <Crew />}
      {page === 'technology'  && <Technology />}
    </>
  )
}

export default App