import test from 'node:test'
import assert from 'node:assert/strict'
import {parseDrafts,toLine} from './app/intake.ts'
import {POST} from './app/api/intake/route.ts'
const valid={model:'GPT-6.2 Sol',task:'Chat',quality:'Good enough is fine',requests:40000,input:1200,output:300,prefix:30,batch:20,inferred:['input']}
const parse=(diff={})=>parseDrafts({lines:[{...valid,...diff}]})
test('valid fields become calculator strings',()=>assert.equal(toLine(parse()[0])['Monthly requests'],'40000'))
test('unknown models rejected',()=>assert.throws(()=>parse({model:'fake'})))
test('no fabricated prices',()=>assert.throws(()=>parse({price:1})))
test('reject out-of-range values and fractional counts',()=>{
 for(const diff of [{batch:101},{input:-1},{requests:3.4},{output:'10'},{prefix:null}])assert.throws(()=>parse(diff))
})
test('bad inference markers are rejected',()=>assert.throws(()=>parse({inferred:['secret']})))
test('missing model needs user choice',()=>assert.throws(()=>toLine(parse({model:''})[0])))
test('empty or excessive workload arrays rejected',()=>{
 for(const lines of [[],Array(4).fill(valid)])assert.throws(()=>parseDrafts({lines}))
})
const request=(text='Example support chat')=>new Request('http://localhost/api/intake',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text})})
test('oversized input rejected before budget check',async()=>assert.equal((await POST(request('x'.repeat(1201)))).status,400))
test('server checks quota before Gemini and parses only valid output',async t=>{
 const before={...process.env}
 t.after(()=>{process.env=before})
 process.env.GEMINI_API_KEY='dummy'
 process.env.SUPABASE_URL='https://example.invalid'
 process.env.SUPABASE_SERVICE_ROLE_KEY='dummy'
 let calls=0,allowed=false,raw='invalid'
 t.mock.method(globalThis,'fetch',async url=>{
   if(url.includes('/rpc/'))return Response.json(allowed)
   calls++
   return Response.json({steps:[{type:'model_output',content:[{type:'text',text:raw}]}]})
 })
 assert.equal((await POST(request())).status,429)
 assert.equal(calls,0)
 allowed=true
 assert.equal((await POST(request())).status,502)
 raw=JSON.stringify({lines:[valid]})
 assert.equal((await (await POST(request())).json()).drafts[0].requests,'40000')
})
