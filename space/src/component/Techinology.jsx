import { useState } from 'react'
import '../App.css'
import { TechinologyDetails } from './TechinologyDetails'
import launchVehicle from "../assets/technology/image-launch-vehicle-portrait.jpg"
import spacePort     from "../assets/technology/image-spaceport-portrait.jpg"
import spaceCapsule  from "../assets/technology/image-space-capsule-portrait.jpg"

const techData = [
  { label: "THE TERMINOLOGY...", title: "LAUNCH VEHICLE", desc: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!", img: launchVehicle },
  { label: "THE TERMINOLOGY...", title: "SPACEPORT",       desc: "A spaceport or cosmodrome is a site for launching or receiving spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our launch site is ideally situated to take advantage of the Earth's rotation.", img: spacePort     },
  { label: "THE TERMINOLOGY...", title: "SPACE CAPSULE",   desc: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule includes a space gym, cinema, and plenty of other activities to keep you entertained.", img: spaceCapsule  },
]

export function Technology() {
  const [active, setActive] = useState(0)

  return (
    <section className="section tech-section" id="technology">
      <h2 className="section-heading"><span>03</span> SPACE LAUNCH 101</h2>

      <div className="tech-layout">

        
        <nav className="num-nav">
          {techData.map((item, index) => (
            <button
              key={index}
              className={`num-label ${active === index ? 'active' : ''}`}
              onClick={() => setActive(index)}
            >
              {index + 1}
            </button>
          ))}
        </nav>

     
        <div className="tech-info">
          <TechinologyDetails
            label={techData[active].label}
            title={techData[active].title}
            desc={techData[active].desc}
          />
        </div>

      
        <div className="tech-img">
          <img
            src={techData[active].img}
            alt={techData[active].title}
          />
        </div>

      </div>
    </section>
  )
}