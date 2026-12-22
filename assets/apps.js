/* Shared fixtures and action contracts; visual composition lives in each renderer. */
(()=>{'use strict';

;/* src/shared/js/0010-setup.js */
const styles=Object.create(null);
function registerStyle(id,renderer){if(Object.hasOwn(styles,id))throw new Error('Duplicate renderer: '+id);styles[id]=renderer;}
const root=document.querySelector('#app');if(!root)return;
const style=document.body.dataset.style, app=document.body.dataset.app, category=new URLSearchParams(location.search).get('component')||'button';
const names={swiss:'Swiss Style',editorial:'Newspaper Editorial',brutal:'Neo-Brutalism',skeuo:'Skeuomorphism',retro:'Giscardpunk',terminal:'Terminal UI'};
const catalog=window.InterfacesCatalog||null,order=catalog?catalog.styles.map(s=>({id:s.id,name:s.name})):[],routes=window.InterfacesRoutes||null,pageParams=new URLSearchParams(location.search),embedMode=pageParams.get('embed')==='1',returnTo=routes?routes.sanitizeReturn(pageParams.get('return')):null,retQ=returnTo?'?return='+encodeURIComponent(returnTo):'';const appNames={pulse:'Pulse',daily:'The Daily',archive:'Archive',system:'Design System'};
const specNav=()=>{if(embedMode||!order.length||!order.some(s=>s.id===style))return '';const i=order.findIndex(s=>s.id===style),prev=order[(i-1+order.length)%order.length],next=order[(i+1)%order.length];const opts=order.map(s=>`<option value="${esc(s.id)}"${s.id===style?' selected':''}>${esc(s.name)}</option>`).join('');const tabs=Object.keys(appNames).map(a=>`<a href="${a}-${style}.html${retQ}"${a===app?' aria-current="page"':''}>${appNames[a]}</a>`).join('');const cmpApp=appNames[app]?app:'system';const compLink=app==='system'?'<a href="../specimens.html?style='+style+'">Components</a>':'';const homeHref='../showroom.html'+(appNames[app]?'?app='+app:'');const exitHref=returnTo?'../'+returnTo:homeHref;return `<nav class="spec-nav" id="spec-nav" aria-label="Specimen navigation"><div class="spec-row spec-row-main"><a class="spec-home" href="${homeHref}">Interfaces / Showroom</a><span class="spec-prevnext"><a href="${app}-${prev.id}.html${retQ}" rel="prev" aria-label="Previous style: ${esc(prev.name)}">←</a><a href="${app}-${next.id}.html${retQ}" rel="next" aria-label="Next style: ${esc(next.name)}">→</a></span><label class="spec-style-label">Style<select class="spec-style-select" aria-label="Change style, keeping the current application">${opts}</select></label><span class="pos" title="${esc(order[i].name)}">${i+1}/${order.length}</span><span class="spec-links"><a href="../styles/${style}.html${retQ}">Style notes</a><a href="../laboratory.html?app=${cmpApp}&amp;left=${style}">Compare</a><a class="spec-exit" href="${exitHref}">Exit</a>${compLink}</span></div><div class="spec-row spec-row-apps">${tabs}</div></nav>`};
const docs=[['a','A language of grids','M. Keller','Design','1961','A study of modular composition and visual rhythm.'],['b','The domestic machine','E. Martin','Technology','1974','Industrial objects and the changing landscape of home technology.'],['c','Cities in print','A. Reyes','Culture','1982','How publishing shaped the public imagination of urban space.'],['d','Reading the archive','J. Chen','Design','2008','A practical account of metadata and scholarly discovery.'],['e','The screen as instrument','L. Okafor','Technology','1996','Control surfaces and information display in electronic systems.'],['f','An atlas of signs','S. Dubois','Culture','2018','A collection of essays on public visual communication.']];
const stories=[['a','Design','A new life for the public library','Maya Keller','An old civic building becomes a shared workshop, reading room and neighbourhood archive.','The fictional city of Northbank has opened a library inside a former municipal depot. Instead of separating reading from making, the plan places a workshop alongside a public collection.','The proposal treats the library as a place for exchange. Its rooms can be used without a purchase or a reservation, and its catalogue brings local material together with books from other districts.'],['b','Culture','The quiet return of the printed journal','Ana Reyes','Independent publishers rethink the role of paper.','A small group of publishers has launched a series of short-run publications dedicated to local cultural history. Their experiment favours carefully edited issues over a continuous news feed.','The project asks whether the limits of an issue can encourage attention. Its online companion offers searchable transcripts and a reading list rather than duplicating the printed layout.'],['c','Technology','A smaller kind of home computer','Leo Martin','A fictional prototype puts local computation first.','A design cooperative has presented a concept for a domestic information console. Its premise is simple: everyday information should be easy to read without demanding constant attention.','The prototype uses local fixtures and a modest display. Its designers hope to test whether a smaller feature set can produce a more coherent experience.'],['d','Design','An exhibition about everyday signs','June Chen','A collection of ordinary objects invites closer inspection.','A new fictional exhibition collects transport signs, notices and packaging from everyday public spaces. The curators ask visitors to consider what makes a message legible.','Rather than ranking objects by beauty, the exhibition groups them by task. It considers how typography, contrast and placement help people make decisions.']];
const energy=[.08,.12,.1,.22,.35,.42,.3,.2,.4,.52,.33,.2];
const initial=()=>({range:'today',units:'c',alerts:true,...(styles[style]?.state?styles[style].state():{}),card:0,query:'',filter:'All',sort:'title',selected:null,saved:[],savedOnly:false,notice:''});let state;  // initialised in the runtime tail, after renderers register their state hooks
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(label,action,value='',pressed=null)=>`<button type="button" data-action="${action}" data-value="${esc(value)}" ${pressed===null?'':`aria-pressed="${pressed}"`}>${esc(label)}</button>`;
const options=(values,current)=>values.map(v=>`<option${v===current?' selected':''}>${esc(v)}</option>`).join('');
const panel=(label,body,cls='')=>`<section class="panel ${cls}"><p class="kicker">${label}</p>${body}</section>`;
const footer=()=>{const h=styles[style]?.footer;if(h)return h();return `<footer class="footer"><span>Fictional dataset · ${names[style]}</span>${btn('Reset','reset')}<a href="../showroom.html" target="_top">Exit specimen ↗</a></footer>`};
const bar=(brand,desc)=>{const h=styles[style]?.bar;if(h)return h(brand,desc);const tag=styles[style]?.barTag?styles[style].barTag(app):'div';return `<header class="bar"><${tag} class="brand">${brand}</${tag}><span class="kicker">${desc}</span></header>`};

function chart(){const weekly=state.range==='week',data=weekly?energy.map((x,i)=>x*(1.4+(i%3)*.2)):energy,max=weekly?1:.6,left=34,top=12,bottom=142,width=410,height=bottom-top;return `<svg class="chart" viewBox="0 0 460 180" role="img" aria-label="${weekly?'Week sample':'Today'} energy consumption: ${data.map(x=>x.toFixed(2)).join(', ')} kilowatt hours per illustrative interval"><g class="chart-grid">${[0,1,2,3].map(i=>{const y=bottom-i*height/3;return `<line x1="${left}" x2="444" y1="${y}" y2="${y}"/><text x="26" y="${y+4}" text-anchor="end">${(i*max/3).toFixed(1)}</text>`}).join('')}</g>${data.map((v,i)=>{const h=v/max*height;return `<rect class="${v===Math.max(...data)?'peak':''}" x="${left+i*width/data.length+5}" y="${bottom-h}" width="${width/data.length-10}" height="${h}"><title>Interval ${i+1}: ${v.toFixed(2)} kWh</title></rect>`}).join('')}<text x="${left}" y="164">${weekly?'START OF SAMPLE':'00:00'}</text><text x="444" y="164" text-anchor="end">${weekly?'END OF SAMPLE':'24:00'}</text><text class="chart-unit" x="444" y="10" text-anchor="end">kWh / interval</text></svg>`}
function weatherGauge(temp){return `<div class="weather-gauge"><svg viewBox="0 0 240 240" role="img" aria-label="Outside temperature: ${temp}. Fixed sample, 12 degrees Celsius."><circle class="gauge-rim" cx="120" cy="120" r="113"/><circle class="gauge-face" cx="120" cy="120" r="101"/>${Array.from({length:41},(_,i)=>`<line class="gauge-tick" x1="120" y1="${i%5===0?29:34}" x2="120" y2="42" transform="rotate(${-120+i*6} 120 120)"/>`).join('')}${[-10,0,10,20,30].map((n,i)=>`<text class="gauge-number" x="120" y="58" text-anchor="middle" transform="rotate(${-120+i*60} 120 120)">${n}</text>`).join('')}<text class="gauge-label" x="120" y="92" text-anchor="middle">NORTHBANK</text><text class="gauge-label" x="120" y="160" text-anchor="middle">CELSIUS · °C</text><path class="gauge-needle" d="M116 139 L120 46 L124 139 Z" transform="rotate(12 120 120)"/><circle class="gauge-hub" cx="120" cy="120" r="8"/></svg><div class="metric">${temp}</div></div>`}
/* Expanded collection: composition systems share tasks, not one dashboard DOM. */

;/* src/shared/js/0020-compositions.js */
const study=window.InterfacesStudies?.[style];
if(study)names[style]=study.name;
const section=(id,title,body,cls='')=>`<section id="${id}" class="study-section ${cls}"><h2 class="section-title">${title}</h2>${body}</section>`;
const contents=(entries)=>`<nav class="study-contents" aria-label="Contents">${entries.map(([id,label],i)=>`<a href="#${id}"><span class="section-number">${String(i+1).padStart(2,'0')}</span> ${esc(label)}</a>`).join('')}</nav>`;
const studyHeading=(title,desc)=>`<div class="study-heading"><p class="kicker">${esc(study.name)} / original software interpretation</p><h1>${esc(study.titles?.[app]||title)}</h1><p>${desc}</p></div>`;
const retroStrip=entries=>`<nav class="retro-command-strip" aria-label="Section commands">${entries.map(([id,label])=>`<a href="#${id}">${esc(label)}</a>`).join('')}</nav>`;
const retroKeys=()=>'<p class="retro-key-guide">Tab: move focus · Enter: activate · Space: toggle</p>';
const mapLegend=`<aside class="map-legend"><p class="kicker">Legend</p><ul class="list"><li><span class="legend-swatch" style="background:#2f7191"></span>Weather layer</li><li><span class="legend-swatch" style="background:#b86b3d"></span>Energy layer</li><li><span class="legend-swatch" style="background:#303e42"></span>Systems layer</li></ul><p class="small">Colours mark task layers in a schematic field, not geography.</p></aside>`;

const energyValues=()=>state.range==='today'?energy:energy.map((x,i)=>x*(1.4+(i%3)*.2));
const energyTotal=()=>energyValues().reduce((a,b)=>a+b,0).toFixed(2);
function herChart(){const arr=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...arr),left=32,right=396,top=8,bottom=121,step=(right-left)/arr.length,w=step*.65;return `<svg class="graph" id="chart" viewBox="0 0 400 148" role="img" aria-label="${state.range==='today'?'Today':'Week sample'} energy: ${energyTotal()} kWh; exact values in readings table.">${[0,1,2,3].map(i=>{const y=bottom-i*(bottom-top)/3;return `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" class="grid"/><text x="${left-7}" y="${y+4}" text-anchor="end">${(max*i/3).toFixed(1)}</text>`}).join('')}${arr.map((v,i)=>{const h=v/max*(bottom-top),x=left+i*step+(step-w)/2;return `<rect x="${x}" y="${bottom-h}" width="${w}" height="${h}" class="bar${v===peak?' peak':''}"><title>Interval ${i+1}: ${v.toFixed(2)} kWh</title></rect>${i%3===0?`<text x="${x+w/2}" y="139" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0')+':00':i+1}</text>`:''}`}).join('')}<text x="${right}" y="139" text-anchor="end">${state.range==='today'?'24:00':'12'}</text></svg>`}
const herFrame=content=>`<div class="outside"><span>INTERFACES / SCREEN STUDIES</span><span>HER · 2013</span></div><div class="frame"><div class="screen">${content}</div></div><div class="colophon"><span class="power">${app==='pulse'?'Pulse / Personal information':'Her / '+(app==='daily'?'The Daily':app==='archive'?'Archive':'Component reference')}</span><a href="../styles/her.html" target="_top">Design reference ↗</a></div>`;


;/* src/shared/js/0030-renderers.js */
function studyPulse(weather,graph,systems){
   const r0=styles[style];if(r0&&r0.pulseWeather)weather=r0.pulseWeather(); const w=section('weather','01 / Weather',weather,'weather-section');
 const e=section('energy','02 / Energy',graph,'energy-section');
 const s=section('systems','03 / Systems',systems,'systems-section');
 const nav=contents([['weather','Weather'],['energy','Energy'],['systems','Systems']]);
 let body='';
 switch(study.layout){
 case'gem':body=`${retroStrip([['weather','Weather'],['energy','Energy'],['systems','System']])}<div class="gem-desktop"><div class="gem-window gem-readings">${w}${e}</div><aside class="gem-window gem-information">${s}</aside></div>`;break;
 case'program-manager':body=`<div class="program-manager"><p class="manager-title">Pulse / Program groups</p>${retroStrip([['weather','Weather'],['energy','Energy'],['systems','System']])}<div class="program-group-layout"><div class="program-group">${w}</div><div class="program-group">${e}${s}</div></div></div>`;break;
 case'workbench':body=`${retroStrip([['systems','Status drawer'],['weather','Weather'],['energy','Energy']])}<div class="workbench-desk"><div class="workbench-drawer status-drawer">${s}</div><div class="workbench-drawers"><div class="workbench-drawer">${w}</div><div class="workbench-drawer">${e}</div></div></div>`;break;
 case'wayfinding':body=`<div class="route-layout">${nav}<div class="route-stops">${s}${w}${e}</div></div>`;break;
 case'instrument':body=`<div class="instrument-deck"><div class="primary-instrument">${w}</div><div class="measurement-bank">${e}${s}</div></div>`;break;
 case'manual':body=`<div class="manual-layout">${nav}<div class="manual-sections">${w}${e}${s}</div></div>`;break;
 case'inspector':body=`<div class="inspector-layout">${nav}<div class="main-window">${e}${w}</div><aside class="inspector-window">${s}</aside></div>`;break;
 case'console':body=`<div class="console-layout"><div class="console-screen">${s}${e}</div><div class="console-controls">${w}${nav}</div></div>`;break;
 case'bureau':body=`<div class="bureau-heading"><p>Department of domestic information</p><p>Form P / fictional readings</p></div><div class="bureau-sheet">${w}${e}<div class="bureau-annex">${s}</div></div>`;break;
 case'priority':body=`<p class="priority-explanation" role="status">${state.alerts?'Travel notice shown: systems take priority.':'Travel notice hidden: weather takes priority.'}</p><div class="priority-layout ${state.alerts?'incident-visible':''}">${state.alerts?s+w+e:w+e+s}</div>`;break;
 case'dispatch':body=`<div class="dispatch-layout"><div class="dispatch-lead">${s}</div><div class="dispatch-reading">${w}${e}</div></div>`;break;
 case'planes':body=`<div class="plane-layout">${w}${s}${e}</div>`;break;
 case'ceremony':body=`<div class="ceremony-layout">${w}<div class="ceremony-pair">${e}${s}</div></div>`;break;
 case'montage':body=`<div class="montage-layout"><div class="montage-side">${e}</div><div class="montage-main">${s}${w}</div></div>`;break;
 case'objects':body=`<div class="object-layout">${w}${e}${s}</div>`;break;
 case'writing':body=`<div class="writing-layout"><aside>${nav}${s}</aside><div class="writing-paper">${w}${e}</div></div>`;break;
 case'services':body=`<div class="service-layout">${s}<div class="service-branches">${e}${w}</div></div>`;break;
 case'mass':body=`<div class="mass-layout">${s}${e}${w}</div>`;break;
 case'quiet':body=`<div class="quiet-layout">${w}<details class="quiet-details" open><summary>Energy and system readings</summary>${e}${s}</details></div>`;break;
 case'documents':body=`<div class="document-layout">${nav}<div class="document-sheets">${w}${e}${s}</div></div>`;break;
 case'desktop':body=`<div class="desktop-layout"><div class="desktop-window wide-window">${e}</div><div class="desktop-window">${w}</div><div class="desktop-window">${s}</div></div>`;break;
 case'workstation':body=`<div class="workstation-layout"><div class="workstation-status">${s}</div><div class="workstation-panes">${w}${e}</div></div>`;break;
 case'hypertext':body=`${nav}<div class="hypertext-layout">${w}${e}${s}</div>`;break;
 case'environment':body=`<div class="environment-layout">${w}<div class="environment-detail">${s}${e}</div></div>`;break;
 case'capsule':body=`<div class="capsule-layout">${w}<div class="capsule-controls">${s}${e}</div></div>`;break;
 case'handheld':body=`<div class="handheld-layout">${w}${s}${e}</div>`;break;
 case'stack':body=`<div class="stack-layout">${nav}<div class="stack-cards">${w}${s}${e}</div></div>`;break;
 case'orbital':body=`<div class="orbital-layout">${w}<div class="orbital-satellites">${s}${e}</div></div>`;break;
 case'ribbon':body=`<div class="ribbon-layout">${nav}<div class="ribbon-content">${w}${s}${e}</div></div>`;break;
 case'laboratory':body=`<div class="laboratory-layout"><div class="lab-figure">${e}</div><aside class="lab-observations">${w}${s}</aside></div>`;break;
 case'marginalia':body=`<div class="marginalia-layout"><div class="main-text">${w}${e}</div><aside>${s}${nav}</aside></div>`;break;
 case'book':body=`<div class="book-layout">${nav}${w}${e}${s}</div>`;break;
 case'register':body=`<div class="register-layout">${s}<div class="register-columns">${w}${e}</div></div>`;break;
 case'typewall':body=`<div class="typewall-layout">${w}<div class="typewall-data">${e}${s}</div></div>`;break;
 case'map':body=`<div class="spatial-layout">${nav}<div class="spatial-field">${w}${e}${s}</div>${mapLegend}</div><p class="small">Layout positions indicate task areas, not geographic locations.</p>`;break;
 case'sheets':body=`<div class="sheet-layout">${nav}<div class="sheet-main">${w}${e}</div><aside>${s}</aside></div>`;break;
 case'modules':body=`<div class="module-layout">${w}${e}${s}</div>`;break;
 case'cards':{const cards=[['Weather',w],['Systems',s],['Energy',e]];const i=((state.card%cards.length)+cards.length)%cards.length;
 body=`<div class="card-stack"><p class="card-count kicker" role="status">Card ${i+1} of ${cards.length}</p><div class="card-index" role="group" aria-label="Stack index">${cards.map((c,j)=>`<button type="button" class="card-index-btn" data-action="card" data-value="${j}"${j===i?' aria-pressed="true"':''}>${String(j+1).padStart(2,'0')} · ${c[0]}</button>`).join('')}</div><div class="stack-cards">${cards.map((c,j)=>`<div class="stack-card"${j===i?'':' hidden'}>${c[1]}</div>`).join('')}</div><div class="actions card-nav">${btn('← Previous card','card',String(i-1))}${btn('Next card →','card',String(i+1))}</div></div>`;break;}
 default:throw new Error('Unknown study composition: '+study.layout);
 }
 return studyHeading('Daily information','Northbank · fixed fictional readings')+body;
}
function studyArchive(rows,detail,f,count,items){
         const index=section('collection','Collection / 06 fictional fixtures',count+rows,'collection-section');
 let inspected=detail;
 if(study.layout==='stack'&&state.selected){const n=items.findIndex(x=>x[0]===state.selected);if(n>=0)inspected+=`<div class="actions">${btn('Previous card','select',items[(n-1+items.length)%items.length][0])}${btn('Next card','select',items[(n+1)%items.length][0])}</div>`;}
 const record=section('record','Record inspector',inspected,'record-section');
 const controls=section('query','Search and selection',f,'query-section');
 const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);
 let body='';
  switch(study.layout){
 case'gem':body=`${retroStrip([['query','Select'],['collection','Directory'],['record','Information']])}<div class="gem-window gem-query">${controls}</div><div class="gem-desktop"><div class="gem-window gem-directory">${index}</div><aside class="gem-window gem-information">${record}</aside></div>`;break;
 case'program-manager':body=`<div class="program-manager"><p class="manager-title">Archive / Record groups</p>${controls}<div class="program-group-layout"><div class="program-group record-group">${index}</div><aside class="program-group">${record}</aside></div></div>`;break;
 case'workbench':body=`${retroStrip([['query','Find'],['collection','Collection drawer'],['record','Information']])}<div class="workbench-drawer">${controls}</div><div class="workbench-record-layout"><div class="workbench-drawer workbench-files">${index}</div><aside class="workbench-drawer">${record}</aside></div>`;break;
 case'inspector':case'workstation':case'sheets':body=`<div class="archive-inspector-layout">${controls}<div class="record-browser">${index}</div><aside class="record-inspector">${record}</aside></div>`;break;
 case'documents':case'objects':case'desktop':body=`${controls}<div class="archive-object-layout"><div class="object-field">${index}</div><aside>${record}</aside></div>`;break;
 case'manual':case'hypertext':case'book':body=`<div class="archive-manual-layout">${nav}<div>${controls}${index}${record}</div></div>`;break;
 case'wayfinding':case'ribbon':body=`<div class="archive-route-layout">${nav}<div>${controls}${index}</div><aside>${record}</aside></div>`;break;
 case'console':case'instrument':case'capsule':body=`<div class="archive-console-layout">${controls}<div class="console-screen">${index}</div><div class="console-record">${record}</div></div>`;break;
 case'bureau':body=`<p class="bureau-heading">Department of records / fictional collection</p><div class="bureau-sheet">${controls}${count}${record}${index}</div>`;break;
 case'marginalia':case'laboratory':case'register':body=`${controls}<div class="archive-register-layout"><div>${index}</div><aside>${record}</aside></div>`;break;
 case'quiet':case'handheld':case'ceremony':body=`<div class="archive-reading-layout">${controls}${record}${index}</div>`;break;
 case'stack':body=`${controls}<div class="archive-stack-layout">${index}${record}</div>`;break;
 case'map':body=`${controls}<nav aria-label="Archive legend" class="map-legend"><a href="#collection">Collection</a> · Choose a title. <a href="#record">Record inspector</a> · Read its details.</nav><div class="archive-spatial-layout">${index}${record}</div><p class="small">Record positions represent a collection layout, not geographic coordinates.</p>`;break;
 case'montage':case'dispatch':case'typewall':body=`<div class="archive-dispatch-layout">${record}<div>${controls}${index}</div></div>`;break;
 case'cards':{const cards=items;if(!cards.length){body=`${controls}<p class="notice">No matching documents. Change the filters.</p>`;break;}
 const i=((state.card%cards.length)+cards.length)%cards.length;const d=cards[i];
 body=`${controls}<div class="card-stack"><p class="card-count kicker" role="status">Card ${i+1} of ${cards.length} · ${cards.length} records / ${state.saved.length} saved</p><div class="card-index" role="group" aria-label="Stack index">${cards.map((x,j)=>`<button type="button" class="card-index-btn" data-action="card" data-value="${j}"${j===i?' aria-pressed="true"':''}>${x[0].toUpperCase()} · ${esc(x[1])}</button>`).join('')}</div><section class="stack-card record-card"><p class="kicker">Catalogue record / ${d[0].toUpperCase()}</p><h2>${esc(d[1])}</h2><p>${esc(d[2])} · ${esc(d[4])} · ${esc(d[3])}</p><p>${esc(d[5])}</p><div class="actions">${btn(saved(d[0])?'Saved ✓':'Save','save',d[0],saved(d[0]))}${btn('Show saved only','savedOnly','',state.savedOnly)}</div></section><div class="actions card-nav">${btn('← Previous card','card',String(i-1))}${btn('Next card →','card',String(i+1))}</div></div>`;break;}
 default:body=`${controls}<div class="archive-field-layout">${index}${record}</div>`;
 }
 return studyHeading('The collection','Six fictional records · search, inspect and keep a reading list')+body;
}
function studyDaily(items,detail,f){
        const entries=items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';
 const list=`<div class="article-list">${entries}</div>`;
 const nav=contents(items.map(d=>['story-'+d[0],d[2]]));
 const count=`<p class="kicker" role="status">${items.length} stories / ${state.saved.length} saved</p>`;
  let body='';
 switch(study.layout){
 case'gem':body=`<div class="gem-window gem-query">${f}${count}</div><div class="gem-window gem-bulletin"><p class="retro-window-title">The Daily / Reading window</p>${detail||list}</div>`;break;
 case'program-manager':body=`<div class="program-manager"><p class="manager-title">The Daily / Edition group</p><div class="program-query">${f}${count}</div><div class="program-group program-reading">${detail||list}</div></div>`;break;
 case'workbench':body=`<div class="workbench-drawer">${f}${count}</div><div class="workbench-drawer workbench-edition"><p class="retro-window-title">The Daily / Edition drawer</p>${detail||list}</div>`;break;
 case'manual':case'hypertext':case'marginalia':body=`<div class="daily-reference-layout"><aside>${f}${count}${detail?'':nav}</aside><div class="reading-surface">${detail||list}</div></div>`;break;
 case'inspector':case'desktop':case'workstation':body=`<div class="daily-workstation-layout"><aside class="command-window">${f}${count}</aside><div class="desktop-window reading-surface">${detail||list}</div></div>`;break;
 case'console':case'instrument':case'capsule':body=`<div class="daily-console-layout"><div class="console-controls">${f}${count}</div><div class="console-screen reading-surface">${detail||list}</div></div>`;break;
 case'bureau':body=`<div class="bureau-heading"><p>Department of public information</p><p>Edition 01 / fictional stories</p></div><div class="bureau-sheet">${f}${count}${detail||list}</div>`;break;
 case'book':case'ceremony':case'quiet':case'handheld':body=`<div class="daily-book-layout">${f}${count}<div class="book-page reading-surface">${detail||list}</div></div>`;break;
 case'ribbon':case'wayfinding':body=`<div class="daily-route-layout"><aside>${f}${count}</aside><div class="route-stops reading-surface">${detail||list}</div></div>`;break;
 case'documents':case'stack':body=`${f}${count}<div class="daily-document-layout reading-surface">${detail||list}</div>`;break;
 case'montage':case'dispatch':case'typewall':body=`<div class="daily-montage-layout">${f}${count}<div class="reading-surface">${detail||list}</div></div>`;break;
 case'laboratory':case'register':body=`${f}<div class="daily-register-layout"><aside>${count}<p class="small">The Northbank edition contains four original fictional stories.</p></aside><div class="reading-surface">${detail||list}</div></div>`;break;
 case'cards':{const cards=items;if(!cards.length){body=`${f}<p class="notice">No matching stories.</p>`;break;}
 const i=((state.card%cards.length)+cards.length)%cards.length;const d=cards[i];
 body=`${f}<p class="kicker" role="status">${cards.length} stories / ${state.saved.length} saved</p><div class="card-stack"><p class="card-count kicker" role="status">Card ${i+1} of ${cards.length}</p><div class="card-index" role="group" aria-label="Stack index">${cards.map((x,j)=>`<button type="button" class="card-index-btn" data-action="card" data-value="${j}"${j===i?' aria-pressed="true"':''}>${String(j+1).padStart(2,'0')} · ${esc(x[2])}</button>`).join('')}</div><article class="stack-card story-card"><p class="kicker">${esc(d[1])} / ${esc(d[3])}</p><h2>${esc(d[2])}</h2><p><strong>${esc(d[4])}</strong></p><p>${esc(d[5])}</p><p>${esc(d[6])}</p><div class="actions">${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</div></article><div class="actions card-nav">${btn('← Previous card','card',String(i-1))}${btn('Next card →','card',String(i+1))}</div></div>`;break;}
 default:body=`${f}${count}<div class="daily-field-layout reading-surface">${detail||list}</div>`;
 }
 return studyHeading('The daily edition','Northbank / independent fictional newspaper')+body;
}

const intervalLabel=i=>state.range==='today'?String(i*2).padStart(2,'0')+':00–'+String(i*2+2).padStart(2,'0')+':00':'Interval '+(i+1);
function energyChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values);return `<div class="scale" id="scale" aria-hidden="true">${[4,3,2,1,0].map(i=>`<span>${(max*i/4).toFixed(2)}</span>`).join('')}</div><div class="plot" id="plot" aria-hidden="true">${values.map((v,i)=>`<div class="bar${v===peak?' peak-bar':''}" style="--height:${v/max*100}%" title="${intervalLabel(i)}: ${v.toFixed(3)} kWh"></div>`).join('')}</div><div class="axis" id="axis" aria-hidden="true">${values.map((v,i)=>`<span>${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</span>`).join('')}</div>`;}

