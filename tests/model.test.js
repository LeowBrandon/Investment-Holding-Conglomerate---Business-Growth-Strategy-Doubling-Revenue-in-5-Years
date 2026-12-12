const {test}=require('node:test')
const assert=require('node:assert/strict')
const {project,defaults,presets}=require('../model')
const near=(a,b)=>assert.ok(Math.abs(a-b)<.00001,a+' differs from '+b)
test('base values reconcile to physical delivery and fees',()=>{
  const p=project(defaults())
  near(p.last.values[0],28*750000*6/1e6)
  near(p.last.values[1],75*800*250*12/1e6)
  near(p.last.values[2],120*140*365*.65*240*.05/1e6)
  near(p.last.total,1293.08564)
  near(p.gap,250.91436)
  near(p.last.profit,26.1948)
  near(p.peak,29.500884)
  near(p.npv,-14.155462)
  assert.deepEqual(p.cases.map(c=>c.payback),[0,0,5])
})
test('doubling and positive NPV are separate tests',()=>{
  const s={...defaults(),...presets.Stretch}
  const r=project(s)
  assert.ok(r.gap<0 && r.npv<0)
  const improved=project({...s,shock:-2,days:[15,8,15]})
  near(improved.npv,27.608562)
  near(improved.last.total,r.last.total)
  near(improved.peak,25.097355)
})
test('disabled ventures have no cash or costs',()=>{
  const r=project({...defaults(),baseline:400,growth:0,scale:[0,0,0]})
  near(r.last.total,400)
  near(r.gap,400)
  near(r.npv,0)
  assert.ok(r.cases.every(c=>c.roi===null && !c.outlay))
})
test('cash, annual support and discounts across scenarios',()=>{
  for(const x of Object.values(presets)){
    const p=project({...defaults(),...x})
    near(p.npv,p.rows.reduce((n,r)=>n+r.cash/1.12**r.y,0))
    near(p.last.cumulative,p.rows.reduce((n,r)=>n+r.cash,0))
    for(const c of p.cases){
      near(c.last.fixed,14*Math.max(1,x.volume/100))
      near(c.last.cumulative,c.years.reduce((n,t)=>n+t.profit,-c.outlay)-c.last.wc)
    }
  }
})
test('rate concession reverses hotel decision',()=>{
  const s=defaults()
  s.price[2]=.04
  near(project(s).cases[2].npv,-5.727575)
})
