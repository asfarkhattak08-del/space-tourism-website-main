import { useState } from 'react';
import '../App.css'
import { DistinationLocation } from './DistinationLocation'


export function Distination() {
  const [active, setActive] = useState(0);

  const distinationData = [
    {
      id: "moon",
      title: "MOON",
      desc: `See our planet as you've never seen it before. A perfect
    relaxing trip away to help regain perspective and come back refreshed.
    While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.`,
      distance: "384,400 KM",
      day: "3 DAYS",
    },
    {
      id: "mars",
      title: "MARS",
      desc: `Don't forget to pack your hiking boots. You'll need them to tackle Olympus Mons,
    the tallest planetary mountain in our solar system. It's two and a half times the size of Everest!`,
      distance: "225 MIL. KM",
      day: "9 MONTHS",
    },
    {
      id: "europa",
      title: "EUROPA",
      desc: `The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover's dream.
    With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation
    in your snug wintery cabin.`,
      distance: "628 MIL. KM",
      day: "3 YEARS",
    },
    {
      id: "titan",
      title: "TITAN",
      desc: `The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home
    (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.`,
      distance: "1.6 BIL. KM",
      day: "7 YEARS",
    },
  ];

  return (
    <>
      <section className="section" id="destination">
        <h2 className="section-heading"><span>01</span> PICK YOUR DESTINATION</h2>
        <input type="radio" className="dest-radio" name="dest" id="dest-moon" defaultChecked />
        <input type="radio" className="dest-radio" name="dest" id="dest-mars" />
        <input type="radio" className="dest-radio" name="dest" id="dest-europa" />
        <input type="radio" className="dest-radio" name="dest" id="dest-titan" />
        <div className="destination-layout">
          <div className="planet-wrap"><div className="planet"></div></div>
          <div className="destination-info">
            <nav className="tab-nav">
              {distinationData.map((item, index) => (
                <button
                  key={index}
                  className={`num-label ${active === index ? 'active' : ''}`}
                  onClick={() => setActive(index)}
                >
                  {index + 1}
                </button>
              ))}

            </nav>

            <DistinationLocation {...distinationData[active]} />


          </div>
        </div>
      </section>
    </>
  )
}