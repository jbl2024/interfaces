/* Private scope for the borland renderer: only the styles registry is exported. */
(() => {
function turboDesktop(windows, info, help){
 const name=appNames[app]||'Component';
 const links=windows.map(([id,label],i)=>`<a href="#${id}"><span class="hot">${i+1}</span> ${label}</a>`).join('');
 const menu=(title,body)=>`<details name="commands"><summary><span class="hot">${title[0]}</span>${title.slice(1)}</summary><div class="menu">${body}</div></details>`;
 const reset=btn('Reset','reset');
 const helpButton='<button data-help><span class="hot">H</span>elp</button>';
 return `<nav class="menu-bar" aria-label="Application menu">
 ${menu('File',`<a href="#app">Desktop</a>${reset}`)}
 ${menu('View',windows.map(([id,label])=>`<a href="#${id}">${label}</a>`).join(''))}
 ${menu('Window',links)}${helpButton}<span class="identity">${name} 1.0</span></nav>
 <div class="desktop">
 <h1 class="desktop-info"><b>${name.toUpperCase()}</b> <span>${info}</span> <span>FICTIONAL DATA</span></h1>
 ${windows.map(([id,label,body,classes='',component],i)=>`<section class="window ${classes}" id="${id}" tabindex="-1" aria-labelledby="${id}-title" ${component?`data-component="${component}"`:''}>
 <header class="window-title"><h2 id="${id}-title">${label}</h2><span class="number" aria-hidden="true">${i+1}</span></header>
 <div class="window-body">${body}</div></section>`).join('')}
 </div>
 <footer class="status-bar">${helpButton}${links}${reset}<span class="status-note">${name.toUpperCase()} / TVISION</span></footer>
 <dialog id="tv-help" class="help-dialog" aria-labelledby="help-title"><h2 id="help-title">${name} / Help</h2>
 <p>Use View, Window or the status line to jump to a numbered window.</p><p>${help}</p>
 <p>Reset restores the initial screen. All data is fictional.</p><form method="dialog"><button>[ OK ]</button></form></dialog>`;
}
if(style==='borland'){
 root.addEventListener('click',event=>{
  if(event.target.closest('[data-help]'))root.querySelector('#tv-help').showModal();
  if(!event.target.closest('summary'))root.querySelector('.menu-bar details[open]')?.removeAttribute('open');
 });
 root.addEventListener('keydown',event=>{
  const menu=root.querySelector('.menu-bar details[open]');
  if(menu&&event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
 });
}
function turboPulse(){
 const values=energyValues(),peak=Math.max(...values),today=state.range==='today';
 const choices=(action,options)=>options.map(([value,label])=>`<button aria-label="${label}" data-action="${action}" data-value="${value}" aria-pressed="${state[action]===value}">${label}</button>`).join('');
 const weather=`<div class="line"><span class="accent">Current conditions</span><span class="muted">Simulation</span></div>
 <div class="weather-now"><span class="metric temp">${state.units==='c'?'12°C':'54°F'}</span><div>Light rain<br>Humidity <span class="accent">82%</span></div></div>
 <hr class="rule"><div class="line">Temperature unit <span>${choices('units',[['c','°C'],['f','°F']])}</span></div>`;
 const chart=`<fieldset class="group"><legend>Reading period</legend>${choices('range',[['today','Today'],['week','Week']])}</fieldset>
 <hr class="rule"><div class="energy-summary" role="status"><span>Total <strong>${values.reduce((sum,n)=>sum+n,0).toFixed(2)} kWh</strong></span>${today?'Today':'Week sample'}</div>
 <ol class="chart" aria-label="Energy samples in kWh">${values.map((n,i)=>`<li class="bar-row${n===peak?' highlight':''}"><span>${String(i+1).padStart(2,'0')}</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--w:${100*n/peak}%"></span></span><span class="bar-value">${Number(n.toFixed(3))} kWh</span></li>`).join('')}</ol>`;
 const systems=`<div class="line">System status <span class="badge">ONLINE</span></div><hr class="rule">
 <table class="systems-table"><tbody><tr><th>Network</th><td class="ok">■ Operational</td></tr><tr><th>Heating</th><td class="ok">■ Operational</td></tr><tr><th>Transit</th><td class="warn">■ Advisory</td></tr></tbody></table>
 <hr class="rule">${btn(state.alerts?'Hide travel notice':'Show travel notice','alerts')}<p class="hint" role="status">${state.alerts?'Rail service: 15-minute delay.':''}</p>`;
 const log=`<div class="line">Session <span>${state.events.length} recent</span></div><hr class="rule"><ol class="log-list" role="log">${state.events.map((entry,i)=>`<li><span>${String(state.events.length-i).padStart(2,'0')}</span><span>${entry}</span></li>`).join('')}</ol><hr class="rule"><p class="hint muted">Fixed fictional readings. No live connection.</p>`;
 return turboDesktop([['weather','Weather / Northbank',weather,'weather active'],['energy','Energy consumption',chart,'energy'],['systems','Systems',systems,'systems'],['log','Event log',log,'log']],'/ NORTHBANK · 08 DEC 2026','Choose a temperature unit and reading period. The highlighted bar marks peak consumption. The log shows the last four actions, newest first.');
}
function turboSystem(){
 const index=Math.max(0,componentOrder.findIndex(([id])=>id===category));
 const entries=app==='system'?componentOrder:[componentOrder[index]];
 return turboDesktop(entries.map(([id,label],i)=>['component-'+id,label,`<div class="component-body">${componentHTML[id]()}</div>`,'component-demo'+(i?'':' active'),id]),'/ CONTROL REFERENCE','Try the controls in each window. Tab moves between controls. Escape closes a dialog.');
}
// Classic Macintosh desktop, adapted from the supplied Pulse document.

registerStyle("borland",{state:()=>({events:['Readings loaded']}),component:()=>{return turboSystem();},pulse:()=>{return turboPulse();},system:()=>{return turboSystem();}});

styles.borland.onAction=action=>{
 if(app==='pulse'){
  const entry={units:'Unit: °'+state.units.toUpperCase(),range:'Period: '+state.range,alerts:state.alerts?'Notice shown':'Notice hidden'}[action];
  if(typeof entry==='string')state.events=[entry,...state.events.slice(0,3)];
 }
};
styles.borland.archive=ctx=>turboDesktop([['query','Query',ctx.f+ctx.count,'wide'],['collection','Results',ctx.rows,'active'],['record','Inspect',ctx.detail]],'/ CATALOGUE','Search or sort the collection. Open a title to inspect its record, or save it for later.');
styles.borland.daily=ctx=>turboDesktop([['edition',ctx.detail?'Reader':'Bulletin',ctx.detail||ctx.list,'active'],['query','Reading list',ctx.f+`<p role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`]],'/ NORTHBANK · EDITION 01','Open a headline to read the story. Search, filter or show saved stories in Reading list.');
})();
