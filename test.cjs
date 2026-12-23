const assert=require('node:assert/strict')
const script=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const elements={policy:{selectedIndex:0,options:['First come','Shortest first','Longest first'].map(value=>({value}))}}
const document={querySelectorAll:()=>[],getElementById:id=>elements[id]??={}}
const app=Function('document',script+';return {compute,$,get:()=>report}')(document)
const set=(id,value)=>app.$(id).value=value
function run(...lines){app.compute(lines);return app.get()}
set('cores',2)
let plans=run('0,5','0,3','0,2')
assert.deepEqual(plans.map(p=>p.span),[5,7,5])
assert.equal(plans[0].utilization,1)
assert.equal(run('5,2')[0].span,7)
assert.throws(()=>run('1,0'))
