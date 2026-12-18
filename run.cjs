const fs=require('node:fs'), assert=require('node:assert/strict'),run=require('./local.cjs')
const csv=fs.readFileSync('observed.csv','utf8').trim().split(/\r?\n/).slice(1).map(x=>x.split(','))
assert.equal(csv.length,375)
const snapshots={},ids=new Set()
let retained=0,absent=0,passed=0,failed=0
for(const f of ['04','09','10'])for(const p of ['44','65','87'])for(const n of ['32','128','512','2048'])for(const m of ['ref','inline'])for(const t of ['clean','message','signature']){
 const args=[f,p,n,m,t],a=run(args,'.')
 assert(!ids.has(a.fingerprint));ids.add(a.fingerprint)
 assert.equal(new Set(a.rows.map(x=>x.route)).size,5)
 for(const r of a.rows){
  const match=csv.filter(x=>x.slice(0,5).join()===[f,p,n,m,r.route].join())
  assert.equal(match.length,1)
  const x=match[0]
  assert.deepEqual([r.input,r.output,r.present,r.identical],[+x[5],+x[6],x[9]==='retained',x[8]==='true'])
  if(r.present){
   retained++
   assert.deepEqual([r.ec,r.pq],[t!=='message',t==='clean'])
   for(const ok of [r.ec,r.pq])ok?passed++:failed++
  }else{absent++;assert.equal(r.ec,null);assert.equal(r.pq,null)}
 }
 snapshots[args.join('/')]=a
}
console.log({distinctPackets:ids.size,rewrites:absent+retained,retained,absent,passed,failed})
