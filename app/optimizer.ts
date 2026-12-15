import {catalog,rates,tier,type Model} from './catalog'
import {cost,options,type Line} from './engine'

export type Workload=Line & {selection?:string,offPeak?:boolean,route?:boolean}
export const levers=['Model change','Routing','Batch','Cache','Commitment'] as const
export function optimize(row:Workload,commit=false){
 const baseline=cost(row)
 const task=options.Task.indexOf(row.Task)
 const quality=options.Quality.indexOf(row.Quality)
 if(!baseline||task<0||quality<0)return null
 const n=+row['Monthly requests'], x=+row['Input tokens / request'], y=+row['Output tokens / request']
 const current=catalog.find(m=>m.provider===row.Provider&&m.name===row.selection)
 const prefix=Math.floor(x*+row['Repeated prefix (%)']/100)
 function price(m:Model,count:number){
   const p=rates(m,x,row.Provider==='DeepSeek'&&!!row.offPeak)
   const unit=(x*p.input+y*p.output)/1e6
   const list=unit*count
   // Only synchronous requests can receive cache credit in this scenario.
   const queued=p.batch===null?0:Math.floor(count*+row['Can wait 24 hours (%)']/100)
   const batch=queued*unit*(1-(p.batch??1))
   const sync=count-queued
   const hits=Math.floor(sync*.8)
   const writes=sync-hits
   const cache=prefix>=4096&&p.read!==null?
     Math.max(0,(hits*(p.input-p.read)-writes*((p.write??p.input)-p.input))*prefix/1e6):0
   return {m,list,batch,cache,net:Math.max(0,list-batch-cache),level:tier(m,task),unsupported:p.unsupported}
 }
 const original=current?price(current,n):null
 if(original?.unsupported)return null
 const base=original?.list??baseline.total
 const pool=catalog.filter(m=>m.tiers[task]!=='X').map(m=>price(m,n))
   .filter(v=>!v.unsupported&&v.list<=base+1e-10)
   .sort((a,b)=>a.net-b.net||a.list-b.list)
 const eligible=pool.filter(v=>'FBE'.indexOf(v.m.tiers[task])<=quality)
 const best=eligible[0]
 const keep={label:'Keep current rates',model:0,routing:0,batch:0,cache:0,net:base}
 let plan=keep
 if(original&&original.m.tiers[task]!=='X'&&original.net<base)
   plan={...keep,batch:original.batch,cache:original.cache,net:original.net}
 // Full replacement and partial routing compete for the same requests.
 if(best&&best.net<plan.net-1e-10)
   plan={label:'Switch to '+best.m.name,model:Math.max(0,base-best.list),routing:0,batch:best.batch,cache:best.cache,net:best.net}
 const easyCount=Math.floor(n*.3)
 const easy=pool.filter(v=>v.level==='Economy'&&v.list<base).map(v=>price(v.m,easyCount)).sort((a,b)=>a.net-b.net)[0]
 if(row.route&&quality===1&&original&&['Frontier','Balanced'].includes(original.level)&&easy&&easyCount){
   const rest=price(original.m,n-easyCount)
   const net=rest.net+easy.net
   if(net<plan.net-1e-10)
     plan={label:'Route '+easyCount.toLocaleString('en-US')+' easy requests to '+easy.m.name,model:0,routing:Math.max(0,base-rest.list-easy.list),batch:rest.batch+easy.batch,cache:rest.cache+easy.cache,net}
 }
 const extra=commit&&current&&original?.level!=='Preview only'?plan.net*.2:0
 const final=plan.net-extra
 return {base,final,saved:base-final,label:plan.label,parts:[plan.model,plan.routing,plan.batch,plan.cache,extra],
 choices:eligible.slice(0,3), meets:!!best, beforeCommit:plan.net}
}
