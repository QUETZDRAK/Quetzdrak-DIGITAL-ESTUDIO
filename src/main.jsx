import {createRoot} from 'react-dom/client'
import {useEffect,useState} from 'react'
import {api} from './api'
import Admin from './Admin'
import './style.css'
const wa=import.meta.env.VITE_WHATSAPP
const TECH=['React','Vite','Laravel','PostgreSQL','Vercel','Render']
const STEPS=[['Escuchamos','Definimos objetivos y alcance.'],['Diseñamos','Revisas pantallas antes de programar.'],['Construimos','Entregamos avances que puedes probar.'],['Lanzamos y cuidamos','Publicamos y damos soporte.']]

function Form(){
  const [msg,setMsg]=useState('')
  const send=async e=>{e.preventDefault();const f=e.target;setMsg('Enviando…')
    try{await api('/requests',{method:'POST',body:Object.fromEntries(new FormData(f))});f.reset();setMsg('Recibimos tu solicitud.')}catch(x){setMsg(x.message)}}
  return <form onSubmit={send}>
    <select name="kind"><option value="cotizacion">Pedir cotización</option><option value="mensaje">Enviar mensaje</option></select>
    <input name="name" placeholder="Nombre" required/><input name="email" type="email" placeholder="Correo" required/>
    <input name="phone" placeholder="Teléfono (opcional)"/><textarea name="message" rows="5" placeholder="Cuéntanos tu idea" minLength="10" required/>
    <button>Enviar</button><p role="status">{msg}</p></form>
}
function Site(){
  const [items,setItems]=useState([]),[err,setErr]=useState('')
  useEffect(()=>{api('/items').then(setItems).catch(()=>setErr('El contenido no está disponible por ahora.'))},[])
  const of=t=>items.filter(i=>i.type===t)
  const cards=(t,cls)=><div className={cls}>{of(t).map(i=><article key={i.id}>{i.image&&<img src={i.image} alt="" loading="lazy"/>}<h3>{i.title}</h3><p>{i.body}</p>{i.price&&<b>{i.price}</b>}</article>)}</div>
  const featured=of('project').find(i=>i.featured)
  return <>
    <nav><a href="#inicio"><img src="/logo.png" alt=""/>QUETZDRAK</a>{['servicios','portafolio','planes','novedades','contacto'].map(x=><a key={x} href={'#'+x}>{x}</a>)}</nav>
    <header id="inicio"><div><h1>Desarrollamos tus ideas.</h1><p>Technology &amp; Digital Creative Studio. Webs, software, apps e invitaciones digitales.</p><a className="btn" href="#contacto">Pedir cotización</a></div><img src="/logo.png" alt="Logo de QUETZDRAK: dragón que forma una Q"/></header>
    <main>{err&&<p role="alert">{err}</p>}
    <section id="servicios"><h2>Servicios</h2>{cards('service','grid')}</section>
    {featured&&<section className="featured"><h2>{featured.title}</h2><p>{featured.body}</p></section>}
    <section id="portafolio"><h2>Portafolio</h2>{cards('project','grid')}</section>
    <section><h2>Sobre QUETZDRAK</h2><p className="lead">Somos un estudio de tecnología y creatividad digital. Diseñamos y programamos a la medida de cada idea.</p></section>
    <section><h2>Tecnologías</h2><ul className="tech">{TECH.map(t=><li key={t}>{t}</li>)}</ul></section>
    <section><h2>Cómo trabajamos</h2><ol>{STEPS.map(([a,b])=><li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol></section>
    <section id="planes"><h2>Planes</h2>{cards('plan','grid')}</section>
    <section><h2>Preguntas frecuentes</h2>{of('faq').map(f=><details key={f.id}><summary>{f.title}</summary><p>{f.body}</p></details>)}</section>
    <section id="novedades"><h2>Novedades</h2>{of('post').length?cards('post','grid'):<p>Aún no hay publicaciones.</p>}</section>
    <section id="contacto"><h2>Hablemos de tu proyecto</h2><Form/></section></main>
    <footer>© 2026 QUETZDRAK. Todos los derechos reservados.</footer>
    {wa&&<a className="btn wa" href={'https://wa.me/'+wa} target="_blank" rel="noreferrer">WhatsApp</a>}
  </>
}
createRoot(document.getElementById('root')).render(location.pathname.startsWith('/admin')?<Admin/>:<Site/>)
if('serviceWorker' in navigator&&import.meta.env.PROD) navigator.serviceWorker.register('/sw.js')
