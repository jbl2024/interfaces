// HP-UX / CDE study. Artwork adapted from the supplied Pulse desktop.
(() => {
const icons = {
  clock: `<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="#879da9" stroke="#3e515d"/><g stroke="#eee4d2" stroke-width="1.5"><path d="M18 5v4m0 18v4M5 18h4m18 0h4M9 9l2 2m14 14 2 2M9 27l2-2m14-14 2-2"/><path d="M18 18v-8m0 8 8 3" stroke-width="2"/></g><circle cx="18" cy="18" r="2" fill="#eee4d2"/></svg>`,
  calendar: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M5 3h26v30H5z" fill="#ece4d5" stroke="#555"/><path d="M5 3h26v9H5z" fill="#a17b7c"/><text x="18" y="10" text-anchor="middle" font-size="8" fill="white">DEC</text><text x="18" y="27" text-anchor="middle" font-size="17" font-weight="bold" fill="#36332d">08</text></svg>`,
  weather: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M5 24h24v-7l-6-5h-5l-4-6-6 2-3 7-3 4z" fill="#d5d9d4" stroke="#343d43"/><path d="m9 27-3 6m12-6-3 6m12-6-3 6" stroke="#427990" stroke-width="2"/></svg>`,
  energy: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M5 4h26v27H5z" fill="#dad0bb" stroke="#4a4640"/><path d="M8 7h20v19H8z" fill="#fff4da" stroke="#777"/><path d="M11 24v-7h4v7m3 0V12h4v12m3 0V9h3v15" fill="#987347"/><path d="M4 31h29" stroke="#59544c" stroke-width="2"/></svg>`,
  systems: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 5h30v22H3z" fill="#7f8e98" stroke="#42494d"/><path d="M6 8h24v15H6z" fill="#374d55"/><path d="M9 15h4l3-4 4 9 3-5h4" stroke="#f1d8a1" fill="none"/><path d="M15 27v4H9v2h20v-2h-7v-4" fill="#cdc4b9" stroke="#56514d"/></svg>`,
  home: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 12h13l3 4h14v16H3z" fill="#c8ae7d" stroke="#60533e"/><path d="M7 10h22v17H7z" fill="#d7d4cb" stroke="#655e51"/><path d="M11 6h15v18H11z" fill="#e9e9df" stroke="#5d6465"/><path d="M14 10h9m-9 4h9m-9 4h6" stroke="#657783"/><path d="M3 19h30l-3 13H5z" fill="#b5a48c" stroke="#665a4d"/></svg>`,
  reset: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M28 13A12 12 0 1 0 28 24" stroke="#465c66" stroke-width="5" fill="none"/><path d="M21 13h12V2z" fill="#465c66" stroke="#263c46"/></svg>`,
  help: `<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M4 3h28v30H4z" fill="#525c73" stroke="#222d3b"/><path d="M7 6h22v24H7z" fill="#d7cfae" stroke="#999"/><text x="18" y="25" font-family="serif" font-weight="bold" font-size="25" text-anchor="middle" fill="#414a65">?</text></svg>`,
};

const title = appNames[app] || 'Component';
const home = esc(returnTo ? '../'+returnTo : '../showroom.html?app='+(appNames[app]?app:'system'));
const numbers = ['One','Two','Three','Four'];

function pane([name, content, kind], i) {
  return `<section class="window ${kind}" data-pane="${i}" aria-label="${name}">
    <div class="titlebar">
      <details class="window-menu"><summary aria-label="${name} window menu"><span class="menu-glyph"></span></summary>
        <div class="menu-pop">
          <button data-contents="${i}">Go to contents</button>
          <button data-mini="${i}">Minimise / restore</button>
          <button data-view="${i}">Maximise</button>
          <button data-view="0">Restore workspace</button>
        </div>
      </details>
      <span class="window-title">${title} - ${name}</span>
      <button class="winbutton mini" data-mini="${i}" title="Minimise or restore ${name}" aria-label="Minimise or restore ${name}"></button>
      <button class="winbutton zoom" data-zoom="${i}" aria-label="Maximise ${name}"></button>
    </div>
    <div class="workarea" tabindex="-1" id="pane-${i}">${content}</div>
  </section>`;
}

function desktop(description, panes, index='') {
  const views = ['Overview',...panes.map(p=>p[0])];
  // The status strip comes first in reading order, but is workspace Four.
  const windows = panes.map((p,i)=>pane(p,i+1));
  if (app==='pulse') windows.unshift(windows.pop());
  const toolbar = panes.map(([name],i)=>`<button data-view="${i+1}">${name}</button>`).join('');
  const dock = panes.map(([name,,kind],i)=>`<button class="dock-control" data-mini="${i+1}"
    aria-label="Minimise or restore ${name}" title="Minimise or restore ${name}">
    ${icons[kind] || `<span class="dock-symbol" aria-hidden="true">0${i+1}</span>`}${app==='component'?'Demo':name}</button>`).join('');
  return `<div class="shell"><div class="desktop">
    <header class="window banner">
      <div class="titlebar"><span class="window-title">${title}: ${description}</span></div>
      <nav class="menubar" aria-label="Window views">${toolbar}<button data-view="0">Overview</button><a href="#front-panel">Front Panel</a></nav>
      <div class="banner-body"><div><h1 class="brand">${title}</h1><span class="brand-sub">Northbank · ${app==='pulse'?'Daily information':description}</span></div>
        <time class="date" datetime="2026-12-08">08 DEC 2026 / SIMULATION</time></div>${index}
    </header>
    ${windows.join('')}
    <div class="footer-strip"><span class="status-text">Fictional dataset · Unix Workstation Aesthetic</span>
      <button class="button" data-action="reset">Reset</button>${embedMode?'':`<a href="${home}">Exit specimen ↗</a>`}</div>
  </div>
  <div class="front-wrap" id="front-panel" tabindex="-1"><nav class="front-panel" aria-label="CDE-inspired Front Panel">
    <div class="dock-group clockgroup"><div class="dock-tile decorative">${icons.clock}Sample time</div>
      <div class="dock-tile decorative">${icons.calendar}08 Dec</div></div>
    <div class="dock-group">${dock}</div>
    <div class="workspaces" role="group" aria-label="Workspace selector">${views.map((name,i)=>
      `<button class="workspace" data-view="${i}" title="${name}" aria-label="${numbers[i]}: ${name}">${numbers[i]}</button>`).join('')}</div>
    <div class="dock-group">
      ${embedMode?'':`<a class="dock-tile" href="${home}">${icons.home}${returnTo?'Return':'Showroom'}</a>`}
      <button class="dock-control" data-action="reset">${icons.reset}Reset</button>
      <details class="helpbox"><summary class="dock-tile">${icons.help}Help</summary>
        <div class="help-pop"><b>${title} — Front Panel</b>
          <p>One shows the overview. ${views.slice(1).map((name,i)=>numbers[i+1]+' opens '+name+'.').join(' ')}</p>
          <p>Use the window tiles to minimise or restore a pane. Reset restores the initial workspace and data.</p>
          <p>HP-UX / CDE-inspired browser study.</p></div></details>
    </div>
  </nav></div></div>`;
}

// Change window visibility in place so forms and component demos keep their values.
function updateWindows() {
  const {view, collapsed} = state;
  root.querySelectorAll('[data-pane]').forEach(win=>{
    const i = Number(win.dataset.pane), zoomed = i===view;
    win.hidden = !!view && !zoomed;
    win.classList.toggle('maximised',zoomed);
    win.querySelector('.workarea').hidden = collapsed.has(i);
    const zoom = win.querySelector('[data-zoom]');
    zoom.className = 'winbutton '+(zoomed?'unzoom':'zoom');
    zoom.title = zoomed?'Restore workspace':'Maximise '+win.getAttribute('aria-label');
    zoom.setAttribute('aria-label',zoom.title);
  });
  root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.view)===view));
  root.querySelectorAll('[data-mini]').forEach(b=>{
    b.setAttribute('aria-controls','pane-'+b.dataset.mini);
    b.setAttribute('aria-expanded',!collapsed.has(Number(b.dataset.mini)));
  });
}

