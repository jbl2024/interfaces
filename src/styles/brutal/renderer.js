/* Private scope for the brutal renderer: only the styles registry is exported. */
(() => {
/* brutal: application renderers owned by this style. */
registerStyle("brutal",{
  pulse:ctx=>bar('Pulse'+(style==='terminal'?'_SYS':''),'08 DEC 2026 / SIMULATION')+`<h1>YOUR DAY / 01</h1><div class="pulse-layout"><section class="lead">${ctx.weather}</section>${ctx.systems}${ctx.graph}</div>`+footer(),
  archive:ctx=>bar('Archive'+(style==='terminal'?'_DB':''),'COLLECTION / 06 RECORDS')+`<h1>FIND STUFF.</h1><div class="lead">${ctx.f}${ctx.count}</div><div class="archive-layout">${ctx.detail}${ctx.rows}</div>`+footer(),
  daily:ctx=>bar('The Daily'+(style==='terminal'?'_TXT':''),'FICTIONAL EDITION / 01')+`<div class="lead"><h1>NEWS / NOW</h1><p>Four stories. One edition.</p></div>${ctx.f}${ctx.detail||ctx.list}`+footer()
});
})();
