import { useEffect, useState } from 'react'
import './App.css'
import nikitaPhoto from './assets/nikita.jpg.jpeg'

export default function App() {
  const [typed, setTyped] = useState("")
  const [active, setActive] = useState("home")
  const [form, setForm] = useState({ name: "", email: "", msg: "" })
  const [sent, setSent] = useState("")
  useEffect(() => {
    const words = ["Frontend Developer", "React Developer", "UI Designer", "BCA Graduate"]
    let wi = 0, ci = 0, del = false, timer
    const tick = () => {
      const w = words[wi]
      setTyped(w.slice(0, ci))
      if (!del) { ci++; if (ci > w.length) { del = true; timer = setTimeout(tick, 1200); return } }
      else { ci--; if (ci === 0) { del = false; wi = (wi + 1) % words.length } }
      timer = setTimeout(tick, del ? 50 : 100)
    }
    tick()
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    const onScroll = () => {
      const sections = ["home", "about", "skills", "services", "projects", "contact"]
      for (let id of sections) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 150) setActive(id)
      }
    }
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  const sendMsg = (e) => {
    e.preventDefault()
    if (!form.name) return alert("Please enter your name!")
    setSent(`Thank You ${form.name}! Message received ✅ I will reply soon.`)
    setForm({ name: "", email: "", msg: "" })
  }
  const projects = [
    { img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600", title: "🌾 Farmer App", desc: "React + Supabase - Mandi Bhav, Chat, Weather, Crop Tracking." },
    { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600", title: "🛒 E-Commerce UI", desc: "HTML, CSS, JS - Product listing, Cart, Responsive design." },
    { img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=600", title: "💼 Portfolio Website", desc: "This portfolio - Typing effect, Smooth scroll, Dark theme." },
  ]
  return (
    <div>
      <nav>
        <div className="logo">Port<span>folio.</span></div>
        <ul>
          {["home", "about", "skills", "services", "projects", "contact"].map(l => (
            <li key={l}><a href={`#${l}`} className={active === l ? "active" : ""} onClick={() => setActive(l)}>{l.charAt(0).toUpperCase() + l.slice(1)}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn">Hire Me</a>
      </nav>

      {/* HOME - GRID - Photo Side la */}
      <div id="home" style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 380px', alignItems: 'center', gap: '20px', padding: '100px 8% 40px' }}>
        <div>
          <h3>Hello, It's Me</h3>
          <h1>Nikita <span>Jadhav</span></h1>
          <div className="typing">And I'm a <span>{typed}|</span></div>
          <p>BCA Graduate | Frontend Developer from Maharashtra. I build beautiful, fast & responsive websites using HTML, CSS, JavaScript & React. I have built real projects like Farmer App.</p>
          <div className="home-btns">
            <a href="#projects" className="btn">View Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
          <div className="stats">
            <div className="stat"><b>3+</b><p>Projects</p></div>
            <div className="stat"><b>5+</b><p>Technologies</p></div>
            <div className="stat"><b>100%</b><p>Dedication</p></div>
            <div className="stat"><b>BCA</b><p>Graduate</p></div>
          </div>
        </div>
        <div className="photo-wrap" style={{ width: '380px', height: '380px' }}><img src={nikitaPhoto} alt="Nikita Jadhav" /></div>
      </div>

      <section id="about">
        <h2 className="title">About <span>Me</span></h2>
        <div className="about">
          <div className="photo-wrap small"><img src={nikitaPhoto} alt="Nikita" /></div>
          <div className="about-text">
            <h3>Frontend Developer & UI Designer</h3>
            <p>Hi! I'm Nikita Jadhav. I have completed my BCA. I love Web Development. I create modern, mobile-friendly websites using HTML, CSS, JavaScript and React.</p>
            <p>My goal is to get a good IT job and build useful apps for real users.</p>
            <div className="skills"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>React</span><span>Supabase</span><span>Git & GitHub</span></div>
            <br /><a href="/nikita-resume.pdf" download className="btn">Download CV</a>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="title">My <span>Skills</span></h2>
        <div className="cards">
          <div className="card"><div className="icon">🌐</div><h3>HTML & CSS - 95%</h3><p>Pixel-perfect responsive design, Flexbox, Grid, Animations.</p></div>
          <div className="card"><div className="icon">⚡</div><h3>JavaScript - 85%</h3><p>DOM, Fetch API, LocalStorage, ES6+, Logic building.</p></div>
          <div className="card"><div className="icon">⚛️</div><h3>React - 80%</h3><p>Components, Hooks, useState, useEffect, Props, Routing.</p></div>
        </div>
      </section>

      <section id="services">
        <h2 className="title">My <span>Services</span></h2>
        <div className="cards">
          <div className="card"><div className="icon">💻</div><h3>Web Development</h3><p>Fast websites for Business, Portfolio, School, Shop.</p><br /><button className="btn" onClick={() => alert("Contact me for Web Development!")}>Read More</button></div>
          <div className="card"><div className="icon">🎨</div><h3>UI Design</h3><p>Clean, modern and mobile-friendly design. Figma to Code.</p><br /><button className="btn" onClick={() => alert("Contact me for UI Design!")}>Read More</button></div>
          <div className="card"><div className="icon">📱</div><h3>React App</h3><p>Full working web app with React + Supabase - Login, Dashboard.</p><br /><button className="btn" onClick={() => alert("Contact me for React App!")}>Read More</button></div>
        </div>
      </section>

      <section id="projects">
        <h2 className="title">Latest <span>Projects</span></h2>
        <div className="projects">
          {projects.map((p, i) => (
            <div className="proj" key={i}>
              <img src={p.img} alt={p.title} />
              <div><h3>{p.title}</h3><p>{p.desc}</p><a href="https://nikita-portfolio-lovat.vercel.app/" target="_blank" className="btn">View Project</a></div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact">
        <h2 className="title">Contact <span>Me!</span></h2>
        <form className="contact-box" onSubmit={sendMsg}>
          <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <textarea rows="4" placeholder="Your Message" value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} />
          <button className="btn" style={{ width: "100%" }}>Send Message</button>
          {sent && <p style={{ textAlign: "center", marginTop: 12, color: "#00ff88" }}>{sent}</p>}
          <p style={{ textAlign: "center", marginTop: 14 }}>📱 Instagram: @nikita_jadhav_.000 | 📍 Loni Kalbhor, Pune</p>
        </form>
      </section>

      <footer>© 2026 Nikita Jadhav | Made with ❤️ using React</footer>
    </div>
  )
}