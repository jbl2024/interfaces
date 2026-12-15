(() => {
function frame(title, caption, body, demo=false) {
  return `<div class="board">
    <header class="masthead"><div class="name"><div><div class="kicker">De Stijl / 09</div><h1>${title}</h1></div><p>${caption}</p></div><div class="date"><span class="tiny">${demo?"Reference":"Fixed readings"}</span><time datetime="2026-12-08"><strong>08</strong><br><span class="month">DEC 2026</span></time><span class="tiny">Simulation</span></div></header>
    ${body}
    <footer class="bottom"><div class="foot"><strong>${title} / De Stijl</strong><span>Original software interpretation · All data fictional</span></div>
      <button class="reset" ${demo?'data-demo':'data-action'}="reset">Reset</button></footer>
  </div>`;
}

function switches(label, action, a, b, first, second) {
  return `<fieldset class="switches"><legend>${label}</legend>${btn(first,action,a,state[action]===a)}${btn(second,action,b,state[action]===b)}</fieldset>`;
}

function pulse() {
  const values = energyValues(), peak = Math.max(...values);
  const today = state.range==='today', limit = today ? .6 : 1;
  const interval = i => today ? [i*2,i*2+2].map(n=>String(n).padStart(2,'0')+':00').join('–') : 'Sample '+(i+1);
  const readings = values.map((v,i)=>interval(i)+' · '+v.toFixed(2)+' kWh');
  return frame('Pulse','Daily information<br><strong>Northbank</strong>',`
    <section class="weather" aria-labelledby="weather-heading"><div class="weather-reading"><div class="section-top"><h2 id="weather-heading">Weather</h2><span class="index">01</span></div><div class="temperature">${state.units==='c'?12:54}<sup>°${state.units.toUpperCase()}</sup></div><p class="summary">Light rain</p>${switches('Temperature unit','units','c','f','°C','°F')}</div><div class="weather-side"><div class="rain" aria-hidden="true"><svg viewBox="0 0 80 74" fill="currentColor"><path d="M8 28h10V17h12V7h22v10h12v11h8v10H8z"/><path d="M18 45h6v20h-6zM37 45h6v20h-6zM56 45h6v20h-6z"/></svg></div><div class="humidity"><strong>82%</strong><span>Humidity</span></div></div></section>
    <section class="energy">
      <div class="energy-top">
        <div class="section-top"><h2>Energy consumption</h2><span class="index">02</span></div>
        <div class="energy-line"><div><div class="energy-total">${energyTotal()} <small>kWh</small></div>
          <p class="energy-caption">${today?"Today's total":"Week sample"} · 12 intervals</p></div>
          ${switches('Reporting period','range','today','week','Today','Week')}
        </div>
      </div>
      <div class="chart-block"><div>
        <div class="chart-caption"><span>Consumption by interval</span><span>kWh</span></div>
        <div class="plot" role="img" aria-label="${readings.join(', ')}">
          <div class="ticks">${[0,1,2,3].map(i=>`<span style="--p:${i*100/3}">${+(limit*(3-i)/3).toFixed(2)}</span>`).join('')}</div>
          <div class="bars" style="--n:12">${values.map((v,i)=>`<div class="sample${v===peak?' peak':''}" style="--h:${100*v/limit}" title="${readings[i]}"></div>`).join('')}</div>
          <div class="xlabels">${(today?['00:00','06:00','12:00','18:00','24:00']:['Sample 1','Sample 12']).map(x=>`<span>${x}</span>`).join('')}</div>
        </div>
        <p class="chart-note"><span class="legend-swatch"></span>Peak: ${peak.toFixed(2)} kWh · ${interval(values.indexOf(peak))}</p>
      </div></div>
      <div class="energy-base"><p>Energy readings / fictional dataset</p><div class="blue-end"></div></div>
    </section>
    <section class="systems" aria-labelledby="systems-heading"><div class="system-main"><div class="section-top"><h2 id="systems-heading">Systems</h2><span class="index">03</span></div><ul class="status"><li><span>Network</span><span class="service-state"><i class="mark ok" aria-hidden="true"></i>Operational</span></li><li><span>Heating</span><span class="service-state"><i class="mark ok" aria-hidden="true"></i>Operational</span></li><li><span>Transit</span><span class="service-state"><i class="mark alert" aria-hidden="true"></i>Delay reported</span></li></ul></div><div class="notice"><h3>Travel notice</h3><button data-action="alerts" aria-expanded="${state.alerts}" aria-controls="travel">${state.alerts?'Hide':'Show'} notice</button><p id="travel" role="status" ${state.alerts?'':'hidden'}>Rail service: 15-minute delay (simulation).</p></div></section>`);
}

function query(f,count) {
  return `<div class="query"><div>${f}</div><div class="count">${count}</div></div>`;
}

function daily({items,detail,f}) {
  const count = `<span role="status">${items.length} stories / ${state.saved.length} saved</span>`;
  const stories = items.map(([id,section,title,author,summary],i)=>`
    <article><div class="section-top"><span class="index">${section} / ${author}</span>0${i+1}</div>
    <h2><button class="headline" data-action="select" data-value="${id}">${title}</button></h2>
    <p>${summary}</p>${btn(saved(id)?'Saved ✓':'Save story','save',id,saved(id))}</article>`).join('');
  return frame('The Daily','Morning edition',query(f,count)+(detail?
    `<div class="panel">${detail}</div>` : stories ? `<div class="stories">${stories}</div>` :
    '<p class="panel">No matching stories. Change the filters.</p>'));
}

function archive({items,rows,detail,f,count}) {
  return frame('Archive','Document collection',query(f,count)+`
    <section class="records" aria-label="Records">${rows}</section>
    <aside class="viewer">${state.selected ? detail : `<div class="index">Collection</div>
      <strong>${String(items.length).padStart(2,'0')}</strong>
      ${items.length?detail:'Change the filters to find records.'}`}</aside>`);
}

function reference(single=false) {
  const entries = single ? [componentOrder.find(([id])=>id===category)||componentOrder[0]] : componentOrder;
  const number = entry => String(componentOrder.indexOf(entry)+1).padStart(2,'0');
  const index = single ? '' : `<nav class="directory" aria-label="Component index">${entries.map(entry =>
    `<a href="#component-${entry[0]}"><b>${number(entry)}</b> ${entry[1]}</a>`).join('')}</nav>`;
  return frame('Design System','Component reference',index+`
    <div class="${single?'panel':'studies'}">${entries.map(entry => `
      <section class="component-demo" data-component="${entry[0]}" id="component-${entry[0]}">
        <div class="section-top"><h2>${entry[1]}</h2><span class="index">${number(entry)}</span></div>
        <div class="component-body">${componentHTML[entry[0]]()}</div>
      </section>`).join('')}</div>`,true);
}

registerStyle("de-stijl",{pulse,daily,archive,system:()=>reference(),component:()=>reference(true)});
})();
