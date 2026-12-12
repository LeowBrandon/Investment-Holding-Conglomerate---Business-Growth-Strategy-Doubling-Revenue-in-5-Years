const $=q=>document.querySelector(q)
const fmt=(n,d=1)=>n.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})
const rm=n=>(n<0?'−':'')+'RM'+fmt(Math.abs(n))+'m'
const sign=n=>n<0?'bad':'good'
const dot=c=>'<i class="dot" style="background:'+c+'"></i>'
const routes=['portfolio','ventures','execution','sources']
let state=defaults(),tab=0,view='Chart',route
const icons=[
'M3 18V6m0 12h18M7 13l4-4 3 3 7-8m-5 0h5v5',
'M4 18V9m5 9V4m5 14v-6m5 6V7',
'M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5m-5 0L21 3m-5 1v4h4',
'M20 8c0 2-4 4-8 4S4 10 4 8s4-4 8-4 8 2 8 4ZM4 8v8c0 2 4 4 8 4s8-2 8-4V8M4 12c0 2 4 4 8 4s8-2 8-4']
function metrics(data){
 return data.map(([label,value,sub],i)=>`<div class="metric"><svg viewBox="0 0 24 24" style="background:${['#e2f3eb','#e5f3f2','#fff0d6','#ecebfb'][i]}" stroke="${['#087254','#117877','#ab6816','#6e63a8'][i]}" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg><div><label>${label}</label><strong>${value}</strong><small>${sub}</small></div></div>`).join('')
}
function table(head,body){
 return '<div class="scroll"><table><thead><tr>'+head.map(t=>'<th>'+t+'</th>').join('')+'</tr></thead><tbody>'+body.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function slider(key,name,min,max,step,value){
 return `<div class="slider"><div class="between"><label for="${key}">${name}</label><output id="o${key}" for="${key}"></output></div><input type="range" id="${key}" min="${min}" max="${max}" step="${step}" value="${value}"></div>`
}
const reset='<button class="link" id="reset">Reset all</button>'
const section=(name,subtitle)=>`<div class="intro"><div class="eyebrow">MUI Group &nbsp; / &nbsp; Five-year strategy</div><h1>${name}</h1><p class="copy">${subtitle}</p></div>`
function portfolio(){
 return `<section class="hero"><div class="eyebrow">MUI Group &nbsp; / &nbsp; Five-year strategy</div><h1>The path to <em>2× revenue</em></h1><a href="Proposal.pdf" target="_blank" rel="noopener">Read the investment proposal <span>&rarr;</span></a></section>
 <div id="metrics" class="metrics" aria-live="polite"></div>
 <div class="grid"><section class="panel"><div class="between"><h2>Revenue outlook</h2><div class="pills" id="view"><button>Chart</button><button>Table</button></div></div>
 <div class="legend"><span>${dot('#174f45')}Core business</span>${ventures.map(v=>'<span>'+dot(v.color)+v.short+'</span>').join('')}<span>– – &nbsp;2× target</span></div>
 <div id="plot"></div><div class="note" id="summary"></div></section>
 <section class="panel"><div class="between"><h2>Scenario builder</h2>${reset}</div>
 <div class="pills" id="scenario">${Object.keys(presets).map(k=>'<button>'+k+'</button>').join('')}</div>
 <div class="between"><label for="base">Starting revenue (RM m)</label><input type="number" min="1" max="9999" step="any" id="base" value="${state.baseline}"></div>
 <a href="#sources" class="small">Illustrative baseline · Check sources ›</a>
 ${slider('growth','Core annual growth',-5,12,.5,state.growth)}
 ${slider('volume','Venture volume vs plan',25,200,5,state.volume)}
 ${slider('shock','Variable cost change',-5,8,.5,state.shock)}
 <div class="setting"><label class="toggle"><input type="checkbox" id="terms">Improved contract terms</label><small>Sets cost change to −2 pp and net funding days to 15 / 8 / 15. Uncheck to restore standard terms.</small></div></section></div>
 <section class="panel"><div class="between"><h2>Venture economics</h2><a class="link" href="#ventures">Explore ventures ›</a></div><div id="comparison"></div></section>`
}
function chart(p){
 const mobile=innerWidth<=680,w=mobile?490:720,h=mobile?338:272,bottom=h-34
 const left=mobile?72:62,step=(w-left-6)/6,bw=step*.5
 const limit=Math.max(p.last.total,p.target,...p.rows.map(r=>r.total))
 const tick=Math.ceil(limit/4/(limit>800?100:10))*(limit>800?100:10)
 const y=v=>bottom-v/(tick*4)*(bottom-28)
 let drawing=''
 for(let j=0;j<=4;j++){
   const t=y(j*tick)
   drawing+=`<path d="M${left-6} ${t}H${w}" stroke="#e1e8e3"/><text x="${left-14}" y="${t+4}" text-anchor="end">${fmt(j*tick,0)}</text>`
 }
 const colors=['#174f45',...ventures.map(v=>v.color)]
 p.rows.forEach((r,i)=>{
   const x=left+step*(i+.5)
   let n=0
   const tip='Year '+i+' · '+rm(r.total)+' · Core '+rm(r.core)+' · Ventures '+rm(r.added)
   drawing+='<g tabindex="0" aria-label="'+tip+'"><title>'+tip+'</title>'
   ;[r.core,...r.values].forEach((v,k)=>{
     drawing+=`<rect x="${x-bw/2}" y="${y(n+v)}" width="${bw}" height="${y(n)-y(n+v)}" fill="${colors[k]}"/>`
     n+=v
   })
   drawing+=`<text x="${x}" y="${y(n)-10}" text-anchor="middle" style="font-weight:600;fill:#163f35">${fmt(n,0)}</text><text x="${x}" y="${bottom+24}" text-anchor="middle">${i?'Y'+i:'Start'}</text></g>`
 })
 drawing+=`<path d="M${left-6} ${y(p.target)}H${w}" stroke="#a0652d" stroke-width="1.5" stroke-dasharray="6 5" opacity=".85"/>`
 return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Annual revenue in RM millions. Switch to Table for exact amounts.">${drawing}</svg>`
}
function renderPortfolio(p){
 const r=p.last
 $('#metrics').innerHTML=metrics([
 ['Year 5 revenue',rm(r.total),'<b class="good">'+fmt(r.total/state.baseline,2)+'×</b> starting revenue'],
 ['New annual revenue',rm(r.added),'Year 5 · Three ventures'],
 [p.gap>0?'Gap to target':'Above target',rm(Math.abs(p.gap)),fmt(r.total/p.target*100)+'% of '+rm(p.target)],
 ['Venture profit',rm(r.profit),'Year 5 · Before D&A and tax']])
 $('#plot').innerHTML=view==='Chart'?chart(p):table(['RM m','Core','Pantry','Kitchens','Corus','Total'],p.rows.map(r=>['Y'+r.y,...[r.core,...r.values,r.total].map(n=>fmt(n))]))
 $('#summary').innerHTML=`<b>${fmt(p.cagr)}% group CAGR</b> &nbsp;·&nbsp; ${rm(p.peak)} peak funding &nbsp;·&nbsp; <b class="${sign(p.npv)}">${rm(p.npv)} NPV</b><br>${p.npv<0?'Rework the contracts before scaling.':p.gap>0?'The ventures clear the return hurdle but leave a revenue gap.':'Both hurdles clear. Validate demand before releasing capital.'} Five-year venture NPV at 12%.`
 $('#comparison').innerHTML=table(['Year 5 · RM m','Revenue','Operating cost','Profit','Peak funding','5Y NPV','Cash ROI'],p.cases.map((c,i)=>[dot(c.color)+'<a href="#ventures/'+i+'">'+c.name+'</a>',...[c.last.sales,c.last.sales-c.last.profit,c.last.profit,c.peak,c.npv].map(n=>fmt(n,2)),c.roi===null?'Off':fmt(c.roi)+'%']))
 for(const b of document.querySelectorAll('#scenario button')){
  selected(b,Object.entries(presets[b.textContent]).every(([k,v])=>state[k]===v)&&state.scale.every(x=>x===100)&&state.price.every((x,i)=>x===ventures[i].price)&&state.days.every((x,i)=>x===ventures[i].days))
 }
 for(const b of document.querySelectorAll('#view button'))selected(b,view===b.textContent)
 for(const k of ['growth','volume','shock'])$('#o'+k).textContent=state[k]+(k==='shock'?' pp':'%')
 $('#terms').checked=state.days.every((d,i)=>d===[15,8,15][i])&&state.shock===-2
}
function selected(b,yes){b.classList.toggle('active',yes);b.setAttribute('aria-pressed',yes)}
function casePage(){
 const c=ventures[tab]
 return section('Venture cases','Test a contract, adjust its scale or set volume to zero to remove the entire venture. Changes carry through to the portfolio.')+
 `<div id="tabs" class="pills">${ventures.map((v,i)=>'<button data-id="'+i+'">'+v.name+'</button>').join('')}</div>
 <div class="metrics" id="metrics"></div>
 <div class="grid"><section class="panel case"><div class="eyebrow">${c.lead} · ${c.staff} FTE</div><h2>${c.name}</h2><p class="copy">${c.description}</p>
 <h3>Who pays</h3><p>${c.payer} · ${c.driver}</p>
 <h3>What could break</h3><p>${c.risk}</p>
 <div class="note"><b>Pilot threshold</b><br>${c.test}</div></section>
 <section class="panel"><div class="between"><h2>Deal assumptions</h2>${reset}</div>
 ${slider('scale','Volume multiplier',0,200,5,state.scale[tab])}
 ${tab===2?slider('price','Room revenue fee',2,8,.25,state.price[tab]*100):slider('price','Unit price (RM)',tab?8:3,tab?18:10,.25,state.price[tab])}
 ${slider('days','Net funding days',0,90,1,state.days[tab])}
 <div id="costs" class="note"></div><p class="small">Unit costs follow price proportionally. Test margin pressure separately in the scenario builder.</p><a href="#portfolio">← Return to portfolio</a></section></div>
 <section class="panel"><h2>Annual cash bridge</h2><div id="detail"></div></section>`
}
function renderCase(p){
 const c=p.cases[tab]
 $('#metrics').innerHTML=metrics([['Year 5 sales',rm(c.last.sales),fmt(c.last.count)+' '+c.unit],['Year 5 profit',rm(c.last.profit),'Operating proxy'],['5Y NPV',rm(c.npv),'12% discount rate'],['5Y cash ROI',c.roi===null?'Off':fmt(c.roi)+'%',!c.outlay?'Excluded':c.payback?'Payback in Y'+c.payback:'No payback by Y5']])
 $('#detail').innerHTML=table(['RM m',c.unit,'Sales','Variable','Fixed','Profit','Net WC','Cash flow','Cumulative'],c.years.map((t,i)=>['Y'+(i+1),...Object.values(t).map(n=>fmt(n,2))]))
 $('#costs').innerHTML=`Launch cash <b>${rm(c.outlay)}</b><br>Peak funding <b>${rm(c.peak)}</b><br>Variable cost <b>${c.variable+state.shock}%</b> of sales<br>Portfolio volume <b>${state.volume}%</b>`
 for(const k of ['scale','price','days'])$('#o'+k).textContent=$('#'+k).value+(k==='scale'||(k==='price'&&tab===2)?'%':'')
}
function execution(){
 return section('From pilot to scale','Start with a RM1.2m pilot ceiling inside the launch budgets. Record evidence for each gate before a funding review. Checks are session-only and do not change forecasts.')+
 '<div class="list">'+[2,0,1].map((i,j)=>{
 const c=ventures[i]
 return `<section class="panel" style="--c:${c.color}"><div class="eyebrow">0${j+1} · RM${[.35,.45,.4][i]}m pilot</div><h2>${c.name}</h2><p>${c.test}</p><h3>${c.lead}</h3>
 ${[['Paid orders and repeat demand','Margin and cash thresholds met'],['Two paying sites with minimums','Safety, waste and margin cleared'],['Matched uplift and renewals','Owner net gain and margin cleared']][i].map((t,k)=>`<label class="toggle"><input type="checkbox" id="gate${i}${k}">${t}</label>`).join('')}<div class="note" id="progress${i}"></div></section>`
 }).join('')+'</div><section class="panel"><h2>Capital release schedule</h2>'+
 table(['Window','Accountable owner','Evidence needed'],[['Days 1–30','CFO & counsel','Consolidation, rights, audited baseline, shortlisted buyers'],['Days 31–120','Business leads','Paid pilots and matched economics'],['Months 5–12','Investment committee','Signed terms, positive NPV, liquidity headroom'],['Y2–3','Operations','Renewals, cohort profits, repeatable onboarding'],['Y4–5','Board','Fund only proven clusters, quarterly stop review']])+'</section>'
}
function sources(){
 return section('Research & assumptions','Use the evidence register to distinguish historical observations from planning assumptions.')+`
 <section class="panel case"><h2>Before using the model</h2><p>The RM772m starting point is a rounded illustration. A public stock screen recorded RM161.29m market value and a 0.209 price-to-sales ratio. Their quotient approximates RM772m. Periods and consolidation may differ. Replace this with audited external revenue before any investment decision.</p><a href="research/evidence.md">Open the source register ›</a> &nbsp; · &nbsp; <a href="Proposal.pdf">Investment memo (PDF) ›</a></section>
 <section class="panel case"><h2>Reading the outputs</h2><h3>Recognition</h3><p>External sales only. Pack and meal sales assume MUI controls delivery as principal. Corus earns a fee on room sales. Owner receipts and intra-group transfers are excluded.</p><h3>Returns</h3><p>Annual profit = incremental sales less variable and fixed costs, before depreciation, financing and tax. Cash flow deducts the change in net working capital. Five-year NPV includes upfront launch cash, no terminal value and no working capital release. Cash ROI divides cumulative net cash by the peak annual deficit.</p><h3>Scenario scope</h3><p>Presets restore standard deals while retaining your starting revenue. Above plan, fixed support budgets rise with volume. Below plan they stay committed unless the venture is switched off. No probabilities are assigned.</p></section>`
}
function update(){
 const p=project(state)
 if(route==='portfolio')renderPortfolio(p)
 if(route==='ventures')renderCase(p)
}
const gates={}
function mount(){
 let [page,id]=location.hash.slice(1).split('/')
 route=routes.includes(page)?page:'portfolio'
 if(['0','1','2'].includes(id))tab=Number(id)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+route))
 $('#main').innerHTML=({portfolio,ventures:casePage,execution,sources})[route]()
 if($('#reset'))$('#reset').onclick=()=>{state=defaults();mount()}
 if(route==='portfolio'){
  $('#base').onchange=e=>{if(e.target.value&&e.target.validity.valid)state.baseline=+e.target.value;e.target.value=state.baseline;update()}
  $('#terms').onchange=e=>{state.days=e.target.checked?[15,8,15]:defaults().days;state.shock=e.target.checked?-2:0;$('#shock').value=state.shock;update()}
  document.querySelectorAll('#scenario button').forEach(b=>b.onclick=()=>{state={...defaults(),baseline:state.baseline,...presets[b.textContent]};mount()})
  document.querySelectorAll('#view button').forEach(b=>b.onclick=()=>{view=b.textContent;update()})
 }
 if(route==='ventures')document.querySelectorAll('#tabs button').forEach((b,i)=>{selected(b,i===tab);b.onclick=()=>location.hash='ventures/'+i})
 if(route==='execution')ventures.forEach((_,i)=>{
  const boxes=[0,1].map(k=>$('#gate'+i+k))
  const check=()=>$('#progress'+i).textContent=boxes.every(b=>b.checked)?'Ready for committee review':'Hold · '+boxes.filter(b=>b.checked).length+' of 2 checks'
  boxes.forEach(b=>{b.checked=!!gates[b.id];b.onchange=()=>{gates[b.id]=b.checked;check()}})
  check()
 })
 document.querySelectorAll('input[type=range]').forEach(el=>el.oninput=()=>{
  if(route==='portfolio')state[el.id]=+el.value
  else state[el.id][tab]=+el.value/(el.id==='price'&&tab===2?100:1)
  update()
 })
 update()
}
$('#export').onclick=()=>{
 const p=project(state)
 const rows=[['Starting RM m','Core growth %','Volume %','Cost shock pp','Target','NPV','Peak funding'],[state.baseline,state.growth,state.volume,state.shock,p.target,p.npv,p.peak],
 [],['Year','Core','Pantry','Kitchens','Corus fees','Group RM m','Venture profit','Cash','Cumulative'],
 ...p.rows.map(r=>[r.y,r.core,...r.values,r.total,r.profit,r.cash,r.cumulative])]
 p.cases.forEach((c,i)=>rows.push([],['Venture','Scale %','Price or fee fraction','WC days','Launch','NPV','Peak','ROI %'],[c.name,state.scale[i],state.price[i],state.days[i],c.outlay,c.npv,c.peak,c.roi],['Year',c.unit,'Sales','Variable','Fixed','Profit','WC','Cash','Cumulative'],...c.years.map((t,y)=>[y+1,...Object.values(t)])))
 const url=URL.createObjectURL(new Blob([rows.map(r=>r.map(x=>typeof x==='number'?+x.toFixed(6):x).join(',')).join('\r\n')],{type:'text/csv'}))
 const a=document.createElement('a');a.href=url;a.download='MUI-scenario.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
addEventListener('hashchange',()=>{mount();window.scrollTo(0,0)})
matchMedia('(max-width:680px)').addEventListener('change',update)
mount()
