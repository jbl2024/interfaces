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
