import {catalog} from './catalog'
import {options,keys} from './engine'
import {optimize} from './optimizer'

export function snapshot(lines,commit){
 if(!Array.isArray(lines)||!lines.length||lines.length>12||typeof commit!=='boolean')throw Error()
 const rows=lines.map(l=>{
  if(!l||!options.Provider.includes(l.Provider)||!keys.every(k=>typeof l[k]==='string'&&l[k].length<=100))throw Error()
  if(['offPeak','route'].some(k=>l[k]!==undefined&&typeof l[k]!=='boolean'))throw Error()
  const model=catalog.find(m=>m.name===l.selection&&m.provider===l.Provider)
  if(l.selection&&!model)throw Error()
  const x=Number(l['Input tokens / request']),y=Number(l['Output tokens / request'])
  const n=Number(l['Monthly requests'])
  if(n>1e9||x>1e6||y>1e6)throw Error()
  const r=optimize(l,commit)
  if(!r||!Number.isFinite(r.final)||r.base>1e10)throw Error()
  return {provider:l.Provider,model:model?.name||'Custom rates',task:l.Task,requests:n,input:x,output:y,
    current:r.base,final:r.final,change:r.label,parts:r.parts}
 })
 const current=rows.reduce((a,r)=>a+r.current,0)
 const final=rows.reduce((a,r)=>a+r.final,0)
 return {rows,current,final,savings:current-final,commit}
}

export function contact(data){
 if(data===null)return null
 if(!data||typeof data.email!=='string'||data.email.length>254||!(/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/).test(data.email))throw Error()
 const out={email:data.email.toLowerCase(),alerts:data.alerts===true,call:data.call===true}
 for(const key of ['company','role','spend']){
  const value=data[key]??''
  if(typeof value!=='string'||value.length>100)throw Error()
  out[key]=value.trim()
 }
 return out
}