function setup() {
  root.addEventListener('click', e=>{
    root.querySelectorAll('.window-menu[open],.helpbox[open]').forEach(popup=>{
      if(!popup.contains(e.target)) popup.open=false;
    });
  });
  root.addEventListener('keydown', e=>{
    const popup=e.target.closest('.window-menu,.helpbox');
    if(e.key==='Escape' && popup?.open) {
      popup.open=false;
      popup.querySelector('summary').focus();
    }
  });
  root.addEventListener('click', e=>{
    const b=e.target.closest('[data-view],[data-mini],[data-zoom],[data-contents],[data-jump]');
    if (!b) return;
    const {view,mini,zoom,contents,jump}=b.dataset;
    const i=Number(view ?? mini ?? zoom ?? contents ?? jump);
    const menu=b.closest('.window-menu');
    if(menu) menu.open=false;
    if(mini) {
      if(state.view && state.view!==i) {
        state.view=0;
        state.collapsed.delete(i);
      } else {
        state.view=0;
        if(state.collapsed.has(i)) state.collapsed.delete(i);
        else state.collapsed.add(i);
      }
    } else {
      state.view=jump || (zoom && state.view===i) ? 0 : i;
      state.collapsed.delete(i);
    }
    updateWindows();
    if(jump) root.querySelector(b.hash).focus();
    else if(contents || (state.view && !zoom) || b.matches('.workspace')) {
      const target = i ? '#pane-'+i : '.menubar button';
      root.querySelector(target).focus();
    }
    else if(menu) menu.querySelector('summary').focus();
    report();
  });
}


