import test from 'node:test'
import assert from 'node:assert/strict'
import {snapshot,contact} from './app/reportLogic.js'
import {sample} from './app/engine.ts'
test('private text never reaches a public snapshot',()=>{
 const row={...sample,Model:'private',email:'private',company:'private',note:'private'}
 assert.equal(JSON.stringify(snapshot([row],false)).includes('private'),false)
})
test('snapshot rejects invalid amounts',()=>assert.throws(()=>snapshot([{...sample,'Monthly requests':'-5'}],false)))
test('excessive rows rejected',()=>assert.throws(()=>snapshot(Array(13).fill(sample),false)))
test('recipient injection rejected',()=>assert.throws(()=>contact({email:'a@x.org,b@x.org'})))
test('anonymous share stores no contact',()=>assert.equal(contact(null),null))
test('commitment stays optional',()=>assert.equal(snapshot([sample],false).commit,false))

