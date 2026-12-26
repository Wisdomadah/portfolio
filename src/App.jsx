import { useEffect, useState } from 'react'
import './App.css'

const GITHUB = 'https://github.com/Wisdomadah'
const LINKEDIN = 'https://www.linkedin.com/in/wisdom-adah-94257237b'
const EMAIL = 'wisdomadah018@gmail.com'
const COPYRIGHT_YEAR = new Date().getFullYear()
const navItems = [['Home','home'],['About','about'],['Skills','skills'],['Projects','projects'],['Journey','journey'],['Contact','contact']]
const skillGroups = [
  { title:'Frontend', items:['HTML5','CSS3','JavaScript','React','Responsive Web Design'] },
  { title:'Development Tools', items:['Git','GitHub','Visual Studio Code'] },
  { title:'Technical Foundations', items:['DOM Manipulation','Component-Based Development','Debugging','Web Accessibility','Mobile-First Development'] },
]
const projects = [
  {name:'Cleaning Services Website Demo', kind:'Cleaning', description:'A responsive business website prototype that presents residential, commercial and deep-cleaning services while making it easy for prospective customers to understand offerings and submit a quote enquiry.', problem:'Small service businesses need a polished, trustworthy web presence that explains their services and gives potential customers a clear path to an enquiry.', features:['Responsive service presentation','Business-focused information architecture','Quote-request interface','Trust-building service sections'], technologies:['HTML','CSS','JavaScript','Responsive Design'], url:'https://capable-sundae-49b241.netlify.app'},
  {name:'Roofing Website', kind:'Roofing', description:'A roofing-business experience featuring service information and an interactive quote flow that demonstrates preliminary cost exploration and customer request handling.', problem:'Roofing customers often need a clearer starting point for understanding service options and preparing an initial quote request.', features:['Roofing preset experience','Interactive preliminary quote calculator','Service and scope selections','Quote-request flow'], technologies:['HTML','CSS','JavaScript','Responsive Design'], url:'https://prismatic-belekoy-5b5579.netlify.app/?preset=roofing'},
]
const journey = [
  ['Computer Science foundation','Studying Computer Science at the University of Calabar, Nigeria.'],['Web fundamentals','Building a foundation in HTML and CSS, semantic structure and modern layout techniques.'],['Programming','Developing JavaScript skills for browser logic, DOM manipulation and interactive interfaces.'],['Responsive development','Applying mobile-first and responsive design principles across practical layouts.'],['React','Learning component-based development and applying React in practical project work.'],['Real-world projects','Creating business-oriented websites that address presentation, usability and customer enquiry needs.'],
]

function Arrow(){ return <span aria-hidden="true" className="arrow">↗</span> }
function SectionHeading({eyebrow,title,text}) {
  return <header className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p className="section-copy">{text}</p>}</header>
}
function ProjectPreview({project}) {
  const cleaning=project.kind==='Cleaning'
  return <div className={`project-preview ${cleaning?'cleaning-preview':'roofing-preview'}`} aria-hidden="true">
    <div className="preview-browser supplied-preview">
      <div className="browser-bar"><i/><i/><i/></div>
      <img
        src={cleaning ? '/project-cleaning.png' : '/project-roofing.jpeg'}
        alt=""
        loading="lazy"
      />
    </div>
  </div>
}