function plot(today) {
  const values=energyValues(), peak=Math.max(...values);
  const ticks=today?[0,.2,.4,.6]:[0,.25,.5,.75,1];
  const height=v=>126*v/ticks.at(-1);
  return `<svg class="plot" viewBox="0 0 530 185" role="img" aria-label="Intervals in kWh: ${values.map(v=>v.toFixed(2)).join(', ')}. Peak interval ${values.indexOf(peak)+1}.">
    <g class="gridlines">${ticks.map(v=>`<line x1="38" y1="${154-height(v)}" x2="510" y2="${154-height(v)}"/><text x="30" y="${158-height(v)}" text-anchor="end">${v}</text>`).join('')}</g>
    <text x="510" y="15" text-anchor="end">kWh / interval</text>
    ${values.map((v,i)=>`<rect class="${v===peak?'peak':'sample'}" x="${44+i*39}" y="${154-height(v)}" width="29" height="${height(v)}"><title>Interval ${i+1}: ${v.toFixed(2)} kWh</title></rect>`).join('')}
    <path class="axis" d="M38 27V154H510"/><text x="38" y="176">${today?'00:00':'Start of sample'}</text>
    <text x="510" y="176" text-anchor="end">${today?'24:00':'End of sample'}</text>
  </svg>`;
}

function monitor() {
  const today=state.range==='today', c=state.units==='c';
  const weather=`<h2 class="section-title">01 / Weather — Northbank</h2>
    <p class="field-label">Outside temperature</p>
    <div class="temperature-box">${icons.weather}<div><div class="temp">${c?'12°C':'54°F'}</div><p class="conditions">Light rain</p></div></div>
    <fieldset class="choice"><legend>Temperature units</legend>${btn('°C','units','c',c)}${btn('°F','units','f',!c)}</fieldset>
    <dl class="weather-table"><div><dt>Relative humidity</dt><dd>82%</dd></div><div><dt>Observation</dt><dd>Fixed sample</dd></div></dl>`;
  const electricity=`<h2 class="section-title">02 / Electricity consumption</h2>
    <div class="readings-head"><div class="reading">${energyTotal()} <small>kWh</small></div>
      <span class="period-name">${today?'Today':'Week sample'}</span></div>
    <fieldset class="choice"><legend>Period</legend>${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</fieldset>
    <div class="graphwell">${plot(today)}</div><p class="graph-note">12 illustrative intervals · highest reading in ochre</p>`;
  const systems=`<h2 class="section-title">03 / System status</h2>
    <ul class="statuses"><li class="status"><span class="lamp"></span>Network · operational</li>
      <li class="status"><span class="lamp"></span>Heating · operational</li>
      <li class="status warning"><span class="lamp"></span>Transit · delay reported</li></ul>
    <div class="notice-line"><button class="button" data-action="alerts" aria-expanded="${state.alerts}">${state.alerts?'Hide':'Show'} travel notice</button>
      <p class="notice-copy" role="status">${state.alerts?'Rail service: 15-minute delay (simulation).':''}</p></div>`;
  return desktop('Northbank Information Monitor',[['Weather',weather,'weather'],['Energy',electricity,'energy'],['Systems',systems,'systems']]);
}

