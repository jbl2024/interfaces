/* Private scope for the amiga renderer: only the styles registry is exported. */
(() => {
const amigaIconPulse=`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M5 5h47v31H5z" fill="black"/><path d="M7 7h43v27H7z" fill="white"/><path d="M10 10h37v19H10z" fill="#0055aa"/><path d="M12 21h7v-7h6v11h7v-9h12" fill="none" stroke="#ff8800" stroke-width="2"/><path d="M22 36h13v4h8v3H14v-3h8z" fill="black"/><path d="M18 40h21v1H18z" fill="white"/></svg>`;
const amigaIconWeather=`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M5 10h12V6h34v5h5v24l-5 5H5z" fill="black"/><path d="M7 12h42v25H7z" fill="white"/><path d="M49 13l5-3v24l-5 4z" fill="white"/><path d="M11 16h34v17H11z" fill="black"/><path d="M13 18h30v13H13z" fill="white"/><path d="M23 23h10v3H23z" fill="black"/></svg>`;
const amigaIconEnergy=`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M5 10h12V6h34v5h5v24l-5 5H5z" fill="black"/><path d="M7 12h42v25H7z" fill="white"/><path d="M49 13l5-3v24l-5 4z" fill="white"/><path d="M11 16h34v17H11z" fill="black"/><path d="M13 18h30v13H13z" fill="white"/><path d="M28 17l-8 9h7l-3 9 12-13h-8l4-5z" fill="#ff8800" stroke="black"/></svg>`;
const amigaIconStatus=`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M5 10h12V6h34v5h5v24l-5 5H5z" fill="black"/><path d="M7 12h42v25H7z" fill="white"/><path d="M49 13l5-3v24l-5 4z" fill="white"/><path d="M11 16h34v17H11z" fill="black"/><path d="M13 18h30v13H13z" fill="white"/><path d="M20 24h6v4h-6zM31 24h6v4h-6z" fill="#ff8800"/></svg>`;
const amigaIconFind=`<svg viewBox="0 0 60 46" aria-hidden="true"><path d="M5 10h12V6h34v5h5v24l-5 5H5z" fill="black"/><path d="M7 12h42v25H7z" fill="white"/><path d="M49 13l5-3v24l-5 4z" fill="white"/><path d="M11 16h34v17H11z" fill="black"/><path d="M13 18h30v13H13z" fill="white"/><circle cx="26" cy="24" r="6" fill="none" stroke="#0055aa" stroke-width="3"/><path d="M31 29l6 6" stroke="#0055aa" stroke-width="3"/></svg>`;
const amigaScreen=left=>`<header class="screen"><span>${esc(left)}</span><span class="screen-date">08 DEC 2026 / SIMULATION</span><span class="screen-end" aria-hidden="true"><span class="gadget depth"></span><span class="gadget back"></span></span></header>`;
const amigaWin=(id,title,body,active=false,cls='')=>`<section class="window${active?' active':''}${cls?' '+cls:''}" id="${id}"><header class="titlebar"><span class="gadget close" aria-hidden="true"></span><h2 class="wtitle">${esc(title)}</h2><span class="stripe" aria-hidden="true"></span><span class="gadget depth" aria-hidden="true"></span><span class="gadget back" aria-hidden="true"></span></header><div class="content">${body}</div><div class="window-foot" aria-hidden="true"><span class="arrow">←</span><span class="track"></span><span class="arrow">→</span><span class="corner"></span></div></section>`;
const amigaDesk=entries=>`<nav class="desk-icons" aria-label="Desktop drawers">${entries.map(([id,label,icon])=>`<a class="desk-icon" href="#${id}">${icon}<span>${esc(label)}</span></a>`).join('')}</nav>`;
const amigaShell=(left,title,sub,desk,windows,footExtra='')=>`${amigaScreen(left)}<div class="desktop"><div class="desk-grid"><div class="workspace" id="${app}"><header class="intro"><div><h1>${esc(title)}</h1><p>${esc(sub)}</p></div><div class="meta">Workbench 1.3<br>Fictional dataset</div></header><div class="windows">${windows}</div></div>${amigaDesk(desk)}</div><footer class="footer"><span class="disclaimer">Amiga Workbench 1.3 / Original software interpretation · fictional data</span>${footExtra}${btn('Reset','reset')}<a href="../${returnTo||'showroom.html?app='+(appNames[app]?app:'system')}" target="_top">Exit specimen ↗</a></footer></div>`;
const amigaTgl=(label,action,value,pressed)=>`<button type="button" class="toggle" data-action="${action}" data-value="${esc(value)}" aria-pressed="${pressed}">${esc(label)}</button>`;
function amigaChartBlock(day){
 const vals=day?energy:energy.map((x,i)=>x*(1.4+(i%3)*.2));
 const max=day?0.6:1.0,peak=Math.max(...vals),total=vals.reduce((a,b)=>a+b,0).toFixed(2);
 const ticks=[0,1,2,3].map(i=>`<span style="top:${(i*100/3).toFixed(10)}%">${(max*i/3).toFixed(1)}</span>`).join('');
 const bars=vals.map(v=>`<span class="bar${v===peak?' peak':''}" style="height:${(v/max*100).toFixed(3)}%" title="${v.toFixed(2)} kWh"></span>`).join('');
 const axis=day?['00:00','24:00']:['01','12'];
 const rows=vals.map((v,i)=>`<tr><td>${day?String(i*2).padStart(2,'0')+'–'+String((i+1)*2).padStart(2,'0')+':00':'Sample '+(i+1)}</td><td>${v.toFixed(2)}</td></tr>`).join('');
 return `<p class="section-label">Energy consumption</p><div class="energy-top"><div class="total">${total} kWh</div><div class="control-row" role="group" aria-label="Reporting period">${amigaTgl('Today','range','today',day)}${amigaTgl('Week','range','week',!day)}</div></div><div class="${day?'day':'week'}"><div class="chart-caption"><span>${day?'2-hour intervals':'Daily readings'}</span><span>kWh / ${day?'interval':'day'}</span></div><div class="chart-box"><div class="plot" role="img" aria-label="${day?'Daily':'Weekly'} energy bar chart, peak ${peak.toFixed(2)} kWh"><div class="ticks" aria-hidden="true">${ticks}</div><div class="bars" aria-hidden="true">${bars}</div></div></div><div class="axis"><span>${axis[0]}</span><span>${axis[1]}</span></div><p class="peak-legend">Peak reading: ${peak.toFixed(2)} kWh</p><details class="data-table"><summary>View readings</summary><table><thead><tr><th scope="col">${day?'Interval':'Day'}</th><th scope="col">kWh</th></tr></thead><tbody>${rows}</tbody></table></details></div>`;
}
function amigaPulse(){
 const day=state.range!=='week';
 const weather=amigaWin('weather','Weather',`<p class="section-label">Northbank / Weather</p><div class="reading"><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="white" d="M12 12h6V6h14v6h6v6h6v12H4V18h8z"/><path fill="black" d="M4 28h40v2H4z"/><path fill="#ff8800" d="M11 34h4v8h-4zM22 32h4v8h-4zM33 35h4v8h-4z"/></svg><span class="temperature">${state.units==='c'?'12°C':'54°F'}</span></div><p class="description">Light rain<br>Humidity: 82%</p><div class="control-row" role="group" aria-label="Temperature units">${amigaTgl('°C','units','c',state.units==='c')}${amigaTgl('°F','units','f',state.units==='f')}</div>`);
 const status=amigaWin('systems','Status',`<p class="section-label">System status</p><ul class="systems"><li><span class="status-mark ok" aria-hidden="true"></span>Network: operational</li><li><span class="status-mark ok" aria-hidden="true"></span>Heating: operational</li><li><span class="status-mark alert" aria-hidden="true">!</span><span class="alert-text">Transit: delay reported</span></li></ul><div class="notice" id="notice-message" ${state.alerts?'':'hidden'}><strong>TRAVEL NOTICE</strong><br>Rail service: 15-minute delay (simulation).</div><p class="hidden-notice" id="notice-hidden" ${state.alerts?'hidden':''}>Travel notice hidden.</p><div class="checkline"><button type="button" class="toggle" id="notice-toggle" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="notice-message notice-hidden">${state.alerts?'Hide travel notice':'Show travel notice'}</button></div>`);
 const energyWin=amigaWin('energy','Energy',amigaChartBlock(day),true);
 return amigaShell('Workbench · Pulse','Pulse:Daily','Northbank / Daily readings',
  [['weather','Weather',amigaIconWeather],['energy','Energy',amigaIconEnergy],['systems','Status',amigaIconStatus],['pulse','Pulse',amigaIconPulse]],
  `<div class="left-stack">${weather}${status}</div>${energyWin}`);
}
function amigaArchive(rows,detail,f,count,items){
 const query=amigaWin('query','Find',`<p class="section-label">Search and selection</p>${f}`);
 const collection=amigaWin('collection','Collection drawer',`<p class="section-label">The collection</p>${count}${rows}`,true);
 const record=amigaWin('record','Information',`<p class="section-label">Record inspector</p>${detail}`);
 return amigaShell('Workbench · Archive','Archive:Collection','Six fictional records · search, inspect, keep',
  [['query','Find',amigaIconFind],['collection','Collection',amigaIconPulse],['record','Information',amigaIconStatus]],
  `<div class="left-stack">${query}${record}</div>${collection}`);
}
function amigaDaily(items,detail,f){
 const count=`<p class="kicker" role="status">${items.length} stories / ${state.saved.length} saved</p>`;
 const entries=items.map((d,i)=>`<article id="story-${d[0]}"><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';
 const list=amigaWin('reading','Reading list',`<p class="section-label">Edition selection</p>${f}${count}`,true);
 const edition=amigaWin('edition','Edition drawer',`<p class="section-label">The Daily / Edition</p>${detail||`<div class="article-list">${entries}</div>`}`);
 return amigaShell('Workbench · The Daily','The Daily:Edition','Northbank / fictional edition 01',
  [['reading','Reading list',amigaIconFind],['edition','Edition',amigaIconPulse]],
  `<div class="left-stack">${list}</div>${edition}`);
}
function amigaSystem(only=null){
 const entries=only===null?componentOrder:[componentOrder[only]];
 const blocks=entries.map(([c,label],i)=>amigaWin('component-'+c,label,`<div class="component-demo" data-component="${c}"><div class="component-body">${(componentHTML[c]||componentHTML.button)()}</div></div>`,only===null&&i===0)).join('');
 const index=only===null?`<nav class="reference-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span> ${esc(label)}</a>`).join('')}</nav>`:'';
 const body=`<p class="section-label">${names[style]} / component reference</p>${index}<div class="system-grid">${blocks}</div><div class="actions reference-reset"><button type="button" data-demo="reset">${only===null?'Reset components':'Reset component'}</button></div><p class="small"><a href="../specimens.html?style=amiga${only===null?'':'&amp;component='+encodeURIComponent(entries[0][0])}" target="_top">Exit to component specimens ↗</a></p>`;
 const win=amigaWin('system','Design System',body,true);
 return amigaShell('Workbench · Design System','System:Workbench','Twelve working component studies',[['system','Components',amigaIconStatus]],`<div class="left-stack">${win}</div>`);
}

registerStyle("amiga",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category));return amigaSystem(i);}},pulse:()=>{return amigaPulse();},system:()=>{return amigaSystem();}});
styles.amiga.daily=ctx=>amigaDaily(ctx.items,ctx.detail,ctx.f);
styles.amiga.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+amigaArchive(ctx.rows,ctx.detail,ctx.f,ctx.count,ctx.items)+footer();};
})();
