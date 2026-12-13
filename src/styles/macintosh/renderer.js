/* Private scope for the macintosh renderer: only the styles registry is exported. */
(() => {
let macZoom=false;
function macDesktop(label,windows){
 const name=appNames[app]||'Component';
 const exit=`<a target="_top" href="../${returnTo||'showroom.html?app='+(appNames[app]?app:'system')}">Exit specimen</a>`;
 const [first,title]=windows[0];
 const menu=(heading,commands)=>`<details name="mac-menu" class="menu"><summary>${heading}</summary><div class="menu-panel">${commands}</div></details>`;
 const links=windows.map(([id,text])=>`<a href="#${id}">${text}</a>`).join('');
 const renderWindow=([id,text,content,info='',foot='',component])=>{
  const main=id===first;
  return `<section class="window ${main?(macZoom?'active zoomed':'active'):''} ${component?'component-demo':id}" id="${id}" tabindex="-1" aria-labelledby="${id}-title" ${component?`data-component="${component}"`:''}>
   <header class="window-title">${main?'<button class="close-box" aria-label="Close '+text+'" data-mac="close"></button>':''}
   <h2 id="${id}-title">${text}</h2>
   ${main?'<button class="zoom-box" aria-label="Zoom '+text+'" aria-pressed="'+macZoom+'" data-mac="zoom"></button>':''}</header>
   ${info?`<div class="info-line">${info}</div>`:''}
   <div class="window-content">${content}</div>
   ${foot?`<div class="footer-strip">${foot}</div>`:''}</section>`;
 };
 return `<div class="screen">
 <nav class="menubar" aria-label="${name} application menus">
 <details name="mac-menu" class="menu"><summary class="apple" aria-label="Apple menu"><svg viewBox="0 0 20 24" aria-hidden="true"><path d="M12 1h4v3h-2v2h-4V3h2zM3 7h5v1h4V7h5v2h2v3h-2v5h1v2h-2v3h-5v-1H8v1H4v-2H2v-3H1v-5h1V9h1z"/><path fill="white" d="M17 9h3v6h-3v-2h-1v-3h1z"/></svg></summary><div class="menu-panel"><button type="button" popovertarget="about">About ${name}…</button><hr><a target="_top" href="../index.html">Interfaces</a></div></details>
 ${menu('File',btn('Reset '+name,'reset')+'<hr>'+exit)}
 ${menu('View','<button data-mac="zoom">Zoom '+title+'</button><button data-mac="restore">Show all windows</button>')}
 ${menu('Window',links)}
 <div class="menu-right"><span class="date">Tue 8 Dec 2026</span><span class="app"><span class="app-icon" aria-hidden="true">∿</span>${name}</span></div></nav>
 <div class="desktop">
 <div class="desktop-top"><h1 class="desktop-label">${label}</h1><a class="disk" href="#${first}"><svg viewBox="0 0 36 28" aria-hidden="true"><path fill="#fff" stroke="#000" d="M3 2h30v15l-4 8H7l-4-8z"/><path fill="none" stroke="#000" d="M3 17h30M8 21h14"/><path d="M25 20h4v2h-4z"/></svg><span>${name}</span></a></div>
 <button data-mac="restore" hidden>Open ${title}</button>
 <div class="workspace">${app==='system'||app==='component'?windows.map(renderWindow).join(''):
  renderWindow(windows[0])+`<div class="right-column">${windows.slice(1).map(renderWindow).join('')}</div>`}</div>
 <div class="desktop-footer"><span class="caption">${name} · Classic Macintosh · Fictional dataset</span>${btn('Reset','reset')}${exit}</div>
 </div>
 <section id="about" class="about" popover aria-labelledby="about-title"><div class="about-body"><svg viewBox="0 0 48 48" aria-hidden="true" shape-rendering="crispEdges"><path d="M7 3h34v39H7z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M12 8h24v22H12z" fill="#000"/><path d="M15 11h18v16H15z" fill="#fff"/><path d="M19 15h2v3h-2zM27 15h2v3h-2zM19 23h10v2H19zM25 35h10v2H25z"/><path d="M2 42h44v3H2z"/></svg><div><h2 id="about-title">${name}</h2><p>${label}</p><p>Classic Macintosh interpretation, inspired by monochrome System Software, c. 1988–1991.</p><p>Fictional data. Use Window to reopen a closed document.</p></div></div><div class="dialog-actions"><button class="default" type="button" popovertarget="about" popovertargetaction="hide">OK</button></div></section>
 </div>`;
}
if(style==='macintosh'){
 const closeMenu=()=>{
  const menu=root.querySelector('.menu[open]');
  if(menu){menu.open=false;menu.querySelector('summary').focus({preventScroll:true})}
 };
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 document.addEventListener('click',e=>{
  if(!e.target.closest('.menu summary'))closeMenu();
  const control=e.target.closest('[data-mac],.screen a[href^="#"]');
  if(!control)return;
  const primary=root.querySelector('.window.active');
  const restore=root.querySelector('.desktop-top + button');
  const action=control.dataset.mac;
  const zoom=action==='zoom'&&!primary.classList.contains('zoomed');
  macZoom=zoom;
  primary.classList.toggle('zoomed',zoom);
  primary.querySelector('.zoom-box').setAttribute('aria-pressed',String(zoom));
  primary.hidden=action==='close';
  restore.hidden=!primary.hidden;
  if(primary.hidden)restore.focus();
  else if(action)primary.querySelector('.zoom-box').focus();
  report();
 });
 root.addEventListener('change',e=>{
  if(e.target.id==='notice'){run('alerts');root.querySelector('#notice').focus({preventScroll:true})}
 });
}
function macPulse(){
 const today=state.range==='today',values=energyValues(),max=today ? .8 : 1;
 const peak=values.indexOf(Math.max(...values));
 const sample=i=>today?String(i*2).padStart(2,'0')+':00':String(i+1);
 const bars=values.map((n,i)=>`<span class="mac-bar ${i===peak?'peak':''}" style="--h:${100*n/max}" title="${sample(i)} · ${+n.toFixed(3)} kWh"></span>`).join('');
 const period=`<div class="control-row"><div aria-live="polite"><p class="reading">${values.reduce((a,b)=>a+b,0).toFixed(2)} kWh</p><p class="period-name">${today?'Total for today':'Week sample'}</p></div>
 <fieldset><legend>Period:</legend><div class="choices">${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</div></fieldset></div>`;
 const chart=`<p class="chart-title">Consumption by ${today?'interval':'sample'}</p><div class="chart-unit">kWh / ${today?'2 hours':'sample'}</div>
 <div class="plot" role="img" aria-label="Energy readings in kWh: ${values.map(n=>+n.toFixed(3)).join(', ')}">
 <div class="axis">${[4,3,2,1,0].map(n=>`<span>${+(n*max/4).toFixed(2)}</span>`).join('')}</div>
 <div class="plot-area" style="--cols:12">${bars}</div></div>
 <div class="plot-labels">${(today?[0,3,6,9,12]:[0,3,6,9,11]).map(i=>`<span>${sample(i)}</span>`).join('')}</div>
 <div class="chart-key"><span><i class="swatch"></i>${today?'Interval':'Sample'}</span><span><i class="swatch black"></i>Peak: ${sample(peak)}${today?'–'+sample(peak+1):''}</span></div>`;
 const weather=`<div class="weather-main"><svg class="weather-icon" viewBox="0 0 48 48" aria-hidden="true"><path d="M6 22v-6h5v-5h6V7h12v4h6v5h6v5h3v8H4v-7z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M7 25h34v3H7zM11 33h3v3h-3zM20 33h3v3h-3zM29 33h3v3h-3zM38 33h3v3h-3zM8 39h3v3H8zM17 39h3v3h-3zM26 39h3v3h-3zM35 39h3v3h-3z" fill="#000"/></svg><div><div class="temperature metric">${state.units==='c'?'12°C':'54°F'}</div><div class="weather-desc">Light rain<br>82% humidity</div></div></div>
 <div class="choices" role="group" aria-label="Temperature unit">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div>`;
 const services=`<ul class="status-list"><li><span class="status-icon" aria-hidden="true">✓</span><div><span class="status-name">Network</span><span class="status-detail">Operational</span></div></li><li><span class="status-icon" aria-hidden="true">✓</span><div><span class="status-name">Heating</span><span class="status-detail">Operational</span></div></li><li><span class="status-icon alert" aria-hidden="true">!</span><div><span class="status-name">Transit</span><span class="status-detail">Delay reported</span></div></li></ul>
 <label class="notice-control"><input type="checkbox" id="notice" ${state.alerts?'checked':''}>Show travel notice</label>
 <div class="travel-note"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 1 23 21H1Z" fill="#fff" stroke="#000" stroke-width="1.5"/><path d="M11 7h2v7h-2zM11 16h2v2h-2z"/></svg><p><strong>Rail service</strong>15-minute delay (simulation).</p></div>`;
 return macDesktop('Northbank · Daily information',[
  ['energy','Energy consumption',period+chart,'<span>Northbank / Household readings</span><span>08 Dec 2026</span>','Fixed fictional readings'],
  ['weather','Weather',weather,'<span>Northbank</span><span>Current</span>'],
  ['systems','System status',services,'<span>3 services</span><span>1 notice</span>']
 ]);
}
function macSystem(){
 const index=Math.max(0,componentOrder.findIndex(([id])=>id===category));
 const entries=app==='system'?componentOrder:[componentOrder[index]];
 return macDesktop('Control Panel · '+(app==='system'?'12 controls':entries[0][1]),entries.map(([id,label])=>
  ['component-'+id,label,`<div class="component-body">${componentHTML[id]()}</div>`,'','',id]));
}
// Japanese Functional Minimalism. Compact numbered sections from the supplied Pulse study.

registerStyle("macintosh",{component:()=>{return macSystem();},pulse:()=>{return macPulse();},system:()=>{return macSystem();}});

styles.macintosh.onAction=action=>{if(action==='reset'||action==='select'||action==='field')macZoom=false;};
styles.macintosh.archive=ctx=>macDesktop('Archive · Document collection',[
 ['collection','Documents',ctx.rows,ctx.count],['find','Find documents',ctx.f],['record','Get Info',ctx.detail]
 ]);
styles.macintosh.daily=ctx=>macDesktop('Northbank · The Daily',[
 ['edition',ctx.detail?'Reader':'The Daily',ctx.detail||ctx.list,'<span>Edition 01</span><span>08 Dec 2026</span>'],
 ['find','Find stories',ctx.f,'',`<span role="status">${ctx.items.length} stories · ${state.saved.length} saved</span>`]
 ]);
})();
