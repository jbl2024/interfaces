/* Private scope for the instrumentation renderer: only the styles registry is exported. */
(() => {
/* instrumentation: study-fallback renderers owned by this style. */
registerStyle("instrumentation",{
  pulseWeather:()=>{const temp=state.units==='c'?'12°C':'54°F';return `<p class="kicker">Outside temperature / Northbank</p>${weatherGauge(temp)}<p>Light rain · 82% humidity</p><div class="actions" role="group" aria-label="Temperature units">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div><p class="small">Fixed sample · dial scale in °C</p>`;}
});
})();
