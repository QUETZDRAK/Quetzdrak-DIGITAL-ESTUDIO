import {useEffect,useState} from 'react'
import {api} from './api'
const TABS={service:'Servicios',project:'Proyectos',plan:'Planes',post:'Novedades',faq:'Preguntas',requests:'Solicitudes y mensajes'}
export default function Admin(){
  const [auth,setAuth]=useState(!!sessionStorage.getItem('token')),[tab,setTab]=useState('service'),[rows,setRows]=useState([]),[edit,setEdit]=useState(null),[msg,setMsg]=useState('')
  const load=()=>api(tab==='requests'?'/admin/requests':'/admin/items').then(d=>{setRows(tab==='requests'?d:d.filter(x=>x.type===tab));setMsg('')}).catch(e=>setMsg(e.message))
  useEffect(()=>{if(auth){setEdit(null);setRows([]);load()}},[auth,tab])
  const run=async f=>{try{await f();setEdit(null);await load()}catch(e){setMsg(e.message)}}
  const login=async e=>{e.preventDefault();try{const d=await api('/login',{method:'POST',body:Object.fromEntries(new FormData(e.target))});sessionStorage.setItem('token',d.token);setMsg('');setAuth(true)}catch(x){setMsg(x.message)}}
  const save=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));d.type=tab;d.featured=!!d.featured;d.published=!!d.published
    run(()=>api('/admin/items'+(edit.id?'/'+edit.id:''),{method:edit.id?'PUT':'POST',body:d}))}
  if(!auth) return <main className="admin"><h2>Acceso privado</h2><form onSubmit={login}><input name="email" type="email" placeholder="Correo" required/><input name="password" type="password" placeholder="Contraseña" required/><button>Entrar</button><p role="alert">{msg}</p></form></main>
  return <main className="admin"><h2>Panel QUETZDRAK</h2>
    <p>{Object.entries(TABS).map(([k,v])=><button key={k} aria-pressed={k===tab} onClick={()=>setTab(k)}>{v}</button>)}<button onClick={()=>api('/logout',{method:'POST'}).finally(()=>{sessionStorage.clear();setAuth(false)})}>Salir</button></p>
    <p role="alert">{msg}</p>
    {tab!=='requests'&&<button onClick={()=>setEdit({published:true})}>Agregar</button>}
    {edit&&<form key={edit.id||'new'} onSubmit={save}>
      <input name="title" placeholder="Título" defaultValue={edit.title} required/><textarea name="body" placeholder="Descripción" defaultValue={edit.body} required/>
      <input name="price" placeholder="Precio (texto)" defaultValue={edit.price||''}/><input name="image" placeholder="URL de imagen" defaultValue={edit.image||''}/>
      <label><input type="checkbox" name="featured" defaultChecked={edit.featured}/> Destacado</label><label><input type="checkbox" name="published" defaultChecked={edit.published}/> Publicado</label><button>Guardar</button></form>}
    {rows.map(r=><article key={r.id}>{tab==='requests'?<><h3>{r.name} ({r.kind})</h3><p>{r.email} {r.phone}</p><p>{r.message}</p>
      <select value={r.status} onChange={e=>run(()=>api('/admin/requests/'+r.id,{method:'PUT',body:{status:e.target.value}}))}>{['nueva','en proceso','cerrada'].map(s=><option key={s}>{s}</option>)}</select></>
      :<><h3>{r.title}</h3><button onClick={()=>setEdit(r)}>Editar</button><button onClick={()=>confirm('¿Eliminar?')&&run(()=>api('/admin/items/'+r.id,{method:'DELETE'}))}>Eliminar</button></>}</article>)}
  </main>
}
