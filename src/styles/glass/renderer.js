(() => {
const pulseMark = `<svg viewBox="0 0 30 30" aria-hidden="true"><rect x="1" y="1" width="28" height="28" rx="8" fill="#176074"/><path d="M5 15h5l3-7 4 14 3-7h5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function frame(brand, title, description, body) {
  return `<div class="scene">
    <div class="wallpaper" aria-hidden="true"><img src="../assets/glass-wallpaper.svg" alt=""></div>
    <div class="shell">
<header class="topbar pane">
 <div class="wordmark">${app==='pulse'?pulseMark:''}${brand}</div>
 <div class="top-meta"><span class="place">Northbank</span><span class="demo">Simulation</span></div>
</header>
<div class="intro"><div><h1>${title}</h1><p>${description}</p></div><div class="intro-date"><time datetime="2026-12-08">8 December 2026</time><br>Fixed fictional data</div></div>
${body}
<footer class="endnote pane"><span>Fictional dataset · Glassmorphism</span><div class="footer-actions"><label class="transparency"><input type="checkbox" id="opaque" ${state.opaque?"checked":""}>Opaque surfaces</label><button class="reset" data-action="reset">Reset</button><a target="_top" href="../styles/glass.html">Style notes ↗</a></div></footer>
    </div>
  </div>`;
}

function segment(label, key, a, b, first, second) {
  return `<div class="segment" role="group" aria-label="${label}">${btn(first,key,a,state[key]===a)}${btn(second,key,b,state[key]===b)}</div>`;
}

function chart(today) {
  const values = energyValues(), peak = Math.max(...values);
  const ceiling = today ? .6 : 1;
  const labels = today ? ['00:00','06:00','12:00','18:00','24:00'] : ['Sample 1','Sample 12'];
  const ticks = today ? [0,.2,.4,.6] : [0,.25,.5,.75,1];
  const height = v => 135*v/ceiling;
  const readings = values.map(v=>v.toFixed(2)).join(', ');
  return `<div class="plot-note"><span>${today?'24-hour profile':'12 illustrative intervals'}</span><span>kWh / interval</span></div>
    <svg class="plot" viewBox="0 0 532 186" role="img" aria-label="Intervals in kWh: ${readings}. Peak interval ${values.indexOf(peak)+1}.">
      ${ticks.map(v=>`<line class="gridline" x1="36" x2="520" y1="${155-height(v)}" y2="${155-height(v)}"/><text x="27" y="${159-height(v)}" text-anchor="end">${v}</text>`).join('')}
      ${values.map((v,i)=>`<rect class="column${v===peak?' peak':''}" x="${43+i*484/12}" y="${155-height(v)}" width="26" height="${height(v)}" rx="3"><title>Interval ${i+1}: ${v.toFixed(2)} kWh</title></rect>`).join('')}
      ${labels.map((l,i)=>`<text x="${36+i*484/(labels.length-1)}" y="180" text-anchor="${i===0?'start':i===labels.length-1?'end':'middle'}">${l}</text>`).join('')}
    </svg>
    <div class="plot-key">Peak interval · ${peak.toFixed(2)} kWh</div>`;
}

function pulse() {
  const today = state.range==='today';
  return frame('Pulse','Daily readings','Weather, electricity and household services.',`
<div class="overview">
<section class="pane panel weather" aria-labelledby="weather-heading">
 <div class="panel-head"><h2 id="weather-heading">Outside temperature</h2><span class="panel-index">01 / WEATHER</span></div>
 <div class="weather-main">
  <div><p class="temp">${state.units==='c'?12:54}<span class="degree">°${state.units.toUpperCase()}</span></p><p class="condition">Light rain</p></div>
  <svg class="weather-icon" viewBox="0 0 100 100" role="img" aria-label="Rain cloud"><defs><linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a7c8de"/></linearGradient></defs><path d="M23 60C9 60 7 42 17 35C22 31 28 31 32 33C34 17 48 10 61 15C71 18 77 27 77 36C98 36 99 60 82 60Z" fill="url(#cloud)" stroke="#7097ad" stroke-width="1.4"/><g stroke="#38738e" stroke-width="3.6" stroke-linecap="round"><path d="M33 70l-6 12M53 70l-6 12M73 70l-6 12"/></g></svg>
 </div>
 <div class="weather-bottom"><div><span class="small-label">Relative humidity</span><span class="humidity-val">82%</span></div>${segment('Temperature units','units','c','f','°C','°F')}</div>
</section>
<section class="pane panel energy" aria-labelledby="energy-heading">
 <div class="panel-head"><h2 id="energy-heading">Electricity consumption</h2><span class="panel-index">02 / ENERGY</span></div>
 <div class="energy-head"><div><span class="small-label">${today?"Today's total":"Week sample total"}</span><p class="energy-number">${energyTotal()} <small>kWh</small></p></div>${segment('Energy period','range','today','week','Today','Week')}</div>
 ${chart(today)}
</section>
</div>
<section class="pane panel systems" aria-labelledby="systems-heading">
 <div class="panel-head"><h2 id="systems-heading">Household services</h2><span class="panel-index">03 / SYSTEMS</span></div>
 <ul class="service-item-grid">
  <li class="service-item"><div class="service-item-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 9a15 15 0 0 1 18 0M6 13a10 10 0 0 1 12 0M9 17a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r=".8" fill="currentColor"/></svg></div><div><div class="service-item-name">Network</div><div class="service-state">Operational</div></div></li>
  <li class="service-item"><div class="service-item-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 8v8m4-8v8m4-8v8M6 19v2m12-2v2"/></svg></div><div><div class="service-item-name">Heating</div><div class="service-state">Operational</div></div></li>
  <li class="service-item alert"><div class="service-item-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="15" rx="3"/><path d="M6 11h12M9 21l2-3m4 0 2 3M12 3v8"/><circle cx="9" cy="15" r=".5"/><circle cx="15" cy="15" r=".5"/></svg></div><div><div class="service-item-name">Transit</div><div class="service-state">Delay reported</div></div></li>
 </ul>
 <div class="advisory-row${state.alerts?'':' closed'}"><p class="advisory" id="travel" ${state.alerts?'':'hidden'}><svg viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="7.5"/><path d="M10 5.5v5M10 13.5v1"/></svg>Rail service: 15-minute delay (simulation).</p><button class="toggle" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="travel">${state.alerts?'Hide':'Show'} travel notice</button></div>
</section>
`);
}

function filtersPanel(f, count) {
  return `<div class="pane tools">${f}<div class="count">${count}</div></div>`;
}

function daily({items,detail,f}) {
  const count = `<span role="status">${items.length} stories · ${state.saved.length} saved</span>`;
  const story = ([id,section,title,author,summary]) => `<article>
    ${folioIllustration(id)}
    <div><p class="panel-index">${section} / ${author}</p>
    <h2><button class="headline" data-action="select" data-value="${id}">${title}</button></h2>
    <p>${summary}</p>${btn(saved(id)?'Saved ✓':'Save story','save',id,saved(id))}</div>
  </article>`;
  const lead = detail || (items.length ? story(items[0]) : '<p>No matching stories. Change the filters.</p>');
  const digest = !detail && items.length>1 ? `<section class="pane panel digest" aria-label="More stories">${items.slice(1).map(story).join('')}</section>` : '';
  return frame('The Daily','Morning edition','Design, culture and technology.', filtersPanel(f,count)+`
    <div class="spread"><section class="pane panel lead">${lead}</section>${digest}</div>`);
}

function archive({items,rows,detail,f,count}) {
  return frame('Archive','Collection','Search the catalogue and inspect individual records.', filtersPanel(f,count)+`
    <div class="spread">
      <section class="pane panel records"><div class="panel-head"><h2>Records</h2><span class="panel-index">${String(items.length).padStart(2,'0')}</span></div>${rows}</section>
      <aside class="pane panel inspector"><div class="panel-head"><h2>Record details</h2></div>
        ${items.length ? detail : '<p>Change the filters to find records.</p>'}
      </aside>
    </div>`);
}

function reference(single=false) {
  const entries = single ? [componentOrder.find(([id])=>id===category)||componentOrder[0]] : componentOrder;
  const number = entry => String(componentOrder.indexOf(entry)+1).padStart(2,'0');
  const index = single ? '' : `<nav class="pane directory" aria-label="Component index">${entries.map(entry =>
    `<a href="#component-${entry[0]}"><b>${number(entry)}</b> ${entry[1]}</a>`).join('')}</nav>`;
  return frame('Design System',single?entries[0][1]:'Component reference',single?'Interactive example.':'Twelve interactive examples.',index+`
    <div class="${single?'single':'examples'}">${entries.map(entry=>`
      <section class="pane panel component-demo" data-component="${entry[0]}" id="component-${entry[0]}">
        <div class="panel-head"><h2>${entry[1]}</h2><span class="panel-index">${number(entry)}</span></div>
        <div class="component-body">${componentHTML[entry[0]]()}</div>
      </section>`).join('')}</div>`);
}

registerStyle("glass", {
  pulse, daily, archive, system:()=>reference(), component:()=>reference(true),
  state:()=>({opaque:false}),
  afterRender() {
    const checkbox = root.querySelector('#opaque');
    checkbox.onchange = () => { state.opaque = checkbox.checked; };
  }
});
})();