function App() {
  const [menuOpen,setMenuOpen]=useState(false)
  const [formData,setFormData]=useState({name:'',email:'',subject:'',message:''})
  const [submitState,setSubmitState]=useState('idle')
  const [submitError,setSubmitError]=useState('')
  const accessKey=import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()
  const formConfigured=Boolean(accessKey && accessKey !== 'your_access_key_here')
  const cvUrl='/Adah-Wisdom-Chukwunweikem-CV.pdf'
  useEffect(()=>{ const close=()=>setMenuOpen(false); window.addEventListener('resize',close); return()=>window.removeEventListener('resize',close)},[])

  const handleContactChange=(event)=>{
    const {name,value}=event.target
    setFormData(current=>({...current,[name]:value}))
    if(submitState==='success'){
      setSubmitState('idle')
    }else if(submitState==='error'){
      setSubmitState('idle')
      setSubmitError('')
    }
  }

  const submitContact=async(event)=>{
    event.preventDefault()
    if(submitState==='sending') return

    const name=formData.name.trim()
    const email=formData.email.trim()
    const subject=formData.subject.trim()
    const message=formData.message.trim()
    if(!name || !email || !subject || !message){
      setSubmitError('Please complete all required fields.')
      setSubmitState('error')
      return
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      setSubmitError('Please enter a valid email address.')
      setSubmitState('error')
      return
    }
    if(!formConfigured){
      setSubmitError('The contact service is not configured for this deployment. Please use the direct email link or try again later.')
      setSubmitState('error')
      return
    }

    setSubmitState('sending')
    setSubmitError('')
    try{
      const response=await fetch('https://api.web3forms.com/submit',{
        method:'POST',
        headers:{'Content-Type':'application/json','Accept':'application/json'},
        body:JSON.stringify({
          access_key:accessKey,
          name,
          email,
          subject,
          message,
          from_name:'Portfolio Contact Form',
        }),
      })
      let result
      try{
        result=await response.json()
      }catch{
        throw new Error('Web3Forms returned an unexpected response. Please try again.')
      }
      if(!response.ok || result?.success !== true){
        throw new Error(result?.message || 'Web3Forms could not deliver your message.')
      }
      setFormData({name:'',email:'',subject:'',message:''})
      setSubmitState('success')
    }catch(error){
      setSubmitError(error instanceof Error ? error.message : 'The message could not be sent. Please try again.')
      setSubmitState('error')
    }
  }

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <nav className="nav" aria-label="Primary navigation">
      <a className="brand" href="#home" aria-label="Adah Wisdom portfolio home">AW<span>.</span></a>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={()=>setMenuOpen(!menuOpen)}><span/><span/><b className="sr-only">Toggle navigation</b></button>
      <div id="nav-links" className={`nav-links ${menuOpen?'open':''}`}>{navItems.map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}</div>
      {cvUrl ? <a className="nav-cv" href={cvUrl} download>Download CV <Arrow/></a> : <span className="nav-cv disabled" title="CV will be available when the PDF is provided">CV coming soon</span>}
    </nav>
    <main id="main">
      <section className="hero" id="home">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="availability"><i/> Available for opportunities</p>
            <h1>Building digital experiences that make an impact<span>.</span></h1>
            <p className="hero-intro">I’m <strong>Adah Wisdom Chukwunweikem</strong>, a Junior Frontend Developer building responsive, accessible and user-focused web experiences.</p>
            <div className="hero-actions"><a className="button primary" href="#projects">View projects <Arrow/></a>{cvUrl?<a className="button secondary" href={cvUrl} download>Download CV</a>:<button className="button secondary" type="button" disabled title="Add Adah-Wisdom-CV.pdf to activate this download">CV available soon</button>}<a className="text-link" href="#contact">Contact me <Arrow/></a></div>
            <div className="strengths" aria-label="Core strengths"><span>HTML &amp; CSS</span><span>JavaScript</span><span>React</span><span>Responsive UI</span></div>
          </div>
          <div className="code-window" aria-label="Frontend code visual">
            <div className="window-bar"><div><i/><i/><i/></div><span>interface / portfolio.tsx</span></div>
            <div className="code-body"><div className="line-numbers">01<br/>02<br/>03<br/>04<br/>05<br/>06<br/>07<br/>08</div><pre><code><b>const</b> developer = {'{'}{'\n'}  name: <em>'Adah Wisdom'</em>,{'\n'}  role: <em>'Frontend Developer'</em>,{'\n'}  focus: [<em>'UI'</em>, <em>'Accessibility'</em>],{'\n'}  stack: [<em>'React'</em>, <em>'JavaScript'</em>],{'\n'}{'}'};{'\n'}{'\n'}developer.build();</code></pre></div>
            <div className="window-status"><span><i/> ready</span><span>Ln 8, Col 18</span></div>
          </div>
        </div>
      </section>
      <section className="section about" id="about"><SectionHeading eyebrow="01 / About" title="A practical approach to frontend engineering."/><div className="about-grid"><p className="about-lead">I’m building a strong foundation in Computer Science while turning web technologies into useful, responsive digital experiences.</p><div className="about-copy"><p>As a Computer Science student at the University of Calabar, I’m developing the technical foundations and engineering habits needed to create dependable interfaces. I’m especially interested in frontend engineering and how thoughtful implementation can improve everyday products.</p><p>My practical project work has involved building business-oriented websites, responsive layouts and interactive frontend flows. I’m focused on continuously improving my craft, learning React in practical contexts, and growing into a well-rounded software engineer capable of contributing to real-world teams.</p><div className="about-meta"><span><small>Based in</small>Nigeria</span><span><small>Education</small>University of Calabar</span><span><small>Expected graduation</small>2028</span></div></div></div></section>
      <section className="section" id="skills"><SectionHeading eyebrow="02 / Skills" title="The tools I use to build for the web." text="A developing, practical skill set with room to grow through real projects and engineering collaboration."/><div className="skill-grid">{skillGroups.map((group,index)=><article className="skill-card" key={group.title}><div className="skill-number">0{index+1}</div><h3>{group.title}</h3><ul>{group.items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div></section>
      <section className="section projects" id="projects"><SectionHeading eyebrow="03 / Selected work" title="Projects built around real-world needs." text="A selection of practical web experiences, presented with an honest view of the problems and capabilities demonstrated."/><div className="project-list">{projects.map((project,index)=><article className="project-card" key={project.name}><ProjectPreview project={project}/><div className="project-info"><div className="project-index">PROJECT 0{index+1}</div><h3>{project.name}</h3><p>{project.description}</p><div className="problem"><small>PROBLEM ADDRESSED</small><p>{project.problem}</p></div><div className="feature-row"><small>FEATURES DEMONSTRATED</small><ul>{project.features.map(feature=><li key={feature}>{feature}</li>)}</ul></div><div className="tags">{project.technologies.map(technology=><span key={technology}>{technology}</span>)}</div><a className="project-link" href={project.url} target="_blank" rel="noreferrer">Live demo <Arrow/></a></div></article>)}</div></section>
      <section className="section" id="journey"><SectionHeading eyebrow="04 / Journey" title="Learning through building." text="My development journey is ongoing; the milestones below describe my path without overstating experience."/><div className="timeline">{journey.map(([title,text],index)=><article key={title}><div className="timeline-marker">0{index+1}</div><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></section>
      <section className="section capabilities"><SectionHeading eyebrow="05 / Capabilities" title="How I can contribute."/><div className="capability-grid">{['Build responsive websites','Develop modern user interfaces','Convert designs into functional websites','Create business websites','Build interactive frontend experiences','Improve website usability','Maintain and improve existing websites'].map((item,index)=><article key={item}><span>0{index+1}</span><p>{item}</p></article>)}</div></section>
      <section className="section contact" id="contact">
        <SectionHeading eyebrow="06 / Contact" title="Let’s build something useful." text="Open to international remote opportunities, internships, freelance projects and engineering collaborations."/>
        <div className="contact-grid">
          <div className="contact-details"><p>Professional email address</p><a href={`mailto:${EMAIL}`}>{EMAIL} <Arrow/></a><p>GitHub</p><a href={GITHUB} target="_blank" rel="noreferrer">github.com/Wisdomadah <Arrow/></a><p>LinkedIn</p><a href={LINKEDIN} target="_blank" rel="noreferrer">linkedin.com/in/wisdom-adah-94257237b <Arrow/></a></div>
          <form className="contact-form" onSubmit={submitContact} noValidate>
            {submitState==='success' && <div className="form-status success" role="status" aria-live="polite">Thank you — your message was sent successfully.</div>}
            {submitState==='error' && <div className="form-status error" role="alert" aria-live="assertive">{submitError}</div>}
            <label>Full name<input name="name" value={formData.name} onChange={handleContactChange} autoComplete="name" required/></label>
            <label>Email address<input name="email" type="email" value={formData.email} onChange={handleContactChange} autoComplete="email" required/></label>
            <label>Subject<input name="subject" value={formData.subject} onChange={handleContactChange} required/></label>
            <label>Message<textarea name="message" rows="5" value={formData.message} onChange={handleContactChange} required/></label>
            <button className="button primary" type="submit" disabled={submitState==='sending'}>{submitState==='sending' ? 'Sending message...' : 'Send message'} <Arrow/></button>
          </form>
        </div>
      </section>
    </main>
    <footer><div className="footer-brand"><a className="brand" href="#home">AW<span>.</span></a><p>Adah Wisdom Chukwunweikem<br/>Junior Frontend Developer</p></div><div className="footer-links">{navItems.slice(0,5).map(([label,id])=><a key={id} href={`#${id}`}>{label}</a>)}</div><div className="footer-social"><a href={GITHUB} target="_blank" rel="noreferrer">GitHub <Arrow/></a><a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow/></a></div><p className="copyright">© {COPYRIGHT_YEAR} Adah Wisdom Chukwunweikem</p></footer>
  </>
}
export default App
