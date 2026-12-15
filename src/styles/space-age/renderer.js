(() => {
function frame(title, description, body, demo=false) {
  return `<div class="stage">
  <div class="stage-header"><span>Interfaces / Space Age Modernism</span><span>Domestic equipment study · 1960–75</span></div>
  <div class="device">
    <header class="device-header">
      <div class="brand"><div class="brandmark"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#e96327"/><path d="M9 21h7l4-9 4 16 4-7h4" stroke="#fff8e9" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><h1>${title}</h1></div><p class="brand-description">${description}</p></div>
      <div class="model"><div><div class="model-number">Model 70</div><div class="model-date">Northbank · 08 Dec 2026</div></div><span class="badge70" aria-hidden="true">70</span></div>
    </header>
    ${body}
    <footer class="device-footer"><span class="serial">${title} / Fictional data</span><div class="vents" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><button class="reset" type="button" ${demo?'data-demo="reset"':'data-action="reset"'}>Reset</button></footer>
  </div>
  <footer class="stage-footer">Original software interpretation · Fictional data</footer>
</div>`;
}

function pulseConsole() {
  const today = state.range === 'today';
  return frame('pulse','Domestic information system',`
    <div class="instruments">
      <section class="instrument weather" aria-labelledby="weather-title">
        <h2 class="instrument-label" id="weather-title">Outside temperature <span class="index">01 / Weather</span></h2>
        <div class="pod"><div class="chrome"><div class="pod-face">
          <svg class="weather-icon" viewBox="0 0 68 48" role="img" aria-label="Light rain"><path d="M17 29a10 10 0 0 1-1-20 15 15 0 0 1 28-2 12 12 0 1 1 8 22Z" fill="#79908a"/><path d="m22 34-4 9m15-9-4 9m15-9-4 9" fill="none" stroke="#587a73" stroke-width="2.7" stroke-linecap="round"/></svg>
          <output class="temperature">${state.units==='c'?'12':'54'}<span class="unit">°${state.units.toUpperCase()}</span></output>
          <p class="condition">Light rain</p><p class="humidity">82% humidity</p>
        </div></div></div>
        <div class="switch" role="group" aria-label="Temperature unit">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div>
        <p class="control-caption">Temperature scale</p>
      </section>
      <section class="instrument energy-module" aria-labelledby="energy-title">
        <h2 class="instrument-label" id="energy-title">Electricity consumption <span class="index">02 / Energy</span></h2>
        <div class="monitor-frame"><div class="monitor">
          <div class="display-header"><span>Consumption</span><span class="period-chip">${today?'Today':'Week sample'}</span></div>
          <div class="energy-reading"><output class="energy-value">${energyTotal()}</output><span class="energy-unit">kWh</span></div>
          ${plot(today)}
          <div class="display-caption"><span>12 illustrative intervals</span><span class="key">Peak interval</span></div>
        </div></div>
        <div class="period-controls"><p class="control-caption">Period selector</p><div class="switch" role="group" aria-label="Energy period">${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</div></div>
      </section>
    </div>
    <section class="services" aria-labelledby="services-title">
      <h2 class="instrument-label" id="services-title">Household services <span class="index">03 / Systems</span></h2>
      <div class="service-tray"><div class="service-inner">
        <div class="service"><span class="lamp" aria-hidden="true"><i></i></span><div><h3 class="service-name" style="margin:0">Network</h3><p class="service-state">Operational</p></div></div>
        <div class="service"><span class="lamp" aria-hidden="true"><i></i></span><div><h3 class="service-name" style="margin:0">Heating</h3><p class="service-state">Operational</p></div></div>
        <div class="service"><span class="lamp alert" aria-hidden="true"><i></i></span><div><h3 class="service-name" style="margin:0">Transit</h3><p class="service-state">15 min delay</p></div></div>
        <div class="notice-control"><button class="notice-toggle" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="transit-notice"><span class="keycap" aria-hidden="true">✓</span>${state.alerts?'Hide':'Show'} travel notice</button></div>
      </div></div>
      <p class="notice-detail" id="transit-notice" role="status" ${state.alerts?'':'hidden'}>Rail service: 15-minute delay (simulation).</p>
    </section>
`);
}

function plot(today) {
  const values = energyValues(), peak = Math.max(...values);
  const ticks = today ? [0,.2,.4,.6] : [0,.25,.5,.75,1];
  const height = v => 126 * v / ticks.at(-1);
  const readings = values.map(v => v.toFixed(2)).join(', ');
  return `<svg class="chart" viewBox="0 0 476 177" role="img" aria-label="Intervals in kWh: ${readings}. Peak interval ${values.indexOf(peak)+1}.">
    ${ticks.map(v => `<path class="gridline" d="M36 ${143-height(v)}H462"/><text x="28" y="${147-height(v)}" text-anchor="end">${v}</text>`).join('')}
    ${values.map((v,i) => `<rect class="${v===peak?'peak':'sample'}" x="${43+i*35.5}" y="${143-height(v)}" width="21.5" height="${height(v)}" rx="8"><title>Interval ${i+1}: ${v.toFixed(2)} kWh</title></rect>`).join('')}
    <text x="36" y="163">${today?'00:00':'SAMPLE START'}</text>
    <text x="462" y="163" text-anchor="end">${today?'24:00':'SAMPLE END'}</text>
    <text x="462" y="10" text-anchor="end">kWh / interval</text>
  </svg>`;
}

const screen = body => `<div class="monitor-frame"><div class="monitor">${body}</div></div>`;
const controls = (filters,count) => `<div class="service-tray"><div class="selector">${filters}</div></div>${count}`;

function edition({items,detail,f}) {
  const story = ([id,section,title,author,summary]) => `<article>
    <p class="kicker">${section} / ${author}</p>
    <h2><button class="headline" data-action="select" data-value="${id}">${title}</button></h2>
    <p>${summary}</p>${btn(saved(id)?'Saved ✓':'Save story','save',id,saved(id))}
  </article>`;
  const count = `<p class="kicker" role="status">${items.length} stories / ${state.saved.length} saved</p>`;
  const index = items.length ? `<div class="edition">${screen(story(items[0]))}
    <div>${items.slice(1).map(story).join('')}</div></div>` : '<p>No matching stories. Change the filters.</p>';
  return frame('The Daily','Morning edition',controls(f,count)+(detail?screen(detail):index));
}

function archiveConsole({items,rows,detail,f,count}) {
  const overview = `<div class="display-header">Record viewer</div>
    <div class="energy-reading"><output class="energy-value">${String(items.length).padStart(2,'0')}</output> records</div>
    ${items.length ? detail : '<p>Change the filters to find records.</p>'}`;
  return frame('Archive','Document retrieval',`${controls(f,count)}
    <div class="register"><section aria-label="Records">${rows}</section>
    <aside aria-label="Record viewer">${screen(state.selected ? detail : overview)}</aside></div>`);
}

function reference(single=false) {
  const entries = single ? [componentOrder.find(([id])=>id===category)||componentOrder[0]] : componentOrder;
  const number = entry => String(componentOrder.indexOf(entry)+1).padStart(2,'0');
  const index = single ? '' : `<nav aria-label="Component index">${screen(entries.map(entry =>
    `<a href="#component-${entry[0]}"><b>${number(entry)}</b> ${entry[1]}</a>`).join(''))}</nav>`;
  return frame(single?entries[0][1]:'Design System','Control reference',`
    <div class="${single?'single':'reference'}">${index}<div>${entries.map(entry => `
      <section class="component-demo" data-component="${entry[0]}" id="component-${entry[0]}">
        <h2 class="instrument-label"><span>${number(entry)}</span>${entry[1]}</h2>
        <div class="component-body">${componentHTML[entry[0]]()}</div>
      </section>`).join('')}</div></div>`,true);
}

registerStyle("space-age", {
  pulse: pulseConsole, daily: edition, archive: archiveConsole,
  system: () => reference(), component: () => reference(true)
});
})();
