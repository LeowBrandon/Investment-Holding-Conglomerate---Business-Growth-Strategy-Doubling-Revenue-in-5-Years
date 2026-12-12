// Currency in RM millions except unit prices. Volumes are annual active equivalents.
const ventures = [
  {name:'Pantry Editions',short:'Pantry',color:'#369981',unit:'buyers',price:6,units:750000,
   ramp:[2,6,12,20,28],variable:82,fixed:[2.5,5,8,11,14],days:45,capital:5,
   description:'Private-label snack ranges for travel retailers and regional chains. Buyers reserve production slots and commit to repeat orders.',
   driver:'750,000 packs per buyer annually',payer:'Retail chains & travel operators',lead:'Food division',staff:'12 to 50',
   test:'Secure two paid orders of 10,000 packs each. Require a reorder within 60 days, ≥18% contribution and ≤45 net working-capital days.',
   risk:'Cocoa inflation or slow sell-through can turn volume into unsold stock. Index ingredients and reserve capacity only against orders.'},
  {name:'Shift Kitchens',short:'Kitchens',color:'#e4ad53',unit:'sites',price:12,units:800*250,
   ramp:[3,12,28,50,75],variable:88,fixed:[2,4.2,7,10,14],days:25,capital:6,
   description:'Prepaid shift meals for factories and business parks. Employers provide the kitchen. MUI runs menus, staffing, safety and service.',
   driver:'800 meals per day × 250 days per site',payer:'Industrial employers',lead:'Hospitality operations',staff:'10 to 45 + site crews',
   test:'Run two sites for eight weeks. Secure minimum orders of 650 meals per day per site, ≤5% waste and ≥12% contribution. Stop for any critical safety breach.',
   risk:'Thin margins leave little room for wage or food shocks. Require monthly price resets and client-funded equipment.'},
  {name:'Corus Revenue Desk',short:'Corus',color:'#8685c0',unit:'hotels',price:0.05,units:140*365*.65*240,
   ramp:[6,20,45,80,120],variable:50,fixed:[2.8,5,8,11,14],days:30,capital:4,
   description:'A shared commercial team for independent hotels. Owners keep their buildings and brands while MUI manages rates, distribution and corporate sales.',
   driver:'140 rooms × 365 days × 65% occupancy × RM240',payer:'Independent hotel owners',lead:'Corus commercial team',staff:'10 to 55',
   test:'Pilot six hotels for 90 days. Require ≥8% improvement in net room revenue before our fee versus matched controls, four renewals and ≥50% contribution.',
   risk:'Owners may reject fees on existing demand. Track matched hotels, channel costs and owner proceeds after fees. Exit if net gain disappears.'}
]
const presets = {
  Downside:{growth:1,volume:60,shock:3},
  Base:{growth:4,volume:100,shock:0},
  Stretch:{growth:5,volume:170,shock:0}
}
function defaults(){
  return {baseline:772,...presets.Base,days:ventures.map(v=>v.days),scale:[100,100,100],price:ventures.map(v=>v.price)}
}
function project(s){
  const cases=ventures.map((v,i)=>{
    const active=s.scale[i]>0
    const outlay=active?v.capital:0
    let cumulative=-outlay, npv=-outlay, wc=0, peak=outlay
    const years=v.ramp.map((n,y)=>{
      const count=n*s.volume*s.scale[i]/10000
      const sales=count*v.units*s.price[i]/1e6
      const variable=sales*(v.variable+s.shock)/100
      // Add support capacity above the planned scale, retain fixed cost on misses.
      const fixed=active?v.fixed[y]*Math.max(1,count/n):0
      const profit=sales-variable-fixed
      const previous=wc
      wc=sales*s.days[i]/365
      const cash=profit-wc+previous
      cumulative+=cash
      peak=Math.max(peak,-cumulative)
      npv+=cash/1.12**(y+1)
      return {count,sales,variable,fixed,profit,wc,cash,cumulative}
    })
    return {...v,years,last:years[4],outlay,peak,npv,roi:peak?100*cumulative/peak:null,
      payback:years.findIndex((_,j)=>years.slice(j).every(t=>t.cumulative>=0))+1}
  })
  const sum=fn=>cases.reduce((t,c)=>t+fn(c),0)
  const outlay=sum(c=>c.outlay)
  const rows=Array.from({length:6},(_,y)=>{
    const core=s.baseline*(1+s.growth/100)**y
    const values=cases.map(c=>y?c.years[y-1].sales:0)
    const added=values.reduce((a,b)=>a+b,0)
    const profit=y?sum(c=>c.years[y-1].profit):0
    const cash=y?sum(c=>c.years[y-1].cash):-outlay
    const cumulative=y?sum(c=>c.years[y-1].cumulative):-outlay
    return {y,core,values,added,total:core+added,profit,cash,cumulative}
  })
  const last=rows[5],target=s.baseline*2
  return {cases,rows,last,target,gap:target-last.total,outlay,
    peak:Math.max(...rows.map(r=>-r.cumulative)),npv:sum(c=>c.npv),
    cagr:100*((last.total/s.baseline)**.2-1)}
}
if(typeof module!=='undefined') module.exports={ventures,defaults,presets,project}
