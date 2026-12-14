// GEM desktop adapted from the supplied pulse-atari-st-gem.html.
(() => {
  const title = {pulse:'Pulse',archive:'Archive',daily:'The Daily',system:'Design System',component:'Component'}[app];
  const file = app==='component' ? 'DEMO' : app.toUpperCase();
  let closed = false;
  let full = false;

  function menu(label, content) {
    return `<details name="gem-menu"><summary>${label}</summary><div class="dropdown">${content}</div></details>`;
  }

  function frame(subtitle, sections, content, status) {
    const links = sections.map(([id,name]) => `<a href="#${id}">${name}</a>`).join('');
    return `<nav class="menu-bar" aria-label="GEM desktop">
      ${menu('Desk','<div class="menu-note">Atari ST / GEM<br>Northbank<br>Fictional data</div>')}
      ${menu('File',`<button data-window="toggle">Close window</button>${btn('Reset view','reset')}`)}
      ${menu('View',links)}
      ${menu('Options',`<button data-window="size">Expand window</button>`)}
      <span class="menu-clock">08 Dec 2026</span>
    </nav>
    <div class="desktop">
      <div class="desktop-inner">
        <button class="desktop-icon" data-window="toggle" aria-label="Close ${title} window">
          <svg viewBox="0 0 64 48" aria-hidden="true"><path fill="#fff" stroke="#111" stroke-width="2" d="M12 4H43L54 15V43H12Z"/><path fill="none" stroke="#111" stroke-width="2" d="M43 4V15H54M18 22H48V35H18Z"/><path fill="#111" d="M21 31h4v-5h-4zm7 0h4v-8h-4zm7 0h4v-3h-4zm7 0h4v-10h-4z"/></svg><span>${file}.PRG</span>
        </button>
        <section class="window" aria-labelledby="window-title">
          <header class="titlebar">
            <button class="close-box" data-window="toggle" aria-label="Close window" title="Close window"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" fill="currentColor"/><rect x="6" y="6" width="8" height="8" fill="var(--paper)"/><rect x="8" y="8" width="4" height="4" fill="currentColor"/></svg></button>
            <div class="movebar"><h1 id="window-title">${title}<span class="title-suffix"> - ${subtitle}</span></h1></div>
            <button class="full-box" data-window="size" aria-label="Expand window" aria-pressed="false" title="Expand window"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2L18 10 10 18 2 10Z" fill="currentColor"/><path d="M10 6L14 10 10 14 6 10Z" fill="var(--paper)"/></svg></button>
          </header>
          <div class="info-line"><span>Northbank / ${subtitle}</span><span class="sim">08 Dec 2026 / Simulation</span></div>
          ${content}
          <footer class="window-status"><span>${status}</span>${btn('Reset','reset')}</footer>
        </section>
      </div>
      <footer class="desktop-footer"><span>Fictional dataset / Atari ST - GEM</span><a href="#app">Back to menu ↑</a></footer>
    </div>`;
  }

  function panel(id, name, number, body, component='') {
    return `<section class="module ${id}${component?' component-demo':''}" id="${id}"${component?` data-component="${component}"`:''}>
      <h2 class="module-title"><span>${name}</span><span>${String(number).padStart(2,'0')}</span></h2>
      <div class="module-content">${body}</div></section>`;
  }

  function plot(today) {
    const values = energyValues();
    const step = today ? .2 : .4;
    const axis = [0,1,2,3].map(i => {
      const y = 132 - i*112/3;
      return `<path d="M50 ${y}H510" stroke="#111" ${i?'stroke-dasharray="2 4"':''}/>
        <text x="40" y="${y+4}" text-anchor="end">${+(i*step).toFixed(1)}</text>`;
    }).join('');
    const bars = values.map((value,i) => {
      const h = value*112/(3*step);
      return `<g><title>${+value.toFixed(3)} kWh</title><rect x="${56+i*460/12}" y="${132-h}" width="26" height="${h}" fill="url(#dots)" stroke="#111"/></g>`;
    }).join('');
    return `<svg class="plot" viewBox="0 0 530 158" role="img" aria-label="kWh per interval: ${values.map(v=>+v.toFixed(3)).join(', ')}">
      <defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0h2v2H0zM2 2h2v2H2z" fill="#111"/></pattern></defs>
      <g shape-rendering="crispEdges">${axis}<path d="M50 20V132" stroke="#111"/>${bars}</g>
      <text x="50" y="152">${today?'00:00':'Sample 1'}</text>
      <text x="510" y="152" text-anchor="end">${today?'24:00':'Sample 12'}</text>
      <text x="510" y="14" text-anchor="end">kWh / interval</text></svg>`;
  }

  function pulse() {
    const c = state.units==='c';
    const today = state.range==='today';
    const weather = `<div class="weather-body"><svg class="weather-icon" viewBox="0 0 72 68" aria-hidden="true"><path fill="#111" d="M12 30V22H20V14H32V6H46V14H56V22H64V40H8V30Z"/><path fill="#fff" d="M16 30V24H24V16H34V10H44V18H54V26H60V36H12V30Z"/><path fill="#111" d="M18 44h6v6h-6v8h-6v-8h6zm20 0h6v6h-6v8h-6v-8h6zm20 0h6v6h-6v8h-6v-8h6z"/></svg>
      <div><p class="temperature">${c?'12°C':'54°F'}</p><p class="weather-desc">Light rain<br>Humidity: 82%</p></div></div>
      <div class="weather-options">Units: <div class="choice" role="group" aria-label="Temperature units">
        ${btn('°C','units','c',c)}${btn('°F','units','f',!c)}</div></div>`;
    const systems = `<ul class="status-list"><li><span class="status-icon" aria-hidden="true"></span><span>Network</span><span class="status-value">Operational</span></li><li><span class="status-icon" aria-hidden="true"></span><span>Heating</span><span class="status-value">Operational</span></li><li><span class="status-icon alert" aria-hidden="true"></span><span>Transit</span><span class="status-value status-alert">Delay reported</span></li></ul>
      <div class="notice-control">${btn(state.alerts?'Hide travel notice':'Show travel notice','alerts')}
        <p role="status">${state.alerts?'Rail service: 15-minute delay.':'Travel notice hidden.'}</p></div>`;
    const consumption = `<div class="energy-layout"><div class="energy-overview">Consumption
      <output class="energy-total">${energyTotal()} <span class="energy-unit">kWh</span></output>
      <p class="energy-period">${today?'Today':'Week sample'}</p>
      <div class="choice" role="group" aria-label="Energy period">${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</div>
      <p class="caption">${today?'Fixed sample data':'Illustrative readings'}</p></div>
      ${plot(today)}</div>`;
    return frame('Daily readings', [['weather','Weather'],['systems','Systems'],['energy','Energy']],
      `<div class="workspace">${panel('weather','Weather',1,weather)}
        ${panel('systems','Systems',3,systems)}${panel('energy','Energy consumption',2,consumption)}</div>`,
      '3 modules / Sample readings');
  }

  function archive({rows,detail,f,count}) {
    return frame('Collection directory', [['query','Find'],['directory','Directory'],['inspector','Information']],
      `<div class="workspace library">${panel('query','Find records',1,f)}
        ${panel('directory','Directory',2,rows)}${panel('inspector','Information',3,detail)}</div>`,count);
  }

  function daily({items,detail,f}) {
    const index = items.map(([id,section,headline,author]) =>
      `<article><p>${section} / ${author}</p><h3>${btn(headline,'select',id)}</h3>
        ${btn(saved(id)?'Saved ✓':'Save story','save',id,saved(id))}</article>`).join('');
    return frame('News desk', [['query','Find'],['edition',detail?'Reader':'Headlines']],
      `<div class="workspace edition-layout">${panel('query','Edition filter',1,f)}
        ${panel('edition',detail?'Reader':'Headlines',2,detail||index||'No matching stories.')}</div>`,
      `${items.length} stories / ${state.saved.length} saved`);
  }

  function reference() {
    const entries = app==='system' ? componentOrder : [componentOrder.find(([id])=>id===category)||componentOrder[0]];
    const links = entries.map(([id,label])=>['component-'+id,label]);
    const demos = entries.map(entry => {
      const [id,label] = entry;
      return panel('component-'+id,label,componentOrder.indexOf(entry)+1,componentHTML[id](),id);
    }).join('');
    return frame('Controls',links,`<div class="workspace reference">${demos}</div>`,
      app==='system'?'12 control examples':entries[0][1]);
  }

  // Keep the document mounted when hiding or resizing a window. This also
  // preserves native input, dialog and disclosure state in the control demos.
  function syncWindow() {
    const desktop = root.querySelector('.desktop-inner');
    desktop.classList.toggle('closed', closed);
    desktop.classList.toggle('full', full);
    root.querySelector('.window').hidden = closed;
    const icon = root.querySelector('.desktop-icon');
    icon.setAttribute('aria-label', (closed?'Open ':'Close ') + title + ' window');
    icon.querySelector('span').textContent = closed ? 'Open '+title : file+'.PRG';
    root.querySelector('.dropdown [data-window=toggle]').textContent = closed?'Open window':'Close window';
    root.querySelector('.dropdown [data-window=size]').textContent = full?'Restore window':'Expand window';
    root.querySelector('.full-box').setAttribute('aria-pressed', full);
    root.querySelector('.full-box').title = full?'Restore window':'Expand window';
    root.querySelectorAll('.menu-bar details').forEach((item,i) => {
      if (i >= 2) item.hidden = closed;
    });
  }

  function setup() {
    const activeMenu = () => root.querySelector('.menu-bar details[open]');
    document.addEventListener('keydown', event => {
      const menu = activeMenu();
      if (event.key==='Escape' && menu) {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    });
    document.addEventListener('click', event => {
      const menu = activeMenu();
      if (menu && !event.target.closest('.menu-bar summary')) menu.open = false;
      const control = event.target.closest('[data-window]');
      if (!control || !root.contains(control)) return;
      const resize = control.dataset.window==='size';
      if (resize) full = !full;
      else closed = !closed;
      syncWindow();
      report();
      root.querySelector(closed?'.desktop-icon':resize?'.full-box':'.close-box').focus();
    });
  }

  registerStyle('atari-st', {
    pulse, archive, daily, system:reference, component:reference, setup,
    afterRender:syncWindow,
    onReset() { closed = full = false; }
  });
})();
