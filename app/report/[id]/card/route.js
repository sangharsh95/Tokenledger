import {ImageResponse} from 'next/og'
import {readReport} from '../../../reportDb'
export async function GET(req,{params}){
 const report=await readReport((await params).id)
 if(!report)return new Response(null,{status:404})
 const amount=report.snapshot.savings.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
 return new ImageResponse(h('div',{style:{display:'flex',flexDirection:'column',justifyContent:'space-between',width:'100%',height:'100%',padding:75,background:'#10382f',color:'white',fontSize:46}},
 h('div',null,'Tokenledger / Monthly savings estimate'),
 h('div',{style:{fontSize:amount.length>12?82:124,color:'#a9f4c3'}},amount),
 h('div',null,'Explore the workload breakdown')),{width:1200,height:630})
}
import {createElement as h} from 'react'