;/* src/shared/js/0040-applications.js */
function pulse(){const temp=state.units==='c'?'12°C':'54°F';const period=`<div class="actions" aria-label="Energy period">${btn('Today','range','today',state.range==='today')}${btn('Week','range','week',state.range==='week')}</div>`;const weather=`<p class="kicker">Weather / Northbank</p><div class="metric">${temp}</div><p>Light rain · 82% humidity</p><div class="actions">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div>`;const instrument=`<p class="kicker">Outside temperature</p><div class="dial" aria-label="${temp}"><span class="metric">${temp}</span></div><p>Light rain · 82% humidity</p><div class="actions">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div>`;const graph=panel('Energy consumption',`<div class="summary"><strong>${(state.range==='today'?energy:energy.map((x,i)=>x*(1.4+(i%3)*.2))).reduce((a,b)=>a+b,0).toFixed(2)} kWh</strong><span>${state.range==='today'?'Today':'Week sample'}</span></div>${period}${chart()}`,'energy');const systems=panel('System status',`<ul class="list"><li><span class="state">Network · operational</span></li><li><span class="state">Heating · operational</span></li><li><span class="state warn">Transit · delay reported</span></li></ul><div class="actions">${btn(state.alerts?'Hide travel notice':'Show travel notice','alerts')}</div>${state.alerts?'<p class="notice">Rail service: 15-minute delay (simulation).</p>':''}`,'digest');const r=styles[style];if(r&&r.pulse)return r.pulse({weather,graph,systems});
return bar('Pulse','08 DEC 2026 / SIMULATION')+studyPulse(weather,graph,systems)+footer()}
function filters(types){return `<div class="filter"><label>Search <input data-field="query" type="text" inputmode="search" value="${esc(state.query)}" placeholder="Search the collection"></label><label>Category <select data-field="filter">${options(types,state.filter)}</select></label>${app==='archive'?`<label>Sort <select data-field="sort">${options(['title','year'],state.sort)}</select></label>`:''}</div><div class="actions">${btn(state.savedOnly?'Show all':'Show saved','savedOnly','',state.savedOnly)}</div>`}
function saved(id){return state.saved.includes(id)}
function archive(){let items=docs.filter(d=>(state.filter==='All'||state.filter===d[3])&&(!state.savedOnly||saved(d[0]))&&d.slice(1).join(' ').toLowerCase().includes(state.query.toLowerCase())).sort((a,b)=>state.sort==='year'?b[4].localeCompare(a[4]):a[1].localeCompare(b[1]));let rows=items.map(d=>`<article class="data-row" id="record-${d[0]}"><div><span class="fixture-id" aria-label="Fictional record ${d[0].toUpperCase()}">${d[0].toUpperCase()}</span><h2 class="row-title"><button class="text-button" aria-label="${esc(d[1])}" data-action="select" data-value="${d[0]}">${d[1]}</button></h2><span class="small">${d[2]} · ${d[4]} · ${d[3]}</span></div>${btn(saved(d[0])?'Saved ✓':'Save','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching documents. Change the filters.</p>';let d=docs.find(d=>d[0]===state.selected);const detail=d?`<section class="detail"><p class="kicker">Catalogue record / ${d[0].toUpperCase()}</p><h2>${d[1]}</h2><p>${d[2]} · ${d[4]} · ${d[3]}</p><p>${d[5]}</p>${btn('Close record','close')}</section>`:'<p class="notice">Select a title to inspect its record.</p>';const f=filters(['All','Design','Technology','Culture']);const count=`<p class="kicker" role="status">${items.length} records / ${state.saved.length} saved</p>`;const r=styles[style];if(r&&r.archive)return r.archive({items,rows,detail,f,count});
return bar('Archive','COLLECTION / 06 RECORDS')+studyArchive(rows,detail,f,count,items)+footer()}
function folioIllustration(id){const scenes={a:'<path d="M25 92V40l75-26 75 26v52M15 92h170M45 92V51h25v41M88 92V51h25v41M132 92V51h25v41M25 40h150M91 34h18"/>',b:'<path d="M30 30l65 12v62L30 92zM95 42l68-15v66l-68 11M40 43l44 8M40 53l44 8M40 63l44 8M40 73l44 8M107 53l44-10M107 63l44-10M107 73l44-10M107 83l44-10"/>',c:'<path d="M45 20h109v69H45zM54 29h91v47H54zM83 89v11M116 89v11M67 100h66M31 107h138l-11-13H42zM63 42h25M63 51h42M63 60h32"/>',d:'<path d="M100 18v91M54 33h92l14 15-14 15H54zM146 69H54L40 82l14 13h92M70 46h60M70 82h60M78 109h45"/>'};return `<div class="folio-illustration" aria-hidden="true"><svg viewBox="0 0 200 120" fill="none" stroke="currentColor" stroke-width="1.5">${scenes[id]}</svg></div>`}
function daily(){let items=stories.filter(d=>(state.filter==='All'||d[1]===state.filter)&&(!state.savedOnly||saved(d[0]))&&d.slice(1).join(' ').toLowerCase().includes(state.query.toLowerCase()));const f=filters(['All','Design','Culture','Technology']);const list=`<div class="article-list">${items.map((d,i)=>`<article>${['terminal','retro','borland','macintosh'].includes(style)?'':folioIllustration(d[0])}<p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching stories.</p>'}</div>`;let d=stories.find(d=>d[0]===state.selected);const detail=d?`<section class="detail article-body"><p class="kicker">${d[1]} / ${d[3]}</p><h2>${d[2]}</h2><p><strong>${d[4]}</strong></p><p>${d[5]}</p><p>${d[6]}</p>${btn('Back to edition','close')}</section>`:'';const r=styles[style];if(r&&r.daily)return r.daily({items,detail,f,list});
return bar('The Daily','FICTIONAL EDITION / 01')+studyDaily(items,detail,f)+footer()}
const componentHTML={button:()=>`<div class="actions"><button data-demo="action">Continue</button><button disabled>Unavailable</button></div><p role="status" class="demo-status">Ready.</p>`,input:()=>`<form class="demo-form"><label>Full name <input required minlength="2" placeholder="Ada Lovelace"></label><button>Submit</button></form><p class="demo-status" role="status"></p>`,select:()=>`<label>Collection <select class="demo-select"><option>Design</option><option>Culture</option><option>Technology</option></select></label><p class="demo-status" role="status">Design selected.</p>`,toggle:()=>`<label><input class="demo-toggle" type="checkbox"> Enable notifications</label><p class="demo-status" role="status">Notifications off.</p>`,navigation:()=>`<nav class="sample-nav" aria-label="Sample navigation">${['Overview','Details','Settings'].map((x,i)=>`<button data-demo="nav" aria-pressed="${i===0}">${x}</button>`).join('')}</nav><p class="demo-status" role="status">Overview selected.</p>`,table:()=>`<button class="demo-sort" aria-label="Sort by year descending">Sort by year ↓</button><p class="demo-status" role="status">Year: ascending.</p><table><thead><tr><th>Title</th><th>Year</th></tr></thead><tbody><tr><td>Index</td><td>1961</td></tr><tr><td>Atlas</td><td>2018</td></tr></tbody></table>`,alert:()=>`<div class="panel demo-alert"><strong>Notice</strong><p>Rail service delayed.</p><button data-demo="dismiss">Dismiss</button></div><button data-demo="restore">Restore notice</button>`,dialog:()=>`<button data-demo="open">Open dialog</button><dialog class="demo-dialog"><h2>Confirm selection</h2><p>Keep this record?</p><form method="dialog"><button>Close</button></form></dialog>`,progress:()=>`<label>Completion <input class="demo-range" type="range" min="0" max="100" value="45"><progress class="demo-progress" value="45" max="100"></progress></label><p class="demo-status" role="status">45%</p>`,badge:()=>`<p><span class="badge">Published</span> <span class="badge">Draft</span></p><p class="state">Operational</p><p class="state warn">Delayed</p>`,accordion:()=>`<details><summary>Design principles</summary><p>Structure, hierarchy and meaningful feedback.</p></details><details><summary>Implementation</summary><p>Native HTML with style-specific CSS.</p></details>`,search:()=>`<label>Filter records <input class="demo-search" type="search" placeholder="Search"></label><ul class="list demo-list"><li>Atlas</li><li>Index</li><li>Journal</li></ul><p class="demo-status" role="status">3 results</p>`};
const componentOrder=[['button','Actions'],['input','Form validation'],['select','Selection'],['toggle','Binary state'],['navigation','Navigation'],['table','Data table'],['alert','Notification'],['dialog','Modal dialog'],['progress','Progress'],['badge','Status indicators'],['accordion','Disclosure'],['search','Search']];
function system(){const r=styles[style];if(r&&r.system)return r.system();const blocks=componentOrder.map(([c,label],i)=>`<section class="component-demo" data-component="${c}" id="component-${c}"><h2><span class="component-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${(componentHTML[c]||componentHTML.button)()}</div></section>`).join('');const header=styles[style]?.systemHeader?styles[style].systemHeader():`<header class="reference-mast"><p class="kicker">${names[style]} / component reference</p><h1>Design system</h1><p>Twelve working studies. Native controls, visible states, fictional data.</p></header><nav class="reference-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span> ${label}</a>`).join('')}</nav>`;return `<div class="specimen system-specimen${styles[style]?.specimenClass?styles[style].specimenClass():''}">${header}<div class="system-grid">${blocks}</div><div class="actions reference-reset"><button type="button" data-demo="reset">Reset components</button></div><p class="small"><a href="../specimens.html?style=${encodeURIComponent(style)}" target="_top">Exit to component specimens ↗</a></p></div>`}
function specimen(){const r=styles[style];if(r&&r.component)return r.component();return `<div class="specimen${styles[style]?.specimenClass?styles[style].specimenClass():''}"><h1 class="kicker specimen-title">${names[style]} / ${esc(category)}</h1><div class="component-demo">${(componentHTML[category]||componentHTML.button)()}</div><div class="actions"><button type="button" data-demo="reset">Reset component</button></div><p class="small">Fictional component data · local demonstration.</p><p class="small"><a href="../specimens.html?style=${encodeURIComponent(style)}&amp;component=${encodeURIComponent(category)}" target="_top">Exit specimen ↗</a></p></div>`}

;/* src/styles/swiss/renderer.js */
/* Private scope for the swiss renderer: only the styles registry is exported. */
(() => {
function swissPulse(){return `<div class="sheet">
<header class="mast"><div class="identity"><svg class="mark" viewBox="0 0 30 30" aria-hidden="true"><rect width="30" height="30" fill="#c52b22"/><path d="M4 16h6l3-7 5 13 3-6h5" fill="none" stroke="white" stroke-width="2.2" stroke-linejoin="miter"/></svg><h1>pulse</h1></div><p class="edition">Household information<br>Weather · Energy · Services</p><div class="date"><div><strong>Northbank</strong><time datetime="2026-12-08">Tuesday, 8 December 2026</time></div><button class="reset" id="reset" data-action="reset">Reset view</button></div></header>
<section class="weather" aria-labelledby="weather-heading"><div class="sectionhead"><h2 id="weather-heading">Weather</h2><span class="index">01</span></div><div class="reading" aria-live="polite"><strong id="temp">${state.units==='c'?'12':'54'}</strong><span class="degree" id="degree">°${state.units==='c'?'C':'F'}</span></div><div class="weather-sub"><h3>Light rain</h3><svg class="weather-symbol" viewBox="0 0 48 38" aria-hidden="true"><path d="M5 22a8 8 0 0 1 4-15 12 12 0 0 1 22 3 6 6 0 1 1 7 12Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="m14 26-4 9m15-9-4 9m15-9-4 9" stroke="currentColor" stroke-width="2"/></svg></div><div class="unit-row"><span class="small">Temperature unit</span><div class="seg" role="group" aria-label="Temperature unit"><button data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="humidity"><div class="hum-label"><span>Relative humidity</span><strong>82%</strong></div><div class="hum-bar" role="meter" aria-label="Relative humidity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82"></div><div class="hum-axis" aria-hidden="true"><span>0%</span><span>100%</span></div></div></section>
<section class="energy" aria-labelledby="energy-heading"><div class="energy-head"><div class="sectionhead"><h2 id="energy-heading">Electricity consumption</h2><span class="index">02</span></div><div class="seg" role="group" aria-label="Consumption period"><button data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><div class="energy-top"><div><div class="total" aria-live="polite"><strong id="total">${energyTotal()}</strong><span>kWh</span></div><p id="period-label" class="period-label">${state.range==='today'?'Total · 8 December':'Week sample · illustrative intervals'}</p></div><div class="peak"><small>Peak interval</small><strong id="peak-value">${Math.max(...energyValues()).toFixed(2)} kWh</strong><small id="peak-label">${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</small></div></div><div class="chart" id="chart" role="img" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy consumption: ${energyTotal()} kWh. Exact values in the readings table.">${energyChart()}</div><div class="chart-note"><span id="interval-note">${state.range==='today'?'kWh per two-hour interval':'kWh per illustrative interval'}</span><span class="key">Highest reading</span></div><details id="details"><summary>View exact readings</summary><table><thead><tr><th scope="col" id="table-period">Interval</th><th scope="col">Consumption (kWh)</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<div class="lower"><section class="services" aria-labelledby="service-heading"><div class="sectionhead"><h2 id="service-heading">Service status</h2><span class="index">03</span></div><div class="service-grid"><article class="service"><h3>Network</h3><p>Operational</p><span class="state"><i class="dot" aria-hidden="true"></i>Normal</span></article><article class="service"><h3>Heating</h3><p>Operational</p><span class="state"><i class="dot" aria-hidden="true"></i>Normal</span></article><article class="service"><h3>Rail transport</h3><p>15 min delay</p><span class="state"><i class="dot exception" aria-hidden="true"></i>Disrupted</span></article></div></section><section class="notice-col" aria-label="Travel notice"><div class="notice" id="notice" ${state.alerts?'':'hidden'}><div class="sectionhead"><h2>Travel notice</h2><span class="index">04</span></div><strong>+15 min</strong><p>Your train is running 15 minutes late.</p></div><div class="notice-empty" id="notice-empty" ${state.alerts?'hidden':''}>Travel notice hidden.</div><button class="notice-toggle" id="notice-toggle" data-action="alerts" aria-pressed="${state.alerts}" aria-controls="notice">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section></div>
<footer class="footer"><span>Pulse / Household information</span><span>Fictional data · Swiss Style</span></footer>
</div>`;}

registerStyle("swiss",{pulse:()=>{return swissPulse();}});
styles.swiss.archive=ctx=>bar('Archive'+(style==='terminal'?'_DB':''),'COLLECTION / 06 RECORDS')+`<h1>Collection.</h1>${ctx.f}${ctx.count}<div class="archive-layout"><div>${ctx.rows}</div><aside>${ctx.detail}</aside></div>`+footer();
styles.swiss.daily=ctx=>bar('The Daily'+(style==='terminal'?'_TXT':''),'FICTIONAL EDITION / 01')+`<h1>Edition 01.</h1>${ctx.f}${ctx.detail||ctx.list}`+footer();
})();

;/* src/styles/editorial/renderer.js */
/* Private scope for the editorial renderer: only the styles registry is exported. */
(() => {
function editorialChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),left=38,right=470,top=25,bottom=170,step=(right-left)/12,w=step*.68;return `<svg id="chart" class="ed-chart" role="img" viewBox="0 0 480 205" aria-labelledby="ed-chart-title ed-chart-desc"><title id="ed-chart-title">${state.range==='today'?'Daily':'Illustrative week sample'} electricity consumption</title><desc id="ed-chart-desc">${values.map((v,i)=>`${intervalLabel(i)}: ${v.toFixed(3)} kWh`).join('; ')}.</desc><text x="${left}" y="12">kWh / interval</text>${[0,1,2,3].map(i=>{const y=bottom-i*(bottom-top)/3;return `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" stroke="${i?'#d7cfc2':'#23201c'}"/><text x="28" y="${y+4}" text-anchor="end">${(max*i/3).toFixed(1)}</text>`}).join('')}${values.map((v,i)=>{const x=left+step*(i+.5),h=v/max*(bottom-top),y=bottom-h;return `<rect class="${v===peak?'ed-peak':'ed-bar'}" x="${x-w/2}" y="${y}" width="${w}" height="${h}"><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title></rect>${i%3===0?`<text x="${x}" y="190" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0')+':00':i+1}</text>`:''}${v===peak?`<text class="ed-peak-value" x="${x}" y="${y-6}" text-anchor="middle">${v.toFixed(2)}</text>`:''}`}).join('')}</svg>`;}
function editorialPulse(){return `<div class="ed-sheet" id="briefing">
<header class="masthead"><div class="edition"><strong>Northbank</strong>Household edition</div><div class="brand"><h1>Pulse</h1><p>The daily household briefing</p></div><div class="date"><strong>Tuesday, 8 December 2026</strong>Fictional readings</div></header>
<nav class="index" aria-label="Briefing sections"><a href="#transport">Transport</a><a href="#weather">Weather</a><a href="#energy">Energy</a><a href="#services">Services</a><span class="sim">Simulation · 08 Dec 2026</span></nav>
<div class="grid"><article class="lead" id="transport"><div class="section-label">Transport / lead story</div><div id="notice" ${state.alerts?'':'hidden'}><h2>Rail services running 15 minutes late</h2><p class="deck">Allow extra time for your journey. Northbank’s rail service is reporting a delay.</p><div class="lead-bottom"><p>Household network and heating services remain operational. The rail delay is the only reported disruption in this briefing.</p><div class="delay">+15 <small>min</small></div></div></div><div class="no-notice" id="noticeHidden" ${state.alerts?'hidden':''}><h2>Travel notice hidden</h2><p class="deck">The transport disruption remains in the service digest. Restore the notice to see the full briefing.</p></div><div class="lead-action"><button class="linkbutton" id="toggleNotice" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="notice">${state.alerts?'Hide travel notice':'Restore travel notice'}</button></div></article>
<section class="weather" id="weather" aria-labelledby="weatherTitle"><div class="section-label" id="weatherTitle">Weather / Northbank</div><div class="weather-top"><div class="temp" aria-live="polite"><span id="temperature">${state.units==='c'?'12':'54'}</span><small id="tempUnit">°${state.units==='c'?'C':'F'}</small></div><svg class="weather-icon" viewBox="0 0 100 90" aria-hidden="true"><defs><pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 4 0" stroke="currentColor" stroke-width=".6"/></pattern></defs><path d="M19 48a13 13 0 0 1-1-26 21 21 0 0 1 40-3 15 15 0 0 1 24 11 10 10 0 0 1-2 20H19Z" fill="url(#hatch)" stroke="currentColor" stroke-width="1.7"/><path d="m25 59-7 12m26-12-7 12m26-12-7 12m26-12-7 12" stroke="currentColor" stroke-width="2" stroke-linecap="square"/><path d="M31 76l-4 7m31-7-4 7" stroke="currentColor" stroke-width="1.5"/></svg></div><h2 class="condition">Light rain</h2><p class="location">Current conditions · simulated</p><div class="humidity"><span>Relative humidity</span><strong>82%</strong></div><div class="humidity-scale" aria-hidden="true"><span></span></div><div class="control-row"><span>Temperature unit</span><div class="seg" role="group" aria-label="Temperature unit"><button id="c" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="f" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div></section></div>
<div class="grid lower"><section class="energy" id="energy" aria-labelledby="energyTitle"><div class="section-label">Energy / data desk</div><div class="energy-header"><div><h2 id="energyTitle">Electricity consumption</h2><div class="total" aria-live="polite"><strong id="total">${energyTotal()}</strong><span class="unit">kWh <span id="totalPeriod">${state.range==='today'?'today':'week sample'}</span></span></div></div><div class="seg" role="group" aria-label="Consumption period"><button id="today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><p class="chart-summary" id="chartSummary">Highest interval: ${Math.max(...energyValues()).toFixed(2)} kWh · ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}.</p><figure><div class="chart-frame">${editorialChart()}</div><figcaption class="caption"><span id="chartSource">Source: Pulse fictional dataset · ${state.range==='today'?'two-hour readings':'12 illustrative intervals'}</span><span class="legend">Highest reading</span></figcaption></figure><details id="dataDetails"><summary>View exact readings</summary><table><thead><tr><th id="intervalLabel" scope="col">Time interval</th><th scope="col">Consumption (kWh)</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<aside class="services" id="services" aria-labelledby="serviceTitle"><div class="section-label">Household / digest</div><h2 id="serviceTitle">Services at a glance</h2><div class="service-row"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 9a17 17 0 0 1 22 0M6 14a12 12 0 0 1 16 0M10 19a6 6 0 0 1 8 0"/><circle cx="14" cy="24" r="1" fill="currentColor"/></svg><div><h3>Network</h3><p class="status">Operational</p></div></div><div class="service-row"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="3" y="7" width="22" height="15"/><path d="M8 9v11m6-11v11m6-11v11M5 22v3m18-3v3M7 3v2m7-2v2m7-2v2"/></svg><div><h3>Heating</h3><p class="status">Operational</p></div></div><div class="service-row alert"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="3" width="16" height="20" rx="3"/><path d="M6 13h16M14 4v9M10 23l-4 4m12-4 4 4"/><circle cx="10" cy="18" r="1" fill="currentColor"/><circle cx="18" cy="18" r="1" fill="currentColor"/></svg><div><h3>Rail service</h3><p class="status">15-minute delay reported</p></div></div><div class="digest"><h3>Service summary</h3><p>Two of three monitored services are operational. One transport disruption is reported.</p></div></aside></div>
<footer class="footer"><span>Pulse · Newspaper Editorial<br>Illustrative data, not a live news service.</span><button id="reset" data-action="reset">Reset briefing</button><span>08.12.2026 / Northbank</span></footer></div>`;}

const editorialMast=(title,desc)=>`<header class="masthead"><div class="edition"><strong>Northbank</strong>Fictional edition</div><div class="brand"><h1>${title}</h1><p>${desc}</p></div><div class="date"><strong>Tuesday, 8 December 2026</strong>Local demonstration</div></header>`;
const editorialFrame=(title,desc,content,components=false)=>`<div class="ed-sheet ed-companion${components?' specimen ed-reference':''}">${editorialMast(title,desc)}${content}<footer class="footer"><span>${title} · Newspaper Editorial<br>Fictional data, not a live service.</span><button type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset edition'}</button><span>08.12.2026 / Northbank</span></footer></div>`;
function editorialArchive(rows,detail,f,count){return editorialFrame('Archive','The household reading room',`<nav class="index" aria-label="Archive sections"><a href="#ed-query">Find a record</a><a href="#ed-register">Bibliography</a><a href="#ed-record">Selected record</a><span class="sim">Six fictional records</span></nav><section id="ed-query" class="ed-query"><div class="section-label">Collection / search desk</div>${f}</section><div class="ed-library"><section id="ed-register" class="ed-register"><div class="section-label">Index / annotated bibliography</div>${count}${rows}</section><aside id="ed-record" class="ed-inspector"><div class="section-label">Reading room / selected record</div><h2>Catalogue notes</h2>${detail}</aside></div>`);}
function editorialDaily(items,detail,f){const story=(d,i)=>`<article class="ed-story"><p class="ed-byline">${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p class="ed-deck">${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return editorialFrame('The Daily','An independent fictional edition',`<nav class="index" aria-label="Edition sections"><a href="#ed-selection">Edition selection</a><a href="#ed-stories">Stories</a><span class="sim">Four fictional stories</span></nav><section class="ed-query" id="ed-selection"><div class="section-label">Edition / selection desk</div>${f}<p class="quiet-note" role="status">${items.length} stories / ${state.saved.length} saved</p></section><section id="ed-stories" class="ed-stories">${detail?`<div class="ed-reading">${detail}</div>`:items.length?`<div class="ed-front"><div class="ed-main-story"><div class="section-label">Front page / lead story</div>${story(items[0],0)}</div><aside class="ed-secondary"><div class="section-label">Inside / digest</div>${items.slice(1).map((d,i)=>story(d,i+1)).join('')||'<p class="quiet-note">No other stories in this selection.</p>'}</aside></div>`:'<p role="status">No matching stories.</p>'}</section>`);}
function editorialComponent(c,label,i){return `<section class="component-demo ed-module" data-component="${c}" id="component-${c}"><div class="section-label">Study ${String(i+1).padStart(2,'0')}</div><h2>${label}</h2><div class="component-body">${componentHTML[c]()}</div></section>`;}
function editorialSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return editorialFrame(only===null?'Design system':entries[0][1],'A reference edition of working controls',`${only===null?`<nav class="ed-component-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="ed-modules">${entries.map(([c,label],i)=>editorialComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("editorial",{component:()=>{return editorialSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return editorialPulse();},system:()=>{return editorialSystem();}});
styles.editorial.barTag=app=>app==='daily'?'h1':'div';
styles.editorial.archive=ctx=>editorialArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.editorial.daily=ctx=>editorialDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/brutal/renderer.js */
/* Private scope for the brutal renderer: only the styles registry is exported. */
(() => {
/* brutal: application renderers owned by this style. */
registerStyle("brutal",{
  pulse:ctx=>bar('Pulse'+(style==='terminal'?'_SYS':''),'08 DEC 2026 / SIMULATION')+`<h1>YOUR DAY / 01</h1><div class="pulse-layout"><section class="lead">${ctx.weather}</section>${ctx.systems}${ctx.graph}</div>`+footer(),
  archive:ctx=>bar('Archive'+(style==='terminal'?'_DB':''),'COLLECTION / 06 RECORDS')+`<h1>FIND STUFF.</h1><div class="lead">${ctx.f}${ctx.count}</div><div class="archive-layout">${ctx.detail}${ctx.rows}</div>`+footer(),
  daily:ctx=>bar('The Daily'+(style==='terminal'?'_TXT':''),'FICTIONAL EDITION / 01')+`<div class="lead"><h1>NEWS / NOW</h1><p>Four stories. One edition.</p></div>${ctx.f}${ctx.detail||ctx.list}`+footer()
});
})();

;/* src/styles/skeuo/renderer.js */
/* Private scope for the skeuo renderer: only the styles registry is exported. */
(() => {
const skeuoWeek=[2.8,3.24,2.95,3.4,3.65,2.9,2.86];
const SEGP={a:'5,0 30,0 34,4 30,8 5,8 1,4',b:'31,9 35,5 39,9 39,29 35,33 31,29',c:'31,36 35,32 39,36 39,56 35,60 31,56',d:'5,57 30,57 34,61 30,65 5,65 1,61',e:'0,36 4,32 8,36 8,56 4,60 0,56',f:'0,9 4,5 8,9 8,29 4,33 0,29',g:'5,28 30,28 34,32 30,36 5,36 1,32'};
const SEGON={'0':'abcdef','1':'bc','2':'abdeg','3':'abcdg','4':'bcfg','5':'acdfg','6':'acdefg','7':'abc','8':'abcdefg','9':'abcdfg'};
function sevenSeg(str){let x=1,out='';for(const ch of String(str)){if(ch==='.'){out+=`<rect x="${x-5}" y="57" width="7" height="8" rx=".5" fill="currentColor"/>`;x+=13;continue}const on=SEGON[ch]||'';out+=`<g transform="translate(${x} 1)">`+Object.keys(SEGP).map(s=>`<polygon points="${SEGP[s]}" fill="currentColor" style="opacity:${on.includes(s)?1:.075}"/>`).join('')+'</g>';x+=46}return `<svg viewBox="0 0 ${x+5} 67" class="digits" aria-hidden="true">${out}</svg>`}
function skeuoDial(){const ticks=[];for(let i=0;i<=40;i++){const a=(-120+i*6)*Math.PI/180,major=i%5===0,r1=major?66:72,r2=major?83:78;ticks.push(`<line x1="${(160+r1*Math.sin(a)).toFixed(2)}" y1="${(160-r1*Math.cos(a)).toFixed(2)}" x2="${(160+r2*Math.sin(a)).toFixed(2)}" y2="${(160-r2*Math.cos(a)).toFixed(2)}" stroke-width="${major?1.8:0.9}"/>`)}
const nums=[-10,0,10,20,30].map(v=>{const a=(-120+(v+10)*6)*Math.PI/180;return `<text x="${(160+100*Math.sin(a)).toFixed(2)}" y="${(160-100*Math.cos(a)+5).toFixed(2)}">${v}</text>`}).join('');
return `<svg class="dial" viewBox="0 0 320 320" role="img" aria-label="Analogue Celsius scale, needle at 12 degrees Celsius"><defs><linearGradient id="sk-rim" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#e4d7b4"/><stop offset=".16" stop-color="#9b8359"/><stop offset=".37" stop-color="#d7c69a"/><stop offset=".65" stop-color="#b39b6c"/><stop offset=".86" stop-color="#eee0b7"/><stop offset="1" stop-color="#78613d"/></linearGradient><radialGradient id="sk-face"><stop offset=".65" stop-color="#f5efda"/><stop offset=".93" stop-color="#e8dfc5"/><stop offset="1" stop-color="#cbbd9e"/></radialGradient><linearGradient id="sk-glass" x1="0" y1="0" x2=".4" y2="1"><stop stop-color="#fff" stop-opacity=".24"/><stop offset=".47" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#6a5942" stop-opacity=".05"/></linearGradient><linearGradient id="sk-needle" x1="0" x2="1"><stop stop-color="#7c281e"/><stop offset=".5" stop-color="#ac3d29"/><stop offset="1" stop-color="#773124"/></linearGradient><filter id="sk-nshadow" x="-100%" y="-50%" width="300%" height="220%"><feDropShadow dx="2" dy="2" stdDeviation="1.6" flood-opacity=".28"/></filter></defs><circle cx="160" cy="160" r="158" fill="#5a5141"/><circle cx="160" cy="160" r="155" fill="url(#sk-rim)" stroke="#e9d8ad" stroke-width="1"/><circle cx="160" cy="160" r="146" fill="#857453" stroke="#554b35" stroke-width="1.5"/><circle cx="160" cy="160" r="142" fill="#34342c"/><circle cx="160" cy="160" r="138" fill="url(#sk-face)" stroke="#a99c7e" stroke-width="2"/><g stroke="#544e3e">${ticks.join('')}</g><g class="dial-nums" text-anchor="middle" fill="#453f32">${nums}</g><text x="160" y="109" class="dial-brand">NORTHBANK</text><text x="160" y="123" class="dial-sub">OUTSIDE AIR</text><text x="160" y="210" class="dial-sub">DEGREES CELSIUS</text><g transform="rotate(12 160 160)" filter="url(#sk-nshadow)"><path d="M157 183 L159 36 L161 36 L164 183 L160 189 Z" fill="url(#sk-needle)"/><path d="M160 42V156" stroke="#f1a08a" stroke-opacity=".45" stroke-width=".6"/></g><circle cx="160" cy="160" r="10" fill="url(#sk-rim)" stroke="#6e5f42"/><circle cx="160" cy="160" r="4.8" fill="#67573d" stroke="#d5c59c"/><circle cx="160" cy="160" r="137" fill="url(#sk-glass)" pointer-events="none"/><path d="M51 89A128 128 0 0 1 257 74" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2" stroke-linecap="round"/></svg>`}
let skeuoClip=0;
function skeuoEnergy(){const daily=state.range!=='week',vals=daily?energy:skeuoWeek,total=vals.reduce((a,b)=>a+b,0).toFixed(2),max=daily?.6:4,days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];const titles=daily?vals.map((v,i)=>`${String(i*2).padStart(2,'0')}:00–${String((i+1)*2).padStart(2,'0')}:00`):days;const ticks=daily?[[0,'00:00'],[3,'06:00'],[6,'12:00'],[9,'18:00'],[12,'24:00']]:days.map((t,i)=>[i+.5,t.toUpperCase()]);const peak=Math.max(...vals),pi=vals.indexOf(peak);return `<section class="energy" aria-labelledby="energy-title"><div class="section-label engrave"><h2 id="energy-title">Electricity consumption</h2><span>02 / DIGITAL</span></div><div class="lcd-bezel"><div class="lcd"><div class="reading ${daily?'daily':'weekly'}"><div class="lcd-head"><div class="lcd-number" role="img" aria-label="${total} kilowatt-hours">${sevenSeg(total)}<span class="kwh">kWh</span></div><div class="lcd-mode">${daily?'TODAY':'WEEK'}<small>${daily?'12 INTERVALS':'7 DAYS'}</small></div></div><div class="lcd-chart"><div class="chart-label">CONSUMPTION <span>kWh / ${daily?'2 h':'day'}</span></div>${lcdChart(vals,max,titles,ticks)}<div class="lcd-foot">PEAK <b>${peak.toFixed(2)} kWh</b><span>${daily?titles[pi]:titles[pi].toUpperCase()}</span></div></div></div></div></div><div class="control-line"><span class="control-tag">Reporting period</span><div class="control-pair" role="group" aria-label="Energy period">${btn('Today','range','today',state.range==='today')}${btn('Week','range','week',state.range==='week')}</div></div><p class="meter-mark">${daily?'Today · 12 two-hour intervals':'Week sample · 7 days'} · solid-state meter · kWh</p></section>`}
function skeuoMast(word,strong,sub,model,date){return `<header class="masthead engrave"><div class="identity"><h1 class="wordmark">${word}</h1><div class="maker"><strong>${strong}</strong><span>${sub}</span></div></div><div class="plate-data"><strong>${model}</strong><br><span>${date}</span><div class="power"><i class="led" aria-hidden="true"></i> POWER ON</div></div></header>`}
function skeuoShell(mast,inner,capL,capR){return `<div class="cabinet"><div class="recess"><div class="faceplate"><i class="screw tl" aria-hidden="true"></i><i class="screw tr" aria-hidden="true"></i><i class="screw bl" aria-hidden="true"></i><i class="screw br" aria-hidden="true"></i>${mast}${inner}<footer class="bottom"><div class="serial engrave"><b>NORTHBANK INSTRUMENTS</b>FIXED SAMPLE / ALL READINGS FICTIONAL</div><div class="reset-wrap"><span class="control-tag">Restore defaults</span>${btn('Reset','reset')}</div><a class="exit" href="../showroom.html" target="_top">Exit specimen ↗</a></footer></div></div><div class="vent" aria-hidden="true">${'<i></i>'.repeat(10)}</div></div><div class="caption"><span>${capL}</span><span>${capR}</span></div>`}
function skeuoPulse(){const temp=state.units==='c'?'12°C':'54°F';const weather=`<section class="weather" aria-labelledby="temperature-title"><div class="section-label engrave"><h2 id="temperature-title">Outside temperature</h2><span>01 / ANALOGUE</span></div><div class="dial-wrap">${skeuoDial()}</div><div class="weather-read"><div class="temp-readout metric">${temp}</div><div class="weather-details"><b>Light rain</b><span>Relative humidity 82%</span></div></div><div class="control-line"><span class="control-tag">Display unit</span><div class="control-pair" role="group" aria-label="Temperature units">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div></div><p class="dial-note">Fixed Celsius scale · selectable digital readout</p></section>`;const systems=`<section class="systems" aria-labelledby="systems-title"><div class="systems-heading engrave"><h2 id="systems-title">Service indicators</h2><span>03 / STATUS</span></div><div class="annunciators"><div class="annunciator"><i class="led" aria-hidden="true"></i><div><strong>NETWORK</strong><small>Operational</small></div></div><div class="annunciator"><i class="led" aria-hidden="true"></i><div><strong>HEATING</strong><small>Operational</small></div></div><div class="annunciator"><i class="led amber" aria-hidden="true"></i><div><strong>TRANSIT</strong><small>Delay reported</small></div></div></div><div class="notice-line"><div class="notice-text">${state.alerts?'<span class="notice-detail"><b>Rail service:</b> 15-minute delay (simulation).</span>':'<span class="acknowledged">Travel notice hidden · delay still reported.</span>'}</div><span class="notice-switch">${btn(state.alerts?'Hide travel notice':'Show travel notice','alerts','',state.alerts)}</span></div></section>`;return skeuoShell(skeuoMast('Pulse','DOMESTIC MONITOR','WEATHER · ENERGY · SERVICES','MODEL P–01','08 DEC 2026 / SIMULATION'),`<div class="instrument-grid">${weather}${skeuoEnergy()}</div>${systems}`,'PULSE / DOMESTIC ENVIRONMENTAL CONSOLE','INTERFACES · SKEUOMORPHISM')}
function skeuoDaily(){let items=stories.filter(d=>(state.filter==='All'||d[1]===state.filter)&&(!state.savedOnly||saved(d[0]))&&d.slice(1).join(' ').toLowerCase().includes(state.query.toLowerCase()));const f=filters(['All','Design','Culture','Technology']);const list=`<div class="article-list">${items.map(d=>`<article>${folioIllustration(d[0])}<p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching stories.</p>'}</div>`;let d=stories.find(d=>d[0]===state.selected);const detail=d?`<section class="detail article-body"><p class="kicker">${d[1]} / ${d[3]}</p><h2>${d[2]}</h2><p><strong>${d[4]}</strong></p><p>${d[5]}</p><p>${d[6]}</p>${btn('Back to edition','close')}</section>`:'';const inner=`<section class="cabinet-controls" aria-labelledby="edition-title"><div class="section-label engrave"><h2 id="edition-title">Edition selection</h2><span>01 / CONTROLS</span></div>${f}<p class="count-line" role="status">${items.length} stories / ${state.saved.length} saved · fictional edition</p></section><div class="reading-folio">${detail||list}</div>`;return skeuoShell(skeuoMast('The Daily','NORTHBANK GAZETTE','EDITION 01 · FICTIONAL','MODEL D–01','08 DEC 2026 / SIMULATION'),inner,'THE DAILY / READING FOLIO','INTERFACES · SKEUOMORPHISM')}
function skeuoArchive(){let items=docs.filter(d=>(state.filter==='All'||state.filter===d[3])&&(!state.savedOnly||saved(d[0]))&&d.slice(1).join(' ').toLowerCase().includes(state.query.toLowerCase())).sort((a,b)=>state.sort==='year'?b[4].localeCompare(a[4]):a[1].localeCompare(b[1]));let rows=items.map(d=>`<article class="data-row" id="record-${d[0]}"><div><span class="fixture-id" aria-label="Fictional record ${d[0].toUpperCase()}">${d[0].toUpperCase()}</span><h2 class="row-title"><button class="text-button" aria-label="${esc(d[1])}" data-action="select" data-value="${d[0]}">${d[1]}</button></h2><span class="small">${d[2]} · ${d[4]} · ${d[3]}</span></div>${btn(saved(d[0])?'Saved ✓':'Save','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching documents. Change the filters.</p>';let d=docs.find(d=>d[0]===state.selected);const detail=d?`<section class="detail"><p class="kicker">Catalogue record / ${d[0].toUpperCase()}</p><h2>${d[1]}</h2><p>${d[2]} · ${d[4]} · ${d[3]}</p><p>${d[5]}</p>${btn('Close record','close')}</section>`:'<p class="notice">Select a title to inspect its record.</p>';const f=filters(['All','Design','Technology','Culture']);const count=`<p class="count-line" role="status">${items.length} records / ${state.saved.length} saved</p>`;const inner=`<section class="cabinet-controls" aria-labelledby="query-title"><div class="section-label engrave"><h2 id="query-title">Find records</h2><span>01 / QUERY</span></div>${f}${count}</section><div class="archive-layout"><section class="index-drawer" aria-labelledby="drawer-title"><div class="section-label engrave"><h2 id="drawer-title">Index drawer</h2><span>02 / COLLECTION</span></div><div class="index-cards">${rows}</div></section><section class="record-desk" aria-labelledby="desk-title"><div class="section-label engrave"><h2 id="desk-title">Inspection desk</h2><span>03 / RECORD</span></div>${detail}</section></div>`;return skeuoShell(skeuoMast('Archive','CARD CATALOGUE','SIX FICTIONAL RECORDS','MODEL A–01','08 DEC 2026 / SIMULATION'),inner,'ARCHIVE / CARD CATALOGUE','INTERFACES · SKEUOMORPHISM')}
function skeuoSystem(){const blocks=componentOrder.map(([c,label],i)=>`<section class="component-demo" data-component="${c}" id="component-${c}"><h2><span class="component-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${(componentHTML[c]||componentHTML.button)()}</div></section>`).join('');const inner=`<div class="systems-heading engrave"><h2>Component reference</h2><span>01 / TWELVE CATEGORIES</span></div><nav class="reference-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span> ${label}</a>`).join('')}</nav><div class="system-grid">${blocks}</div><div class="actions reference-reset"><button type="button" data-demo="reset">Reset components</button></div><p class="small"><a href="../specimens.html?style=skeuo" target="_top">Exit to component specimens ↗</a></p>`;return skeuoShell(skeuoMast('Design System','COMPONENT REFERENCE','TWELVE WORKING CATEGORIES','MODEL S–01','08 DEC 2026 / SIMULATION'),inner,'DESIGN SYSTEM / INSTRUMENT PANEL','INTERFACES · SKEUOMORPHISM')}
function skeuoComponent(category){const i=Math.max(0,componentOrder.findIndex(([id])=>id===category)),[c,label]=componentOrder[i];const inner=`<div class="specimen single-module"><div class="component-demo" data-component="${c}" id="component-${c}"><h2><span class="component-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${(componentHTML[c]||componentHTML.button)()}</div></div><div class="actions reference-reset"><button type="button" data-demo="reset">Reset component</button></div><p class="small">Fictional component data · local demonstration.</p><p class="small"><a href="../specimens.html?style=skeuo&amp;component=${encodeURIComponent(c)}" target="_top">Exit specimen ↗</a></p></div>`;return skeuoShell(skeuoMast(label,'COMPONENT REFERENCE','WORKING EXAMPLE · FICTIONAL','MODEL C–01','08 DEC 2026 / SIMULATION'),inner,('COMPONENT / '+label).toUpperCase(),'INTERFACES · SKEUOMORPHISM')}
function lcdChart(vals,max,titles,ticks){const left=41,right=465,base=114,top=24,pitch=(right-left)/vals.length,w=Math.min(38,pitch*.72),peak=Math.max(...vals),cid='lc'+(++skeuoClip);const bars=vals.map((v,i)=>{const h=v/max*(base-top),x=+(left+i*pitch+(pitch-w)/2).toFixed(2);let segs='';for(let y=109;y>top;y-=6){segs+=`<rect x="${x}" y="${y}" width="${w.toFixed(2)}" height="4.6" fill="currentColor" style="opacity:.075"/><rect x="${x}" y="${y}" width="${w.toFixed(2)}" height="4.6" fill="currentColor" style="opacity:${v===peak?.98:.77}" clip-path="url(#${cid}-${i})"/>`}return `<g><title>${titles[i]}: ${v.toFixed(2)} kWh</title><clipPath id="${cid}-${i}"><rect x="${x}" y="${(base-h).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}"/></clipPath>${segs}</g>`}).join('');const grid=[0,1,2,3].map(i=>{const y=+(base-i*(base-top)/3).toFixed(1);return `<path d="M${left} ${y}H${right}" stroke="currentColor" stroke-opacity=".23" stroke-width=".7" stroke-dasharray="2 3"/><text x="33" y="${y+3}" text-anchor="end">${(max*i/3).toFixed(1)}</text>`}).join('');const xlab=ticks.map(([p,t])=>{const x=+(left+p*pitch).toFixed(1);return `<text x="${x}" y="130" text-anchor="middle">${t}</text>`}).join('');return `<svg class="chart" viewBox="0 0 480 143" role="img" aria-label="Energy consumption in kWh: ${vals.map(v=>v.toFixed(2)).join(', ')}">${grid}${bars}${xlab}</svg>`}

registerStyle("skeuo",{archive:()=>{return skeuoArchive();},component:()=>{return skeuoComponent(category);},daily:()=>{return skeuoDaily();},pulse:()=>{return skeuoPulse();},system:()=>{return skeuoSystem();}});
})();

;/* src/styles/retro/renderer.js */
/* Private scope for the retro renderer: only the styles registry is exported. */
(() => {
function telematicFrame(code,title,body){return `<section class="telematic-terminal"><header class="telematic-mast"><p class="telematic-service">SERVICE ${code} / LOCAL DEMONSTRATION</p><div class="telematic-title"><span class="videotex-mark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><h1>${title}</h1></div><p class="telematic-subtitle">NORTHBANK · FICTIONAL DATA</p></header><div class="telematic-page" id="service-contents">${body}</div><nav class="telematic-function-row" aria-label="Service navigation"><a class="function-key" href="#service-contents">Contents</a><details class="telematic-guide"><summary>Guide</summary><p>Use the numbered contents and labelled controls. Titles open records or stories; the return button closes them. Tab moves focus, Enter activates a control, and Reset restores the fictional fixtures.</p></details></nav></section>`}
const telematicContents=items=>`<nav class="telematic-contents" aria-label="Service contents">${items.map(([id,label],i)=>`<a href="#${id}"><span>${String(i+1).padStart(2,'0')}</span> ${esc(label)}</a>`).join('')}</nav>`;

// Mirror the bars around the centre of a 40 × 70 digit.
const gpSegments=[
  ["a","5,5 9,1 31,1 35,5 31,9 9,9"],
  ["b","32,10 36,6 40,10 40,30 36,34 32,30"],
  ["c","32,40 36,36 40,40 40,60 36,64 32,60"],
  ["d","5,65 9,61 31,61 35,65 31,69 9,69"],
  ["e","0,40 4,36 8,40 8,60 4,64 0,60"],
  ["f","0,10 4,6 8,10 8,30 4,34 0,30"],
  ["g","5,35 9,31 31,31 35,35 31,39 9,39"]
];
const gpDigitMap={1:'bc',2:'abged',5:'afgcd',4:'fgbc'};

function giscardDigits(){const value=state.units==='c'?'12':'54';return `<svg id="digits" class="digits" viewBox="0 0 88 70" aria-hidden="true">${[...value].map((d,i)=>`<g transform="translate(${i*48} 0)">${gpSegments.map(([name,points])=>`<polygon points="${points}" fill="${gpDigitMap[d].includes(name)?'#ffae62':'#6d3823'}" opacity="${gpDigitMap[d].includes(name)?1:.28}"/>`).join('')}</g>`).join('')}</svg>`;}
function giscardChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),left=42,right=535,top=12,bottom=162,step=(right-left)/12,w=step*.68;return `<svg id="chart" class="chart" role="img" viewBox="0 0 540 190" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy: ${energyTotal()} kWh; exact values below.">${[0,1,2,3,4].map(i=>{const y=bottom-i*(bottom-top)/4;return `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" stroke="#ad8952" stroke-opacity="${i?.32:.85}" stroke-dasharray="${i?'3 4':'none'}"/><text x="34" y="${y+4}" text-anchor="end">${(max*i/4).toFixed(2)}</text>`}).join('')}${values.map((v,i)=>{const x=left+step*(i+.5),h=v/max*(bottom-top),y=bottom-h;return `<g><title>Interval ${i+1}: ${v.toFixed(3)} kWh</title><rect class="${v===peak?'gp-peak':'gp-bar'}" x="${x-w/2}" y="${y}" width="${w}" height="${h}" fill="${v===peak?'#ffd18a':'#b58b4c'}"/><path d="M${x-w/2} ${y+.5}h${w}" stroke="#ffe0a2"/></g>${i%2===0?`<text x="${x}" y="181" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</text>`:''}`}).join('')}</svg>`;}

const giscardMast=(title,desc)=>`<header class="mast"><div class="brand"><div class="mark" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M4 13H24L34 20L24 27H4M4 20H34M10 6V34" stroke="currentColor" stroke-width="3"/></svg></div><div><h1>${title}</h1><small>${desc}</small></div></div><div class="model">Domestic terminal<strong>TD–79</strong>Concept study</div></header>`;
const giscardRegister=(title,content)=>`<section class="screen-assembly"><div class="screen-head"><span>${title}</span><span>Northbank / Fictional data</span></div><div class="bezel"><div class="crt">${content}</div></div></section>`;
const giscardFrame=(title,desc,main,side,components=false)=>`<div class="instrument gp-companion${components?' specimen gp-reference':''}">${giscardMast(title,desc)}<div class="face">${components?`<aside class="right">${side}</aside>${main}`:`${main}<aside class="right">${side}</aside>`}</div><div class="deck gp-command-deck"><span class="control-label">Local demonstration · Fictional data</span><button class="key reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}<small>Restore defaults</small></button></div><footer class="foot"><div class="ribbon"><span class="stripes" aria-hidden="true"></span><span>${title} / Domestic information</span></div><span>Speculative design study</span></footer></div>`;
function giscardArchive(rows,detail,f,count){return giscardFrame('archive','Collection directory',giscardRegister('01 · Record register',`<div class="screen-top"><span>ARCHIVE / DIRECTORY</span><span>06 RECORDS</span></div>${count}<div class="gp-records">${rows}</div>`),`<section class="services gp-query"><h2 class="panel-head">02 · Find a record</h2>${f}</section><section class="weather gp-inspector"><h2 class="panel-head">03 · Selected record</h2>${detail}</section>`);}
function giscardDaily(items,detail,f){const stories=items.map((d,i)=>`<article class="gp-story"><p class="gp-byline">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('');return giscardFrame('the daily','Domestic bulletin',giscardRegister('01 · Daily register',`<div class="screen-top"><span>BULLETIN / EDITION 01</span><span>${detail?'READING':'CONTENTS'}</span></div>${detail||stories||'<p role="status">No matching stories.</p>'}`),`<section class="services gp-query"><h2 class="panel-head">02 · Edition selection</h2>${f}</section><section class="weather"><h2 class="panel-head">03 · Reading list</h2><p class="gp-count" role="status">${items.length} stories / ${state.saved.length} saved</p><p class="gp-instructions">Select a headline to read. Save stories to keep them in this session.</p></section>`);}
function giscardComponent(c,label,i){return `<section class="component-demo gp-module" data-component="${c}" id="component-${c}"><h2 class="panel-head">${String(i+1).padStart(2,'0')} · ${label}</h2><div class="component-body">${componentHTML[c]()}</div></section>`;}
function giscardSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return giscardFrame(only===null?'design system':entries[0][1],'Control reference',giscardRegister('01 · Component register',`<div class="screen-top"><span>WORKING CONTROL STUDIES</span><span>${only===null?'12 SECTIONS':'SINGLE STUDY'}</span></div><div class="gp-modules">${entries.map(([c,label],i)=>giscardComponent(c,label,only===null?i:only)).join('')}</div>`),`<section class="services"><h2 class="panel-head">02 · Contents</h2><nav class="gp-index" aria-label="Component index">${entries.map(([c,label],i)=>`<a href="#component-${c}"><span>${String((only===null?i:only)+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav></section><section class="weather"><h2 class="panel-head">03 · Guide</h2><p class="gp-instructions">Each study uses native controls. Changes appear in its status readout. Reset components restores the initial examples.</p></section>`,true);}

function giscardPulse(){return `<div class="instrument"><header class="mast"><div class="brand"><div class="mark" aria-hidden="true"><svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="M4 13H24L34 20L24 27H4M4 20H34" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M10 6V34" stroke="currentColor" stroke-width="3"/></svg></div><div><h1>pulse</h1><small>Domestic telematics</small></div></div><div class="model">Domestic terminal<strong>TD–79</strong>Concept study</div></header>
<div class="face"><section class="screen-assembly" aria-labelledby="energy-title"><div class="screen-head"><span>01 · Information service</span><span>Northbank / 08.12.2026</span></div><div class="bezel"><div class="crt"><div class="screen-top"><span>ENERGY / DOMESTIC</span><span id="pageLabel">${state.range==='today'?'DAY REGISTER':'WEEK SAMPLE'}</span></div><div class="reading"><div><h2 id="energy-title">Electricity consumption</h2><div class="total" aria-live="polite"><span id="total">${energyTotal()}</span><small>kWh</small></div></div><div class="period-label" id="periodLabel">${state.range==='today'?'TODAY<br>00–24 h':'WEEK SAMPLE<br>12 INTERVALS'}</div></div>${giscardChart()}<div class="chart-caption"><span id="interval">${state.range==='today'?'2-hour readings':'Illustrative intervals'}</span><span id="peak">Peak: ${Math.max(...energyValues()).toFixed(2)} kWh</span></div><div class="screen-foot"><span>UNIT · kWh</span><span id="range">${state.range==='today'?'00:00–24:00':'ILLUSTRATIVE SAMPLE'}</span></div><details><summary>Exact readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">Interval ${i+1}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></div></div></section>
<div class="right"><section class="weather" aria-labelledby="weather-title"><h2 class="panel-head" id="weather-title">02 · Weather <span>Outside</span></h2><div class="weather-read"><div class="temp-display">${giscardDigits()}<span id="unit" class="unit">°${state.units==='c'?'C':'F'}</span><span id="temperature" class="sr-only" aria-live="polite">${state.units==='c'?'12°C':'54°F'}</span></div><svg class="weather-symbol" viewBox="0 0 64 58" fill="none" aria-hidden="true"><path d="M14 35H49a10 10 0 0 0 1-20 15 15 0 0 0-28-3A12 12 0 0 0 14 35Z" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="m18 41-5 10m19-10-5 10m19-10-5 10" stroke="currentColor" stroke-width="3" stroke-linecap="square"/></svg></div><div class="condition"><span>Light rain</span><span>Northbank</span></div><div class="humidity"><span>Relative humidity</span><strong>82%</strong></div><div class="scale" aria-hidden="true" id="humidity">${Array.from({length:20},(_,i)=>`<i class="${i<16?'on':''}"${i===16?' style="background:linear-gradient(90deg,#dcb879 40%,#746e50 40%)"':''}></i>`).join('')}</div><div class="scale-labels" aria-hidden="true"><span>0</span><span>50</span><span>100%</span></div></section>
<section class="services" aria-labelledby="service-title"><h2 class="panel-head" id="service-title">03 · Services</h2><div class="service"><span class="lamp" aria-hidden="true"></span><strong>Network</strong><span>Operational</span></div><div class="service"><span class="lamp" aria-hidden="true"></span><strong>Heating</strong><span>Operational</span></div><div class="service"><span class="lamp warn" aria-hidden="true"></span><strong>Rail service</strong><span>15 min delay</span></div><div class="notice" id="notice" ${state.alerts?'':'hidden'}><b>Travel notice</b>Your train is running 15 minutes late.</div></section></div></div>
<div class="deck" aria-label="Terminal controls"><section class="control-group"><span class="control-label" id="units-label">Temperature unit</span><div class="knob-wrap" role="group" aria-labelledby="units-label"><button class="knob" id="knob" data-action="units" data-value="${state.units==='c'?'f':'c'}" aria-label="Switch to ${state.units==='c'?'Fahrenheit':'Celsius'}" aria-pressed="${state.units==='f'}"><span class="needle" aria-hidden="true"></span></button><div class="knob-labels"><button class="unit-pick" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button class="unit-pick" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div></section><section class="control-group"><span class="control-label" id="period-controls">Energy register</span><div class="keys" role="group" aria-labelledby="period-controls"><button class="key" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">TODAY<small>Day</small></button><button class="key" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">WEEK<small>Sample</small></button></div></section><section class="control-group"><span class="control-label" id="function-controls">Functions</span><div class="keys" role="group" aria-labelledby="function-controls"><button id="noticeToggle" data-action="alerts" class="key" aria-pressed="${state.alerts}" aria-controls="notice">NOTICE<small id="noticeState">${state.alerts?'Visible':'Hidden'}</small></button><button id="reset" data-action="reset" class="key reset">RESET<small>Defaults</small></button></div></section></div>
<footer class="foot"><div class="ribbon"><span class="stripes" aria-hidden="true"></span><span>Pulse / Domestic information</span></div><span>Speculative design study · Fictional data</span></footer></div>`;}

registerStyle("retro",{component:()=>{return giscardSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return giscardPulse();},system:()=>{return giscardSystem();}});
styles.retro.archive=ctx=>giscardArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.retro.daily=ctx=>giscardDaily(ctx.items,ctx.detail,ctx.f);
styles.retro.specimenClass=()=>' telematic-terminal';
})();

;/* src/styles/terminal/renderer.js */
/* Private scope for the terminal renderer: only the styles registry is exported. */
(() => {
/* terminal: application renderers owned by this style. */
registerStyle("terminal",{
  pulse:ctx=>bar('Pulse'+(style==='terminal'?'_SYS':''),'08 DEC 2026 / SIMULATION')+`<h1>status --daily</h1><div class="pulse-layout"><section class="lead">${ctx.weather}</section>${ctx.systems}${ctx.graph}</div><p class="small">Use labelled controls to change units and reporting period.</p>`+footer(),
  archive:ctx=>bar('Archive'+(style==='terminal'?'_DB':''),'COLLECTION / 06 RECORDS')+`<h1>archive --query</h1>${ctx.f}${ctx.count}<div class="archive-layout">${ctx.rows}${ctx.detail}</div><p class="small">Select a record title to inspect it. Saved records are session-local.</p>`+footer(),
  daily:ctx=>bar('The Daily'+(style==='terminal'?'_TXT':''),'FICTIONAL EDITION / 01')+`<h1>bulletin --edition 01</h1>${ctx.f}<p class="kicker" role="status">${ctx.items.length} dispatches</p>${ctx.detail||ctx.list}`+footer()
});
})();

;/* src/styles/bauhaus/renderer.js */
/* Private scope for the bauhaus renderer: only the styles registry is exported. */
(() => {
function bauhausChart(){return energyChart().replace(/<span>([^<]*)<\/span>/g,((i)=> (match,value)=>`<span${i<5?` style="top:${i++*25}%"`:''}>${value}</span>`)(0));}
function bauhausPulse(){return `<div class="sheet">
<header class="mast"><h1 class="identity"><span class="sr-only">Pulse</span><svg class="wordmark" viewBox="0 0 217 70" aria-hidden="true"><!-- Original lowercase wordmark constructed from circular arcs and straight strokes. --><g fill="none" stroke="currentColor" stroke-width="10"><circle cx="25" cy="30" r="17"/><path d="M8 30v36M53 9v22a17 17 0 0 0 34 0V9M101 3v49M143 13h-14a9 9 0 0 0 0 18h5a9 9 0 0 1 0 18h-14M199 39a18 18 0 1 1 2-15h-35"/></g></svg></h1><p class="description">domestic<br>information<small>weather · energy · services</small></p><div class="edition"><strong>Northbank</strong><time datetime="2026-12-08">8 December 2026</time></div></header>
<div class="primary"><section class="weather" aria-labelledby="weather-heading"><div class="sectionhead"><span class="index">01</span><h2 id="weather-heading">weather</h2></div><div class="weather-body"><div class="disc"><svg class="quarter" viewBox="0 0 300 300" aria-hidden="true"><path d="M150 0A150 150 0 0 1 300 150H150Z" fill="#202321"/></svg><svg class="rain" viewBox="0 0 80 80" aria-hidden="true"><path d="M9 35a12 12 0 0 1 12-12 17 17 0 0 1 33 0 12 12 0 0 1 0 24H20A12 12 0 0 1 9 35" fill="#eee8d9"/><path d="M24 53l-6 13m21-13-6 13m21-13-6 13" stroke="#eee8d9" stroke-width="4"/></svg><div class="reading" aria-live="polite"><strong id="temp">${state.units==='c'?'12':'54'}</strong><span class="degree" id="degree">°${state.units==='c'?'C':'F'}</span></div><p class="condition">light rain</p></div><div class="unit-controls" role="group" aria-label="Temperature unit"><span class="label">unit</span><button data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="humidity"><div class="hum-title"><span>relative humidity</span><strong>82%</strong></div><div class="hum-bar" role="meter" aria-label="Relative humidity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82"></div><div class="hum-axis" aria-hidden="true"><span>0%</span><span>100%</span></div></div></section>
<section class="energy" aria-labelledby="energy-heading"><div class="energy-head"><div class="sectionhead"><span class="index">02</span><h2 id="energy-heading">electricity consumption</h2></div><div class="period" role="group" aria-label="Consumption period"><button data-action="range" data-value="today" aria-pressed="${state.range==='today'}">today</button><button data-action="range" data-value="week" aria-pressed="${state.range==='week'}">week</button></div></div><div class="energy-top"><div><div class="total" aria-live="polite"><strong id="total">${energyTotal()}</strong><span>kWh</span></div><p class="period-label" id="period-label">${state.range==='today'?'Total · 8 December':'Week sample · illustrative intervals'}</p></div><div class="peak"><small>Peak interval</small><strong id="peak-value">${Math.max(...energyValues()).toFixed(2)} kWh</strong><small id="peak-label">${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</small></div></div><div class="chart" id="chart" role="img" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy consumption: ${energyTotal()} kWh. Exact values in the readings table.">${bauhausChart()}</div><div class="chart-note"><span id="interval-note">${state.range==='today'?'kWh per two-hour interval':'kWh per illustrative interval'}</span><span class="key">Highest reading</span></div><details id="details"><summary>View exact readings</summary><table><thead><tr><th scope="col" id="table-period">Interval</th><th scope="col">Consumption (kWh)</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section></div>
<section class="services" aria-labelledby="services-heading"><div class="sectionhead"><span class="index">03</span><h2 id="services-heading">household services</h2></div><div class="service-grid"><article class="service"><svg class="service-icon" viewBox="0 0 54 54" aria-hidden="true"><rect width="54" height="54" fill="#385c85"/><g fill="#eee8d9"><path d="M9 21a27 27 0 0 1 36 0l-4 5a21 21 0 0 0-28 0zM17 31a15 15 0 0 1 20 0l-4 5a9 9 0 0 0-12 0z"/><circle cx="27" cy="41" r="4"/></g></svg><div><h3>Network</h3><p>Operational</p></div></article><article class="service"><svg class="service-icon" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="27" fill="#202321"/><g fill="none" stroke="#eee8d9" stroke-width="4"><path d="M17 41V29c0-7 6-7 6-14M26 41V29c0-7 6-7 6-14M35 41V29c0-7 6-7 6-14"/></g></svg><div><h3>Heating</h3><p>Operational</p></div></article><article class="service transit"><svg class="service-icon" viewBox="0 0 54 54" aria-hidden="true"><path d="M27 1 53 53H1Z" fill="#eee8d9"/><path d="M27 18v17" stroke="#b62e25" stroke-width="5"/><circle cx="27" cy="42" r="3" fill="#b62e25"/></svg><div><h3>Rail transport</h3><p>+15 min</p><small>Delay reported</small></div></article></div><div class="notice-row"><p id="notice" ${state.alerts?'':'hidden'}>Your train is running 15 minutes late.</p><p id="notice-empty" ${state.alerts?'hidden':''}>Travel notice hidden.</p><button class="notice-toggle" id="notice-toggle" data-action="alerts" aria-pressed="${state.alerts}" aria-controls="notice">${state.alerts?'Hide travel notice':'Show travel notice'}</button></div></section>
<footer class="footer"><span>Pulse / 08.12.2026</span><button class="reset" id="reset" data-action="reset">Reset view</button><span class="note">Fictional readings · Bauhaus / Dessau study</span></footer>
</div>`;}

const bauhausHeading=(title,desc)=>`<header class="mast"><h1 class="identity bh-title">${title}</h1><p class="description">${desc}<small>Bauhaus / geometric study</small></p><div class="edition"><strong>Northbank</strong><span>Fictional data</span></div></header>`;
const bauhausFrame=(title,desc,content,components=false)=>`<div class="sheet bh-companion${components?' specimen bh-reference':''}">${bauhausHeading(title,desc)}${content}<footer class="footer"><span>${title} / Local demonstration</span><button class="reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset view'}</button><span class="note">Fictional data · Bauhaus study</span></footer></div>`;
const bauhausSection=(title,n)=>`<div class="sectionhead"><span class="index">${n}</span><h2>${title}</h2></div>`;
function bauhausArchive(rows,detail,f,count){return bauhausFrame('archive','collection<br>register',`<div class="bh-library"><aside class="bh-query">${bauhausSection('find a record','01')}${f}<div class="bh-inspector">${bauhausSection('selected record','03')}${detail}</div></aside><section class="bh-register">${bauhausSection('collection','02')}${count}${rows}</section></div>`);}
function bauhausDaily(items,detail,f){const story=(d,i)=>`<article class="bh-story"><p class="bh-byline">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return bauhausFrame('the daily','edition<br>and reading',`<section class="bh-edition-controls">${bauhausSection('edition selection','01')}${f}<p class="bh-count" role="status">${items.length} stories / ${state.saved.length} saved</p></section><section class="bh-edition">${detail?`<div class="bh-reading">${detail}</div>`:items.length?`<div class="bh-lead"><div class="bh-edition-marker"><span>edition</span><strong>01</strong><span>${items.length} stories</span></div><div class="bh-reading">${story(items[0],0)}</div></div><div class="bh-digest">${items.slice(1).map((d,i)=>story(d,i+1)).join('')}</div>`:'<p role="status">No matching stories.</p>'}</section>`);}
function bauhausComponent(c,label,i){return `<section class="component-demo bh-module" data-component="${c}" id="component-${c}">${bauhausSection(label,String(i+1).padStart(2,'0'))}<div class="component-body">${componentHTML[c]()}</div></section>`;}
function bauhausSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return bauhausFrame(only===null?'design system':entries[0][1],'working<br>control studies',`<div class="bh-manual">${only===null?`<nav class="bh-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="bh-modules">${entries.map(([c,label],i)=>bauhausComponent(c,label,only===null?i:only)).join('')}</div></div>`,true);}

registerStyle("bauhaus",{component:()=>{return bauhausSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return bauhausPulse();},system:()=>{return bauhausSystem();}});
styles.bauhaus.archive=ctx=>bauhausArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.bauhaus.daily=ctx=>bauhausDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/constructivism/renderer.js */
/* Private scope for the constructivism renderer: only the styles registry is exported. */
(() => {
function constructPulse(){return `<div class="sheet"><header class="mast"><div><small>Northbank / domestic information bulletin</small><h1>Pulse</h1></div><div class="edition"><b>08.12</b>2026 / TUESDAY<br>FICTIONAL READINGS</div></header>
<section class="lead" aria-label="Transit bulletin"><img class="montage" src="../assets/constructivism/rail.svg" width="510" height="265" alt="Supplied vector halftone illustration of a railway train and converging tracks"><div class="lead-copy"><div class="kicker">Transit bulletin</div><div id="notice" ${state.alerts?'':'hidden'}><h2 id="leadTitle">Trains late<br>15 minutes.</h2><p>Regional rail service · disruption reported.</p></div><div id="noticeHidden" ${state.alerts?'hidden':''}><h2>Transit bulletin</h2><p>Notice hidden. Service status unchanged.</p></div><button id="noticeBtn" data-action="alerts" aria-controls="notice" aria-expanded="${state.alerts}">${state.alerts?'Hide travel notice':'Restore travel notice'}</button></div></section>
<div class="board"><div class="left"><section class="weather" aria-labelledby="weatherTitle"><h2 class="section-title" id="weatherTitle"><span class="n">01</span> Outside / weather</h2><div class="weather-read"><div class="temperature" id="temp" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><svg class="rainmark" viewBox="0 0 100 90" aria-hidden="true"><path d="M4 35L24 35A19 19 0 0 1 61 24A15 15 0 0 1 91 35H98V50H4Z" fill="#201e1a"/><path d="M20 60L8 81M44 60L32 81M68 60L56 81M92 60L80 81" stroke="#b72b23" stroke-width="7"/></svg></div><p><strong>Light rain</strong> · Northbank</p><div class="humid"><span>Relative humidity</span><strong>82%</strong></div><div class="scale" aria-hidden="true"></div><div class="buttons" role="group" aria-label="Temperature unit"><button id="c" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="f" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></section><section class="systems" aria-labelledby="systemsTitle"><h2 class="section-title" id="systemsTitle"><span class="n">03</span> Service register</h2><ul><li><span><i class="sign" aria-hidden="true">✓</i>Network</span><b>Operational</b></li><li><span><i class="sign" aria-hidden="true">✓</i>Heating</span><b>Operational</b></li><li><span><i class="sign" aria-hidden="true">!</i>Rail</span><b>15 min delay</b></li></ul></section></div>
<section class="energy" aria-labelledby="energyTitle"><h2 class="section-title" id="energyTitle"><span class="n">02</span> Electricity / consumption</h2><div class="energy-head"><div><div id="period" style="font-size:12px;text-transform:uppercase;font-weight:700;letter-spacing:.12em;margin-bottom:8px">${state.range==='today'?'Daily total':'Week sample total'}</div><div class="total" id="total" aria-live="polite">${energyTotal()} <small>kWh</small></div></div><div class="buttons" role="group" aria-label="Energy period"><button id="today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><svg id="chart" class="graph" role="img" aria-labelledby="chartTitle"><title id="chartTitle">Daily electricity consumption</title></svg><div class="chart-note"><strong id="peak">Peak / ${Math.max(...energyValues()).toFixed(2)} kWh · ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</strong><span id="interval">${state.range==='today'?'12 two-hour readings · kWh / interval':'12 illustrative readings · kWh / interval'}</span></div><details id="details"><summary>Exact meter readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="rows">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section></div><footer class="footer"><small>Pulse / simulated dataset · constructivist study</small><div class="mark" aria-hidden="true"></div><button id="reset" data-action="reset">Reset readings</button></footer></div>`;}

function constructDrawChart(){if(style!=='constructivism'||app!=='pulse')return;const svg=root.querySelector('#chart');if(!svg)return;const values=energyValues(),day=state.range==='today',w=Math.max(200,svg.clientWidth),h=svg.clientHeight||230,max=day?.6:1,steps=day?[0,.2,.4,.6]:[0,.25,.5,.75,1],m={l:36,r:6,t:16,b:28},pw=w-m.l-m.r,ph=h-m.t-m.b,peak=values.indexOf(Math.max(...values));svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('aria-label',`${day?'Daily':'Illustrative week sample'} consumption. ${values.map((v,i)=>intervalLabel(i)+': '+v.toFixed(3)+' kWh').join('; ')}`);svg.innerHTML=`<title id="chartTitle">${day?'Daily':'Illustrative week sample'} electricity consumption</title><defs><pattern id="construct-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><path d="M0 0V5" stroke="#201e1a" stroke-width="1.4" opacity=".38"/></pattern></defs>`+steps.map(tick=>{const y=m.t+ph*(1-tick/max);return `<line x1="${m.l}" y1="${y}" x2="${w-m.r}" y2="${y}" stroke="#e9dfc7" stroke-opacity="${tick===0?.85:.22}"/><text x="${m.l-7}" y="${y+4}" text-anchor="end" fill="#e9dfc7" font-size="11" font-family="Arial">${tick.toFixed(day?1:2)}</text>`}).join('')+values.map((v,i)=>{const slot=pw/values.length,bw=slot*.72,x=m.l+i*slot+(slot-bw)/2,y=m.t+ph*(1-v/max),bh=ph*v/max;return `<g><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title><rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="${i===peak?'#e86a51':'#e9dfc7'}"/><rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="url(#construct-hatch)"/></g>${i%3===0?`<text x="${m.l+i*slot}" y="${h-7}" fill="#e9dfc7" font-size="${w<350?10:12}" text-anchor="middle" font-family="Arial">${day?String(i*2).padStart(2,'0')+'h':i+1}</text>`:''}`}).join('')+(day?`<text x="${w-m.r}" y="${h-7}" fill="#e9dfc7" font-size="11" text-anchor="end">24h</text>`:'');}
const constructHeading=(title,n)=>`<h2 class="section-title"><span class="n">${n}</span>${title}</h2>`;
const constructFrame=(title,desc,content,components=false)=>`<div class="sheet construct-companion${components?' specimen construct-reference':''}"><header class="mast"><div><small>Northbank / ${desc}</small><h1>${title}</h1></div><div class="edition"><b>08.12</b>2026 / TUESDAY<br>FICTIONAL DATA</div></header>${content}<footer class="footer"><small>${title} / simulated dataset · constructivist study</small><div class="mark" aria-hidden="true"></div><button type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button></footer></div>`;
function constructArchive(rows,detail,f,count){return constructFrame('Archive','Collection bulletin',`<section class="construct-query"><div class="construct-query-title"><span class="kicker">01 / Search the collection</span><h2>Find.<br>Inspect.<br>Keep.</h2></div><div class="construct-query-fields">${f}</div></section><div class="construct-library"><section class="construct-register">${constructHeading('Collection register','02')}${count}${rows}</section><aside class="construct-inspector">${constructHeading('Inspection brief','03')}${detail}</aside></div>`);}
function constructDaily(items,detail,f){const story=(d,i)=>`<article class="construct-story"><p class="kicker">${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return constructFrame('The Daily','Editorial dispatch',`<section class="construct-edition-controls">${constructHeading('Choose an edition','01')}${f}<p class="kicker" role="status">${items.length} stories / ${state.saved.length} saved</p></section>${detail?`<div class="construct-reading">${detail}</div>`:items.length?`<div class="construct-edition"><section class="construct-lead"><div class="construct-lead-label" aria-hidden="true">Read<br>the day.</div><div class="lead-copy">${story(items[0],0)}</div></section><section class="construct-dispatches">${constructHeading('Further dispatches','02')}${items.slice(1).map(story).join('')}</section></div>`:'<p role="status">No matching stories.</p>'}`);}
function constructComponent(c,label,i){return `<section class="component-demo construct-module" data-component="${c}" id="component-${c}">${constructHeading(label,String(i+1).padStart(2,'0'))}<div class="component-body">${componentHTML[c]()}</div></section>`;}
function constructSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return constructFrame(only===null?'Design system':entries[0][1],'Working component studies',`${only===null?`<nav class="construct-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="construct-modules">${entries.map(([c,label],i)=>constructComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("constructivism",{component:()=>{return constructSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return constructPulse();},system:()=>{return constructSystem();}});

styles.constructivism.draw=focus=>{if(app==='pulse'){constructDrawChart();if(focus?.id){const next=document.getElementById(focus.id);if(next&&root.contains(next))next.focus();}}};
styles.constructivism.onResize=()=>{if(app==='pulse')constructDrawChart();};
styles.constructivism.archive=ctx=>constructArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.constructivism.daily=ctx=>constructDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/de-stijl/renderer.js */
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

;/* src/styles/art-deco/renderer.js */
/* Private scope for the art-deco renderer: only the styles registry is exported. */
(() => {
function decoChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values);return `<div class="axis" id="axis" aria-hidden="true">${[4,3,2,1,0].map(i=>`<span>${(max*i/4).toFixed(2).replace(/0$/,'')}</span>`).join('')}</div><div class="plot" id="plot" aria-hidden="true">${values.map((v,i)=>`<div class="bar-col"><div class="bar${v===peak?' peak':''}" style="--h:${v/max*100}%"></div>${i%2===0?`<span class="xlab">${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</span>`:''}</div>`).join('')}</div>`;}
function decoPulse(){return `<div class="shell">
<div class="crown" aria-hidden="true"></div><div class="panel"><div class="face">
<header class="mast">
<div class="meta">Station<strong>Northbank</strong></div>
<div class="brand"><h1><svg class="wing" style="width:32px" viewBox="0 0 40 36" aria-hidden="true"><path d="M39 33H4V28H13V21H22V14H31V7H39" fill="none" stroke="currentColor" stroke-width="2"/><path d="M39 27H20V22H29V16H39" fill="none" stroke="currentColor"/></svg><svg viewBox="0 0 235 58" role="img" aria-label="Pulse"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="miter"><path d="M5 53V5H24C42 5 42 32 24 32H5M53 5V35Q53 53 71 53Q89 53 89 35V5M105 5V53H135M181 5H163Q145 5 145 18Q145 29 163 29Q181 29 181 41Q181 53 163 53H145M229 5H197V53H229M197 29H224"/><path d="M11 53V11M59 5V34M111 5V47M203 11V47" stroke-width="1"/></g></svg><svg class="wing" style="width:32px" viewBox="0 0 40 36" aria-hidden="true"><path d="M1 33H36V28H27V21H18V14H9V7H1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M1 27H20V22H11V16H1" fill="none" stroke="currentColor"/></svg></h1><span class="subtitle">Domestic information service</span></div>
<div class="meta">Tuesday<strong>8 December 2026</strong></div>
</header>
<div class="columns">
<section class="bay climate" aria-labelledby="climate-title"><h2 class="section-title" id="climate-title">Atmosphere</h2>
<div class="weather"><svg viewBox="0 0 160 110" aria-hidden="true"><defs><linearGradient id="cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6e4b7"/><stop offset="1" stop-color="#bd9870"/></linearGradient></defs><g stroke="#d5b684" stroke-width="1" fill="none" opacity=".8"><path d="M21 57A59 59 0 0 1 139 57M29 57A51 51 0 0 1 131 57M80 0V12M50 7L56 19M110 7L104 19M25 25L37 32M135 25L123 32M12 46L26 48M148 46L134 48"/></g><path d="M28 66H132L142 57H128A27 27 0 0 0 101 32A35 35 0 0 0 37 45Q18 47 18 58Z" fill="#132f31" opacity=".55" transform="translate(0 3)"/><path d="M27 64H132L140 56H126A25 25 0 0 0 101 32A35 35 0 0 0 37 45Q18 47 18 56Z" fill="url(#cloud)" stroke="#e9d3a6"/><path d="M43 72L33 91M67 72L57 91M91 72L81 91M115 72L105 91" stroke="#e8d8ae" stroke-width="3"/><path d="M52 87L45 100M100 87L93 100" stroke="#a8c0ad" stroke-width="2"/></svg>
<div class="temperature" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><div class="condition">Light rain</div></div>
<div class="humidity"><span>Relative humidity</span><strong>82%</strong></div><div class="humidity-track" role="meter" aria-label="Relative humidity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82"><span></span></div>
<div class="control-row"><span class="control-label" id="unit-label">Temperature unit</span><div class="switch" role="group" aria-labelledby="unit-label"><button id="celsius" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="fahrenheit" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div></section>
<section class="bay energy" aria-labelledby="energy-title"><h2 class="section-title" id="energy-title">Electricity</h2>
<div class="energy-head"><div><div class="measure-label" id="period-label">${state.range==='today'?'Daily consumption':'Week sample'}</div><div class="total" id="total" aria-live="polite">${energyTotal()}<small>kWh</small></div></div><div class="right"><div class="measure-label">Maximum</div><strong id="peak">${Math.max(...energyValues()).toFixed(2)} kWh</strong></div></div>
<div class="chart-wrap" role="img" id="chart" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy consumption: ${energyTotal()} kWh. Exact values in the readings table.">${decoChart()}</div><div class="chart-caption"><span id="interval">${state.range==='today'?'Two-hour intervals · kWh':'12 illustrative intervals · kWh'}</span><span class="key">Peak consumption</span></div>
<div class="control-row"><span class="control-label" id="period-control">Report period</span><div class="switch" role="group" aria-labelledby="period-control"><button id="today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div>
<details id="readings"><summary>Exact meter readings</summary><table><thead><tr><th scope="col">Period</th><th scope="col">kWh</th></tr></thead><tbody id="reading-body">${energyValues().map((v,i)=>`<tr><th scope="row">Interval ${i+1}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<section class="bay services" aria-labelledby="services-title"><h2 class="section-title" id="services-title">Services</h2>
<ul class="status-list"><li class="status"><div class="status-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 11Q16 0 29 11M7 16Q16 8 25 16M11 21Q16 17 21 21"/><circle cx="16" cy="26" r="1.5" fill="currentColor"/></svg></div><div><strong>Network</strong><span>Operational</span></div></li><li class="status"><div class="status-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="5" y="13" width="22" height="13" rx="1"/><path d="M10 15V24M16 15V24M22 15V24M9 10Q6 7 9 4M16 10Q13 7 16 4M23 10Q20 7 23 4M8 26V29M24 26V29"/></svg></div><div><strong>Heating</strong><span>Operational</span></div></li><li class="status delay"><div class="status-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M8 5H24L27 9V22L23 25H9L5 22V9ZM8 9H24V16H8ZM11 25L7 29M21 25L25 29M12 28H20"/><circle cx="10" cy="21" r="1.5" fill="currentColor"/><circle cx="22" cy="21" r="1.5" fill="currentColor"/></svg></div><div><strong>Rail service</strong><span>15 min delay</span></div></li></ul>
<div class="notice" id="notice" ${state.alerts?'':'hidden'}><h3>Travel notice</h3><span class="delay-time">15<small>min</small></span><p>Your train is running late.</p></div><button id="notice-toggle" data-action="alerts" class="notice-toggle" aria-expanded="${state.alerts}" aria-controls="notice">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section>
</div>
<footer class="footer"><span class="serial">Northbank · Fictional household report</span><div class="ornament" aria-hidden="true"><span class="diamond"></span><span class="diamond"></span><span class="diamond"></span></div><button class="reset" id="reset" data-action="reset">Reset readings</button></footer>
</div></div><div class="plinth" aria-hidden="true"></div>
</div>`;}

const decoMast=(title,desc)=>`<header class="mast"><div class="meta">Station<strong>Northbank</strong></div><div class="brand"><h1 class="deco-title">${title}</h1><span class="subtitle">${desc}</span></div><div class="meta">Interfaces<strong>Fictional data</strong></div></header>`;
const decoFrame=(title,desc,content,components=false)=>`<div class="shell"><div class="crown" aria-hidden="true"></div><div class="panel deco-housing"><div class="face${components?' specimen deco-reference':''}">${decoMast(title,desc)}${content}<footer class="footer"><span class="serial">Northbank · Fictional demonstration</span><div class="ornament" aria-hidden="true"><span class="diamond"></span><span class="diamond"></span><span class="diamond"></span></div><button class="reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button></footer></div></div><div class="plinth" aria-hidden="true"></div></div>`;
function decoArchive(rows,detail,f,count){return decoFrame('Archive','Collection register',`<section class="deco-query"><h2 class="section-title">Find a record</h2>${f}</section><div class="deco-library"><section><h2 class="section-title">Catalogue</h2>${count}${rows}</section><aside><h2 class="section-title">Inspection</h2><div class="deco-reading-slip">${detail}</div></aside></div>`);}
function decoDaily(items,detail,f){const story=(d,i)=>`<article class="deco-story"><p class="deco-byline">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return decoFrame('The Daily','Northbank · Edition 01',`<section class="deco-query"><h2 class="section-title">Edition selection</h2>${f}<p class="deco-byline" role="status">${items.length} stories / ${state.saved.length} saved</p></section><section class="deco-edition">${detail|| (items.length?`<div class="deco-lead">${story(items[0],0)}</div><div class="deco-digest">${items.slice(1).map((d,i)=>story(d,i+1)).join('')}</div>`:'<p role="status">No matching stories.</p>')}</section>`);}
function decoComponent(c,label,i){return `<section class="component-demo deco-module" data-component="${c}" id="component-${c}"><p class="deco-byline">Study ${String(i+1).padStart(2,'0')}</p><h2 class="section-title">${label}</h2><div class="component-body">${componentHTML[c]()}</div></section>`;}
function decoSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return decoFrame(only===null?'Design system':entries[0][1],'Working control studies',`${only===null?`<nav class="deco-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="deco-modules">${entries.map(([c,label],i)=>decoComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("art-deco",{component:()=>{return decoSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return decoPulse();},system:()=>{return decoSystem();}});
styles["art-deco"].footer=()=>'';
styles["art-deco"].bar=()=>'';
styles["art-deco"].daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+decoDaily(ctx.items,ctx.detail,ctx.f)+footer();};
styles["art-deco"].archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+decoArchive(ctx.rows,ctx.detail,ctx.f,ctx.count)+footer();};
})();

;/* src/styles/memphis/renderer.js */
/* Private scope for the memphis renderer: only the styles registry is exported. */
(() => {
function memphisPulse(){return `
  <div class="mast"><span>Interfaces / Memphis study</span><span>Domestic information · Object 01</span></div>
  <header class="identity">
    <div class="brand"><svg class="mark" viewBox="0 0 64 68" aria-hidden="true"><path fill="#284c9c" d="M0 25 29 0 29 49 0 49Z"/><circle cx="46" cy="16" r="16" fill="#c84239"/><path fill="#367d6b" d="M31 34H64V61H31Z"/><path fill="#f3c64f" d="M0 53H31V68H0Z"/><path fill="#222526" d="M33 53H64V68H33Z"/></svg><div><h1>pulse.</h1><p>Weather, energy &amp; household services</p></div></div>
    <div class="date"><strong>Northbank</strong>Tuesday, 8 December 2026<br><small>Fictional readings</small></div>
  </header>
  <div class="assembly">
    <section class="module weather" aria-labelledby="weather-title">
      <div class="module-heading"><h2 id="weather-title">Outside</h2><span class="index">01 / Weather</span></div>
      <div class="weather-scene"><div class="weather-pattern" aria-hidden="true"></div><div class="disc">
        <svg viewBox="0 0 82 62" role="img" aria-label="Light rain"><path d="M16 34a12 12 0 0 1 4-23 19 19 0 0 1 35 6 11 11 0 1 1 8 21H18Z" fill="#fff2d6" stroke="#222526" stroke-width="2.5"/><g stroke="#284c9c" stroke-width="3.5" stroke-linecap="square"><path d="m21 44-5 11m20-11-5 11m20-11-5 11m20-11-5 11"/></g></svg>
        <div class="temp metric" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><div class="condition">Light rain</div><div class="humidity">82% humidity</div>
      </div></div>
      <div class="weather-foot"><div class="location"><strong>Northbank</strong><br>Outdoor conditions</div><div class="units" role="group" aria-label="Temperature unit"><button type="button" class="unit" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button type="button" class="unit" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="footboard" aria-hidden="true"></div>
    </section>
    <section class="module energy" aria-labelledby="energy-title">
      <div class="module-heading"><h2 id="energy-title">Electricity</h2><span class="index">02 / Energy</span></div>
      <div class="energy-top"><div><div id="energy-value" class="energy-value" aria-live="polite">${energyTotal()}<small>kWh</small></div><div id="energy-period" class="energy-period">${state.range==='today'?'Consumed today':'Week sample · illustrative intervals'}</div></div><div class="ranges" role="group" aria-label="Energy period"><button class="range" type="button" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button class="range" type="button" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div>
      <div class="chart-board"><div class="chart-label"><b>Consumption</b><span id="chart-caption">12 illustrative intervals · kWh</span></div>${herChart().replace('class="graph"','class="chart"')}</div>
      <div class="energy-bottom"><span><span aria-hidden="true" style="display:inline-block;width:10px;height:10px;background:#c84239;outline:1px solid #fff2d6;margin-right:5px"></span>Peak interval</span><span id="intervals">12 readings · simulated</span></div>
      <details class="readings"><summary>Numerical readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><td>Interval ${i+1}</td><td>${v.toFixed(2)}</td></tr>`).join('')}</tbody></table></details>
    </section>
    <div class="base-stripe" aria-hidden="true"></div>
    <div class="services">
      <section class="module service-board" aria-labelledby="service-title"><div class="module-heading"><h2 id="service-title">Household services</h2><span class="index">03 / Status</span></div><ul class="statuses"><li><span class="signal" aria-hidden="true">✓</span><strong>Network</strong><span class="status-state">Operational</span></li><li><span class="signal" aria-hidden="true">✓</span><strong>Heating</strong><span class="status-state">Operational</span></li><li><span class="signal warn" aria-hidden="true"><span>!</span></span><strong>Transit</strong><span class="status-state">Delay reported</span></li></ul></section>
      <section class="module notice" aria-labelledby="notice-title"><div class="module-heading"><h2 id="notice-title">Travel notice</h2><span class="index">04 / Rail</span></div><div class="notice-copy" id="notice-message" ${state.alerts?'':'hidden'}><div class="delay">+15<small>min</small></div><p>Rail service delayed.<br>Simulated notice.</p></div><div id="notice-hidden" ${state.alerts?'hidden':''} class="notice-copy"><p>Travel notice hidden.<br>Transit status is unchanged.</p></div><button id="notice-toggle" data-action="alerts" class="notice-toggle" type="button" aria-controls="notice-message notice-hidden" aria-expanded="${state.alerts}">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section>
    </div>
    <div class="plinth"><span>Pulse / Domestic objects</span><button type="button" id="reset" data-action="reset" class="reset">Reset</button><span><a href="../styles/memphis.html" target="_top">Memphis design reference ↗</a></span></div>
  </div>
  <footer class="colophon"><p>User-supplied design study · <a href="../showroom.html" target="_top">Exit specimen ↗</a></p><p>All readings are fictional. No live services.</p></footer>
`;}


const memphisMark=()=>`<svg class="object-mark" viewBox="0 0 64 68" aria-hidden="true"><path fill="var(--blue)" d="M0 25 29 0V49H0Z"/><circle cx="46" cy="16" r="16" fill="var(--red)"/><path fill="var(--green)" d="M31 34H64V61H31Z"/><path fill="var(--yellow)" d="M0 53H31V68H0Z"/><path fill="var(--fg)" d="M33 53H64V68H33Z"/></svg>`;
const memphisObjectHeading=(title,desc,number)=>`<header class="memphis-object-heading"><div>${memphisMark()}<div><p class="kicker">Memphis / working objects ${number}</p><h1>${title}</h1></div></div><p>${desc}</p></header>`;
function memphisArchive(detail,f,count,items){const trays=items.map(d=>`<article id="record-${d[0]}" class="data-row memphis-tray${state.selected===d[0]?' is-selected':''}"><p class="tray-tab">${esc(d[3])} / ${d[0].toUpperCase()}</p><div class="tray-reading"><p class="tray-year">${d[4]}</p><h3><button type="button" class="text-button" data-action="select" data-value="${d[0]}" aria-pressed="${state.selected===d[0]}">${esc(d[1])}</button></h3><p>${esc(d[2])}</p>${btn(saved(d[0])?'Saved ✓':'Save','save',d[0],saved(d[0]))}</div></article>`).join('');return `${memphisObjectHeading('archive.','Six fictional records. Find a title, inspect its record and keep a reading list.','02')}<div class="memphis-cabinet"><section class="cabinet-query" aria-labelledby="cabinet-query-title"><p class="object-index">01 / Find</p><h2 id="cabinet-query-title">Search spine</h2>${f}</section><section class="cabinet-collection" aria-labelledby="cabinet-collection-title"><div class="cabinet-shelf-label"><h2 id="cabinet-collection-title">Document trays</h2>${count}</div><div class="cabinet-trays">${trays||'<p class="cabinet-empty" role="status">No matching documents. Change the search or filters to refill the trays.</p>'}</div></section><aside class="cabinet-inspector" aria-labelledby="cabinet-inspector-title"><p class="object-index">03 / Inspect</p><h2 id="cabinet-inspector-title">Reading stand</h2><div class="inspector-paper">${state.selected?'<span class="record-bookmark" aria-hidden="true"></span>':'<div class="empty-record-shape" aria-hidden="true"></div>'}${detail}</div><p class="inspector-foot">Fictional collection / ${state.selected?'Record '+esc(state.selected.toUpperCase()):'Choose a title'}</p></aside></div><div class="cabinet-plinth" aria-hidden="true"></div>`;}
const memphisComponentHTML=c=>c==='progress'?`<label for="memphis-completion">Completion</label><input id="memphis-completion" class="demo-range" type="range" min="0" max="100" value="45"><div class="progress-graduations" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><progress class="demo-progress" aria-label="Completion" value="45" max="100"></progress><p class="demo-status" role="status">45%</p>`:(componentHTML[c]||componentHTML.button)().replace('<dialog class="demo-dialog">','<dialog class="demo-dialog" aria-labelledby="memphis-dialog-title">').replace('<h2>Confirm selection</h2>','<h2 id="memphis-dialog-title">Confirm selection</h2>');
const memphisComponent=(c,label,i)=>`<section class="component-demo memphis-object object-${c}" data-component="${c}" id="component-${c}" aria-labelledby="object-title-${c}"><h2 id="object-title-${c}"><span class="component-number" aria-hidden="true">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${memphisComponentHTML(c)}</div></section>`;
function memphisSystem(){return `<div class="specimen system-specimen memphis-workshop">${memphisObjectHeading('working objects.','Twelve studies to press, select, adjust and open. Native controls; fictional data.','03')}<nav class="object-directory" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav><div class="memphis-object-assembly">${componentOrder.map(([c,label],i)=>memphisComponent(c,label,i)).join('')}</div><div class="workshop-plinth"><span>Twelve objects / local demonstration</span><button type="button" data-demo="reset">Reset components</button><a href="../specimens.html?style=memphis" target="_top">Exit to component specimens ↗</a></div></div>`;}

registerStyle("memphis",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category)),[c,label]=componentOrder[i];return `<div class="specimen memphis-single-object">${memphisObjectHeading(label,'A working component / fictional data','03')}${memphisComponent(c,label,i)}<div class="workshop-plinth"><button type="button" data-demo="reset">Reset component</button><a href="../specimens.html?style=memphis&amp;component=${encodeURIComponent(c)}" target="_top">Exit specimen ↗</a></div></div>`;}},pulse:()=>{return memphisPulse();},system:()=>{return memphisSystem();}});
styles.memphis.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+memphisArchive(ctx.detail,ctx.f,ctx.count,ctx.items)+footer();};
})();

;/* src/styles/braun/renderer.js */
/* Private scope for the braun renderer: only the styles registry is exported. */
(() => {
const braunHeading=(title,desc)=>`<header class="mast"><div class="identity"><h1 class="wordmark">${title}</h1><div class="model"><strong>${desc}</strong>Functionalism study</div></div><div class="place"><strong>Northbank</strong>Fictional data · local demonstration</div></header>`;
const braunSection=(label,n)=>`<div class="sectionhead"><h2>${label}</h2><span class="index">${n}</span></div>`;
const braunFrame=(title,desc,content,components=false)=>`<div class="instrument"><div class="case braun-companion${components?' specimen braun-reference':''}">${braunHeading(title,desc)}${content}<footer class="foot"><span>${title} · Fictional data</span><button type="button" class="reset" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button></footer></div></div>`;
function braunArchive(rows,detail,f,count){return braunFrame('archive','Collection instrument',`<section class="braun-control-deck" aria-label="Collection controls">${braunSection('Find a record','01')}${f}</section><div class="braun-library"><section class="braun-register">${braunSection('Collection','02')}${count}${rows}</section><aside class="braun-inspector">${braunSection('Selected record','03')}<div class="glass">${detail}</div></aside></div>`);}
function braunDaily(items,detail,f){const story=(d,i)=>`<article class="braun-story"><span class="index">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</span><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return braunFrame('the daily','Reading instrument',`<div class="braun-edition"><aside class="braun-edition-controls">${braunSection('Edition selection','01')}${f}<div class="glass braun-edition-count"><span class="screen-label">Edition 01 / Fictional stories</span><p class="total" role="status">${items.length}<small>stories</small></p><p>${state.saved.length} saved</p></div></aside><section class="braun-reading">${braunSection(detail?'Reading':'Edition contents','02')}${detail||`<div class="braun-stories">${items.map(story).join('')||'<p role="status">No matching stories.</p>'}</div>`}</section></div>`);}
function braunComponent(c,label,i){return `<section class="component-demo braun-module" data-component="${c}" id="component-${c}">${braunSection(label,String(i+1).padStart(2,'0'))}<div class="component-body">${componentHTML[c]()}</div></section>`;}
function braunSystem(only=null){const entries=only===null?componentOrder: [componentOrder[only]];return braunFrame(only===null?'design system':entries[0][1],'Control reference',`${only===null?`<nav class="braun-component-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span class="index">${String(i+1).padStart(2,'0')}</span> ${label}</a>`).join('')}</nav>`:''}<div class="braun-modules">${entries.map(([c,label],i)=>braunComponent(c,label,only===null?i:only)).join('')}</div>`,true);}


function braunPulse(){return `<div class="instrument">
<article class="case" aria-label="Pulse domestic information instrument">
<header class="mast"><div class="identity"><h1 class="wordmark">pulse</h1><div class="model"><strong>Domestic information</strong>Functionalism study</div></div><div class="place"><strong>Northbank</strong><time datetime="2026-12-08">Tuesday, 8 December 2026</time></div></header>
<div class="readings">
<section class="weather" aria-labelledby="weather-label"><div class="sectionhead"><h2 id="weather-label">Weather</h2><span class="index">01</span></div><div class="weather-main"><div class="temp" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><svg class="weather-icon" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 39a9 9 0 0 1-1-18 17 17 0 0 1 32-1 10 10 0 1 1 5 19H13Z"/><path d="m18 46-4 8m17-8-4 8m17-8-4 8"/></svg></div><p class="condition">Light rain</p><div class="humidity"><div class="measure"><span>Relative humidity</span><strong>82<span style="font-size:13px"> %</span></strong></div><div class="humidity-scale" aria-hidden="true"></div><div class="scale-labels" aria-hidden="true"><span>0</span><span>50</span><span>100 %</span></div></div></section>
<section class="energy" aria-labelledby="energy-label"><div class="sectionhead"><h2 id="energy-label">Electricity consumption</h2><span class="index">02</span></div><div class="glass"><div class="screen-head"><div><span class="screen-label" id="period">${state.range==='today'?'Daily total':'Week sample total'}</span><div class="total" id="total" aria-live="polite">${energyTotal()}<small>kWh</small></div></div><div class="peak-label">Peak interval<strong id="peak">${Math.max(...energyValues()).toFixed(2)} kWh</strong></div></div>${chart()}<div class="screen-footer"><span id="interval-note">${state.range==='today'?'2-hour intervals':'12 illustrative intervals'}</span><span><i aria-hidden="true"></i>Peak consumption</span></div></div></section>
</div>
<div class="control-plate" aria-label="Instrument controls"><div class="controlgroup" role="group" aria-label="Temperature unit"><span class="group-label">Temperature<br>unit</span><div class="keypair"><button type="button" class="round" data-action="units" data-value="c" aria-pressed="${state.units==='c'}" aria-label="Celsius">°C</button><button type="button" class="round" data-action="units" data-value="f" aria-pressed="${state.units==='f'}" aria-label="Fahrenheit">°F</button></div></div><div class="period-tools"><div class="controlgroup" role="group" aria-label="Consumption period"><span class="group-label">Time<br>period</span><div class="keypair"><button type="button" class="round" data-action="range" data-value="today" aria-pressed="${state.range==='today'}" aria-label="Today">Day</button><button type="button" class="round" data-action="range" data-value="week" aria-pressed="${state.range==='week'}" aria-label="This week">Week</button></div></div><button type="button" class="reset" id="reset" data-action="reset"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 5a7 7 0 1 1-1 8M4 1v5h5"/></svg>Reset</button></div></div>
<section class="services" aria-labelledby="services-label"><div class="sectionhead"><h2 id="services-label">Services</h2><span class="index">03</span></div><div class="service-row"><div class="service"><svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 10a17 17 0 0 1 22 0M6 14a12 12 0 0 1 16 0M10 18a6 6 0 0 1 8 0"/><circle cx="14" cy="22" r="1.5" fill="currentColor" stroke="none"/></svg><div><strong>Network</strong><small>Operational</small></div><span class="lamp" aria-hidden="true"></span></div><div class="service"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="7" width="20" height="15" rx="1"/><path d="M9 10v9m5-9v9m5-9v9M7 22v3m14-3v3M4 11H2m22 8h2"/></svg><div><strong>Heating</strong><small>Operational</small></div><span class="lamp" aria-hidden="true"></span></div><div class="service"><svg viewBox="0 0 28 28" aria-hidden="true"><rect x="6" y="3" width="16" height="19" rx="3"/><path d="M9 7h10v7H9zM10 22l-4 4m12-4 4 4"/><circle cx="10" cy="18" r="1" fill="currentColor"/><circle cx="18" cy="18" r="1" fill="currentColor"/></svg><div><strong>Rail transport</strong><small>15 min delay</small></div><span class="lamp warn" aria-hidden="true"></span></div></div>
<div class="notice"><div class="notice-text" id="notice-message" ${state.alerts?'':'hidden'}><strong>Travel notice</strong><p>Northbank train service is running 15 minutes late.</p></div><div class="notice-text" id="notice-hidden" ${state.alerts?'hidden':''}><p>Travel notice hidden.</p></div><button class="notice-button" id="notice-toggle" data-action="alerts" type="button" aria-expanded="${state.alerts}" aria-controls="notice-message"><span class="knob" aria-hidden="true" id="notice-symbol"><svg width="12" height="12" viewBox="0 0 12 12" stroke="currentColor" stroke-width="2"><path d="M1 6h10${state.alerts?'':'M6 1v10'}"/></svg></span><span id="notice-label">${state.alerts?'Hide notice':'Show notice'}</span></button></div></section>
<footer class="foot"><span><strong>Pulse</strong> &nbsp;·&nbsp; Household readings</span><span>Fictional data · 08.12.2026</span></footer>
</article>
<div class="technical"><details id="exact-data"><summary>Exact consumption readings</summary><table><thead><tr><th scope="col" id="table-period">Interval</th><th scope="col">Energy (kWh)</th></tr></thead><tbody id="reading-table">${energyValues().map((v,i)=>`<tr><th scope="row">Interval ${i+1}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td id="table-total">${energyTotal()}</td></tr></tfoot></table></details></div></div>`;}

registerStyle("braun",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category));return braunSystem(i);}},pulse:()=>{return braunPulse();},system:()=>{return braunSystem();}});
styles.braun.footer=()=>'';
styles.braun.bar=()=>'';
styles.braun.daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+braunDaily(ctx.items,ctx.detail,ctx.f)+footer();};
styles.braun.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+braunArchive(ctx.rows,ctx.detail,ctx.f,ctx.count)+footer();};
})();

;/* src/styles/olivetti/renderer.js */
/* Private scope for the olivetti renderer: only the styles registry is exported. */
(() => {
function olivettiChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),left=32,right=385,top=15,bottom=129,step=(right-left)/12;return `<svg id="chart" class="chart" role="img" viewBox="0 0 390 164" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy: ${energyTotal()} kWh; exact values in the readings table.">${[0,1,2,3].map(i=>{const y=bottom-i*(bottom-top)/3;return `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" class="${i?'grid':'base'}"/><text x="25" y="${y+3}" text-anchor="end">${(max*i/3).toFixed(1)}</text>`}).join('')}${values.map((v,i)=>{const x=left+(i+.5)*step,y=bottom-v/max*(bottom-top);return `<g><title>Interval ${i+1}: ${v.toFixed(3)} kWh</title><line x1="${x}" x2="${x}" y1="${bottom}" y2="${y}" class="stem${v===peak?' peak':''}"/><circle cx="${x}" cy="${y}" r="4" class="dot${v===peak?' peak':''}"/></g>${i%3===0?`<text x="${x}" y="148" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0')+':00':i+1}</text>`:''}`}).join('')}</svg>`;}
function olivettiPulse(){return `<div class="instrument">
<div class="catalogue"><span>Pulse / Olivetti Modernism</span><span>Domestic information study</span></div>
<article class="case" aria-label="Pulse household information instrument">
<section class="operator" aria-label="Weather and operator controls">
<header class="mast"><div><h1 class="wordmark">pulse</h1><div class="model">Domestic information</div></div><div class="stamp"><strong>Northbank</strong><time datetime="2026-12-08">8 December 2026</time><br>Tuesday</div></header>
<section class="weather" aria-labelledby="weather-label"><div class="weather-top"><div><h2 class="section-title" id="weather-label">Outside temperature</h2><div class="temp" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div></div><svg class="weather-icon" viewBox="0 0 70 70" fill="none" aria-hidden="true"><path d="M15 42h40a9 9 0 0 0 0-18 17 17 0 0 0-32-3 11 11 0 0 0-8 21Z" fill="#f5d9a0" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="m25 50-5 10m17-10-5 10m17-10-5 10" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg></div><p class="condition">Light rain</p><div class="humidity"><span>Humidity</span><div class="scale" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><strong>82%</strong></div></section>
<div class="controls"><div class="keygroup" role="group" aria-label="Temperature unit"><div class="control-label">Temperature<span class="hint">Unit of measure</span></div><div class="keys"><button class="key" data-action="units" data-value="c" aria-pressed="${state.units==='c'}" type="button">°C</button><button class="key" data-action="units" data-value="f" aria-pressed="${state.units==='f'}" type="button">°F</button></div></div><div class="keygroup" role="group" aria-label="Report period"><div class="control-label">Energy report<span class="hint">Reading interval</span></div><div class="keys"><button class="key long" data-action="range" data-value="today" aria-pressed="${state.range==='today'}" type="button">Today</button><button class="key long" data-action="range" data-value="week" aria-pressed="${state.range==='week'}" type="button">Week</button></div></div><div class="action-row"><button class="action" id="notice-toggle" data-action="alerts" aria-controls="notice-message" aria-expanded="${state.alerts}" type="button"><span id="notice-label">${state.alerts?'Hide notice':'Show notice'}</span></button><button class="action" id="reset" data-action="reset" type="button">Reset</button></div></div>
<div class="nameplate">PULSE / DOMESTIC 01</div></section>
<section class="output" aria-label="Household report"><div class="slot" aria-hidden="true"></div><div class="paper"><header class="reporthead"><h2>Energy report</h2><div class="serial">NB / 081226<br>kWh</div></header><div class="total-row"><div><div class="period" id="period">${state.range==='today'?'Daily total':'Week sample total'}</div><div class="total" id="total" aria-live="polite">${energyTotal()}<small>kWh</small></div></div><div class="peak-note">Peak reading<br><strong id="peak">${Math.max(...energyValues()).toFixed(2)} kWh</strong></div></div>${olivettiChart()}<div class="chart-note"><span><i class="legend-dot"></i>Peak reading</span><span id="chart-period">${state.range==='today'?'2-hour intervals':'12 illustrative intervals'}</span></div>
<div class="servicehead"><h2>Service record</h2><span>03 SERVICES</span></div>
<div class="service"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="21" r="1.5" fill="currentColor"/></svg><strong>Network</strong><span class="status">Operational</span></div>
<div class="service"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="3" stroke="currentColor" stroke-width="1.7"/><path d="M8 9v8m4-8v8m4-8v8M6 19v3m12-3v3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><strong>Heating</strong><span class="status">Operational</span></div>
<div class="service rail"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="5" y="2" width="14" height="16" rx="4" stroke="currentColor" stroke-width="1.8"/><path d="M5 10h14m-7-8v8m-4 8-3 4m11-4 3 4M8 21h8" stroke="currentColor" stroke-width="1.7"/><circle cx="9" cy="14" r="1.1" fill="currentColor"/><circle cx="15" cy="14" r="1.1" fill="currentColor"/></svg><strong>Rail</strong><span class="status">15 min delay</span></div>
<div class="notice"><div id="notice-message" ${state.alerts?'':'hidden'}><strong>Travel notice</strong><p>Northbank train service is running 15 minutes late.</p></div><div id="notice-hidden" ${state.alerts?'hidden':''}><p class="muted">Travel notice hidden.</p></div></div>
<footer class="paperfoot"><span>Fictional data / Northbank</span><span>08.12.2026</span></footer></div></section></article>
<div class="technical"><details id="exact-data"><summary>Exact consumption readings</summary><table><thead><tr><th scope="col" id="table-period">Interval</th><th scope="col">Energy (kWh)</th></tr></thead><tbody id="reading-table">${energyValues().map((v,i)=>`<tr><th scope="row">Interval ${i+1}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td id="table-total">${energyTotal()}</td></tr></tfoot></table></details></div></div>`;}

const olivettiMast=(title,desc)=>`<header class="mast"><div><h1 class="wordmark">${title}</h1><div class="model">${desc}</div></div><div class="stamp"><strong>Northbank</strong>Fictional data<br>Local demonstration</div></header>`;
const olivettiFrame=(title,desc,controls,content,components=false)=>`<div class="instrument"><div class="catalogue"><span>${title} / Olivetti Modernism</span><span>${desc}</span></div><div class="case olivetti-companion${components?' specimen olivetti-reference':''}"><section class="operator">${olivettiMast(title,desc)}${controls}<div class="action-row"><button type="button" class="action" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button></div><div class="nameplate">INTERFACES / OLIVETTI STUDY</div></section><section class="output"><div class="slot" aria-hidden="true"></div><div class="paper">${content}<footer class="paperfoot"><span>Fictional data / Northbank</span><span>Local demonstration</span></footer></div></section></div></div>`;
function olivettiArchive(rows,detail,f,count){return olivettiFrame('archive','Collection instrument',`<section class="olivetti-query"><h2 class="section-title">Find a record</h2>${f}</section><section class="olivetti-inspection"><h2 class="section-title">Selected record</h2>${detail}</section>`,`<header class="reporthead"><h2>Collection report</h2><span class="serial">06 RECORDS</span></header>${count}<div class="olivetti-records">${rows}</div>`);}
function olivettiDaily(items,detail,f){const stories=items.map((d,i)=>`<article class="olivetti-story"><p class="serial">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('');return olivettiFrame('the daily','Reading instrument',`<section class="olivetti-query"><h2 class="section-title">Edition selection</h2>${f}<p class="olivetti-counter" role="status">${items.length} stories / ${state.saved.length} saved</p></section><p class="olivetti-reading-note">Four fictional stories from Northbank. Select a headline to read; save a story to keep it in this session.</p>`,`<header class="reporthead"><h2>${detail?'Selected story':'Edition 01'}</h2><span class="serial">08 / 12 / 26</span></header>${detail||stories||'<p role="status">No matching stories.</p>'}`);}
function olivettiComponent(c,label,i){return `<section class="component-demo olivetti-module" data-component="${c}" id="component-${c}"><header class="reporthead"><h2>${label}</h2><span class="serial">${String(i+1).padStart(2,'0')}</span></header><div class="component-body">${componentHTML[c]()}</div></section>`;}
function olivettiSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return olivettiFrame(only===null?'design system':entries[0][1],'Control reference',`<nav class="olivetti-index" aria-label="Component index">${entries.map(([c,label],i)=>`<a href="#component-${c}"><span class="serial">${String((only===null?i:only)+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`,`<div class="olivetti-modules">${entries.map(([c,label],i)=>olivettiComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("olivetti",{component:()=>{return olivettiSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return olivettiPulse();},system:()=>{return olivettiSystem();}});
styles.olivetti.footer=()=>'';
styles.olivetti.bar=()=>'';
styles.olivetti.daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+olivettiDaily(ctx.items,ctx.detail,ctx.f)+footer();};
styles.olivetti.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+olivettiArchive(ctx.rows,ctx.detail,ctx.f,ctx.count)+footer();};
})();

;/* src/styles/instrumentation/renderer.js */
/* Private scope for the instrumentation renderer: only the styles registry is exported. */
(() => {
/* instrumentation: study-fallback renderers owned by this style. */
registerStyle("instrumentation",{
  pulseWeather:()=>{const temp=state.units==='c'?'12°C':'54°F';return `<p class="kicker">Outside temperature / Northbank</p>${weatherGauge(temp)}<p>Light rain · 82% humidity</p><div class="actions" role="group" aria-label="Temperature units">${btn('°C','units','c',state.units==='c')}${btn('°F','units','f',state.units==='f')}</div><p class="small">Fixed sample · dial scale in °C</p>`;}
});
})();

;/* src/styles/japanese-minimalism/renderer.js */
/* Private scope for the japanese-minimalism renderer: only the styles registry is exported. */
(() => {
let jpExpanded=true;
const jpNumber=i=>`<span class="number">${String(i).padStart(2,'0')}</span>`;
function jpSheet(kicker,title,place,context,content){
 const name=appNames[app]||'Component';
 const exit='../'+(returnTo||'showroom.html?app='+(appNames[app]?app:'system'));
 return `<a class="skip" href="#main">Skip to content</a>
 <header class="top"><div class="shell masthead"><a class="brand" target="_top" href="${exit}" aria-label="${name} — return to showroom"><span class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${name}</a><div class="date"><span>08 DEC 2026</span><span>Simulation</span></div></div></header>
 <div class="shell" id="main" tabindex="-1">
 <header class="intro"><div><p class="kicker">${kicker}</p><h1>${title}</h1></div>
 <p class="location"><strong>${place}</strong>${context}</p></header>
 ${content}
 <footer class="footer"><span>Fictional dataset · Japanese Functional Minimalism</span>
 <div class="links">${btn('Reset','reset')}<a target="_top" href="../styles/japanese-minimalism.html${retQ}">Style notes ↗</a></div></footer></div>`;
}
if(style==='japanese-minimalism'){
 root.addEventListener('change',e=>{
  if(e.target.id==='notice'){run('alerts');root.querySelector('#notice').focus({preventScroll:true})}
 });
 root.addEventListener('toggle',e=>{
  if(e.target.matches('.secondary'))jpExpanded=e.target.open;
  report();
 },true);
}
function jpPulse(){
 const today=state.range==='today',celsius=state.units==='c',values=energyValues();
 const max=today ? .6 : 1.2, peak=Math.max(...values);
 const bars=values.map((n,i)=>{
  const label=today?String(i*2).padStart(2,'0')+':00':'Sample '+(i+1);
  return `<div class="bar-slot"><div class="jp-bar${n===peak?' peak':''}" style="--v:${100*n/max}%" title="${label} · ${+n.toFixed(3)} kWh"></div></div>`;
 }).join('');
 const ticks=today?['00','06','12','18','24']:['1','4','7','10','12'];
 const content=`<section class="weather" aria-labelledby="weather-title"><div><h2 class="section-title" id="weather-title"><span class="number">01</span>Weather</h2><div class="weather-reading"><svg class="weather-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M16 43a12 12 0 0 1 1-24 19 19 0 0 1 35 1 12 12 0 0 1 8 23Z"/><path d="m25 51-6 10m21-10-6 10m21-10-6 10m-15 4-5 8m21-8-5 8" stroke="#596d5c"/></svg><div class="temp metric" role="status">${celsius?'12':'54'}<span class="unit">${celsius?'°C':'°F'}</span></div></div><div class="weather-meta"><span class="condition">Light rain</span><span class="small-label">Current reading</span></div></div><div class="weather-side"><div><p class="small-label">Relative humidity</p><div class="humidity"><strong>82<span>%</span></strong><span class="small-label">RH</span></div></div><fieldset><legend class="field-label">Temperature unit</legend><div class="switch">${btn('°C','units','c',celsius)}${btn('°F','units','f',!celsius)}</div></fieldset></div></section>
 <details class="secondary" ${jpExpanded?'open':''}><summary><span><i class="chev" aria-hidden="true"></i>Energy and system readings</span><span class="hint">02 — 03</span></summary>
 <div class="reading-grid"><section class="energy" aria-labelledby="energy-title">
 <h2 id="energy-title" class="section-title">${jpNumber(2)}Energy consumption</h2>
 <div class="energy-head"><div role="status"><div class="total">${values.reduce((sum,n)=>sum+n,0).toFixed(2)} <small>kWh</small></div>
 <p class="period">${today?'Today':'Week sample'} · total</p></div>
 <fieldset><legend class="sr-only">Reporting period</legend><div class="switch">${btn('Today','range','today',today)}${btn('Week','range','week',!today)}</div></fieldset></div>
 <div role="img" aria-label="Consumption in kWh per ${today?'two hours':'sample'}: ${values.map(n=>+n.toFixed(3)).join(', ')}">
 <div class="chart-unit">kWh / ${today?'2 hours':'sample'}</div><div class="chart-grid">
 <div class="axis">${[3,2,1,0].map(n=>`<span>${+(n*max/3).toFixed(1)}</span>`).join('')}</div>
 <div class="plot" style="--n:12">${bars}</div><div class="ticks">${ticks.map(t=>`<span>${t}</span>`).join('')}</div></div></div></section>
 <section class="systems" aria-labelledby="system-title"><h2 class="section-title" id="system-title"><span class="number">03</span>System status</h2><ul class="status-list"><li><span class="dot" aria-hidden="true"></span><span class="status-label">Network</span><span class="status-text">Operational</span></li><li><span class="dot" aria-hidden="true"></span><span class="status-label">Heating</span><span class="status-text">Operational</span></li><li class="delay"><span class="dot" aria-hidden="true"></span><span class="status-label">Transit</span><span class="status-text">Delay reported</span></li></ul><div class="notice"><strong>Rail service</strong><p>15-minute delay (simulation).</p></div><label class="notice-toggle"><input type="checkbox" id="notice" ${state.alerts?'checked':''}>Show travel notice</label></section></div></details>`;
 return jpSheet('Daily information','At a glance.','Northbank','Fixed fictional readings',content);
}
function jpLibrary(items,filters,detail,rows){
 const daily=app==='daily',noun=daily?'stories':'records';
 const count=`<span role="status">${items.length} ${noun} · ${state.saved.length} saved</span>`;
 const search=`<section class="jp-search"><h2 class="section-title">${jpNumber(1)}Find ${noun}</h2>${filters}</section>`;
 const edition=daily?(detail||`<div class="article-list">${items.map(d=>`<article>
 <div class="byline"><span>${d[1]}</span> <span>${d[3]}</span></div><div><h3><button class="text-button" data-action="select" data-value="${d[0]}">${d[2]}</button></h3><p>${d[4]}</p></div>
 ${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p>No matching stories.</p>'}</div>`):
 `<div class="reading-grid"><div>${rows}</div><aside class="systems"><h2 class="section-title">${jpNumber(3)}Record details</h2>${detail}</aside></div>`;
 const heading=daily?(detail?'Article':'Headlines'):'Results';
 return jpSheet(daily?'Northbank':'Reference library',daily?'Today’s edition.':'Collection index.',daily?'Edition 01':'Catalogue',count,
 `${search}<section class="jp-list"><h2 class="section-title">${jpNumber(2)}${heading}</h2>${edition}</section>`);
}
function jpSystem(){
 const index=Math.max(0,componentOrder.findIndex(([id])=>id===category));
 const entries=app==='system'?componentOrder:[componentOrder[index]];
 const studies=entries.map(([id,label],i)=>`<section class="component-demo" data-component="${id}" id="component-${id}">
 <h2 class="section-title">${jpNumber(app==='system'?i+1:index+1)}${label}</h2>
 <div class="component-body">${componentHTML[id]()}</div></section>`).join('');
 return jpSheet('Interface reference',app==='system'?'Controls and states.':entries[0][1]+'.','Working examples',app==='system'?'12 sections':'Single component',studies);
}
/* Skeuomorphism — Northbank domestic instruments: a wooden cabinet with a screwed
   metal faceplate, glazed analogue dial, recessed LCD and annunciator lamps.
   Same fixtures and data-action contract as every other interpretation. */

registerStyle("japanese-minimalism",{component:()=>{return jpSystem();},pulse:()=>{return jpPulse();},system:()=>{return jpSystem();}});

styles["japanese-minimalism"].onAction=action=>{if(action==='reset')jpExpanded=true;};
styles["japanese-minimalism"].archive=ctx=>jpLibrary(ctx.items,ctx.f,ctx.detail,ctx.rows);
styles["japanese-minimalism"].daily=ctx=>jpLibrary(ctx.items,ctx.f,ctx.detail);
})();

;/* src/styles/macintosh/renderer.js */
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

;/* src/styles/unix-workstation/renderer.js */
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

;/* src/styles/frutiger-aero/renderer.js */
/* Private scope for the frutiger-aero renderer: only the styles registry is exported. */
(() => {
function aeroPulse(){return `<div class="shell"><div class="app"><header class="mast"><div class="brand-orb" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M4 23h9l5-12 6 20 5-12h7" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><h1 class="brand">pulse</h1><div class="sub">Home information centre</div></div><div class="edition">Northbank<br>8 December 2026 · Simulation</div></header>
<section class="hero" aria-labelledby="weather-heading"><img class="scene" src="../assets/frutiger-aero/landscape.svg" alt="" width="1120" height="360">
<div class="hero-left"><div><div class="loc" id="weather-heading">Current conditions · Northbank</div><div class="temp" aria-live="polite"><span id="temperature">${state.units==='c'?'12':'54'}</span><small id="degree">°${state.units==='c'?'C':'F'}</small></div><div class="condition"><svg aria-hidden="true" viewBox="0 0 70 60"><defs><linearGradient id="cloud" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#e6f9ff"/><stop offset="1" stop-color="#8ab5cf"/></linearGradient><linearGradient id="drop" x2=".5" y2="1"><stop stop-color="#d6ffff"/><stop offset=".4" stop-color="#48b8ed"/><stop offset="1" stop-color="#1977b7"/></linearGradient></defs><path d="M12 37C1 36 1 20 14 18 15 5 35 1 43 15 58 7 70 20 64 32 61 38 55 38 49 38Z" fill="url(#cloud)" stroke="#7aa9c3"/><g fill="url(#drop)" stroke="#248abd" stroke-width=".6"><path d="M20 40Q8 56 18 57 29 57 20 40Z"/><path d="M38 40Q26 56 36 57 47 57 38 40Z"/><path d="M56 40Q44 56 54 57 65 57 56 40Z"/></g></svg>Light rain</div></div><div class="switch" role="group" aria-label="Temperature unit"><button type="button" id="aero-c" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button type="button" id="aero-f" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="hero-right"><div class="bubble b1"></div><div class="bubble b2"></div><div class="bubble b3"></div><div class="bubble b4"></div><div class="humidity-orb"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="43" fill="none" stroke="#fff9" stroke-width="3"/><circle cx="50" cy="50" r="43" pathLength="100" stroke-dasharray="82 18" fill="none" stroke="#277e9b" stroke-width="3.5" stroke-linecap="round"/></svg><div class="humid-inner"><div class="humid-number">82<span>%</span></div><div class="humid-label">Relative humidity</div></div></div></div><span class="scene-caption">Illustrative landscape</span></section>
<div class="ribbon"><strong>Household overview</strong><span>Fixed fictional readings · not live data</span></div>
<div class="workspace"><section class="energy" aria-labelledby="energy-heading"><h2 class="section-title" id="energy-heading"><span class="bullet"></span>Electricity consumption</h2><div class="energy-top"><div><div class="amount" aria-live="polite"><b id="total" style="font-weight:400">${energyTotal()}</b> <span>kWh</span></div><p class="small" id="range">${state.range==='today'?'Total today · 12 two-hour readings':'Week sample · 12 illustrative intervals'}</p></div><div class="switch" role="group" aria-label="Energy period"><button id="aero-today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="aero-week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><div class="plot"><svg class="chart" id="chart" role="img" aria-label="Electricity consumption by interval"></svg><p class="peak" id="peak">Peak interval: ${Math.max(...energyValues()).toFixed(2)} kWh · ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</p></div><details class="details" id="details"><summary>View exact readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<section class="services" aria-labelledby="service-heading"><h2 class="section-title" id="service-heading"><span class="bullet"></span>Connected services</h2>
<div class="service"><svg class="service-icon" aria-hidden="true" viewBox="0 0 60 60"><defs><radialGradient id="globe" cx=".3" cy=".18" r=".8"><stop stop-color="#e3ffff"/><stop offset=".32" stop-color="#66d4f4"/><stop offset=".75" stop-color="#1b80c1"/><stop offset="1" stop-color="#175f98"/></radialGradient><linearGradient id="land" x2="0" y2="1"><stop stop-color="#d7f58d"/><stop offset="1" stop-color="#58a82c"/></linearGradient></defs><circle cx="30" cy="30" r="25" fill="url(#globe)" stroke="#367d9e"/><path d="M12 17l13-8 9 5-4 9-8 3 6 10-7 11-8-7-2-9-5-5Z M42 16l8 6 2 11-8 4-6-10Z M37 39l7 3-2 7-10 5 1-9Z" fill="url(#land)"/><g stroke="#f1ffff" opacity=".48" fill="none"><ellipse cx="30" cy="30" rx="12" ry="25"/><path d="M7 30H53M13 17Q30 24 47 17M13 43Q30 36 47 43"/></g><ellipse cx="25" cy="12" rx="12" ry="5" fill="white" opacity=".38"/></svg><div><strong>Network</strong><small>Operational</small></div><span class="status-mark" aria-hidden="true"></span></div>
<div class="service"><svg class="service-icon" aria-hidden="true" viewBox="0 0 60 60"><defs><linearGradient id="house" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#a2d8ec"/></linearGradient><linearGradient id="roof" x2="0" y2="1"><stop stop-color="#e8f7a5"/><stop offset=".5" stop-color="#82bd41"/><stop offset="1" stop-color="#3c8a28"/></linearGradient></defs><path d="M12 28H48V53H12Z" fill="url(#house)" stroke="#6e9dac"/><path d="M4 29L30 5 56 29 51 34 30 15 9 34Z" fill="url(#roof)" stroke="#528b2b"/><path d="M24 37H36V53H24Z" fill="#4194c0"/><path d="M17 33h7v8h-7ZM38 33h7v8h-7Z" fill="#f6ffff" stroke="#77aec4"/><path d="M45 3q-7 6 0 10t0 10M52 0q-7 6 0 10" fill="none" stroke="#edac52" stroke-width="3" stroke-linecap="round"/></svg><div><strong>Heating</strong><small>Operational</small></div><span class="status-mark" aria-hidden="true"></span></div>
<div class="service"><svg class="service-icon" aria-hidden="true" viewBox="0 0 60 60"><defs><linearGradient id="train" x2="0" y2="1"><stop stop-color="#efffff"/><stop offset=".4" stop-color="#c0eaf8"/><stop offset=".5" stop-color="#81c3e6"/><stop offset="1" stop-color="#3283bc"/></linearGradient><linearGradient id="window" x2="0" y2="1"><stop stop-color="#4a9ec6"/><stop offset="1" stop-color="#1b4a75"/></linearGradient></defs><path d="M19 48L10 57M40 48l10 9M9 55H51" stroke="#6e8898" stroke-width="3" stroke-linecap="round"/><rect x="10" y="4" width="40" height="46" rx="12" fill="url(#train)" stroke="#457e9b"/><rect x="15" y="12" width="30" height="20" rx="5" fill="url(#window)"/><path d="M30 13V31M19 15h22" stroke="#d5f8ff" opacity=".6"/><circle cx="20" cy="40" r="4" fill="#fff9bb"/><circle cx="40" cy="40" r="4" fill="#fff9bb"/></svg><div><strong>Transit</strong><small>15-minute rail delay</small></div><span class="status-mark warn" aria-hidden="true"></span></div>
<div class="notice" id="notice" ${state.alerts?'':'hidden'}><strong>Travel notice</strong>Rail service: 15-minute delay (simulation).</div><button class="notice-toggle" id="notice-toggle" data-action="alerts" aria-controls="notice" aria-expanded="${state.alerts}">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section></div><footer class="footer"><span>Pulse · Frutiger Aero study</span><button class="gel" id="reset" data-action="reset">Reset</button><span>Fictional dataset</span></footer></div></div>`;}

function aeroDrawChart(){if(style!=='frutiger-aero'||app!=='pulse')return;const chart=root.querySelector('#chart');if(!chart)return;const vals=energyValues(),daily=state.range==='today',w=Math.max(220,Math.round(chart.clientWidth)),h=Math.max(150,Math.round(chart.clientHeight)),left=32,right=10,top=15,bottom=29,pw=w-left-right,ph=h-top-bottom,max=daily?.6:1,steps=daily?3:4,peak=vals.indexOf(Math.max(...vals));chart.setAttribute('viewBox',`0 0 ${w} ${h}`);chart.setAttribute('aria-label',`${daily?'Daily':'Illustrative week sample'} consumption. ${vals.map((v,i)=>intervalLabel(i)+': '+v.toFixed(3)+' kWh').join('; ')}`);chart.innerHTML='<defs>'+[['aero-bluebar',['#d3faff','#71cceb','#219acf','#72d9ed']],['aero-greenbar',['#e8ffc5','#9edc55','#54aa22','#96d64a']]].map(([id,stops])=>`<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0">${stops.map((c,i)=>`<stop offset="${[0,.18,.55,1][i]}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')+'</defs>'+Array.from({length:steps+1},(_,i)=>{const y=top+ph-i/steps*ph;return `<line x1="${left}" y1="${y}" x2="${w-right}" y2="${y}" stroke="#b9d6db"/><text x="${left-7}" y="${y+4}" text-anchor="end" fill="#426478" font-size="11">${(max*i/steps).toFixed(daily?1:2)}</text>`}).join('')+vals.map((v,i)=>{const step=pw/vals.length,bw=step*.65,x=left+(i+.5)*step-bw/2,bh=ph*v/max,y=top+ph-bh;return `<rect class="aero-chart-bar ${i===peak?'aero-peak':''}" x="${x}" y="${y}" width="${bw}" height="${bh}" rx="${Math.min(5,bw/4)}" fill="url(#aero-${i===peak?'green':'blue'}bar)" stroke="${i===peak?'#5c9d2c':'#288cb9'}" stroke-width=".7"><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title></rect><path d="M${x+2} ${y+Math.min(3,bh/2)}H${x+bw-2}" stroke="#fff" stroke-opacity=".8" stroke-width="1.4"/>${!daily&&i%3===0?`<text x="${x+bw/2}" y="${h-8}" text-anchor="middle" fill="#426478" font-size="11">${i+1}</text>`:''}`}).join('')+(daily?`<text x="${left}" y="${h-8}" fill="#426478" font-size="11">00:00</text><text x="${w-right}" y="${h-8}" text-anchor="end" fill="#426478" font-size="11">24:00</text>`:'');}
const aeroOrb=()=>`<div class="brand-orb" aria-hidden="true"><svg viewBox="0 0 40 40"><path d="M4 23h9l5-12 6 20 5-12h7" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;

const aeroScene=()=>`<img class="scene" src="../assets/frutiger-aero/landscape.svg" alt="" width="1120" height="360">`;
const aeroHeading=(title)=>`<h2 class="section-title"><span class="bullet" aria-hidden="true"></span>${title}</h2>`;
const aeroFrame=(title,desc,content,components=false)=>`<div class="shell aero-companion${components?' specimen aero-reference':''}"><div class="app"><header class="mast">${aeroOrb()}<div><h1 class="brand">${title}</h1><div class="sub">${desc}</div></div><div class="edition">Northbank<br>8 December 2026 · Simulation</div></header>${content}<footer class="footer"><span>${title} · Frutiger Aero study</span><button class="gel" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button><span>Fictional dataset</span></footer></div></div>`;
const aeroBanner=(title,body)=>`<section class="hero aero-banner">${aeroScene()}<div class="aero-glass">${aeroHeading(title)}${body}</div><span class="scene-caption">Illustrative landscape</span></section>`;
function aeroArchive(rows,detail,f,count){return aeroFrame('Archive','Personal reading library',`${aeroBanner('Find a record',f)}<div class="ribbon"><strong>Library overview</strong>${count}</div><div class="workspace aero-library"><section class="aero-register">${aeroHeading('The collection')}${rows}</section><aside class="aero-inspector">${aeroHeading('Record information')}${detail}</aside></div>`);}
function aeroDaily(items,detail,f){const story=(d)=>`<article class="aero-story"><p class="aero-byline">${d[1]} · ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return aeroFrame('The Daily','Your neighbourhood edition',`<section class="aero-daily-tools">${f}</section>${detail?`<div class="ribbon"><strong>Reading view</strong><span>Fictional story</span></div><div class="aero-reading">${detail}</div>`:`<section class="hero aero-news">${aeroScene()}${items.length?`<div class="aero-glass">${story(items[0])}</div><div class="aero-news-orb"><span>${items.length}</span>stories in this edition</div>`:'<p class="aero-glass" role="status">No matching stories.</p>'}<span class="scene-caption">Illustrative landscape</span></section><div class="ribbon"><strong>More from The Daily</strong><span role="status">${items.length} stories / ${state.saved.length} saved</span></div><section class="aero-digest">${items.slice(1).map(story).join('')}</section>`}`);}
function aeroComponent(c,label,i){return `<section class="component-demo aero-module" data-component="${c}" id="component-${c}"><div class="aero-module-title"><span>${String(i+1).padStart(2,'0')}</span>${aeroHeading(label)}</div><div class="component-body">${componentHTML[c]()}</div></section>`;}
function aeroSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return aeroFrame(only===null?'Design system':entries[0][1],'Controls and interaction reference',`${only===null?aeroBanner('Explore the controls',`<nav class="aero-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`):''}<div class="aero-modules">${entries.map(([c,label],i)=>aeroComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("frutiger-aero",{component:()=>{return aeroSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return aeroPulse();},system:()=>{return aeroSystem();}});

styles["frutiger-aero"].draw=focus=>{if(app==='pulse'){aeroDrawChart();if(focus?.id){const next=document.getElementById(focus.id);if(next&&root.contains(next))next.focus();}}};
styles["frutiger-aero"].onResize=()=>{if(app==='pulse')aeroDrawChart();};
styles["frutiger-aero"].archive=ctx=>aeroArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles["frutiger-aero"].daily=ctx=>aeroDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/amiga/renderer.js */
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
 const vals=energyValues();
 const max=day?0.6:0.9,peak=Math.max(...vals),total=vals.reduce((a,b)=>a+b,0).toFixed(2);
 const ticks=[0,1,2,3].map(i=>`<span style="top:${(i*100/3).toFixed(10)}%">${(max*(3-i)/3).toFixed(1)}</span>`).join('');
 const bars=vals.map(v=>`<span class="energy-bar${v===peak?' peak':''}" style="height:${(v/max*100).toFixed(3)}%" title="${v.toFixed(2)} kWh"></span>`).join('');
 const axis=day?['00:00','24:00']:['01','12'];
 const rows=vals.map((v,i)=>`<tr><td>${day?String(i*2).padStart(2,'0')+'–'+String((i+1)*2).padStart(2,'0')+':00':'Sample '+(i+1)}</td><td>${v.toFixed(2)}</td></tr>`).join('');
 return `<p class="section-label">Energy consumption</p><div class="energy-top"><div class="total">${total} kWh</div><div class="control-row" role="group" aria-label="Reporting period">${amigaTgl('Today','range','today',day)}${amigaTgl('Week','range','week',!day)}</div></div><div class="${day?'day':'week'}"><div class="chart-caption"><span>${day?'2-hour intervals':'Illustrative week'}</span><span>kWh / ${day?'interval':'sample'}</span></div><div class="chart-box"><div class="plot" role="img" aria-label="${day?'Daily':'Weekly'} energy bar chart, peak ${peak.toFixed(2)} kWh"><div class="ticks" aria-hidden="true">${ticks}</div><div class="bars" aria-hidden="true">${bars}</div></div></div><div class="axis"><span>${axis[0]}</span><span>${axis[1]}</span></div><p class="peak-legend">Peak reading: ${peak.toFixed(2)} kWh</p><details class="data-table"><summary>View readings</summary><table><thead><tr><th scope="col">${day?'Interval':'Sample'}</th><th scope="col">kWh</th></tr></thead><tbody>${rows}</tbody></table></details></div>`;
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
function amigaArchive(rows,detail,f,count){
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
 const win=amigaWin('components','Design System',body,true);
 return amigaShell('Workbench · Design System','System:Workbench','Twelve working component studies',[['components','Components',amigaIconStatus]],`<div class="left-stack">${win}</div>`);
}

registerStyle("amiga",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category));return amigaSystem(i);}},pulse:()=>{return amigaPulse();},system:()=>{return amigaSystem();}});
styles.amiga.daily=ctx=>amigaDaily(ctx.items,ctx.detail,ctx.f);
styles.amiga.archive=ctx=>amigaArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
})();

;/* src/styles/aqua/renderer.js */
/* Private scope for the aqua renderer: only the styles registry is exported. */
(() => {
let aquaWindow={hidden:'',zoom:false};
function aquaChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values);return `<div class="axis" id="axis" aria-hidden="true">${[4,3,2,1,0].map(i=>`<span>${(max*i/4).toFixed(2).replace(/0$/,'')}</span>`).join('')}</div><div class="plot" id="plot" aria-hidden="true">${values.map((v,i)=>`<div class="bar-col"><div class="bar${v===peak?' peak-bar':''}" style="--h:${v/max*100}%" title="Interval ${i+1}: ${v.toFixed(3)} kWh"></div>${i%2===0?`<span class="xlab">${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</span>`:''}</div>`).join('')}</div>`;}
function aquaDesktop(content){
const title={pulse:"Pulse",archive:"Archive",daily:"The Daily",system:"Design System",component:"Component"}[app];
return `<div class="desktop">
<svg class="wallpaper" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#76a9e8"/><stop offset=".52" stop-color="#4478bb"/><stop offset="1" stop-color="#1d4686"/></linearGradient><linearGradient id="ribbon" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e1f3ff" stop-opacity=".73"/><stop offset=".5" stop-color="#93c4f4" stop-opacity=".1"/><stop offset="1" stop-color="#d2edff" stop-opacity=".38"/></linearGradient><linearGradient id="ribbon2" x1="0" y1="0" x2="1" y2=".7"><stop stop-color="#244d91" stop-opacity=".8"/><stop offset="1" stop-color="#7ab1ec" stop-opacity=".18"/></linearGradient></defs><rect width="1440" height="900" fill="url(#sky)"/><path d="M-100 55C360 86 372 573 890 552C1182 540 1370 322 1530 36L1530 253C1300 622 1060 782 752 717C321 626 277 176-100 55Z" fill="url(#ribbon)"/><path d="M-80 427C287 177 463 237 692 486C891 701 1134 846 1530 567V900H-80Z" fill="url(#ribbon2)"/><path d="M-100 468C322 246 443 361 679 592C934 840 1125 842 1510 669" fill="none" stroke="#beddf9" stroke-opacity=".2" stroke-width="2"/><path d="M-90 128C406 44 645 239 800 346C1024 502 1234 346 1530 73" fill="none" stroke="#e1f0ff" stroke-opacity=".15" stroke-width="83"/></svg>
<section class="window${aquaWindow.zoom?' zoomed':''}" id="window" ${aquaWindow.hidden?'hidden':''} aria-label="${title} application window">
<header class="titlebar"><div class="lights"><button class="light close" id="close" data-aqua-window="close" title="Close window" aria-label="Close window"><span aria-hidden="true">×</span></button><button class="light min" id="minimize" data-aqua-window="minimize" title="Minimize window" aria-label="Minimize window"><span aria-hidden="true">−</span></button><button class="light zoom" id="zoom" data-aqua-window="zoom" title="Zoom window" aria-label="Zoom window" aria-pressed="${aquaWindow.zoom}"><span aria-hidden="true">+</span></button></div>${app==='pulse'?'<h1>Pulse</h1>':'<strong class="window-title">'+title+'</strong>'}<div></div></header>
${content}
</section>
<div class="reopen" id="reopen" ${aquaWindow.hidden?'':'hidden'}><span id="reopen-label">${aquaWindow.hidden==='minimize'?title+' is minimized.':title+' is closed.'}</span><button class="button primary" id="restore" data-aqua-window="restore">Open ${title}</button></div>
</div>`;}

function aquaPulse(){return `<div class="toolbar"><svg class="app-icon" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="iconbg" x2="0" y2="1"><stop stop-color="#f9fdff"/><stop offset=".48" stop-color="#a2cff5"/><stop offset=".5" stop-color="#3889d7"/><stop offset="1" stop-color="#1552a8"/></linearGradient><linearGradient id="iconrim" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#8296aa"/></linearGradient></defs><rect x="3" y="4" width="58" height="56" rx="13" fill="url(#iconrim)" stroke="#7990a9"/><rect x="6" y="7" width="52" height="50" rx="10" fill="url(#iconbg)" stroke="#4678af"/><path d="M9 34H20L25 22L33 44L40 29L45 34H55" stroke="#0d4f9d" stroke-width="5" fill="none" stroke-linejoin="round" opacity=".55"/><path d="M9 32H20L25 20L33 42L40 27L45 32H55" stroke="white" stroke-width="3" fill="none" stroke-linejoin="round"/><path d="M10 19Q10 10 20 10H45Q54 10 54 19" stroke="#fff" stroke-opacity=".8" fill="none" stroke-width="2"/></svg><div><strong>Household Overview</strong><p>Weather, electricity and services · Fictional data</p></div><div class="date"><b>Northbank</b>Tuesday, 8 December 2026</div></div>
<div class="content">
<div class="dashboard">
<section class="group weather-panel" aria-labelledby="weather-heading"><h2 id="weather-heading">Weather</h2><div class="weather-hero"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="cloud" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".45" stop-color="#e0e9f6"/><stop offset="1" stop-color="#8199b7"/></linearGradient><linearGradient id="drop" x2=".3" y2="1"><stop stop-color="#e4f8ff"/><stop offset=".4" stop-color="#8bcaff"/><stop offset="1" stop-color="#2970bf"/></linearGradient></defs><path d="M20 61C2 61 3 35 21 32C24 13 47 8 59 23C78 18 89 32 87 43C101 55 88 64 76 63Z" fill="url(#cloud)" stroke="#8598b0" stroke-width="1.1"/><path d="M13 40Q23 34 29 38Q30 19 46 20Q57 20 62 32Q74 25 81 39" stroke="white" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><g fill="url(#drop)" stroke="#3d7ab7" stroke-width=".6"><path d="M30 65Q13 82 22 87Q32 92 35 80Z"/><path d="M54 68Q37 85 46 90Q56 95 59 83Z"/><path d="M77 65Q60 82 69 87Q79 92 82 80Z"/></g></svg><div class="reading" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div></div><p class="condition">Light rain</p><div class="humidity"><span>Humidity</span><strong>82%</strong></div><div class="progress" role="meter" aria-label="Humidity" aria-valuenow="82" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="units" role="group" aria-label="Temperature unit"><span>Units:</span><label class="radio"><input type="radio" name="unit" id="celsius" data-aqua-unit="c" ${state.units==='c'?'checked':''}>°C</label><label class="radio"><input type="radio" name="unit" id="fahrenheit" data-aqua-unit="f" ${state.units==='f'?'checked':''}>°F</label></div></section>
<section class="group energy" aria-labelledby="energy-heading"><h2 id="energy-heading">Electricity consumption</h2><div class="tabs" role="group" aria-label="Consumption period"><button class="tab" id="today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button class="tab" id="week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div><div class="energy-pane"><div class="summary"><div><div class="eyebrow" id="period-label">${state.range==='today'?'Daily total':'Week sample total'}</div><div class="total" id="total" aria-live="polite">${energyTotal()}<small>kWh</small></div></div><div class="peak"><div class="eyebrow">Peak interval</div><strong id="peak">${Math.max(...energyValues()).toFixed(2)} kWh</strong></div></div><div class="chart-frame"><div class="chart-grid" role="img" id="chart" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy consumption: ${energyTotal()} kWh. Exact values in the readings table.">${aquaChart()}</div><div class="chart-caption"><span id="interval">${state.range==='today'?'Two-hour intervals · kWh':'12 illustrative intervals · kWh'}</span><span class="chart-key">Peak</span></div></div><details class="readings" id="readings"><summary>Show exact readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="reading-body">${energyValues().map((v,i)=>`<tr><th scope="row">Interval ${i+1}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></div></section>
</div>
<section class="group services" aria-labelledby="services-heading"><h2 id="services-heading">Household services</h2><table class="status-table"><thead><tr><th scope="col">Service</th><th scope="col">Status</th></tr></thead><tbody><tr><td><span class="status-name"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="globe" cx=".3" cy=".25" r=".8"><stop stop-color="#e1f7ff"/><stop offset=".4" stop-color="#6cbaef"/><stop offset="1" stop-color="#1954a3"/></radialGradient></defs><circle cx="12" cy="12" r="10" fill="url(#globe)" stroke="#376c9c"/><path d="M3 12H21M5 6Q12 10 19 6M5 18Q12 14 19 18M12 2C5 5 5 19 12 22M12 2C19 5 19 19 12 22" fill="none" stroke="#fff" stroke-width=".9" opacity=".88"/></svg>Network</span></td><td><span class="status-value"><i class="lamp" aria-hidden="true"></i>Operational</span></td></tr><tr><td><span class="status-name"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="radiator" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#aab3be"/></linearGradient></defs><rect x="2" y="7" width="20" height="13" rx="2" fill="url(#radiator)" stroke="#7c8794"/><path d="M6 9V18M10 9V18M14 9V18M18 9V18" stroke="#8a98a4" stroke-width="1.5"/><path d="M7 5Q4 2 7 0M12 5Q9 2 12 0M17 5Q14 2 17 0" stroke="#d56836" fill="none" stroke-linecap="round"/></svg>Heating</span></td><td><span class="status-value"><i class="lamp" aria-hidden="true"></i>Operational</span></td></tr><tr><td><span class="status-name"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="train" x2="0" y2="1"><stop stop-color="#fbfdff"/><stop offset=".5" stop-color="#c6d6e5"/><stop offset="1" stop-color="#778ba4"/></linearGradient></defs><rect x="5" y="2" width="14" height="17" rx="4" fill="url(#train)" stroke="#647d98"/><rect x="7" y="5" width="10" height="6" rx="1" fill="#4376a7"/><path d="M7 8H17" stroke="#a9d7f6"/><circle cx="8" cy="15" r="1.5" fill="#fff"/><circle cx="16" cy="15" r="1.5" fill="#fff"/><path d="M9 19L5 23M15 19L19 23M7 21H17" stroke="#69727c" stroke-width="1.5"/></svg>Rail service</span></td><td><span class="status-value"><i class="lamp amber" aria-hidden="true"></i>15 min delay</span></td></tr></tbody></table></section>
<div class="notice" id="notice" ${state.alerts?'':'hidden'}><svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="warning" x2="0" y2="1"><stop stop-color="#fffcc9"/><stop offset=".45" stop-color="#ffe481"/><stop offset="1" stop-color="#e7a42c"/></linearGradient></defs><path d="M14 3Q16 0 18 3L30 26Q32 30 28 30H4Q0 30 2 26Z" fill="url(#warning)" stroke="#b48929"/><path d="M5 25L16 5L27 25" fill="none" stroke="#fff8cf" stroke-width="1.5"/><path d="M16 10V19" stroke="#6e511b" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="24" r="1.7" fill="#6e511b"/></svg><div><strong>Travel notice</strong><p>Your train is running 15 minutes late.</p></div></div>
</div>
<footer class="footer"><label class="check"><input type="checkbox" id="notice-toggle" data-aqua-notice ${state.alerts?'checked':''} aria-controls="notice">Show travel notice</label><div class="right"><button class="button" id="reset" data-action="reset">Reset</button><button class="button primary" id="done" data-aqua-window="done">Done</button></div></footer>
`;}

registerStyle("aqua",{pulse:aquaPulse,wrap:aquaDesktop});
styles.aqua.onReset=()=>{aquaWindow={hidden:'',zoom:false};};
function onWindowControl(action){if(action==='zoom')aquaWindow.zoom=!aquaWindow.zoom;else aquaWindow.hidden=action==='restore'?'':action;render();root.querySelector(aquaWindow.hidden?'#restore':'#zoom')?.focus();}
function onAquaChange(el){if(el.dataset.aquaUnit){const id=el.id;run('units',el.dataset.aquaUnit);root.querySelector('#'+id)?.focus();}else if(el.hasAttribute('data-aqua-notice')){run('alerts');root.querySelector('#notice-toggle')?.focus();}}
styles.aqua.setup=()=>{root.addEventListener('click',e=>{const control=e.target.closest('[data-aqua-window]');if(control)onWindowControl(control.dataset.aquaWindow);});root.addEventListener('change',e=>{if(e.target.dataset.aquaUnit||e.target.hasAttribute('data-aqua-notice'))onAquaChange(e.target);});};
})();

;/* src/styles/space-age/renderer.js */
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

;/* src/styles/corporate-dystopian/renderer.js */
/* Private scope for the corporate-dystopian renderer: only the styles registry is exported. */
(() => {
const corporateValues=()=>(state.range==='today'?energy:energy.map((v,i)=>v*(1.4+(i%3)*.2))).map(v=>Math.round(v*1000));
const corporateExact=v=>(v/1000).toFixed(3).replace(/(\.\d{2})0$/,'$1');
const corporateTotal=()=>(corporateValues().reduce((a,b)=>a+b,0)/1000).toFixed(2);
const corporateInterval=i=>state.range==='today'?String(i*2).padStart(2,'0')+':00–'+String((i+1)*2).padStart(2,'0')+':00':'Interval '+(i+1);
function corporateChart(){const raw=corporateValues(),peak=Math.max(...raw),max=state.range==='today'?600:1000,left=35,right=451,top=10,bottom=89,step=(right-left)/raw.length;return `<svg id="chart" class="chart" viewBox="0 0 460 115" role="img" aria-label="${state.range==='today'?'Daily':'Illustrative weekly'} energy sample: ${corporateTotal()} kWh. Exact readings follow.">${[0,1,2,3,4].map(i=>{const y=bottom-i*(bottom-top)/4;return `<line x1="${left}" x2="${right}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-width=".7"/><text x="${left-6}" y="${y+3}" text-anchor="end">${(max*i/4000).toFixed(2)}</text>`}).join('')}${raw.map((v,i)=>{const h=v/max*(bottom-top);return `<rect class="${v===peak?'peak':'sample'}" x="${left+i*step+step*.17}" y="${bottom-h}" width="${step*.66}" height="${h}" fill="${v===peak?'var(--accent)':'#8fc9d0'}"><title>${corporateInterval(i)}: ${corporateExact(v)} kWh</title></rect>${i%3===0?`<text x="${left+(i+.5)*step}" y="105" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0')+':00':i+1}</text>`:''}`}).join('')}<text x="${right}" y="105" text-anchor="end">${state.range==='today'?'24:00':'12'}</text><text x="${right}" y="8" text-anchor="end">kWh / interval</text></svg>`;}
function corporateMatrix(){const raw=corporateValues(),peak=Math.max(...raw);return raw.map((v,i)=>`<div class="cell${v===peak?' peak':''}" role="listitem"><span class="cell-time">${corporateInterval(i)}</span><span class="cell-val" aria-label="${corporateExact(v)} kilowatt-hours${v===peak?', highest consumption':''}">${corporateExact(v)}</span></div>`).join('');}
function corporatePulse(){return `<div class="readouts"><section class="weather" aria-labelledby="weather-heading"><h2 id="weather-heading" class="section-label"><span class="index">01</span> ENVIRONMENTAL RECORD</h2><div class="weather-body"><div class="temp metric" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><svg class="weather-icon" viewBox="0 0 80 65" aria-hidden="true"><path d="M12 38a10 10 0 0 1 4-19 17 17 0 0 1 31-5 12 12 0 1 1 13 24H12Z"/><path d="M22 44l-5 9m18-9-5 9m18-9-5 9m18-9-5 9"/><path d="M5 60h70" stroke-dasharray="2 4" opacity=".55"/></svg></div><div class="weather-detail"><span>Light rain</span><span>REL. HUMIDITY 82%</span></div><div class="humidity-track" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="controls"><span class="control-caption">Units</span><div class="seg" role="group" aria-label="Temperature units"><button type="button" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button type="button" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div></section>
<section class="energy" aria-labelledby="energy-heading"><div class="energy-head"><h2 id="energy-heading" class="section-label"><span class="index">02</span> ELECTRICAL REGISTER</h2><div class="seg" role="group" aria-label="Energy period"><button type="button" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button type="button" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><div class="energy-summary"><div id="total" class="total" aria-live="polite">${corporateTotal()}<small>kWh</small></div><span class="period" id="period">${state.range==='today'?'Daily total':'Week sample'}</span></div>${corporateChart()}</section></div>
<section aria-labelledby="readings-heading"><div class="record-header"><h2 class="section-label" id="readings-heading"><span class="index">03</span> INTERVAL RECORDS</h2><p id="record-meta">12 ${state.range==='today'?'two-hour readings':'illustrative intervals'} / kWh · peak marked</p></div><div id="matrix" class="matrix" role="list" aria-label="Exact energy readings">${corporateMatrix()}</div></section>
<section aria-labelledby="services-heading"><div class="record-header"><h2 class="section-label" id="services-heading"><span class="index">04</span> SERVICE REGISTER</h2><p>02 normal / 01 delayed</p></div><div class="service-grid"><div class="service"><span class="service-name">01 NETWORK</span><span class="service-code">N</span><span class="service-status">OPERATIONAL</span><span class="bar" aria-hidden="true"></span></div><div class="service"><span class="service-name">02 HEATING</span><span class="service-code">N</span><span class="service-status">OPERATIONAL</span><span class="bar" aria-hidden="true"></span></div><div class="service warn"><span class="service-name">03 TRANSIT</span><span class="service-code">D</span><span class="service-status">DELAY REPORTED</span><span class="bar" aria-hidden="true"></span></div></div><div class="bulletin" id="bulletin" aria-live="polite"><span class="notice-type">NOTICE 03–01</span><span id="notice-message" ${state.alerts?'':'hidden'}>Rail service is 15 minutes behind schedule.</span><span id="notice-hidden" ${state.alerts?'hidden':''}>Notice hidden. Transit status unchanged.</span></div></section>
`;}
function corporateFrame(content){const titles={pulse:'Northbank / Household register',archive:'Collection / Record registry',daily:'The Daily / Internal bulletin',system:'Operator reference / Control manual',component:'Operator reference / Component'},title=titles[app]||titles.component;const reset=app==='system'||app==='component'?`data-demo="reset"`:`data-action="reset"`;const controls=app==='pulse'?`<button class="key primary" id="notice-toggle" type="button" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="notice-message notice-hidden"><small aria-hidden="true">01 / NOTICE</small><span id="notice-label">${state.alerts?'Hide travel notice':'Show travel notice'}</span></button>`:app==='archive'?'<a class="key primary" href="#corporate-query"><small aria-hidden="true">01 / FIND</small>Find a record</a><a class="key" href="#corporate-record"><small aria-hidden="true">02 / INSPECT</small>Selected record</a>':app==='daily'?'<a class="key primary" href="#corporate-edition"><small aria-hidden="true">01 / EDITION</small>Read the bulletin</a>':'<a class="key primary" href="#corporate-index"><small aria-hidden="true">01 / INDEX</small>Control index</a>';return `<div class="workstation">
<header class="dept-head"><div class="corp"><svg class="seal" viewBox="0 0 64 34" fill="none" stroke="currentColor" aria-hidden="true"><ellipse cx="32" cy="17" rx="30" ry="15"/><ellipse cx="32" cy="17" rx="15" ry="15"/><path d="M2 17h60M8 8h48M8 26h48M32 2v30"/><rect x="13" y="10" width="38" height="14" fill="#315348" stroke="none"/><text x="32" y="20.5" fill="currentColor" stroke="none" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="10" letter-spacing="1">PULSE</text></svg><div><h1>Department of Domestic Records</h1><p>Pulse · Internal information service</p></div></div><div class="head-meta">Northbank division<br>Internal use only · 08 Dec 2026</div></header>
<div class="housing"><div class="housing-top"><span class="asset">PROPERTY OF THE DEPARTMENT</span><span class="vents" aria-hidden="true"></span><span class="model">TERMINAL 04 / DDR</span></div>
<div class="bezel"><section class="screen" aria-label="Domestic records terminal">
<header class="screen-top"><span class="file">${title}</span><span class="state">SAMPLE LOADED</span></header><div class="screen-meta"><span>FIXED FICTIONAL DATA / LOCAL DEMO</span><span>08 DEC 2026</span></div>${content}<div class="screen-foot"><span>LOCAL DATA / DEMONSTRATION</span><span>END OF RECORD</span></div></section><div class="bezel-bottom"><span><i class="led" aria-hidden="true"></i>DISPLAY READY</span><span>DDR / DISPLAY UNIT 04</span></div></div>
<div class="control-deck"><div><div class="deck-label">Operator functions</div><div class="keys">${controls}<button class="key" type="button" ${reset}><small aria-hidden="true">${app==='archive'?'03':'02'} / RESET</small>${app==='system'?'Reset components':app==='component'?'Reset component':'Reset'}</button></div></div><div class="deck-info">LOCAL DEMONSTRATION<br>NO TRANSMISSION</div></div><footer class="case-foot"><span>PULSE INFORMATION SYSTEMS <span class="light">/ DOMESTIC RECORDS</span></span><span class="machine-id">SER. 04–0812</span></footer></div>
<footer class="colophon"><details><summary>About this interpretation</summary><p>Adapted from the user-supplied workstation study. The fictional department, seal, housing and display graphics are original. All readings, stories and records are fictional; there is no login, monitoring or remote service.</p><p><a href="../styles/corporate-dystopian.html" target="_top">Design reference ↗</a></p></details><p class="disclaimer">Fictional data · functional controls<br><a href="../showroom.html" target="_top">Exit specimen ↗</a></p></footer></div>`;}
function corporateArchive(rows,detail,f,count){return `<div class="corporate-registry"><section class="registry-query" id="corporate-query" aria-labelledby="registry-query-title"><h2 id="registry-query-title" class="section-label"><span class="index">01</span>RECORD QUERY</h2>${f}</section><section class="registry-list" aria-labelledby="registry-list-title"><h2 id="registry-list-title" class="section-label"><span class="index">02</span>COLLECTION INDEX</h2>${count}${rows}</section><section class="registry-inspector" id="corporate-record" aria-labelledby="registry-inspector-title"><h2 id="registry-inspector-title" class="section-label"><span class="index">03</span>RECORD DETAIL</h2>${detail}</section></div>`;}
function corporateDaily(items,detail,f){const list=items.map((d,i)=>`<article id="corporate-story-${d[0]}"><p class="kicker">BULLETIN ${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('');return `<section class="corporate-edition-query" aria-labelledby="corporate-edition-query-title"><h2 id="corporate-edition-query-title" class="section-label"><span class="index">01</span>EDITION QUERY</h2>${f}<p class="edition-count" role="status">${items.length} stories / ${state.saved.length} saved · fictional edition</p></section><section class="corporate-bulletins" id="corporate-edition" aria-label="Bulletin reader">${detail||`<div class="article-list">${list||'<p role="status">No matching stories.</p>'}</div>`}</section>`;}
function corporateComponent(c,label,i){const content=c==='progress'?`<label for="corporate-completion">Completion</label><input id="corporate-completion" class="demo-range" type="range" min="0" max="100" value="45"><progress class="demo-progress" aria-label="Completion" value="45" max="100"></progress><p class="demo-status" role="status">45%</p>`:(componentHTML[c]||componentHTML.button)().replace('<dialog class="demo-dialog">','<dialog class="demo-dialog" aria-labelledby="corporate-dialog-title">').replace('<h2>Confirm selection</h2>','<h2 id="corporate-dialog-title">Confirm selection</h2>');return `<section class="component-demo corporate-component" data-component="${c}" id="component-${c}" aria-labelledby="corporate-component-${c}"><h2 class="section-label" id="corporate-component-${c}"><span class="index">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${content}</div></section>`;}
function corporateSystem(){return `<div class="corporate-manual"><nav id="corporate-index" class="corporate-index" aria-label="Control index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav><div class="specimen system-specimen corporate-controls">${componentOrder.map(([c,label],i)=>corporateComponent(c,label,i)).join('')}</div></div>`;}

/* Amiga Workbench 1.3 desktop — chrome ported from the user-supplied example
   (screen bar, gadgets, striped titlebars, desk icons, resize feet); state
   stays JS-driven via data-action so fixtures and laboratory sync are shared. */

registerStyle("corporate-dystopian",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category)),[c,label]=componentOrder[i];return `<div id="corporate-index" class="specimen corporate-single">${corporateComponent(c,label,i)}</div>`;}},pulse:()=>{return corporatePulse();},system:()=>{return corporateSystem();}});

styles["corporate-dystopian"].wrap=content=>corporateFrame(content);
styles["corporate-dystopian"].footer=()=>'';
styles["corporate-dystopian"].bar=()=>'';
styles["corporate-dystopian"].daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+corporateDaily(ctx.items,ctx.detail,ctx.f)+footer();};
styles["corporate-dystopian"].archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+corporateArchive(ctx.rows,ctx.detail,ctx.f,ctx.count)+footer();};
})();

;/* src/styles/solarpunk/renderer.js */
/* Private scope for the solarpunk renderer: only the styles registry is exported. */
(() => {
function solarPulse(){return `<div class="page"><header class="mast"><div class="identity"><svg class="symbol" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#44796c" stroke-width="1.3"/><path d="M32 52V29M32 43Q8 44 10 20Q32 21 32 43M32 35Q32 12 54 12Q55 34 32 35" fill="#7e965b" stroke="#214d3d" stroke-width="1.4"/><circle cx="29" cy="15" r="8" fill="#e4b85e" stroke="#214d3d" stroke-width="1.2"/></svg><div><h1 class="brand">Pulse</h1><div class="eyebrow">Northbank almanac</div></div></div><div class="mast-center">Weather · energy · neighbourhood</div><div class="meta"><strong>8 December 2026</strong>Tuesday / fictional readings</div></header>
<section class="hero"><div class="weather"><div class="eyebrow">01 / Atmosphere</div><h2>Rain over Northbank</h2><div class="weather-reading"><div class="temperature" id="temp" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><svg class="rain-icon" viewBox="0 0 80 75" aria-hidden="true"><path d="M9 35Q8 24 20 23Q23 7 39 12Q52 8 58 24Q74 22 74 35Q74 46 61 46H22Q9 46 9 35Z" fill="#c9d7bb" stroke="#44796c" stroke-width="2"/><path d="M22 53l-6 12M40 53l-6 12M58 53l-6 12" stroke="#44796c" stroke-width="3" stroke-linecap="round"/><path d="M16 31Q25 23 37 29" fill="none" stroke="#f5efd9" stroke-width="2"/></svg></div><p>Light rain</p><div class="unit" role="group" aria-label="Temperature unit"><button id="solar-celsius" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="solar-fahrenheit" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div><div class="humidity"><svg viewBox="0 0 36 42" aria-hidden="true"><path d="M18 2Q3 23 3 28a15 15 0 0 0 30 0Q33 23 18 2Z" fill="#d5e0cd" stroke="#44796c" stroke-width="1.4"/><path d="M7 28Q7 39 18 37" fill="none" stroke="#44796c" stroke-width="2" stroke-linecap="round"/></svg><div class="hum-label"><div>Relative humidity <strong>82%</strong></div><div class="humtrack" role="meter" aria-label="Relative humidity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="82"><span></span></div></div></div></div><figure><img class="district-art" src="../assets/solarpunk/district.svg" width="760" height="390" alt="Imagined Northbank district with planted roofs, a greenhouse, solar panels, wind turbines and a tram; illustrative, not live infrastructure data"><figcaption><span>Northbank / imagined ecological district</span><span>Illustration, not live infrastructure data</span></figcaption></figure></section>
<section class="lower"><section class="energy" aria-labelledby="energy-title"><div class="section-title"><h2 id="energy-title">Household electricity</h2><span class="eyebrow">02 / Resources</span></div><div class="energy-head"><div><div id="total" class="total" aria-live="polite">${energyTotal()} <small>kWh</small></div><p id="periodText" class="energy-meta">${state.range==='today'?'Total for 8 December · 12 two-hour readings':'Week sample · 12 illustrative intervals'}</p></div><div class="period" role="group" aria-label="Consumption period"><button id="solar-today" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="solar-week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><svg id="chart" class="chart" role="img" aria-label="Daily electricity consumption bar chart"></svg><p class="chart-caption"><span id="peak"><strong>Peak ${Math.max(...energyValues()).toFixed(2)} kWh</strong> · ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</span><span>Consumption only · no generation data</span></p><details id="exact"><summary>Read the meter values</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section><section class="services" aria-labelledby="services-title"><div class="section-title"><h2 id="services-title">Shared services</h2><span class="eyebrow">03 / Connections</span></div>
<div class="service"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#dce4c9" stroke="#738e65"/><g fill="#44796c" stroke="#214d3d" stroke-width="1.2"><path d="M12 13L32 14L21 33Z" fill="none"/><circle cx="12" cy="13" r="4"/><circle cx="32" cy="14" r="4"/><circle cx="21" cy="33" r="4"/></g></svg><div><strong>Network</strong><span>Connection available</span></div><span class="state">● Operational</span></div>
<div class="service"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#e6dfbb" stroke="#9e9d6d"/><path d="M12 20L22 11L32 20V33H12Z" fill="#e4b85e" stroke="#214d3d" stroke-width="1.4"/><path d="M20 33V25Q22 21 24 25V33M7 13Q9 9 7 5M36 13Q38 9 36 5" fill="none" stroke="#a64e32" stroke-width="1.5"/></svg><div><strong>Heating</strong><span>Service available</span></div><span class="state">● Operational</span></div>
<div class="service alert"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="#efddbc" stroke="#b68c60"/><rect x="11" y="10" width="22" height="23" rx="5" fill="#a64e32" stroke="#214d3d"/><rect x="14" y="14" width="16" height="10" rx="2" fill="#f5efd9"/><path d="M14 37l4-4M30 37l-4-4" stroke="#214d3d" stroke-width="2"/><circle cx="16" cy="28" r="1.7" fill="#e4b85e"/><circle cx="28" cy="28" r="1.7" fill="#e4b85e"/></svg><div><strong>Rail service</strong><span>15-minute delay reported</span></div><span class="state">▲ Delayed</span></div><div id="notice" ${state.alerts?'':'hidden'} class="notice"><h3>Allow 15 minutes extra</h3><p>Rail service is running 15 minutes late in this simulation.</p></div><button id="noticeBtn" data-action="alerts" class="text-button" aria-expanded="${state.alerts}" aria-controls="notice">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section></section><footer class="footer"><span><span class="flower">✳</span>Pulse / Solarpunk design study · fixed fictional dataset</span><button class="reset" id="reset" data-action="reset">Reset readings</button><span>Northbank · 08.12.2026</span></footer></div>`;}

function solarDrawChart(){if(style!=='solarpunk'||app!=='pulse')return;const svg=root.querySelector('#chart');if(!svg)return;const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),W=Math.max(270,Math.round(svg.getBoundingClientRect().width)),H=174,L=35,R=9,T=19,base=146,step=(W-L-R)/12,bw=step*.66;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('aria-label',`${state.range==='today'?'Daily':'Illustrative week sample'} consumption: ${values.map((v,i)=>intervalLabel(i)+': '+v.toFixed(3)+' kWh').join('; ')}`);svg.innerHTML='<defs><pattern id="solar-bargrain" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#f5efd9" stroke-width=".5" opacity=".35"/></pattern></defs>'+[0,1,2,3].map(i=>{const v=max*i/3,y=base-(base-T)*v/max;return `<path d="M${L} ${y}H${W-R}" stroke="#b0b99b" stroke-width=".8"/><text x="${L-7}" y="${y+4}" font-size="11" text-anchor="end" fill="#49634a">${v.toFixed(1)}</text>`}).join('')+`<text x="${W-R}" y="11" text-anchor="end" font-size="10" fill="#49634a">kWh / ${state.range==='today'?'2 hours':'interval'}</text>`+values.map((v,i)=>{const h=(base-T)*v/max,x=L+step*i+(step-bw)/2,y=base-h,rx=Math.min(4,bw/3);return `<rect class="${v===peak?'solar-peak':'solar-bar'}" x="${x}" y="${y}" width="${bw}" height="${h}" rx="${rx}"><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title></rect><rect class="solar-grain" x="${x}" y="${y}" width="${bw}" height="${h}" rx="${rx}" fill="url(#solar-bargrain)"/>${i%3===0?`<text x="${x+bw/2}" y="${base+17}" font-size="10" text-anchor="middle" fill="#49634a">${state.range==='today'?String(i*2).padStart(2,'0')+':00':i+1}</text>`:''}`}).join('');}
const solarSymbol=()=>`<svg class="symbol" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="none" stroke="#44796c" stroke-width="1.3"/><path d="M32 52V29M32 43Q8 44 10 20Q32 21 32 43M32 35Q32 12 54 12Q55 34 32 35" fill="#7e965b" stroke="#214d3d" stroke-width="1.4"/><circle cx="29" cy="15" r="8" fill="#e4b85e" stroke="#214d3d" stroke-width="1.2"/></svg>`;

const solarFigure=()=>`<figure class="solar-figure"><img class="district-art" src="../assets/solarpunk/district.svg" width="760" height="390" alt="Imagined Northbank ecological district, an original architectural illustration"><figcaption>Northbank / imagined district · illustration, not live infrastructure data</figcaption></figure>`;
const solarFrame=(title,desc,content,components=false)=>`<div class="page solar-companion${components?' specimen solar-reference':''}"><header class="mast"><div class="identity">${solarSymbol()}<div><h1 class="brand">${title}</h1><div class="eyebrow">Northbank almanac</div></div></div><div class="mast-center">${desc}</div><div class="meta"><strong>8 December 2026</strong>Fictional data / local demonstration</div></header>${content}<footer class="footer"><span><span class="flower">✳</span>${title} / Solarpunk study · Fictional dataset</span><button class="reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset'}</button><span>Northbank · 08.12.2026</span></footer></div>`;
const solarSection=(title,desc)=>`<div class="section-title"><h2>${title}</h2><span class="eyebrow">${desc}</span></div>`;
function solarArchive(rows,detail,f,count){return solarFrame('Archive','A neighbourhood reading room',`<section class="solar-query">${solarSection('Find a record','01 / Collection')}${f}</section><div class="solar-library"><section class="solar-register">${solarSection('The collection','02 / Register')}${count}${rows}</section><aside class="solar-inspector">${solarSection('Selected record','03 / Reading room')}${detail}</aside></div>`);}
function solarDaily(items,detail,f){const story=(d,i)=>`<article class="solar-story"><p class="solar-byline">${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return solarFrame('The Daily','Stories from Northbank',`<div class="solar-edition-intro"><section class="solar-query">${solarSection('Choose an edition','01 / Bulletin')}${f}<p class="solar-count" role="status">${items.length} stories / ${state.saved.length} saved</p></section>${solarFigure()}</div><section class="solar-edition">${detail?`<div class="solar-reading">${detail}</div>`:items.length?`<div class="solar-lead">${story(items[0],0)}</div><div class="solar-digest">${items.slice(1).map((d,i)=>story(d,i+1)).join('')}</div>`:'<p role="status">No matching stories.</p>'}</section>`);}
function solarComponent(c,label,i){return `<section class="component-demo solar-module" data-component="${c}" id="component-${c}">${solarSection(label,String(i+1).padStart(2,'0')+' / Study')}<div class="component-body">${componentHTML[c]()}</div></section>`;}
function solarSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return solarFrame(only===null?'Design system':entries[0][1],'A field guide to working controls',`${only===null?`<nav class="solar-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="solar-modules">${entries.map(([c,label],i)=>solarComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("solarpunk",{component:()=>{return solarSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return solarPulse();},system:()=>{return solarSystem();}});

styles.solarpunk.draw=focus=>{if(app==='pulse'){solarDrawChart();if(focus?.id){const next=document.getElementById(focus.id);if(next&&root.contains(next))next.focus();}}};
styles.solarpunk.onResize=()=>{if(app==='pulse')solarDrawChart();};
styles.solarpunk.archive=ctx=>solarArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.solarpunk.daily=ctx=>solarDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/lcars/renderer.js */
/* Private scope for the lcars renderer: only the styles registry is exported. */
(() => {
let lcarsActive=location.hash||'#main';
function lcarsSelectRail(){root.querySelectorAll('button[aria-pressed]').forEach(b=>b.setAttribute('aria-label',b.textContent.trim()));const links=[...root.querySelectorAll('.rail a')];if(!links.some(a=>a.hash===lcarsActive))lcarsActive=links[0]?.hash||'#main';links.forEach(a=>{if(a.hash===lcarsActive)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});}
function lcarsChart(){const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),left=32,right=511,top=24,bottom=164,step=(right-left)/12,w=step*.68;return `<svg id="chart" class="chart" viewBox="0 0 520 200" role="img" aria-label="${state.range==='today'?'Daily':'Illustrative week sample'} energy: ${energyTotal()} kWh; peak ${peak.toFixed(2)} kWh. Exact values below.">${[0,1,2,3].map(i=>{const y=bottom-i*(bottom-top)/3;return `<line class="gridline" x1="${left}" x2="${right}" y1="${y}" y2="${y}"/><text x="25" y="${y+4}" text-anchor="end">${(max*i/3).toFixed(1)}</text>`}).join('')}${values.map((v,i)=>{const x=left+step*(i+.5),h=v/max*(bottom-top),y=bottom-h;return `<rect class="${v===peak?'lc-peak':'lc-bar'}" x="${x-w/2}" y="${y}" width="${w}" height="${h}"><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title></rect>${i%3===0?`<text class="tick" x="${x}" y="183" text-anchor="middle">${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</text>`:''}${v===peak?`<text class="peak-label" x="${x}" y="${y-7}" text-anchor="middle">${v.toFixed(2)}</text>`:''}`}).join('')}<line class="baseline" x1="${left}" x2="${right}" y1="${bottom}" y2="${bottom}"/></svg>`;}
function lcarsPulse(){return `<div class="console">
<header class="upper"><div class="top-elbow" aria-hidden="true">LCARS / 01</div><div class="head-main"><div class="mast"><h1>Pulse<span>Domestic operations</span></h1><div class="date">NORTHBANK<br>08 DEC 2026 / SIMULATION</div></div><div class="top-band" aria-hidden="true"><span></span><span></span><span></span><span>08–12 / 26</span></div></div></header>
<div class="layout"><nav class="rail" aria-label="Operations sections"><a class="key" href="#main" aria-current="true"><small>00</small>Overview</a><a class="key" href="#weather"><small>01</small>Atmosphere</a><a class="key" href="#energy"><small>02</small>Energy</a><a class="key" href="#services"><small>03</small>Systems</a><div class="rail-info"><span>Record date</span><strong>08.12</strong><span>2026 / fictional</span></div><a class="key advisory" href="#transit"><small>03.3</small>Advisory</a><button class="key reset" id="reset" data-action="reset"><small>04</small>Reset</button><div class="rail-fill"><div>REGISTER<strong id="count">12</strong>READINGS</div></div></nav>
<div class="content" id="main" tabindex="-1"><div class="section-bar"><span class="cap"></span><span class="line"></span><h2>Environmental &amp; energy analysis</h2><span class="end"></span></div>
<div class="main-grid"><section class="module weather" id="weather" aria-labelledby="weather-title"><div class="module-head"><h3 id="weather-title">Atmosphere</h3><span class="code">01 / NORTHBANK</span></div><div class="label">External temperature</div><div class="weather-reading"><div class="temp" aria-live="polite"><span id="temperature">${state.units==='c'?'12':'54'}</span><span class="unit" id="unit">°${state.units==='c'?'C':'F'}</span></div><svg class="wx" viewBox="0 0 100 94" role="img" aria-label="Light rain"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M14 49a12 12 0 0 1 4-23 23 23 0 0 1 43-7 16 16 0 1 1 13 30Z"/><path d="M16 62l-8 12m26-12-8 12m26-12-8 12m26-12-8 12m26-12-8 12" stroke="#a4a9ed"/><path d="M5 88H95" stroke="#625477" stroke-width="1"/><path d="M5 84v8m15-8v8m15-8v8m15-8v8m15-8v8m15-8v8m15-8v8" stroke="#625477" stroke-width="1"/></g></svg></div><p class="condition">Light rain</p><div class="meter-label"><span>Relative humidity</span><strong>82%</strong></div><div class="meter" role="img" aria-label="Relative humidity 82 percent" id="humidity">${Array.from({length:20},(_,i)=>`<i class="${i<16?'on':i===16?'partial':''}"></i>`).join('')}</div><div class="scale"><span>0%</span><span>50</span><span>100%</span></div><div class="controls" role="group" aria-label="Temperature units"><button class="key" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">Celsius</button><button class="key" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">Fahrenheit</button></div><p class="control-label">01 / temperature scale selection</p></section>
<section class="module energy" id="energy" aria-labelledby="energy-title"><div class="module-head"><h3 id="energy-title">Electrical consumption</h3><span class="code">02 / REGISTER</span></div><div class="label" id="total-label">${state.range==='today'?'Daily total':'Week sample total'}</div><div class="energy-top"><div class="total" aria-live="polite"><span id="total">${energyTotal()}</span><small>kWh</small></div><div class="controls" role="group" aria-label="Consumption period"><button class="key" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button class="key" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><div class="chart-caption"><span id="chart-period">${state.range==='today'?'00:00–24:00 / 2-hour intervals':'12 illustrative intervals / week sample'}</span><span id="chart-unit">kWh / interval</span></div>${lcarsChart()}<div class="peakline"><span>▲ Peak consumption</span><strong id="peak">${Math.max(...energyValues()).toFixed(2)} kWh / ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}</strong></div><details id="readings"><summary>Numerical register / exact readings</summary><table><thead><tr><th>Period</th><th>kWh</th></tr></thead><tbody id="values">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section></div>
<div class="lower-band" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
<div class="lower"><section class="module" id="services" aria-labelledby="services-title"><div class="module-head"><h3 id="services-title">System status</h3><span class="code">03 / SERVICES</span></div><div class="service-row"><span class="num">03.1</span><span class="svc">Network</span><span class="state"><b aria-hidden="true">■</b>Operational</span></div><div class="service-row"><span class="num">03.2</span><span class="svc">Heating</span><span class="state"><b aria-hidden="true">■</b>Operational</span></div><div class="service-row"><span class="num">03.3</span><span class="svc">Rail transit</span><span class="state delay"><b aria-hidden="true">▲</b>Delay reported</span></div></section>
<section class="module" id="transit" aria-labelledby="transit-title"><div class="module-head"><h3 id="transit-title">Transit advisory</h3><span class="code">03.3 / NOTICE</span></div><div class="alert-head">Rail service disruption</div><div class="notice-body" id="notice" ${state.alerts?'':'hidden'}><strong class="delay-number">+15<small> MIN</small></strong><p>Rail service running 15 minutes late.</p></div><div class="hidden-message">Advisory hidden. Rail status unchanged.</div><button class="key notice-key" id="notice-toggle" data-action="alerts" aria-controls="notice" aria-expanded="${state.alerts}"><small>03.3</small><span>${state.alerts?'Hide travel notice':'Show travel notice'}</span></button></section></div></div></div>
<div class="bottom" aria-hidden="true"><div class="bottom-elbow"></div><div class="bottom-band"><span></span><span></span><span></span></div></div><footer class="footer"><span>Pulse / fictional household dataset</span><span>LCARS-inspired / independent study</span></footer></div>`;}

const lcarsSection=(title,id)=>`<div class="module-head"><h2 id="${id}">${title}</h2><span class="code">${({'lc-query-title':'01 / QUERY','lc-register-title':'02 / REGISTER','lc-record-title':'03 / RECORD','lc-selection-title':'01 / SELECTION','lc-reading-title':'03 / READING LIST','lc-bulletin-title':'02 / BULLETIN'})[id]||'CONTROL REGISTER'}</span></div>`;
const lcarsFrame=(title,desc,links,content,components=false)=>`<div class="console lc-companion${components?' specimen lc-reference':''}"><header class="upper"><div class="top-elbow" aria-hidden="true">LCARS / STUDY</div><div class="head-main"><div class="mast"><h1>${title}<span>${desc}</span></h1><div class="date">NORTHBANK<br>FICTIONAL / LOCAL DEMONSTRATION</div></div><div class="top-band" aria-hidden="true"><span></span><span></span><span></span><span>08–12 / 26</span></div></div></header><div class="layout"><nav class="rail" aria-label="${components?'Component index':'Application sections'}">${links.map(([id,label],i)=>`<a class="key" href="#${id}"><small>${String(i+1).padStart(2,'0')}</small>${label}</a>`).join('')}<div class="rail-info"><span>Fictional data</span><strong>Northbank</strong><span>Local demonstration</span></div><button class="key reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}><small>00</small>${components?'Reset components':'Reset'}</button><div class="rail-fill" aria-hidden="true">LCARS / STUDY</div></nav><div class="content" id="lc-overview" tabindex="-1"><div class="section-bar"><span class="cap"></span><span class="line"></span><h2>${desc}</h2><span class="end"></span></div>${content}</div></div><div class="bottom" aria-hidden="true"><div class="bottom-elbow"></div><div class="bottom-band"><span></span><span></span><span></span></div></div><footer class="footer"><span>${title} / Fictional dataset</span><span>LCARS-inspired / Independent study</span></footer></div>`;
function lcarsArchive(rows,detail,f,count){return lcarsFrame('Archive','Collection operations',[['lc-query','Query'],['lc-register','Collection'],['lc-record','Inspection']],`<section class="lc-query" id="lc-query">${lcarsSection('Find a record','lc-query-title')}${f}</section><div class="lc-library"><section id="lc-register">${lcarsSection('Record register','lc-register-title')}${count}${rows}</section><aside id="lc-record" class="lc-inspector">${lcarsSection('Selected record','lc-record-title')}${detail}</aside></div>`);}
function lcarsDaily(items,detail,f){const story=(d,i)=>`<article class="lc-story"><p class="lc-byline">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return lcarsFrame('The Daily','Bulletin operations',[['lc-selection','Selection'],['lc-bulletin','Bulletin'],['lc-reading-status','Reading list']],`<div class="lc-edition"><aside><section id="lc-selection" class="lc-query">${lcarsSection('Edition selection','lc-selection-title')}${f}</section><section id="lc-reading-status" class="lc-reading-status">${lcarsSection('Reading list','lc-reading-title')}<p role="status">${items.length} stories / ${state.saved.length} saved</p><p>Select a headline to read. Saved stories remain in this session.</p></section></aside><section id="lc-bulletin">${lcarsSection(detail?'Selected story':'Edition register','lc-bulletin-title')}${detail||items.map(story).join('')||'<p role="status">No matching stories.</p>'}</section></div>`);}
function lcarsComponent(c,label,i){return `<section class="component-demo lc-module" data-component="${c}" id="component-${c}"><div class="module-head"><h2>${label}</h2><span class="code">${String(i+1).padStart(2,'0')} / CONTROL</span></div><div class="component-body">${componentHTML[c]()}</div></section>`;}
function lcarsSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return lcarsFrame(only===null?'Design system':entries[0][1],'Working control register',entries.map(([c,label])=>['component-'+c,label]),`<div class="lc-modules">${entries.map(([c,label],i)=>lcarsComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("lcars",{component:()=>{return lcarsSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return lcarsPulse();},system:()=>{return lcarsSystem();}});

styles.lcars.onReset=()=>{lcarsActive='#main';};
styles.lcars.afterRender=()=>{lcarsSelectRail();};
function onRailClick(link){lcarsActive=link.hash;lcarsSelectRail();}
styles.lcars.setup=()=>{root.addEventListener('click',e=>{const link=e.target.closest('.rail a');if(link)onRailClick(link);});};
styles.lcars.onHash=()=>{lcarsActive=location.hash||'#main';lcarsSelectRail();};
styles.lcars.archive=ctx=>lcarsArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles.lcars.daily=ctx=>lcarsDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/atompunk/renderer.js */
/* Private scope for the atompunk renderer: only the styles registry is exported. */
(() => {
function atomicFrame(body){const titles={daily:['THE DAILY','PUBLIC INFORMATION RECEIVER','D-57'],archive:['ARCHIVE','COLLECTION REFERENCE CONSOLE','R-57'],system:['DESIGN SYSTEM','CONTROL & MATERIAL REFERENCE','S-57'],component:['COMPONENT','CONTROL REFERENCE','C-57']},[title,subtitle,model]=titles[app]||titles.component;return `<div class="console"><div class="shell"><header class="brand"><div class="brandmark"><svg class="atom"  viewBox="0 0 90 72" aria-hidden="true"><g transform="translate(45 36)" fill="none" stroke="#fff0c9" stroke-width="2.4"><ellipse rx="38" ry="13" transform="rotate(-25)"/><ellipse rx="38" ry="13" transform="rotate(35)"/><ellipse rx="31" ry="12" transform="rotate(95)"/><circle r="5" fill="#ffd898" stroke="none"/><circle cx="31" cy="-20" r="3.5" fill="#fff0c9" stroke="none"/></g></svg><div><h1 class="wordmark">${title}</h1><small>${subtitle}</small></div></div><div class="model">All-electric <strong>MODEL ${model}</strong><span class="serial">SERIES 01 · DOMESTIC INSTRUMENTS</span></div></header><div class="face"><div class="toprail"><span class="screw" aria-hidden="true"></span><span>Household information service</span><span class="date">EDITION 01 / DEMO</span><span class="screw" aria-hidden="true"></span></div>${body.replace(/<h1 class="kicker specimen-title">.*?<\/h1>/,'')}</div><div class="bottom-label"><span>INTERFACES / ATOMPUNK STUDY</span><span>${model}</span></div></div></div><p class="outside">FICTIONAL DATA · FUNCTIONAL CONTROLS · LOCAL DEMONSTRATION</p>`}

registerStyle("atompunk",{wrap:content=>atomicFrame(content)});
styles.atompunk.systemHeader=()=>`<h1 class="kicker specimen-title">${names[style]} / Design system</h1>`;
styles.atompunk.daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+`<section class="atomic-module atomic-controls"><h2>01 / Edition selection</h2>${ctx.f}${count}</section><section class="atomic-edition reading-surface" aria-label="Edition stories">${ctx.detail?ctx.detail.replaceAll('h1>','h2>'):list}</section>`+footer();};
styles.atompunk.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+`<section class="atomic-module atomic-controls"><h2>01 / Search and selection</h2>${ctx.f}</section><div class="atomic-records"><div class="atomic-module">${index}</div><aside class="atomic-module atomic-inspector">${record}</aside></div>`+footer();};
})();

;/* src/styles/clinical-futurism/renderer.js */
/* Private scope for the clinical-futurism renderer: only the styles registry is exported. */
(() => {
const clinicalWorld=()=>`<div class="world" aria-hidden="true"><svg viewBox="0 0 1400 300" preserveAspectRatio="xMidYMid slice"><defs><filter id="cloud"><feTurbulence type="fractalNoise" baseFrequency=".007 .024" numOctaves="4" seed="13"/><feColorMatrix type="matrix" values="0 0 0 0 .99 0 0 0 0 1 0 0 0 0 1 1.6 0 0 0 -.36"/><feGaussianBlur stdDeviation="8"/></filter><linearGradient id="mist" x2="0" y2="1"><stop stop-color="#e2eef2" stop-opacity=".05"/><stop offset="1" stop-color="#e5edee"/></linearGradient></defs><rect x="-20" y="35" width="1440" height="280" filter="url(#cloud)" opacity=".8"/><rect width="1400" height="300" fill="url(#mist)"/></svg></div>`;
const clinicalSymbol=()=>`<svg viewBox="0 0 50 46" aria-hidden="true"><path d="M4 13L12 5H43L47 13 29 41H20L4 13Z" fill="none" stroke="#233b46" stroke-width="3"/><path d="M13 13H37L25 32Z" fill="#5a9daf"/><path d="M4 13H13M37 13H47M25 32V41" stroke="#233b46" stroke-width="2"/></svg>`;
function clinicalPulse(){return `<div class="clinical-scene">${clinicalWorld()}<div class="page">
<div class="edition"><span>Interfaces / Screen studies</span><span>Clinical Futurism / Oblivion (2013)</span></div>
<section class="desk" aria-label="Pulse Light Table">
<header class="deskhead"><div class="identity"><svg viewBox="0 0 50 46" aria-hidden="true"><path d="M4 13L12 5H43L47 13 29 41H20L4 13Z" fill="none" stroke="#233b46" stroke-width="3"/><path d="M13 13H37L25 32Z" fill="#5a9daf"/><path d="M4 13H13M37 13H47M25 32V41" stroke="#233b46" stroke-width="2"/></svg><div><h1 class="wordmark">PULSE</h1><div class="subhead">Environmental monitoring / light table</div></div></div><div class="date"><strong>NORTHBANK</strong><br>08 DEC 2026 / SIMULATION</div></header>
<div class="lighttable">
<div class="topline"><div class="sys-id"><svg viewBox="0 0 30 25" aria-hidden="true"><path d="M3 5H27L15 23Z" fill="none" stroke="#bdebf4" stroke-width="1.7"/><path d="M9 10H21L15 18Z" fill="#7bcadd"/><path d="M0 5H3M27 5H30M15 23V25" stroke="#7bcadd"/></svg><span>LOCAL CONDITIONS / OVERVIEW</span></div><div class="tiny">Fixed reference data <span class="squares" aria-hidden="true"><i></i><i></i><i></i><i></i></span></div></div>
<div class="layout">
<section class="region weather" aria-labelledby="wx-title"><div class="sectionhead"><h2 id="wx-title">Atmospheric analysis</h2><span class="index">01 / WX</span></div>
<div class="weather-read"><div><div class="tiny">Outside temperature</div><div class="measure" aria-live="polite"><span id="temperature">${state.units==='c'?'12':'54'}</span><span class="unit" id="tempUnit">°${state.units==='c'?'C':'F'}</span></div><div class="weather-label">Light rain</div></div><svg class="weather-icon" viewBox="0 0 80 66" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.3"><path d="M10 37H68M18 37V27L27 19H37L46 10 57 13 63 23 72 26V37"/><path d="M18 45L12 57M31 45L25 57M44 45L38 57M57 45L51 57M70 45L64 57"/><path d="M4 3H13M4 3V12M76 3H67M76 3V12M4 63V54M4 63H13M76 63V54M76 63H67" stroke-opacity=".5"/></g><path d="M18 27L27 19H37L46 10 57 13 63 23 72 26V37H18Z" fill="#83d6ea" fill-opacity=".12"/></svg></div>
<div class="weather-controls control-group" role="group" aria-label="Temperature unit"><span class="tiny">Unit / select</span><div class="control-group"><button id="c" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="f" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div>
<div class="dial"><svg viewBox="0 0 280 266" role="img" aria-label="Relative humidity 82 percent"><defs><linearGradient id="arc" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#2a6175"/><stop offset="1" stop-color="#a9eff9"/></linearGradient></defs><g transform="translate(140 132)"><circle r="108" fill="none" stroke="#345560" stroke-width=".8" stroke-dasharray="1 5"/><circle r="98" fill="none" stroke="#31515c" stroke-width=".7"/><circle r="83" fill="#18313c" fill-opacity=".4" stroke="#284b58" stroke-width="16"/><circle r="83" fill="none" stroke="url(#arc)" stroke-width="16" pathLength="100" stroke-dasharray="82 18" transform="rotate(-90)"/><circle r="70" fill="#08191f" stroke="#547c88" stroke-width=".8"/><circle r="60" fill="none" stroke="#28434d" stroke-dasharray="2 4"/><g id="ticks"><line x1="0" y1="-102" x2="0" y2="-92" stroke="#c3edf4" stroke-width="1.2" transform="rotate(0.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(3.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(7.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(10.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(14.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(18.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(21.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(25.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(28.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(32.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(36.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(39.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(43.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(46.800000000000004)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(50.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(54.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(57.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(61.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(64.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(68.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(72.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(75.60000000000001)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(79.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(82.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(86.4)"/><line x1="0" y1="-102" x2="0" y2="-92" stroke="#c3edf4" stroke-width="1.2" transform="rotate(90.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(93.60000000000001)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(97.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(100.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(104.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(108.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(111.60000000000001)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(115.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(118.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(122.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(126.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(129.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(133.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(136.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(140.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(144.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(147.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(151.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(154.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(158.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(162.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(165.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(169.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(172.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(176.4)"/><line x1="0" y1="-102" x2="0" y2="-92" stroke="#c3edf4" stroke-width="1.2" transform="rotate(180.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(183.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(187.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(190.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(194.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(198.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(201.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(205.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(208.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(212.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(216.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(219.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(223.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(226.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(230.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(234.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(237.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(241.20000000000002)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(244.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(248.4)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(252.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(255.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(259.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(262.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(266.40000000000003)"/><line x1="0" y1="-102" x2="0" y2="-92" stroke="#c3edf4" stroke-width="1.2" transform="rotate(270.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(273.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(277.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(280.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(284.40000000000003)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(288.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(291.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(295.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(298.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(302.40000000000003)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(306.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(309.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(313.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(316.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(320.40000000000003)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(324.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(327.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(331.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(334.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(338.40000000000003)"/><line x1="0" y1="-98" x2="0" y2="-94" stroke="#7aa6b2" stroke-width="0.7" transform="rotate(342.0)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(345.6)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(349.2)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(352.8)"/><line x1="0" y1="-98" x2="0" y2="-96" stroke="#486b76" stroke-width="0.7" transform="rotate(356.40000000000003)"/></g><path d="M0 -114V-102M114 0H102M0 114V102M-114 0H-102" stroke="#a1d5e0" stroke-width="1"/><g transform="rotate(295.2)"><path d="M0 -105V-72" stroke="#e1faff" stroke-width="1.5"/><path d="M-4 -113H4L0 -105Z" fill="#e1faff"/></g><path d="M-45 0H-30M30 0H45M0 -46V-34M0 46V34" stroke="#365d6a" stroke-width="1"/></g><g fill="#99b9c3" font-family="monospace" font-size="9"><text x="140" y="9" text-anchor="middle">0 / 100</text><text x="263" y="135" text-anchor="middle">25</text><text x="140" y="262" text-anchor="middle">50</text><text x="17" y="135" text-anchor="middle">75</text></g><path d="M7 25V15H20M273 25V15H260M7 239V249H20M273 239V249H260" fill="none" stroke="#385965"/></svg><div class="dialtext"><strong>82<span style="font-size:.48em;color:var(--cyan)">%</span></strong><small>REL. HUMIDITY</small></div></div>
<div class="wxscale"><span>0</span><span class="blocks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span><span>100%</span></div>
</section>
<section class="region energy" aria-labelledby="energy-title"><div class="sectionhead"><h2 id="energy-title">Resource consumption</h2><span class="index">02 / ENR</span></div><div class="energy-top"><div><div class="tiny">Integrated electricity use</div><div class="measure" aria-live="polite"><span id="energyTotal">${energyTotal()}</span><span class="unit">kWh</span></div><div class="range-meta" id="rangeMeta">${state.range==='today'?'DAILY / 12 × 2H INTERVALS':'WEEK SAMPLE / 12 ILLUSTRATIVE INTERVALS'}</div></div><div class="control-group" role="group" aria-label="Energy period"><button id="day" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button id="week" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div>
<div class="chart-area"><div class="chart-head"><span id="chartUnit">kWh / ${state.range==='today'?'2h':'interval'}</span><span id="chartMode">${state.range==='today'?'DAILY PROFILE':'ILLUSTRATIVE WEEK PROFILE'}</span></div><svg id="chart" role="img" aria-label="Daily electricity consumption chart"></svg><div class="chart-foot"><span>MAXIMUM SAMPLE</span><span class="peak" id="peakText">${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))} / ${Math.max(...energyValues()).toFixed(2)} kWh</span></div></div>
<div class="samples"><div class="sample-head"><span class="tiny">Interval register / kWh</span><span class="tiny" id="countLabel">12 samples</span></div><div id="sampleStrip" class="sample-strip" style="--count:12">${energyValues().map((v,i)=>`<div class="sample-cell${v===Math.max(...energyValues())?' hot':''}"><small>${state.range==='today'?String(i*2).padStart(2,'0'):i+1}</small>${v.toFixed(3).replace(/0$/,'')}</div>`).join('')}</div></div><details class="readings" id="details"><summary>Exact readings / table</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="sampleTable">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<section class="region services" aria-labelledby="service-title"><div class="sectionhead"><h2 id="service-title">Service diagnostics</h2><span class="index">03 / SYS</span></div>
<div class="system"><svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#8ed8eb" stroke-width="1.2"><circle cx="30" cy="30" r="23" stroke-dasharray="4 3"/><circle cx="30" cy="30" r="17" stroke-opacity=".5"/><path d="M30 13V47M13 30H47M18 18L42 42M18 42L42 18" stroke-opacity=".55"/><rect x="24" y="24" width="12" height="12" fill="#8ed8eb" fill-opacity=".15"/><circle cx="30" cy="30" r="3" fill="#c1f3f8"/><circle cx="30" cy="13" r="2"/><circle cx="47" cy="30" r="2"/><circle cx="30" cy="47" r="2"/><circle cx="13" cy="30" r="2"/></g></svg><div><h3>Network</h3><p>Operational</p></div><i class="statuslight" aria-hidden="true"></i></div>
<div class="system"><svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#8ed8eb" stroke-width="1.2"><rect x="8" y="8" width="44" height="44" stroke-dasharray="4 3"/><path d="M15 40H45M16 20H44V36H16Z" stroke-opacity=".55"/><path d="M20 33C16 26 25 25 21 18M30 33C26 26 35 25 31 18M40 33C36 26 45 25 41 18"/><path d="M13 44H47M13 47H47" stroke-opacity=".65"/></g></svg><div><h3>Heating</h3><p>Operational</p></div><i class="statuslight" aria-hidden="true"></i></div>
<div class="system warn"><svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#ff917d" stroke-width="1.25"><circle cx="30" cy="30" r="23" stroke-dasharray="3 4"/><path d="M17 44L43 16M24 49L50 21M15 23L37 45M23 15L45 37" stroke-opacity=".55"/><path d="M24 13H36L43 20V40L36 47H24L17 40V20Z" fill="#39252a"/><path d="M23 22H37V32H23ZM23 38H27M33 38H37"/><path d="M21 45L17 51M39 45L43 51"/></g></svg><div><h3>Transit</h3><p>Delay reported</p></div><i class="statuslight" aria-hidden="true"></i></div>
<div class="advisory" id="travelNotice" ${state.alerts?'':'hidden'}><div class="tiny">Rail / travel advisory</div><div class="delay">+15 <span>MIN</span></div><p>Rail service delayed by 15 minutes (simulation).</p></div><button class="action notice-toggle" id="noticeButton" data-action="alerts" aria-controls="travelNotice" aria-expanded="${state.alerts}">${state.alerts?'Hide travel notice':'Show travel notice'}</button></section>
</div>
<div class="bottomline"><span class="tiny">Pulse / Northbank &nbsp;·&nbsp; fictional dataset</span><button class="action reset" id="reset" data-action="reset">Reset interface</button></div>
</div>
<div class="deskfoot"><span>Environmental information terminal</span><span class="slots" aria-hidden="true"></span><span>Local data / demonstration</span></div><div class="edge" aria-hidden="true"></div>
</section>
</div></div>`;}

function clinicalSvg(tag,attrs={},text){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));if(text!==undefined)n.textContent=text;return n;}
function clinicalDrawChart(){if(style!=='clinical-futurism'||app!=='pulse')return;const e=root.querySelector('#chart');if(!e)return;const w=Math.max(200,Math.round(e.clientWidth)),h=Math.max(180,Math.round(e.clientHeight));e.setAttribute('viewBox',`0 0 ${w} ${h}`);e.replaceChildren();const a=energyValues(),day=state.range==='today',max=day?.6:1,steps=day?[0,.2,.4,.6]:[0,.25,.5,.75,1],p={l:34,r:12,t:22,b:28},cw=w-p.l-p.r,ch=h-p.t-p.b,base=h-p.b,slot=cw/a.length,bw=slot*.62,peak=a.indexOf(Math.max(...a));e.setAttribute('aria-label',`${day?'Daily':'Illustrative week sample'} electricity consumption. Peak ${intervalLabel(peak)}, ${a[peak].toFixed(2)} kWh.`);const add=(tag,attrs,text)=>e.append(clinicalSvg(tag,attrs,text));const font={'font-family':'monospace','font-size':w<300?9:10,fill:'#a2bbc3'};const Y=v=>base-v/max*ch;for(let i=0;i<=a.length;i++){let x=p.l+i*slot;add('path',{d:`M${x} ${p.t}V${base}`,stroke:'#294752','stroke-width':.7,'stroke-dasharray':'2 4'})}steps.forEach(v=>{let y=Y(v);add('path',{d:`M${p.l} ${y}H${w-p.r}`,stroke:'#476a75','stroke-width':.8});add('text',{x:p.l-7,y:y+3,'text-anchor':'end',...font},day?v.toFixed(1):v)});add('path',{d:`M${p.l} ${p.t}V${base}H${w-p.r}`,stroke:'#8ab4bf',fill:'none','stroke-width':.9});const defs=clinicalSvg('defs');const pat=clinicalSvg('pattern',{id:'clinical-hatch',width:4,height:4,patternUnits:'userSpaceOnUse'});pat.append(clinicalSvg('path',{d:'M0 1H4',stroke:'#c1eff6','stroke-opacity':.25,'stroke-width':.8}));defs.append(pat);e.append(defs);a.forEach((v,i)=>{const x=p.l+slot*(i+.5)-bw/2,y=Y(v),hot=i===peak,g=clinicalSvg('g');g.append(clinicalSvg('title',{},`${intervalLabel(i)}: ${v.toFixed(2)} kWh`),clinicalSvg('rect',{x,y,width:bw,height:base-y,fill:hot?'#a9534966':'#357b9470',stroke:hot?'#ff9b86':'#7fcadd','stroke-width':1}),clinicalSvg('rect',{x:x+1,y:y+1,width:Math.max(0,bw-2),height:Math.max(0,base-y-2),fill:'url(#clinical-hatch)'}),clinicalSvg('path',{d:`M${x-1} ${y}h${bw+2}`,stroke:hot?'#ffc2ae':'#c3eff6','stroke-width':1.5}));e.append(g);if(i%3===0){add('text',{x:p.l+slot*(i+.5),y:base+15,'text-anchor':'middle',...font},day?String(i*2).padStart(2,'0'):String(i+1))}});if(day)add('text',{x:w-p.r,y:base+15,'text-anchor':'end',...font},'24');const px=p.l+slot*(peak+.5);add('path',{d:`M${px} ${Y(a[peak])-2}V${Math.max(10,Y(a[peak])-13)}`,stroke:'#ff9b86','stroke-width':1});add('text',{x:px,y:Math.max(9,Y(a[peak])-16),'text-anchor':'middle',...font,fill:'#ffb19b'},a[peak].toFixed(2))}

const clinicalHead=(title,n)=>`<div class="sectionhead"><h2>${title}</h2><span class="index">${n}</span></div>`;
const clinicalFrame=(title,desc,content,components=false)=>`<div class="clinical-scene">${clinicalWorld()}<div class="page clinical-companion${components?' specimen clinical-reference':''}"><div class="edition"><span>Interfaces / Screen studies</span><span>Clinical Futurism / light table</span></div><section class="desk" aria-label="${title} light table"><header class="deskhead"><div class="identity">${clinicalSymbol()}<div><h1 class="wordmark">${title}</h1><div class="subhead">${desc}</div></div></div><div class="date"><strong>NORTHBANK</strong><br>08 DEC 2026 / SIMULATION</div></header><div class="lighttable"><div class="topline"><div class="sys-id">${desc}</div><div class="tiny">Fixed fictional data</div></div>${content}<div class="bottomline"><span class="tiny">${title} / Northbank · fictional dataset</span><button class="action reset" type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'Reset components':'Reset interface'}</button></div></div><div class="deskfoot"><span>Local information terminal</span><span class="slots" aria-hidden="true"></span><span>Local data / demonstration</span></div><div class="edge" aria-hidden="true"></div></section></div></div>`;
function clinicalArchive(rows,detail,f,count){return clinicalFrame('Archive','Collection / analysis',`<div class="clinical-library"><section class="region clinical-query">${clinicalHead('Query controls','01 / QRY')}${f}${count}</section><section class="region clinical-register">${clinicalHead('Collection register','02 / REG')}${rows}</section><aside class="region clinical-inspector">${clinicalHead('Selected record','03 / DOC')}${detail}</aside></div>`);}
function clinicalDaily(items,detail,f){const story=(d)=>`<article class="clinical-story"><p class="tiny">${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return clinicalFrame('The Daily','Editorial / overview',`<section class="clinical-edition-controls">${f}<p class="tiny" role="status">${items.length} stories / ${state.saved.length} saved</p></section><div class="clinical-edition">${detail?`<section class="region clinical-reading">${clinicalHead('Reading field','01 / TXT')}${detail}</section>`:items.length?`<section class="region clinical-lead">${clinicalHead('Lead dispatch','01 / TXT')}${story(items[0])}</section><section class="region clinical-digest">${clinicalHead('Further dispatches','02 / IDX')}${items.slice(1).map(story).join('')}</section>`:'<p role="status">No matching stories.</p>'}</div>`);}
function clinicalComponent(c,label,i){return `<section class="component-demo clinical-module" data-component="${c}" id="component-${c}">${clinicalHead(label,String(i+1).padStart(2,'0')+' / UI')}<div class="component-body">${componentHTML[c]()}</div></section>`;}
function clinicalSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return clinicalFrame(only===null?'Design system':entries[0][1],'Controls / reference',`<div class="clinical-reference-layout">${only===null?`<nav class="clinical-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav>`:''}<div class="clinical-modules">${entries.map(([c,label],i)=>clinicalComponent(c,label,only===null?i:only)).join('')}</div></div>`,true);}

registerStyle("clinical-futurism",{component:()=>{return clinicalSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return clinicalPulse();},system:()=>{return clinicalSystem();}});

styles["clinical-futurism"].draw=focus=>{if(app==='pulse'){clinicalDrawChart();if(focus?.id){const next=document.getElementById(focus.id);if(next&&root.contains(next))next.focus();}}};
styles["clinical-futurism"].onResize=()=>{if(app==='pulse')clinicalDrawChart();};
styles["clinical-futurism"].archive=ctx=>clinicalArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles["clinical-futurism"].daily=ctx=>clinicalDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/punk-zine/renderer.js */
/* Private scope for the punk-zine renderer: only the styles registry is exported. */
(() => {
const punkRough=()=>`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="rough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="3" seed="14" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter></defs></svg>`;
function punkPulse(){return `${punkRough()}<div class="sheet"><div class="top"><span>INDEPENDENT BULLETIN / NO. 04</span><span>NORTHBANK // 08 DEC 2026</span></div>
<header class="mast"><h1 class="logo" aria-label="Pulse"><span aria-hidden="true">P</span><span aria-hidden="true">U</span><span aria-hidden="true">L</span><span aria-hidden="true">S</span><span aria-hidden="true">E</span></h1><div class="mast-side"><strong>Household<br>information</strong><span>Tuesday / fixed readings</span><span class="stamp">FICTIONAL DATA</span></div></header>
<section class="lead" aria-label="Transport"><div class="headline"><small>01 / RAIL SERVICE</small><h2>TRAINS ARE <i>LATE.</i></h2></div><figure class="scene"><img src="../assets/punk-zine/rail.png" alt="Original distressed halftone illustration of an elevated train in a city street"><figcaption>RAIL / ILLUSTRATION</figcaption></figure><div class="notice"><div id="travelNotice" ${state.alerts?'':'hidden'}><div class="delay">+15<small> MIN</small></div><p>Regional rail service is running 15 minutes late.</p></div><p id="noticeHidden" class="cleared" ${state.alerts?'hidden':''}>Travel notice hidden.</p><button class="notice-toggle" id="toggleNoticeBtn" data-action="alerts" aria-controls="travelNotice" aria-expanded="${state.alerts}">${state.alerts?'[ HIDE NOTICE ]':'[ SHOW NOTICE ]'}</button></div></section>
<div class="middle"><section class="weather" aria-labelledby="weatherTitle"><h2 id="weatherTitle" class="section-label">02 / OUTSIDE — NORTHBANK</h2><div class="temp-line"><span class="temp" id="tempBig" aria-live="polite">${state.units==='c'?'12°C':'54°F'}</span><svg class="weather-icon" viewBox="0 0 100 80" aria-hidden="true"><g filter="url(#rough)" fill="#111"><path d="M14 48Q3 36 16 26Q22 15 36 18Q44-1 65 12Q79 10 84 26Q100 30 92 48Z"/><path d="M18 55l-8 16 5 2 10-17zm23 0L32 75l5 2 12-20zm23 0L55 72l5 4 12-20zm22 0L77 74l4 2 11-20z"/></g><g stroke="#eee" stroke-width="2" opacity=".8"><path d="M15 37L89 36M20 31L80 31M26 24L75 24" stroke-dasharray="1 3"/></g></svg></div><p>LIGHT RAIN</p><div class="humidity"><span class="humidity-track" aria-hidden="true"></span>82% HUMIDITY</div><div class="units" role="group" aria-label="Temperature units"><button id="celsiusBtn" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button id="fahrenheitBtn" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></section>
<div class="system-wrap"><section class="systems" aria-labelledby="systemsTitle"><h2 id="systemsTitle">03 / Service report</h2><div class="sysrow"><span class="check" aria-hidden="true">✓</span> NETWORK <b>OPERATIONAL</b></div><div class="sysrow"><span class="check" aria-hidden="true">✓</span> HEATING <b>OPERATIONAL</b></div><div class="sysrow"><span class="check" aria-hidden="true">!</span> TRANSIT <b class="bad">15 MIN LATE</b></div></section></div></div>
<section class="energy" aria-labelledby="energyTitle"><div class="energy-top"><h2 id="energyTitle">04 / ELECTRICITY METER</h2><span>kWh / <span id="intervalLabel">${state.range==='today'?'2 HOURS':'INTERVAL'}</span></span></div><div class="energy-grid"><div class="energy-reading"><div class="total-label" id="periodLabel">${state.range==='today'?'TODAY / TOTAL':'WEEK SAMPLE / TOTAL'}</div><div class="total" aria-live="polite"><span id="energyReading">${energyTotal()}</span> <small>kWh</small></div><div class="range" role="group" aria-label="Consumption period"><button id="todayBtn" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">TODAY</button><button id="weekBtn" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">WEEK</button></div><p class="peak-note" id="peakNote">PEAK: ${Math.max(...energyValues()).toFixed(2)} kWh / ${intervalLabel(energyValues().indexOf(Math.max(...energyValues())))}${state.range==='week'?' · ILLUSTRATIVE SAMPLE':''}</p></div><svg id="chart" class="chart" role="img" aria-label="Energy consumption bar chart"></svg></div><details class="exact" id="exact"><summary>EXACT READINGS / OPEN TABLE</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><th scope="row">${intervalLabel(i)}</th><td>${v.toFixed(3).replace(/0$/,'')}</td></tr>`).join('')}</tbody></table></details></section>
<footer class="bottom"><span class="colophon">PULSE / PUNK ZINE<br>FICTIONAL DATASET · 08.12.26</span><button id="resetBtn" data-action="reset">[ RESET ]</button></footer></div>`;}

function punkDrawChart(){if(style!=='punk-zine'||app!=='pulse')return;const svg=root.querySelector('#chart');if(!svg)return;const values=energyValues(),max=state.range==='today'?.6:1,peak=Math.max(...values),w=Math.max(230,Math.round(svg.clientWidth)),h=Math.max(160,Math.round(svg.clientHeight)),left=35,right=w-10,top=23,base=h-29,step=(right-left)/12,bw=step*.73;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('aria-label',`${state.range==='today'?'Daily':'Illustrative week sample'} electricity consumption. Peak ${peak.toFixed(2)} kWh. Exact readings in table below.`);svg.innerHTML=[0,1,2,3].map(i=>{const v=max*i/3,y=base-v/max*(base-top);return `<path class="tick" d="M${left} ${y}H${right}"/><text x="${left-7}" y="${y+4}" text-anchor="end">${v.toFixed(1)}</text>`}).join('')+`<path class="axis" d="M${left} ${top-4}L${left} ${base}L${right} ${base}"/>`+values.map((v,i)=>{const x=left+i*step+(step-bw)/2,y=base-v/max*(base-top),cx=x+bw/2;return `<rect class="bar" x="${x}" y="${y}" width="${bw}" height="${base-y}"><title>${intervalLabel(i)}: ${v.toFixed(3)} kWh</title></rect>${i===values.indexOf(peak)?`<ellipse class="marker" cx="${cx}" cy="${y+2}" rx="${bw/2+4}" ry="9" transform="rotate(-8 ${cx} ${y+2})"/><text class="red" x="${Math.min(w-24,Math.max(28,cx))}" y="${Math.max(12,y-12)}" text-anchor="middle">${v.toFixed(2)}</text>`:''}`}).join('')+`<text class="label" x="${left}" y="${base+17}">${state.range==='today'?'00:00':'1'}</text><text class="label" x="${right}" y="${base+17}" text-anchor="end">${state.range==='today'?'24:00':'12'}</text>`;}
const punkLogo=(name,visible)=>`<h1 class="logo pz-logo" aria-label="${name}">${[...visible].map(c=>`<span aria-hidden="true">${c}</span>`).join('')}</h1>`;
const punkHeading=(title,visible,desc)=>`<div class="top"><span>INDEPENDENT BULLETIN / NO. 04</span><span>NORTHBANK // FICTIONAL DATA</span></div><header class="mast">${punkLogo(title,visible)}<div class="mast-side"><strong>${desc}</strong><span>Local / fixed fixtures</span><span class="stamp">FICTIONAL DATA</span></div></header>`;
const punkFrame=(title,visible,desc,content,components=false)=>`${punkRough()}<div class="sheet pz-companion${components?' specimen pz-reference':''}">${punkHeading(title,visible,desc)}${content}<footer class="bottom"><span class="colophon">${title.toUpperCase()} / PUNK ZINE<br>FICTIONAL DATASET · NORTHBANK</span><button type="button" ${components?'data-demo="reset"':'data-action="reset"'}>${components?'[ RESET COMPONENTS ]':'[ RESET ]'}</button></footer></div>`;
function punkArchive(rows,detail,f,count){return punkFrame('Archive','ARCHIVE','Collection<br>cuttings',`<section class="pz-headline headline"><small>01 / COLLECTION FILE</small><h2>KEEP THE <i>RECORD.</i></h2></section><section class="pz-query"><h2 class="section-label">02 / SEARCH THE PILE</h2>${f}</section><div class="pz-archive"><section class="pz-clippings"><h2 class="section-label">03 / INDEX — SIX FICTIONAL RECORDS</h2>${count}${rows}</section><aside class="pz-inspect"><div class="system-wrap"><section class="systems"><h2>04 / Record notes</h2>${detail}</section></div></aside></div>`);}
function punkDaily(items,detail,f){const story=(d,i)=>`<article class="pz-story"><p class="pz-byline">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button class="text-button" type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return punkFrame('The Daily','DAILY','News<br>cuttings',`<section class="pz-query"><h2 class="section-label">01 / PICK YOUR EDITION</h2>${f}<p class="pz-count" role="status">${items.length} stories / ${state.saved.length} saved</p></section><section class="pz-edition">${detail?`<div class="pz-reading">${detail}</div>`:items.length?`<div class="pz-lead-story"><div class="pz-headline headline"><small>02 / LEAD STORY — ${items[0][1]} / ${items[0][3]}</small><h2><button class="text-button" type="button" data-action="select" data-value="${items[0][0]}">${items[0][2]}</button></h2></div><div class="pz-lead-objects"><div class="pz-illustration">${folioIllustration(items[0][0])}<span class="pz-art-caption">ORIGINAL LINE ILLUSTRATION</span></div><div class="pz-deck"><p>${items[0][4]}</p>${btn(saved(items[0][0])?'Saved ✓':'Save story','save',items[0][0],saved(items[0][0]))}</div></div></div><div class="pz-story-stack">${items.slice(1).map((d,i)=>story(d,i+1)).join('')}</div>`:'<p class="pz-reading" role="status">No matching stories.</p>'}</section>`);}
function punkComponent(c,label,i){return `<section class="component-demo pz-module" data-component="${c}" id="component-${c}"><h2><small>${String(i+1).padStart(2,'0')} / WORKING SCRAP</small><span>${label}</span></h2><div class="component-body">${componentHTML[c]()}</div></section>`;}
function punkSystem(only=null){const entries=only===null?componentOrder:[componentOrder[only]];return punkFrame(only===null?'Design system':entries[0][1],only===null?'SYSTEM':'TYPE','Control<br>cuttings',`${only===null?`<nav class="pz-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><b>${String(i+1).padStart(2,'0')}</b>${label}</a>`).join('')}</nav>`:''}<div class="pz-modules">${entries.map(([c,label],i)=>punkComponent(c,label,only===null?i:only)).join('')}</div>`,true);}

registerStyle("punk-zine",{component:()=>{return punkSystem(Math.max(0,componentOrder.findIndex(([c])=>c===category)));},pulse:()=>{return punkPulse();},system:()=>{return punkSystem();}});

styles["punk-zine"].draw=focus=>{if(app==='pulse'){punkDrawChart();if(focus?.id){const next=document.getElementById(focus.id);if(next&&root.contains(next))next.focus();}}};
styles["punk-zine"].onResize=()=>{if(app==='pulse')punkDrawChart();};
styles["punk-zine"].archive=ctx=>punkArchive(ctx.rows,ctx.detail,ctx.f,ctx.count);
styles["punk-zine"].daily=ctx=>punkDaily(ctx.items,ctx.detail,ctx.f);
})();

;/* src/styles/isotype/renderer.js */
/* Private scope for the isotype renderer: only the styles registry is exported. */
(() => {
const isotypeSymbols=()=>`<svg class="symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>
<symbol id="iso-plug" viewBox="0 0 32 36"><path fill="currentColor" d="M8 1h5v9h6V1h5v9h3v7c0 6-4 10-9 11v7h-5v-7C8 27 5 23 5 17v-7h3z"/><path fill="var(--paper)" d="m17 12-6 7h5l-2 6 8-9h-5z"/></symbol>
<symbol id="iso-drop" viewBox="0 0 24 32"><path fill="currentColor" d="M12 1C9 8 2 15 2 21a10 10 0 0020 0C22 15 15 8 12 1Z"/></symbol>
<symbol id="iso-clock" viewBox="0 0 40 40"><path fill="currentColor" d="M20 1a19 19 0 100 38 19 19 0 000-38Zm0 4a15 15 0 110 30 15 15 0 010-30Z"/><path fill="currentColor" d="M18.5 8h3v10.5H30v3H18.5zM19 4h2v3h-2zm0 29h2v3h-2zM4 19h3v2H4zm29 0h3v2h-3z"/></symbol>
<symbol id="iso-network" viewBox="0 0 64 64"><path fill="currentColor" d="M27 27h10v10H27zm3-14h4v15h-4zm0 24h4v14h-4zM13 30h15v4H13zm24 0h14v4H37zM23 2h18v13H23zM2 23h13v18H2zm47 0h13v18H49zM23 49h18v13H23z"/></symbol>
<symbol id="iso-heating" viewBox="0 0 64 64"><path fill="currentColor" d="M3 19h58v4H3zm0 29h58v4H3zM6 14h7v43H6zm11 0h7v43h-7zm11 0h7v43h-7zm11 0h7v43h-7zm11 0h7v43h-7zM0 29h6v8H0zm57 0h7v8h-7z"/></symbol>
<symbol id="iso-train" viewBox="0 0 64 64"><path fill="currentColor" d="M21 2h22l8 6v39l-6 7 9 8h-8l-9-8H27l-9 8h-8l9-8-6-7V8zm-2 12v17h26V14z"/><circle cx="23" cy="42" r="4" fill="var(--paper)"/><circle cx="41" cy="42" r="4" fill="var(--paper)"/><path fill="var(--paper)" d="M28 6h8v4h-8z"/></symbol>
<symbol id="iso-rain" viewBox="0 0 100 90"><path fill="currentColor" d="M20 49C8 49 2 40 5 30c2-9 11-14 20-12C29 8 39 3 49 4c13 0 24 8 28 20 9-2 19 4 19 13 0 8-7 12-16 12Z"/><path fill="currentColor" d="m23 57-9 14 5 3 9-14zm24 0-9 14 5 3 9-14zm24 0-9 14 5 3 9-14zm-36 15-9 14 5 3 9-14zm24 0-9 14 5 3 9-14z"/></symbol>
<symbol id="iso-unit" viewBox="0 0 32 36"><path fill="currentColor" d="M5 4h22v28H5z"/></symbol><symbol id="iso-record" viewBox="0 0 32 36"><path fill="currentColor" d="M5 1h16l6 6v28H5z"/><path fill="var(--paper)" d="M9 10h14v2H9zm0 6h14v2H9zm0 6h10v2H9z"/></symbol></defs></svg>`;
let isotypeClip=0;
function isotypePicto(id,fraction=1,outline=false){const drop=id==='drop',w=drop?24:32,h=drop?32:36,clip='iso-partial-'+(++isotypeClip),f=Math.max(0,Math.min(1,fraction));return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${outline?`<use href="#iso-${id}" opacity=".16"/>`:''}${f>0?`${f<1?`<defs><clipPath id="${clip}"><rect x="0" y="0" width="${(drop?2:5)+(drop?20:22)*f}" height="${h}"/></clipPath></defs>`:''}<use href="#iso-${id}"${f<1?` clip-path="url(#${clip})"`:''}/>`:''}</svg>`;}
const isotypeTime=n=>String(n).padStart(2,'0')+':00';
const isotypeEnergyValues=()=>energyValues().map(v=>Math.round(v*1000));
const isotypeExact=v=>(v/1000).toFixed(3).replace(/(\.\d{2})0$/,'$1');
const isotypeEnergyTotal=()=>(isotypeEnergyValues().reduce((a,b)=>a+b,0)/1000).toFixed(2);
function isotypeEnergyChart(){const raw=isotypeEnergyValues(),day=state.range==='today',step=day?100:200,groups=Array.from({length:4},(_,i)=>({label:day?isotypeTime(i*6)+'–'+isotypeTime((i+1)*6):'Intervals '+(i*3+1)+'–'+(i*3+3),value:raw.slice(i*3,i*3+3).reduce((a,b)=>a+b,0)})),peak=Math.max(...groups.map(x=>x.value)),columns=Math.ceil(peak/step);return groups.map(r=>`<div class="chart-row${r.value===peak?' peak':''}" role="listitem"><span class="row-name">${r.label}</span><div class="row-symbols" style="--columns:${columns}" aria-hidden="true">${Array.from({length:Math.ceil(r.value/step)},(_,i)=>isotypePicto('plug',(r.value-i*step)/step)).join('')}</div><span class="row-value" aria-label="${isotypeExact(r.value)} kilowatt-hours${r.value===peak?', highest consumption':''}">${isotypeExact(r.value)}</span></div>`).join('');}
function isotypePulse(){return `${isotypeSymbols()}
<header><div class="mast"><div class="series"><span class="series-mark" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span>Pulse · Pictorial statistics</div><div class="mast-right">Northbank · 8 December 2026</div></div><div class="title-row"><div><h1>Household conditions</h1><p>Weather, electricity consumption and public services.</p></div><div class="plate-no"><small>Plate</small>01</div></div></header>
<div class="plate">
<section class="weather" aria-labelledby="weather-heading"><div class="section-title"><span class="number">01</span><h2 id="weather-heading">Weather</h2></div><div class="weather-main"><svg class="weather-glyph" aria-hidden="true"><use href="#iso-rain"/></svg><div><div class="temperature metric" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></div><p class="condition">Light rain</p></div></div><div class="unit-row"><span class="label">Outside temperature</span><div class="seg" role="group" aria-label="Temperature unit"><button type="button" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button type="button" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="humidity-title"><span>Relative humidity</span><span class="humidity-value">82%</span></div><div class="humidity-pictos" id="humidity-pictos" role="img" aria-label="82 percent: eight full drops and one fifth of a drop, out of ten">${Array.from({length:10},(_,i)=>isotypePicto('drop',Math.max(0,Math.min(1,8.2-i)),true)).join('')}</div><p class="humidity-legend">One drop = 10 percentage points.<br>Ten positions represent 100%.</p></section>
<section class="energy" aria-labelledby="energy-heading"><div class="energy-heading"><div class="section-title"><span class="number">02</span><h2 id="energy-heading">Electricity consumption</h2></div><div class="seg" role="group" aria-label="Energy period"><button type="button" data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button type="button" data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><div class="energy-summary"><div><div id="energy-total" class="energy-total" aria-live="polite">${isotypeEnergyTotal()}<small>kWh</small></div><p id="energy-period" class="energy-period">${state.range==='today'?'Total today':'Week sample · illustrative intervals'}</p></div><p id="chart-caption" class="chart-caption">${state.range==='today'?'Four 6-hour periods<br>Local time · kWh':'Four 3-interval groups<br>Illustrative sample · kWh'}</p></div><div id="chart" class="picto-chart" role="list" aria-label="Electricity consumption by period">${isotypeEnergyChart()}</div><div class="legend"><span class="legend-item"><svg viewBox="0 0 32 36" aria-hidden="true"><use href="#iso-plug"/></svg><span id="legend-unit">One symbol = ${state.range==='today'?'0.1':'0.2'} kWh</span></span><span class="legend-item peak-key"><svg viewBox="0 0 32 36" aria-hidden="true"><use href="#iso-plug"/></svg>Highest consumption</span><span class="legend-note">Partial symbols show the remainder. Values at right are exact.</span></div><details class="readings"><summary id="readings-summary">View 12 original readings</summary><table><thead><tr><th scope="col">Period</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${isotypeEnergyValues().map((v,i)=>`<tr><td>${state.range==='today'?isotypeTime(i*2)+'–'+isotypeTime((i+1)*2):'Interval '+(i+1)}</td><td>${isotypeExact(v)}</td></tr>`).join('')}</tbody></table></details></section></div>
<div class="services"><section class="service-col" aria-labelledby="services-heading"><div class="section-title"><span class="number">03</span><h2 id="services-heading">Household services</h2></div><div class="service-figures"><div class="service-figure"><svg aria-hidden="true"><use href="#iso-network"/></svg><strong>Network</strong><span>Operational</span></div><div class="service-figure"><svg aria-hidden="true"><use href="#iso-heating"/></svg><strong>Heating</strong><span>Operational</span></div><div class="service-figure warn"><svg aria-hidden="true"><use href="#iso-train"/></svg><strong>Transit</strong><span>Delay reported</span></div></div></section><section class="notice-col" aria-labelledby="notice-heading"><div class="section-title"><span class="number">04</span><h2 id="notice-heading">Rail service delay</h2></div><div class="notice-main" id="notice-message" ${state.alerts?'':'hidden'}><div class="clocks" aria-hidden="true"><svg><use href="#iso-clock"/></svg><svg><use href="#iso-clock"/></svg><svg><use href="#iso-clock"/></svg></div><div><div class="delay">15 <small>min</small></div><p class="notice-text">Behind schedule</p></div></div><p id="notice-hidden" class="hidden-note" ${state.alerts?'hidden':''}>Travel notice hidden. Transit status remains unchanged.</p><div class="notice-actions"><span class="label" id="notice-legend" ${state.alerts?'':'hidden'}>One clock = 5 minutes.</span><button class="plain" id="notice-toggle" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="notice-message" type="button">${state.alerts?'Hide travel notice':'Show travel notice'}</button></div></section></div>
<footer class="foot"><div><strong>Pulse / ISOTYPE study</strong><br>Illustrative household data · not a live meter</div><button type="button" class="plain" id="reset" data-action="reset">Reset</button><span><a href="../styles/isotype.html" target="_top">Design reference ↗</a><br><a href="../showroom.html" target="_top">Exit specimen ↗</a></span></footer>
<details class="references"><summary>Reading the pictograms</summary><p>Equal-sized plugs represent the unit given in the legend. Partial plugs show the remainder. The twelve canonical readings are grouped in threes; the weekly sample is illustrative and does not represent seven measured days. Humidity uses ten drop positions, each worth ten percentage points. Three clocks represent a fifteen-minute delay. Service symbols identify categories rather than quantities. All symbols and textures come from the supplied original study; this is a contemporary digital interpretation.</p></details>`;}
const isotypeHeading=(title,desc,number)=>`<header class="isotype-plate-heading"><div class="mast"><span>Interfaces / Pictorial studies</span><span>Fictional data · local demonstration</span></div><div class="title-row"><div><h1>${title}</h1><p>${desc}</p></div><div class="plate-no"><small>Plate</small>${number}</div></div></header>`;
function isotypeTally(items,field,noun){return `<section class="isotype-tally" aria-label="Visible ${noun} by category"><p class="tally-caption">One document symbol = one visible ${noun}. Exact counts at right.</p>${['Design','Culture','Technology'].map(category=>{const n=items.filter(d=>d[field]===category).length;return `<div class="tally-row"><span>${category}</span><div class="tally-symbols" aria-hidden="true">${Array.from({length:n},()=>isotypePicto('record')).join('')}</div><strong>${n}</strong></div>`}).join('')}</section>`;}
function isotypeArchive(rows,detail,f,count,items){return `${isotypeSymbols()}${isotypeHeading('The collection','Six fictional records · search, compare and inspect','02')}<div class="isotype-archive"><aside class="isotype-query" aria-labelledby="isotype-query-title"><h2 id="isotype-query-title"><span>01</span> Find records</h2>${f}${isotypeTally(items,3,'record')}</aside><section class="isotype-register"><h2><span>02</span> Catalogue</h2>${count}${rows}</section><aside class="isotype-inspector" aria-labelledby="isotype-inspector-title"><h2 id="isotype-inspector-title"><span>03</span> Selected record</h2>${detail}</aside></div>`;}
function isotypeDaily(items,detail,f){const entries=items.map((d,i)=>`<article><p class="kicker">${String(i+1).padStart(2,'0')} / ${d[1]} / ${d[3]}</p><h2><button type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('');return `${isotypeSymbols()}${isotypeHeading('The daily edition','Northbank · four fictional stories','03')}<div class="isotype-edition"><aside class="isotype-query"><h2><span>01</span> Select an edition</h2>${f}${isotypeTally(items,1,'story')}<p role="status">${items.length} stories / ${state.saved.length} saved</p></aside><section class="isotype-stories">${detail||`<div class="article-list">${entries||'<p role="status">No matching stories.</p>'}</div>`}</section></div>`;}
const isotypeProgressUnits=value=>Array.from({length:10},(_,i)=>isotypePicto('unit',Math.max(0,Math.min(1,value/10-i)),true)).join('');
function isotypeComponent(c,label,i){const content=c==='progress'?`<label for="isotype-completion">Completion</label><input id="isotype-completion" class="demo-range" type="range" min="0" max="100" value="45"><div class="isotype-progress-units" aria-hidden="true">${isotypeProgressUnits(45)}</div><p class="unit-legend">One block = 10 percentage points. Ten positions = 100%.</p><progress class="demo-progress" aria-label="Completion" value="45" max="100"></progress><p class="demo-status" role="status">45%</p>`:(componentHTML[c]||componentHTML.button)().replace('<dialog class="demo-dialog">','<dialog class="demo-dialog" aria-labelledby="isotype-dialog-title">').replace('<h2>Confirm selection</h2>','<h2 id="isotype-dialog-title">Confirm selection</h2>');return `<section class="component-demo isotype-component" data-component="${c}" id="component-${c}" aria-labelledby="isotype-component-${c}"><h2 id="isotype-component-${c}"><span class="component-number">${String(i+1).padStart(2,'0')}</span>${label}</h2><div class="component-body">${content}</div></section>`;}
function isotypeSystem(){return `${isotypeSymbols()}${isotypeHeading('Control reference','Twelve working component categories · fictional data','04')}<div class="specimen system-specimen isotype-reference"><nav class="isotype-index" aria-label="Component index">${componentOrder.map(([c,label],i)=>`<a href="#component-${c}"><span>${String(i+1).padStart(2,'0')}</span>${label}</a>`).join('')}</nav><div class="isotype-control-register">${componentOrder.map(([c,label],i)=>isotypeComponent(c,label,i)).join('')}</div><footer class="foot"><span>Native controls / twelve categories</span><button type="button" data-demo="reset">Reset components</button><a href="../specimens.html?style=isotype" target="_top">Exit to component specimens ↗</a></footer></div>`;}

registerStyle("isotype",{component:()=>{{const i=Math.max(0,componentOrder.findIndex(([c])=>c===category)),[c,label]=componentOrder[i];return `${isotypeSymbols()}${isotypeHeading(label,'A working component / fictional data','04')}<div class="specimen isotype-single">${isotypeComponent(c,label,i)}<footer class="foot"><button type="button" data-demo="reset">Reset component</button><a href="../specimens.html?style=isotype&amp;component=${encodeURIComponent(c)}" target="_top">Exit specimen ↗</a></footer></div>`;}},pulse:()=>{return isotypePulse();},system:()=>{return isotypeSystem();}});

styles.isotype.setup=()=>{
  if(app!=='pulse'||parent===window)return;
  root.addEventListener('toggle',event=>{
    if(!event.target.matches('details'))return;
    // The viewport stays tall after collapse. Measure the sheet and its margins.
    const margins=getComputedStyle(root);
    reportHeight(root.offsetHeight+parseFloat(margins.marginTop)+parseFloat(margins.marginBottom));
  },true);
};
styles.isotype.onDemoRange=(t,sc)=>{const units=sc.querySelector('.isotype-progress-units');if(units)units.innerHTML=isotypeProgressUnits(Number(t.value));};
styles.isotype.daily=ctx=>{const entries=ctx.items.map((d,i)=>`<article id="story-${d[0]}">${['bauhaus','constructivism','memphis','olivetti','arts-crafts','luxury-editorial','letterpress','corporate-memphis'].includes(style)?folioIllustration(d[0]):''}<p class="story-number">${String(i+1).padStart(2,'0')}</p><p class="kicker">${d[1]} / ${d[3]}</p><h2><button data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('')||'<p class="notice">No matching stories.</p>';const list=`<div class="article-list">${entries}</div>`;const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';return bar('The Daily','FICTIONAL EDITION / 01')+isotypeDaily(ctx.items,ctx.detail,ctx.f)+footer();};
styles.isotype.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+isotypeArchive(ctx.rows,ctx.detail,ctx.f,ctx.count,ctx.items)+footer();};
})();

;/* src/styles/glass/renderer.js */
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

;/* src/styles/borland/renderer.js */
/* Private scope for the borland renderer: only the styles registry is exported. */
(() => {
function turboDesktop(windows, info, help){
 const name=appNames[app]||'Component';
 const links=windows.map(([id,label],i)=>`<a href="#${id}"><span class="hot">${i+1}</span> ${label}</a>`).join('');
 const menu=(title,body)=>`<details name="commands"><summary><span class="hot">${title[0]}</span>${title.slice(1)}</summary><div class="menu">${body}</div></details>`;
 const reset=btn('Reset','reset');
 const helpButton='<button data-help><span class="hot">H</span>elp</button>';
 return `<nav class="menu-bar" aria-label="Application menu">
 ${menu('File',`<a href="#app">Desktop</a>${reset}`)}
 ${menu('View',windows.map(([id,label])=>`<a href="#${id}">${label}</a>`).join(''))}
 ${menu('Window',links)}${helpButton}<span class="identity">${name} 1.0</span></nav>
 <div class="desktop">
 <h1 class="desktop-info"><b>${name.toUpperCase()}</b> <span>${info}</span> <span>FICTIONAL DATA</span></h1>
 ${windows.map(([id,label,body,classes='',component],i)=>`<section class="window ${classes}" id="${id}" tabindex="-1" aria-labelledby="${id}-title" ${component?`data-component="${component}"`:''}>
 <header class="window-title"><h2 id="${id}-title">${label}</h2><span class="number" aria-hidden="true">${i+1}</span></header>
 <div class="window-body">${body}</div></section>`).join('')}
 </div>
 <footer class="status-bar">${helpButton}${links}${reset}<span class="status-note">${name.toUpperCase()} / TVISION</span></footer>
 <dialog id="tv-help" class="help-dialog" aria-labelledby="help-title"><h2 id="help-title">${name} / Help</h2>
 <p>Use View, Window or the status line to jump to a numbered window.</p><p>${help}</p>
 <p>Reset restores the initial screen. All data is fictional.</p><form method="dialog"><button>[ OK ]</button></form></dialog>`;
}
if(style==='borland'){
 root.addEventListener('click',event=>{
  if(event.target.closest('[data-help]'))root.querySelector('#tv-help').showModal();
  if(!event.target.closest('summary'))root.querySelector('.menu-bar details[open]')?.removeAttribute('open');
 });
 root.addEventListener('keydown',event=>{
  const menu=root.querySelector('.menu-bar details[open]');
  if(menu&&event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus()}
 });
}
function turboPulse(){
 const values=energyValues(),peak=Math.max(...values),today=state.range==='today';
 const choices=(action,options)=>options.map(([value,label])=>`<button aria-label="${label}" data-action="${action}" data-value="${value}" aria-pressed="${state[action]===value}">${label}</button>`).join('');
 const weather=`<div class="line"><span class="accent">Current conditions</span><span class="muted">Simulation</span></div>
 <div class="weather-now"><span class="metric temp">${state.units==='c'?'12°C':'54°F'}</span><div>Light rain<br>Humidity <span class="accent">82%</span></div></div>
 <hr class="rule"><div class="line">Temperature unit <span>${choices('units',[['c','°C'],['f','°F']])}</span></div>`;
 const chart=`<fieldset class="group"><legend>Reading period</legend>${choices('range',[['today','Today'],['week','Week']])}</fieldset>
 <hr class="rule"><div class="energy-summary" role="status"><span>Total <strong>${values.reduce((sum,n)=>sum+n,0).toFixed(2)} kWh</strong></span>${today?'Today':'Week sample'}</div>
 <ol class="chart" aria-label="Energy samples in kWh">${values.map((n,i)=>`<li class="bar-row${n===peak?' highlight':''}"><span>${String(i+1).padStart(2,'0')}</span><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="--w:${100*n/peak}%"></span></span><span class="bar-value">${Number(n.toFixed(3))} kWh</span></li>`).join('')}</ol>`;
 const systems=`<div class="line">System status <span class="badge">ONLINE</span></div><hr class="rule">
 <table class="systems-table"><tbody><tr><th>Network</th><td class="ok">■ Operational</td></tr><tr><th>Heating</th><td class="ok">■ Operational</td></tr><tr><th>Transit</th><td class="warn">■ Advisory</td></tr></tbody></table>
 <hr class="rule">${btn(state.alerts?'Hide travel notice':'Show travel notice','alerts')}<p class="hint" role="status">${state.alerts?'Rail service: 15-minute delay.':''}</p>`;
 const log=`<div class="line">Session <span>${state.events.length} recent</span></div><hr class="rule"><ol class="log-list" role="log">${state.events.map((entry,i)=>`<li><span>${String(state.events.length-i).padStart(2,'0')}</span><span>${entry}</span></li>`).join('')}</ol><hr class="rule"><p class="hint muted">Fixed fictional readings. No live connection.</p>`;
 return turboDesktop([['weather','Weather / Northbank',weather,'weather active'],['energy','Energy consumption',chart,'energy'],['systems','Systems',systems,'systems'],['log','Event log',log,'log']],'/ NORTHBANK · 08 DEC 2026','Choose a temperature unit and reading period. The highlighted bar marks peak consumption. The log shows the last four actions, newest first.');
}
function turboSystem(){
 const index=Math.max(0,componentOrder.findIndex(([id])=>id===category));
 const entries=app==='system'?componentOrder:[componentOrder[index]];
 return turboDesktop(entries.map(([id,label],i)=>['component-'+id,label,`<div class="component-body">${componentHTML[id]()}</div>`,'component-demo'+(i?'':' active'),id]),'/ CONTROL REFERENCE','Try the controls in each window. Tab moves between controls. Escape closes a dialog.');
}
// Classic Macintosh desktop, adapted from the supplied Pulse document.

registerStyle("borland",{state:()=>({events:['Readings loaded']}),component:()=>{return turboSystem();},pulse:()=>{return turboPulse();},system:()=>{return turboSystem();}});

styles.borland.onAction=action=>{
 if(app==='pulse'){
  const entry={units:'Unit: °'+state.units.toUpperCase(),range:'Period: '+state.range,alerts:state.alerts?'Notice shown':'Notice hidden'}[action];
  if(typeof entry==='string')state.events=[entry,...state.events.slice(0,3)];
 }
};
styles.borland.archive=ctx=>turboDesktop([['query','Query',ctx.f+ctx.count,'wide'],['collection','Results',ctx.rows,'active'],['record','Inspect',ctx.detail]],'/ CATALOGUE','Search or sort the collection. Open a title to inspect its record, or save it for later.');
styles.borland.daily=ctx=>turboDesktop([['edition',ctx.detail?'Reader':'Bulletin',ctx.detail||ctx.list,'active'],['query','Reading list',ctx.f+`<p role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`]],'/ NORTHBANK · EDITION 01','Open a headline to read the story. Search, filter or show saved stories in Reading list.');
})();

;/* src/styles/atari-st/renderer.js */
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

;/* src/styles/nosedive/renderer.js */
/* Private scope for the nosedive renderer: only the styles registry is exported. */
(() => {
/* Nosedive-inspired Pastel: system bar and masthead variants. */
registerStyle("nosedive",{bar:(brand,desc)=>app==='pulse'?`<header class="systembar"><a class="brand" href="../styles/nosedive.html" target="_top" aria-label="Pulse — Nosedive style guide"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="16" cy="16" r="13"/><path d="M9 17c3-7 6-7 8-2s4 4 6 0" stroke-linecap="round"/></svg> PULSE</a><span>08 DEC 2026 · FICTIONAL</span></header>`:`<header class="nosedive-mast"><a class="nosedive-brand" href="../styles/nosedive.html" target="_top"><span class="nosedive-monogram" aria-hidden="true">n.</span><span>${brand}<small>Nosedive-inspired study</small></span></a><p>${desc}<span>Fictional data · local demonstration</span></p></header>`});
styles.nosedive.pulse=ctx=>{const w=section('weather','01 / Weather',ctx.weather,'weather-section');const e=section('energy','02 / Energy',ctx.graph,'energy-section');const s=section('systems','03 / Systems',ctx.systems,'systems-section');const nav=contents([['weather','Weather'],['energy','Energy'],['systems','Systems']]);let body='';return bar('Pulse','08 DEC 2026 / SIMULATION')+`    <section class="profile" aria-label="Fictional household profile">
      <div class="avatar" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="40" fill="#eac5c5"/><circle cx="40" cy="31" r="14" fill="#fff0e8" stroke="#b48c9a" stroke-width=".8"/><path d="M13 80v-5c0-15 12-27 27-27s27 12 27 27v5" fill="#fff0e8" stroke="#b48c9a" stroke-width=".8"/></svg></div>
      <div><h1>Northbank</h1><p class="location">Home profile · Fictional screen study</p></div>
      <div class="rating"><div><div class="rating-main" aria-label="Fictional profile rating: 4.267 out of 5"><span class="big">4.2</span><span class="small">67</span></div><div class="rating-caption">Fictional profile rating</div></div><div class="stars" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z"/></svg><svg viewBox="0 0 24 24"><path d="M12 2.5 15 9l7 .8-5.2 4.8 1.4 7L12 18l-6.2 3.6 1.4-7L2 9.8 9 9Z"/></svg></div></div>
    </section><nav class="tabs" aria-label="On this screen"><a href="#weather">Weather</a><a href="#energy">Energy</a><a href="#services">Services</a><span class="date">Tuesday · 08 December 2026</span></nav><div class="content"><div class="left">        <section id="weather" aria-labelledby="weather-label"><h2 class="section-title" id="weather-label">Local weather</h2><div class="reading"><div class="number" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<span class="degree">°${state.units==='c'?'C':'F'}</span></div><svg class="weather-glyph" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="40" cy="40" r="38" stroke-opacity=".35"/><path d="M20 46a10 10 0 0 1-1-20 15 15 0 0 1 29-3 12 12 0 1 1 10 23Z"/><path d="m28 53-4 9m18-9-4 9m18-9-4 9"/></svg></div><div class="conditions"><span>Light rain</span><div class="choice" aria-label="Temperature unit"><button type="button" data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button type="button" data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div><div class="weather-meta"><div><small>Humidity</small><span>82%</span></div><div><small>Location</small><span>Northbank</span></div></div></section>        <section class="notices" id="services" aria-labelledby="service-label"><h2 class="section-title" id="service-label">Household services</h2>
          <div class="notice-row"><span class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0m-9 4a4.5 4.5 0 0 1 6 0"/><circle cx="12" cy="20" r=".8" fill="currentColor"/></svg></span><div class="notice-copy"><strong>Network</strong><small>Household connection</small></div><span class="status">Operational</span></div>
          <div class="notice-row"><span class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M8 3c-6 7 6 8 0 15M12 3c-6 7 6 8 0 15M16 3c-6 7 6 8 0 15"/></svg></span><div class="notice-copy"><strong>Heating</strong><small>Home temperature service</small></div><span class="status">Operational</span></div>
          <div class="notice-row"><span class="service-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18l-3 4m11-4 3 4"/><circle cx="8.5" cy="15" r=".7"/><circle cx="15.5" cy="15" r=".7"/></svg></span><div class="notice-copy"><strong>Transit</strong><small>Local rail service</small></div><span class="status warn">Delayed</span></div>
          <div class="bulletin" id="travel-notice" ${state.alerts?'':'hidden'}><div class="label">Travel notice</div><p>15 minute delay</p><small>Rail service · simulated disruption</small></div><button type="button" class="text-action" data-action="alerts" aria-controls="travel-notice" aria-expanded="${state.alerts}">${state.alerts?'Hide':'Show'} travel notice</button>
        </section></div><section id="energy" class="right" aria-labelledby="energy-label"><h2 class="section-title" id="energy-label">Energy consumption</h2>${ctx.graph.replace(' kWh</strong>','<small>kWh</small></strong>')}<p class="chart-note">12 illustrative intervals · fictional readings</p><details class="data-table"><summary>View readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody>${(state.range==='today'?energy:energy.map((x,i)=>x*(1.4+(i%3)*.2))).map((v,i)=>`<tr><td>${state.range==='today'?String(i*2).padStart(2,'0')+':00 – '+String((i+1)*2).padStart(2,'0')+':00':'Sample '+(i+1)}</td><td>${v.toFixed(2)}</td></tr>`).join('')}</tbody></table></details><div class="account-note"><div><h2>Home profile</h2><p>Local readings only. No account or real rating service. The fixed profile rating is decorative fiction, unrelated to consumption.</p></div></div></section></div>`+footer();};
styles.nosedive.daily=ctx=>{const nav=contents(ctx.items.map(d=>['story-'+d[0],d[2]]));const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';const entries=ctx.items.map(d=>`<article><div class="nosedive-byline"><span class="nosedive-initials" aria-hidden="true">${d[3].split(' ').map(x=>x[0]).join('')}</span><p>${d[3]}<span>${d[1]}</span></p></div><h2><button type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`).join('');return bar('The Daily','FICTIONAL EDITION / 01')+`<div class="nosedive-intro"><p class="kicker">The Northbank edition / 01</p><h1>A moment to read.</h1><p>Four fictional stories, selected at your pace.</p></div><section class="nosedive-edition-controls" aria-label="Edition selection">${ctx.f}<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p></section><div class="nosedive-edition">${ctx.detail||`<div class="article-list">${entries||'<p class="notice">No matching stories.</p>'}</div>`}</div>`+footer();};
styles.nosedive.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+`<div class="nosedive-intro"><p class="kicker">A little room for reading</p><h1>Your collection.</h1><p>Six fictional records. Find a title and keep it for later.</p></div><div class="nosedive-library"><section class="nosedive-query" aria-labelledby="nosedive-query-title"><h2 id="nosedive-query-title">Find a record</h2>${ctx.f}</section><section class="nosedive-results" aria-labelledby="nosedive-results-title"><h2 id="nosedive-results-title">The reading list</h2>${ctx.count}${ctx.rows}</section><aside class="nosedive-inspector" aria-labelledby="nosedive-record-title"><h2 id="nosedive-record-title">Selected record</h2>${ctx.detail}</aside></div>`+footer();};
})();

;/* src/styles/her/renderer.js */
/* Private scope for the her renderer: only the styles registry is exported. */
(() => {
registerStyle("her",{wrap:content=>herFrame(content)});
styles.her.footer=()=>`<footer class="screen-footer"><span>Local demonstration · fictional data</span><button type="button" class="text-button" data-action="reset">Reset</button></footer>`;
styles.her.bar=(brand,desc)=>`<header class="screen-header"><a class="wordmark" href="../styles/her.html" target="_top" aria-label="${brand} — Her style guide"><svg viewBox="0 0 64 36" aria-hidden="true"><path d="M3 19C13 2 24 3 35 19S53 33 61 14M3 17C13 34 24 33 35 17S53 3 61 22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>${brand.toLowerCase()}.</a><div class="date">${app==='pulse'?'Tuesday, 8 December 2026':desc}</div></header>`;
styles.her.pulse=ctx=>{const w=section('weather','01 / Weather',ctx.weather,'weather-section');const e=section('energy','02 / Energy',ctx.graph,'energy-section');const s=section('systems','03 / Systems',ctx.systems,'systems-section');const nav=contents([['weather','Weather'],['energy','Energy'],['systems','Systems']]);let body='';return bar('Pulse','08 DEC 2026 / SIMULATION')+`<div class="workspace">
<section class="presence" aria-labelledby="weather-heading"><div class="location">Northbank<span class="day">Home / Local weather</span></div><div class="weather-center"><svg class="signal" viewBox="0 0 160 60" aria-hidden="true"><path d="M2 32C24 32 27 9 44 9S69 50 84 50 109 10 126 10 143 32 158 32"/><path d="M2 32C24 32 27 19 44 19S69 40 84 40 109 20 126 20 143 32 158 32"/><path d="M2 32C24 32 27 43 44 43S69 18 84 18 109 43 126 43 143 32 158 32"/></svg><h1 class="intro" id="weather-heading">It's raining outside.</h1><p class="temperature" id="temperature" aria-live="polite">${state.units==='c'?'12':'54'}<small>°${state.units==='c'?'C':'F'}</small></p><p class="conditions">Light rain</p><p class="humidity">82% humidity</p></div><div class="weather-footer"><span>Temperature units</span><div class="switch" role="group" aria-label="Temperature units"><button data-action="units" data-value="c" aria-pressed="${state.units==='c'}">°C</button><button data-action="units" data-value="f" aria-pressed="${state.units==='f'}">°F</button></div></div></section>
<div class="details">
<section class="notice" aria-labelledby="notice-title"><svg class="notice-symbol" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M16 8v10m0 4v.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><div><h2 id="notice-title">Travel notice</h2><p class="notice-message" id="notice-message" ${state.alerts?'':'hidden'}>Your train is running 15 minutes late.</p><p class="notice-description" id="notice-description" ${state.alerts?'':'hidden'}>Rail service disruption · fictional reading</p><button class="text-button" id="notice-toggle" data-action="alerts" aria-expanded="${state.alerts}" aria-controls="notice-message notice-description">${state.alerts?'Hide':'Show'} notice</button></div></section>
<section class="energy" aria-labelledby="energy-title"><div class="energy-heading"><h2 id="energy-title">Home energy</h2><div class="switch" role="group" aria-label="Energy period"><button data-action="range" data-value="today" aria-pressed="${state.range==='today'}">Today</button><button data-action="range" data-value="week" aria-pressed="${state.range==='week'}">Week</button></div></div><p class="energy-reading" id="energy-value" aria-live="polite">${energyTotal()}<small>kWh</small></p><p class="sub" id="energy-period">${state.range==='today'?'Consumed today':'Week sample · illustrative intervals'}</p>${herChart()}<p class="chart-caption" id="chart-caption">12 illustrative intervals · kWh</p><details class="readings"><summary>View readings</summary><table><thead><tr><th scope="col">Interval</th><th scope="col">kWh</th></tr></thead><tbody id="readings">${energyValues().map((v,i)=>`<tr><td>${state.range==='today'?String(i*2).padStart(2,'0')+':00–'+String((i+1)*2).padStart(2,'0')+':00':'Sample '+(i+1)}</td><td>${v.toFixed(2)}</td></tr>`).join('')}</tbody></table></details></section>
<section class="services" aria-labelledby="services-title"><h2 id="services-title">At home</h2><ul class="status-list"><li><span class="dot" aria-hidden="true"></span>Network · operational</li><li><span class="dot" aria-hidden="true"></span>Heating · operational</li><li><span class="dot alert" aria-hidden="true"></span><strong>Transit · delayed</strong></li></ul></section>
</div></div>
`+footer();};
styles.her.daily=ctx=>{const count=`<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p>`;let body='';const story=(d,lead=false)=>`<article class="${lead?'her-feature':''}"><p class="kicker">${d[1]} / ${d[3]}</p><h2><button type="button" data-action="select" data-value="${d[0]}">${d[2]}</button></h2><p>${d[4]}</p>${btn(saved(d[0])?'Saved ✓':'Save story','save',d[0],saved(d[0]))}</article>`;return bar('The Daily','FICTIONAL EDITION / 01')+`<header class="her-heading"><p class="kicker">Northbank / Fictional edition 01</p><h1>A few things to read.</h1><p>Four stories. Read one, or keep it for later.</p></header><section class="her-reading-controls" aria-label="Edition selection">${ctx.f}<p class="kicker" role="status">${ctx.items.length} stories / ${state.saved.length} saved</p></section>${ctx.detail||`<div class="her-edition"><div class="article-list">${ctx.items.length?story(ctx.items[0],true)+`<div class="her-stories">${ctx.items.slice(1).map(d=>story(d)).join('')}</div>`:'<p class="her-empty">No matching stories.</p>'}</div></div>`}`+footer();};
styles.her.archive=ctx=>{const index=section('collection','Collection / 06 fictional fixtures',ctx.count+ctx.rows,'collection-section');let inspected=ctx.detail;const record=section('record','Record inspector',inspected,'record-section');const controls=section('query','Search and selection',ctx.f,'query-section');const nav=contents([['query','Query'],['collection','Collection'],['record','Record']]);let body='';return bar('Archive','COLLECTION / 06 RECORDS')+`<header class="her-heading"><p class="kicker">Six fictional records</p><h1>A place for what you keep.</h1><p>Search the collection. Open a title to read its record.</p></header><div class="her-library"><section class="her-query"><h2>Find a record</h2>${ctx.f}</section><section class="her-records"><h2>The collection</h2>${ctx.count}${ctx.rows}</section><aside class="her-inspector"><h2>Selected record</h2>${ctx.detail}</aside></div>`+footer();};
})();

;/* src/shared/js/9990-runtime.js */
function render(preserve=false){const focus=document.activeElement,field=focus?.dataset?.field,position=field==='query'?focus.selectionStart:null;const content=app==='pulse'?pulse():app==='archive'?archive():app==='daily'?daily():app==='system'?system():specimen();const navHtml=specNav();let nav=document.getElementById('spec-nav');if(navHtml){if(!nav){nav=document.createElement('nav');nav.id='spec-nav';root.parentNode.insertBefore(nav,root)}nav.outerHTML=navHtml}else if(nav)nav.remove();const wrap=styles[style]?.wrap;root.innerHTML=wrap?wrap(content):content;styles[style]?.afterRender?.();styles[style]?.draw?.(focus);if(preserve&&field){let next=root.querySelector(`[data-field="${field}"]`);next?.focus();if(position!==null)try{next.setSelectionRange(position,position)}catch{}};report()}
function act(action,value){switch(action){case 'reset':state=initial();styles[style]?.onReset?.();break;case 'range':if(['today','week'].includes(value))state.range=value;break;case 'units':if(['c','f'].includes(value))state.units=value;break;case 'alerts':state.alerts=!state.alerts;break;case 'card':{const n=parseInt(value,10);if(Number.isInteger(n))state.card=n;break;}case 'savedOnly':state.savedOnly=!state.savedOnly;state.selected=null;break;case 'select':state.selected=value;break;case 'close':state.selected=null;break;case 'save':state.saved=saved(value)?state.saved.filter(x=>x!==value):[...state.saved,value];break;case 'field':if(['query','filter','sort'].includes(value.field)){state[value.field]=String(value.value).slice(0,200);state.selected=null}break;}}
const send=(action,value)=>{if(parent!==window)parent.postMessage({type:'interfaces:action',action,value},location.protocol==='file:'?'*':location.origin)};const reportHeight=height=>{if(parent!==window)parent.postMessage({type:'interfaces:height',value:Math.ceil(height)},location.protocol==='file:'?'*':location.origin)};
const report=()=>reportHeight(Math.max(document.documentElement.scrollHeight,document.body?document.body.scrollHeight:0));window.addEventListener('resize',report);
window.addEventListener('resize',()=>{const h=styles[style]?.onResize;if(h){h();report();}});
function run(action,value,remote=false){act(action,value);
 styles[style]?.onAction?.(action);
 render(true);if(!remote)send(action,value)}
root.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');
 if(b){
  const {action,value}=b.dataset,previous=state.selected;
  run(action,value);
  let newButton=[...root.querySelectorAll('button[data-action]')].find(x=>!x.closest('details:not([open])')&&x.dataset.action===action&&x.dataset.value===value);
  if(!newButton&&action==='close')newButton=[...root.querySelectorAll('button[data-action=select]')].find(x=>x.dataset.value===previous);
  if(newButton){
   newButton.focus({preventScroll:true});
   if(app==='archive'&&action==='close')newButton.scrollIntoView({block:'nearest',inline:'nearest'});
  }else if(action==='select'){
   const heading=root.querySelector('.detail h1,.detail h2');
   if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
  }
  if(action==='select')root.querySelector('.detail')?.scrollIntoView({block:'nearest'});
  return
 }
 const demo=e.target.closest('[data-demo]');if(!demo)return;const sc=demo.closest('.component-demo')||root;const s=sc.querySelector('.demo-status');switch(demo.dataset.demo){case'reset':render();root.querySelector('[data-demo=reset]')?.focus();break;case'action':if(s)s.textContent='Action completed.';break;case'nav':sc.querySelectorAll('[data-demo=nav]').forEach(x=>x.setAttribute('aria-pressed',String(x===demo)));if(s)s.textContent=demo.textContent+' selected.';break;case'dismiss':sc.querySelector('.demo-alert').hidden=true;break;case'restore':sc.querySelector('.demo-alert').hidden=false;break;case'open':sc.querySelector('.demo-dialog').showModal();break;}});
window.addEventListener('hashchange',()=>{styles[style]?.onHash?.();});
root.addEventListener('input',e=>{let t=e.target;if(t.dataset.field==='query')run('field',{field:'query',value:t.value});const sc=t.closest('.component-demo')||root;if(t.classList.contains('demo-range')){const pr=sc.querySelector('.demo-progress'),st=sc.querySelector('.demo-status');if(pr)pr.value=t.value;if(st)st.textContent=t.value+'%';styles[style]?.onDemoRange?.(t,sc);}if(t.classList.contains('demo-search')){let n=0;sc.querySelectorAll('.demo-list li').forEach(li=>{li.hidden=!li.textContent.toLowerCase().includes(t.value.toLowerCase());if(!li.hidden)n++});const st=sc.querySelector('.demo-status');if(st)st.textContent=n+' results'}});
document.addEventListener('change',e=>{const t=e.target;if(t.classList&&t.classList.contains('spec-style-select')){location.href=app+'-'+t.value+'.html'+retQ;return}});root.addEventListener('change',e=>{let t=e.target;if(t.dataset.field&&t.dataset.field!=='query')run('field',{field:t.dataset.field,value:t.value});const sc=t.closest('.component-demo')||root;const st=sc?sc.querySelector('.demo-status'):null;if(t.classList.contains('demo-select')&&st)st.textContent=t.value+' selected.';if(t.classList.contains('demo-toggle')&&st)st.textContent='Notifications '+(t.checked?'on.':'off.')});
root.addEventListener('submit',e=>{if(e.target.classList.contains('demo-form')){e.preventDefault();const st=(e.target.closest('.component-demo')||root).querySelector('.demo-status');if(st)st.textContent='Valid form submitted.'}});root.addEventListener('click',e=>{const sort=e.target.closest('.demo-sort');if(sort){const sc=sort.closest('.component-demo')||root,tb=sc.querySelector('tbody'),descending=sort.dataset.direction!=='desc';if(tb){[...tb.rows].sort((a,b)=>(Number(a.cells[1].textContent)-Number(b.cells[1].textContent))*(descending?-1:1)).forEach(row=>tb.append(row));sort.dataset.direction=descending?'desc':'asc';sort.textContent='Sort by year '+(descending?'↑':'↓');sort.setAttribute('aria-label','Sort by year '+(descending?'ascending':'descending'));const st=sc.querySelector('.demo-status');if(st)st.textContent='Year: '+(descending?'descending.':'ascending.')}}});
window.addEventListener('message',e=>{if(e.source!==parent||(location.protocol==='file:'?e.origin!=='null':e.origin!==location.origin)||!e.data||typeof e.data!=='object')return;let m=e.data;if(m.type==='interfaces:action'&&['reset','range','units','alerts','savedOnly','select','close','save','field','card'].includes(m.action))run(m.action,m.value,true);if(m.type==='interfaces:overlay')document.body.classList.toggle('grid-overlay',m.enabled===true);if(m.type==='interfaces:token'&&['--accent','--bg','--fg'].includes(m.key)){if(m.value===null)document.body.style.removeProperty(m.key);else if(/^#[0-9a-f]{6}$/i.test(m.value))document.body.style.setProperty(m.key,m.value)}});
state=initial();
styles[style]?.setup?.();
render();report();if(parent!==window)parent.postMessage({type:'interfaces:ready'},location.protocol==='file:'?'*':location.origin);

;/* end of specimen slices */
})();
