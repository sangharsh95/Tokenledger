import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sample,options} from './app/engine.ts'
import {catalog} from './app/catalog.ts'
import {optimize} from './app/optimizer.ts'
const line={...sample,selection:'GPT-6.2 Sol'}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b)
test('standard Sol workload',()=>near(optimize(line).base,216))
test('invalid count blocks advice',()=>assert.equal(optimize({...line,'Monthly requests':'-2'}),null))
test('zero cost has no savings',()=>near(optimize({...line,'Monthly requests':'0'},true).saved,0))
test('frontier never routes down',()=>{
 const r=optimize({...line,selection:'GPT-6.3 Astra',Quality:options.Quality[0],route:true})
 assert.ok(r.choices.every(c=>c.level==='Frontier'))
 near(r.parts[1],0)
})
test('batch excludes all cache credit even for large prefixes',()=>{
 const r=optimize({...line,'Input tokens / request':'10000','Repeated prefix (%)':'100','Can wait 24 hours (%)':'100'})
 near(r.parts[3],0)
 assert.ok(r.parts[2]>0)
})
test('cache writes reduce gross savings and do not include batch',()=>{
 const r=optimize({...line,Provider:'Anthropic',selection:'Claude Haiku 5.5',Quality:options.Quality[0],'Monthly requests':'100','Input tokens / request':'5000','Repeated prefix (%)':'100','Can wait 24 hours (%)':'50'})
 near(r.parts[3],(40*.09-10*.025)*5000/1e6)
})
test('commitment applies to remaining spend exactly once',()=>{
 const a=optimize(line),b=optimize(line,true)
 near(b.final,a.final*.8)
 near(b.parts[4],a.final*.2)
})
test('custom deals have no commitment',()=>near(optimize(sample,true).parts[4],0))
test('partial routing wins for a cheap balanced incumbent',()=>{
 const r=optimize({...line,Provider:'Mistral',selection:'Mistral Small 4',route:true,'Can wait 24 hours (%)':'0'})
 assert.ok(r.parts[1]>0)
 near(r.parts[0],0)
})
test('no double counting across catalog, quality and tasks',()=>{
 for(const m of catalog)for(const Task of options.Task)for(const Quality of options.Quality){
  const r=optimize({...line,Provider:m.provider,selection:m.name,Task,Quality,route:true,'Input tokens / request':'20000'},true)
  near(r.base,r.final+r.parts.reduce((a,b)=>a+b,0))
  assert.ok(r.final>=0&&r.final<=r.base&&r.parts.every(n=>n>=0))
  assert.equal(r.parts[0]*r.parts[1],0)
  assert.ok(r.choices.length<=3&&r.choices.every(c=>c.level!=='Preview only'))
 }
})
