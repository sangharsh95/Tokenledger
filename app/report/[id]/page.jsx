import {cache} from 'react'
import {notFound} from 'next/navigation'
import {readReport} from '../../reportDb'
import '../../share.css'
const get=cache(readReport)
const usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'})
export async function generateMetadata({params}){
 const {id}=await params
 const data=await get(id)
 if(!data)return {title:'Unknown report'}
 const title=usd(data.snapshot.savings)+' estimated monthly savings | Tokenledger'
 const base=process.env.SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000')
 const image=new URL('/report/'+id+'/card',base).href
 return {title,robots:{index:false,follow:false},openGraph:{title,images:[{url:image,width:1200,height:630}]},twitter:{card:'summary_large_image',title,images:[image]}}
}
export default async function Report({params}){
 const data=await get((await params).id)
 if(!data)notFound()
 const s=data.snapshot
 return <main className="publicReport"><header><strong>Tokenledger</strong><a href="/">Run a new estimate</a></header>
 <small>SHARED ESTIMATE · {data.created_at.slice(0,10)}</small>
 <h1>{usd(s.savings)} saved per month</h1>
 <p>Estimated annual savings of {usd(s.savings*12)} at constant volume. {s.commit?'Includes the assumed 20% commitment where eligible.':'No commitment assumed.'}</p>
 <aside>Monthly spend <h2>{usd(s.current)} → {usd(s.final)}</h2></aside>
 {s.rows.map((r,i)=><article key={i}><small>WORKLOAD {i+1} · {r.task}</small>
 <h3>{r.provider} · {r.model}</h3>
 <p>{r.requests.toLocaleString('en-US')} requests per month · {r.input} input and {r.output} output tokens per request</p>
 <b>{r.change}</b><p>{usd(r.current)} → {usd(r.final)} per month</p>
 {['Model change','Routing','Batch','Cache','Commitment'].map((k,j)=><div key={k}>{k}<b>{usd(r.parts[j])}</b></div>)}</article>)}
 <p>Estimates use the Day 2 price snapshot and provisional quality tiers. Check model quality and pricing before switching. Anyone with this link can view these figures.</p></main>
}
