import '../App.css'
import { CrewDetails } from './CrewsDetails'


export function Crew() {
  return (
    <>
      <section className="section crew-section" id="crew">
        <h2 className="section-heading"><span>02</span> MEET YOUR CREW</h2>
        <input type="radio" className="crew-radio" name="crew" id="crew-0" defaultChecked />
        <input type="radio" className="crew-radio" name="crew" id="crew-1" />
        <input type="radio" className="crew-radio" name="crew" id="crew-2" />
        <input type="radio" className="crew-radio" name="crew" id="crew-3" />
        <div className="crew-layout">
          <div className="crew-info">
            <nav className="dot-nav">
              <label className="dot-label" htmlFor="crew-0"></label>
              <label className="dot-label" htmlFor="crew-1"></label>
              <label className="dot-label" htmlFor="crew-2"></label>
              <label className="dot-label" htmlFor="crew-3"></label>
            </nav>
            <CrewDetails
              id="0"
              role="COMMANDER"
              name="DOUGLAS HURLEY"
              bio="Douglas Gerald Hurley is an American engineer, 
               former United States Marine Corps pilot and former NASA astronaut.
               He launched into space for the third time as commander of Crew Dragon Demo-2."
            />
            <CrewDetails
              id="1"
              role="MISSION SPECIALIST"
              name="MARK SHUTTLEWORTH"
              bio="Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind Ubuntu. 
              Shuttleworth became the first South African to travel to space as a space tourist."
            />
            <CrewDetails
              id="2"
              role="PILOT"
              name="VICTOR GLOVER"
              bio="Pilot on the first operational crew flight of the SpaceX Crew Dragon to the International Space Station.
               Glover is a commander in the U.S. Navy where he pilots an F/A-18."
            />
            <CrewDetails
              id="3"
              role="FLIGHT ENGINEER"
              name="ANOUSHEH ANSARI"
              bio="Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems.
               She was the fourth self-funded space tourist and the first Iranian in space."
            />
          </div>
          <div className="crew-img-wrap">
            <div className="crew-img-panel" id="cimg-0"><div className="crew-avatar">&#x1F468;&#x200D;&#x2708;&#xFE0F;</div></div>
            <div className="crew-img-panel" id="cimg-1"><div className="crew-avatar">&#x1F468;&#x200D;&#x1F4BB;</div></div>
            <div className="crew-img-panel" id="cimg-2"><div className="crew-avatar">&#x1F9D1;&#x200D;&#x1F680;</div></div>
            <div className="crew-img-panel" id="cimg-3"><div className="crew-avatar">&#x1F469;&#x200D;&#x1F680;</div></div>
          </div>
        </div>
      </section>
    </>
  )
}