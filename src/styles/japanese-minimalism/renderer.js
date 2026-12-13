/* Private scope for the japanese-minimalism renderer: only the styles registry is exported. */
(() => {
let jpExpanded=true;
const jpNumber=i=>`<span class="number">${String(i).padStart(2,'0')}</span>`;
function jpSheet(kicker,title,place,context,content){
 const name=appNames[app]||'Component';
 const exit='../'+(returnTo||'showroom.html?app='+(appNames[app]?app:'system'));
 return `<a class="skip" href="#main">Skip to content</a>
 <header class="top"><div class="shell masthead"><a class="brand" target="_top" href="${exit}" aria-label="${name} — return to showroom"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${name}</a><div class="date"><span>08 DEC 2026</span><span>Simulation</span></div></div></header>
 <div class="shell" id="main" tabindex="-1">
 <header class="intro"><div><p class="kicker">${kicker}</p><h1>${title}</h1></div>
 <p class="location"><strong>${place}</strong>${context}</p></header>
 ${content}
 <footer class="footer"><span>Fictional dataset · Japanese Functional Minimalism</span>
 <div class="links">${btn('Reset','reset')}<a target="_top" href="../styles/japanese-minimalism.html${retQ}">Style notes ↗</a></div></footer></div>`;
}
if(style==='japanese-minimalism'){
 root.addEventListener('change',e=>{
  if(e.target.id==='notice'){run('alerts');root.querySelector('#notice').focus({preventScroll:true})}
 });
 root.addEventListener('toggle',e=>{
  if(e.target.matches('.secondary'))jpExpanded=e.target.open;
  report();
 },true);
}
function jpPulse(){
 const today=state.range==='today',celsius=state.units==='c',values=energyValues();
 const max=today ? .6 : 1.2, peak=Math.max(...values);
 const bars=values.map((n,i)=>{
  const label=today?String(i*2).padStart(2,'0')+':00':'Sample '+(i+1);
  return `<div class="bar-slot"><div class="jp-bar${n===peak?' peak':''}" style="--v:${100*n/max}%" title="${label} · ${+n.toFixed(3)} kWh"></div></div>`;
 }).join('');
 const ticks=today?['00','06','12','18','24']:['1','4','7','10','12'];
 const content=`<section class="weather" aria-labelledby="weather-title"><div><h2 class="section-title" id="weather-title"><span class="number">01</span>Weather</h2><div class="weather-reading"><svg class="weather-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M16 43a12 12 0 0 1 1-24 19 19 0 0 1 35 1 12 12 0 0 1 8 23Z"/><path d="m25 51-6 10m21-10-6 10m21-10-6 10m-15 4-5 8m21-8-5 8" stroke="#596d5c"/></svg><div class="temp metric" role="status">${celsius?'12':'54'}<span class="unit">${celsius?'°C':'°F'}</span></div></div><div class="weather-meta"><span class="condition">Light rain</span><span class="small-label">Current reading</span></div></div><div class="weather-side"><div><p class="small-label">Relative humidity</p><div class="humidity"><strong>82<span>%</span></strong><span class="small-label">RH</span></div></div><fieldset><legend class="field-label">Temperature unit</legend><div class="switch">${btn('°C','units','c',celsius)}${btn('°F','units','f',!celsius)}</div></fieldset></div></section>
 <details class="secondary" ${jpExpanded?'open':''}><summary><span><i class="chev" aria-hidden="true"></i>Energy and system readings</span><span class="hint">02 — 03</span></summary>
 <div class="reading-grid"><section class="energy" aria-labelledby="energy-title">
 <h2 id="energy-title" class="section-title">${jpNumber(2)}Energy consumption</h2>
 <div class="energy-head"><div role="status"><div class="total">${values.reduce((sum,n)=>sum+n,0).toFixed(2)} <small>kWh</small></div>
 <p class="period">${today?'Today':'Week sample'} · total</p></div>
 <fieldset><legend class="sr-only">Reporting period</legend><div class="switch">${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</div></fieldset></div>
 <div role="img" aria-label="Consumption in kWh per ${today?'two hours':'sample'}: ${values.map(n=>+n.toFixed(3)).join(', ')}">
 <div class="chart-unit">kWh / ${today?'2 hours':'sample'}</div><div class="chart-grid">
 <div class="axis">${[3,2,1,0].map(n=>`<span>${+(n*max/3).toFixed(1)}</span>`).join('')}</div>
 <div class="plot" style="--n:12">${bars}</div><div class="ticks">${ticks.map(t=>`<span>${t}</span>`).join('')}</div></div></div></section>
 <section class="systems" aria-labelledby="system-title"><h2 class="section-title" id="system-title"><span class="number">03</span>System status</h2><ul class="status-list"><li><span class="dot" aria-hidden="true"></span><span class="status-label">Network</span><span class="status-text">Operational</span></li><li><span class="dot" aria-hidden="true"></span><span class="status-label">Heating</span><span class="status-text">Operational</span></li><li class="delay"><span class="dot" aria-hidden="true"></span><span class="status-label">Transit</span><span class="status-text">Delay reported</span></li></ul><div class="notice"><strong>Rail service</strong><p>15-minute delay (simulation).</p></div><label class="notice-toggle"><input type="checkbox" id="notice" ${state.alerts?'checked':''}>Show travel notice</label></section></div></details>`;
 return jpSheet('Daily information','At a glance.','Northbank','Fixed fictional readings',content);
}
function jpLibrary(items,filters,detail,rows){
 const daily=app==='daily',noun=daily?'stories':'records';
 const count=`<span role="status">${items.length} ${noun} · ${state.saved.length} saved</span>`;
 const search=`<section class="jp-search"><h2 class="section-title">${jpNumber(1)}Find ${noun}</h2>${filters}</section>`;
 const edition=daily?(detail||`<div class="article-list">${items.map(d=>`<article>
 <div class="byline"><span>${d[1]}</span> <span>${d[3]}</span></div><div><h3><button class="text-button" data-action="select" data-value="${d[0]}">${d[2]}</button></h3><p>${d[4]}</p></div>
 ${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching stories.</p>'}</div>`):
 `<div class="reading-grid"><div>${rows}</div><aside class="systems"><h2 class="section-title">${jpNumber(3)}Record details</h2>${detail}</aside></div>`;
 const heading=daily?(detail?'Article':'Headlines'):'Results';
 return jpSheet(daily?'Northbank':'Reference library',daily?'Today’s edition.':'Collection index.',daily?'Edition 01':'Catalogue',count,
 `${search}<section class="jp-list"><h2 class="section-title">${jpNumber(2)}${heading}</h2>${edition}</section>`);
}
function jpSystem(){
 const index=Math.max(0,componentOrder.findIndex(([id])=>id===category));
 const entries=app==='system'?componentOrder:[componentOrder[index]];
 const studies=entries.map(([id,label],i)=>`<section class="component-demo" data-component="${id}" id="component-${id}">
 <h2 class="section-title">${jpNumber(app==='system'?i+1:index+1)}${label}</h2>
 <div class="component-body">${componentHTML[id]()}</div></section>`).join('');
 return jpSheet('Interface reference',app==='system'?'Controls and states.':entries[0][1]+'.','Working examples',app==='system'?'12 sections':'Single component',studies);
}
/* Skeuomorphism — Northbank domestic instruments: a wooden cabinet with a screwed
   metal faceplate, glazed analogue dial, recessed LCD and annunciator lamps.
   Same fixtures and data-action contract as every other interpretation. */

registerStyle("japanese-minimalism",{component:()=>{return jpSystem();},pulse:()=>{return jpPulse();},system:()=>{return jpSystem();}});

styles["japanese-minimalism"].onAction=action=>{if(action==='reset')jpExpanded=true;};
styles["japanese-minimalism"].archive=ctx=>jpLibrary(ctx.items,ctx.f,ctx.detail,ctx.rows);
styles["japanese-minimalism"].daily=ctx=>jpLibrary(ctx.items,ctx.f,ctx.detail);
})();
