export const api=async(path,{method='GET',body}={})=>{
  const t=sessionStorage.getItem('token')
  const r=await fetch(import.meta.env.VITE_API_URL+path,{method,headers:{Accept:'application/json','Content-Type':'application/json',...(t&&{Authorization:'Bearer '+t})},body:body&&JSON.stringify(body)})
  const d=r.status===204?null:await r.json().catch(()=>({}))
  if(!r.ok) throw new Error(d?.message||'No se pudo completar la solicitud.')
  return d
}