function library({items,rows,detail,f,count}) {
  const daily=app==='daily';
  const entries=daily ? items.map(([id,section,name,author,summary])=>`
    <article class="data-row"><div><p class="kicker">${section} / ${author}</p>
      <h2><button class="text-button" data-action="select" data-value="${id}">${name}</button></h2>
      <p>${summary}</p></div>${btn(saved(id)?'Saved ✓':'Save','save',id,saved(id))}</article>`).join('') : rows;
  const query=f+(count || `<p role="status">${items.length} stories / ${state.saved.length} saved</p>`);
  let viewer=detail;
  if (!state.selected && daily && items.length) {
    const [id,section,name,author,,opening]=items[0];
    viewer=`<article class="preview-story"><h2 class="section-title">First match / ${section}</h2>
      ${folioIllustration(id)}<h3>${name}</h3><p class="kicker">${author}</p>
      <p>${opening}</p><p>Select the headline to read the full story.</p></article>`;
  } else if (!state.selected && !daily && items.length) {
    const categories=[...new Set(items.map(item=>item[3]))];
    viewer=`<h2 class="section-title">Search results by category</h2>
      <dl class="weather-table">${categories.map(category=>`<div><dt>${category}</dt>
        <dd>${items.filter(item=>item[3]===category).length}</dd></div>`).join('')}</dl>${detail}`;
  } else if (!items.length && !state.selected) {
    viewer='<p>No results. Change the query or filters.</p>';
  }
  return desktop(daily?'Edition Manager':'Document Manager',[
    ['Query',query,'query'],
    [daily?'Stories':'Records',entries || '<p>No matching stories. Change the filters.</p>','entries'],
    [daily?'Reader':'Inspector',viewer,'viewer']
  ]);
}

function reference(single=false) {
  const entries=single?[componentOrder.find(([id])=>id===category)||componentOrder[0]]:componentOrder;
  const index=single?'':`<nav class="cde-index" aria-label="Component index">${entries.map(([id,label],i)=>
    `<a href="#component-${id}" data-jump="${1+Math.floor(i/4)}">${label}</a>`).join('')}</nav>`;
  const groups=single?[entries[0][1]]:['Controls','Feedback','Data'];
  return desktop('Interface Builder',groups.map((name,i)=>[name,entries.slice(i*4,i*4+4).map(entry=>{
    const [id,label]=entry;
    return `<section class="component-demo" data-component="${id}" tabindex="-1" id="component-${id}">
      <h2 class="section-title">${String(componentOrder.indexOf(entry)+1).padStart(2,'0')} / ${label}</h2>
      <div class="component-body">${componentHTML[id]()}</div></section>`;
  }).join(''),'modules']),index);
}

registerStyle("unix-workstation", {
  pulse:monitor, archive:library, daily:library,
  system:()=>reference(), component:()=>reference(true),
  state:()=>({view:0,collapsed:new Set()}),
  setup, afterRender:updateWindows,
  onAction(action) {
    if(action==='select') queueMicrotask(()=>{
      const heading=root.querySelector('.detail h2');
      if(heading) {
        heading.tabIndex=-1;
        heading.focus({preventScroll:true});
      }
    });
    if(action==='select' || action==='close') {
      state.view=0;
      state.collapsed.delete(action==='select'?3:2);
    }
  }
});
})();
