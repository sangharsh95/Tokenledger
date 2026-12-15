import test from 'node:test'
import assert from 'node:assert/strict'
import {cost,sample,restore} from './app/engine.ts'
test('million-token pricing',()=>assert.deepEqual(cost(sample),{input:96,output:96,total:192}))
test('idle workload',()=>assert.equal(cost({...sample,'Monthly requests':'0'}).total,0))
test('output only',()=>assert.equal(cost({...sample,'Input tokens / request':'0'}).total,96))
test('no premature rounding',()=>assert.equal(cost({...sample,'Monthly requests':'1'}).total,0.0048))
test('invalid inputs',()=>{
 for(const changes of [{'Monthly requests':'-1'},{'Input $ / million':''},{'Repeated prefix (%)':'101'},{'Output tokens / request':'1.2'}])assert.equal(cost({...sample,...changes}),null)
})
test('invalid saved state',()=>assert.deepEqual(restore('{'),[sample]))
