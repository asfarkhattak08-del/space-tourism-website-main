import '../App.css'


export function Hero() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-eyebrow">SO, YOU WANT TO TRAVEL TO</p>
          <h1 className="hero-title">SPACE</h1>
          <p className="hero-body">Let's face it; if you want to go to space, you might as well genuinely go to outer space and not hover kind of on the edge of it. Well sit back, and relax because we'll give you a truly out of this world experience!</p>
        </div>
        <div className="hero-cta">
          <a href="#destination" className="explore-btn">EXPLORE</a>
        </div>
      </section>
    </>
  )
}