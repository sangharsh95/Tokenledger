import {test} from 'node:test'
import assert from 'node:assert/strict'
import {catalog,rates,tier} from './app/catalog.ts'
import {options,cost,sample} from './app/engine.ts'
const find=name=>catalog.find(m=>m.name===name)
test('six providers and unique models',()=>{
 assert.equal(new Set(catalog.map(m=>m.name)).size,catalog.length)
 assert.deepEqual([...new Set(catalog.map(m=>m.provider))],options.Provider)
})
test('all task tiers and source links',()=>{
 for(const m of catalog){
   assert.match(m.tiers,/^[FEBX]{6}$/)
   assert.match(m.source,/^https:/)
   assert.ok(m.input>0 && m.output>0)
 }
})
test('Haiku changes all token rates after 100k',()=>{
 const m=find('Claude Haiku 5.5')
 assert.equal(rates(m,100000,false).input,.1)
 assert.equal(rates(m,100001,false).write,.625)
 assert.equal(rates(m,100001,false).output,2.5)
})
test('DeepSeek peak and off-peak are distinct',()=>{
 const m=find('DeepSeek Flash')
 assert.equal(rates(m,400,false).read,.006)
 assert.equal(rates(m,400,true).read,.003)
 assert.equal(m.batch,null)
})
test('long prompts do not use OpenAI short rates',()=>{
 assert.ok(rates(catalog[0],272001,false).unsupported)
})
test('preview models excluded from ratings',()=>assert.equal(tier(catalog.at(-1),1),'Preview only'))
test('standard monthly total excludes potential discounts',()=>{
 const m=find('GPT-6.2 Sol')
 assert.equal(cost({...sample,'Input $ / million':String(m.input),'Output $ / million':String(m.output)}).total,216)
})
