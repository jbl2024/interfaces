/* Private scope for the terminal renderer: only the styles registry is exported. */
(() => {
/* terminal: application renderers owned by this style. */
registerStyle("terminal",{
  pulse:ctx=>bar('Pulse'+(style==='terminal'?'_SYS':''),'08 DEC 2026 / SIMULATION')+`<h1>status --daily</h1><div class="pulse-layout"><section class="lead">${ctx.weather}</section>${ctx.systems}${ctx.graph}</div><p class="small">Use labelled controls to change units and reporting period.</p>`+footer(),
  archive:ctx=>bar('Archive'+(style==='terminal'?'_DB':''),'COLLECTION / 06 RECORDS')+`<h1>archive --query</h1>${ctx.f}${ctx.count}<div class="archive-layout">${ctx.rows}${ctx.detail}</div><p class="small">Select a record title to inspect it. Saved records are session-local.</p>`+footer(),
  daily:ctx=>bar('The Daily'+(style==='terminal'?'_TXT':''),'FICTIONAL EDITION / 01')+`<h1>bulletin --edition 01</h1>${ctx.f}<p class="kicker" role="status">${ctx.items.length} dispatches</p>${ctx.detail||ctx.list}`+footer()
});
})();
